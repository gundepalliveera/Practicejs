import { useState, useEffect } from 'react'
import Editor from '@monaco-editor/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { CodeChallenge } from '@/types'
import { Play, Send, CheckCircle2, XCircle, Eye, Trophy, Loader2 } from 'lucide-react'
import { runTestCasesLocally } from '@/lib/judge0'
import { useThemeStore } from '@/store/themeStore'
import { useAuthStore } from '@/store/authStore'
import { db } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface ChallengeTabProps {
    challenges?: {
        easy: CodeChallenge;
        medium: CodeChallenge;
        hard: CodeChallenge;
    };
    challenge?: CodeChallenge; // Backward compatibility
    topicId: number
}

export default function ChallengeTab({ challenges, challenge: legacyChallenge, topicId }: ChallengeTabProps) {
    const theme = useThemeStore((state) => state.theme)
    const { user, topicProgress, updateTopicProgress, updateStreak } = useAuthStore()
    const progress = topicProgress.find(p => p.topic_id === topicId)
    const isCompleted = progress?.challenge_completed || false

    const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy')

    // Determine current challenge based on props and selected difficulty
    const currentChallenge = challenges ? challenges[difficulty] : legacyChallenge

    const [code, setCode] = useState(currentChallenge?.starterCode || '')
    const [isLoaded, setIsLoaded] = useState(false)
    const [output, setOutput] = useState('')
    const [testResults, setTestResults] = useState<any>(null)
    const [isRunning, setIsRunning] = useState(false)
    const [revealedHints, setRevealedHints] = useState<string[]>([])

    // reset state when challenge changes
    useEffect(() => {
        if (currentChallenge) {
            setCode(currentChallenge.starterCode)
            setTestResults(null)
            setOutput('')
            setRevealedHints([])
            setIsLoaded(false)
        }
    }, [currentChallenge, difficulty])

    useEffect(() => {
        // Force load saved code on first mount if progress is available
        // Note: simplified logic here, ideally we'd save code per difficulty
        if (progress?.last_code && !isLoaded) {
            // Only load if it looks like it matches the current challenge context (optional heuristic)
            // For now, we'll just respect the starter code reset above unless we want persistent user code per difficulty
            // setCode(progress.last_code) 
            setIsLoaded(true)
        } else if (progress && !isLoaded) {
            setIsLoaded(true)
        }
    }, [progress, isLoaded])

    if (!currentChallenge) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center text-muted-foreground">
                <Trophy className="h-12 w-12 mb-4 opacity-20" />
                <p>No challenge available for this topic yet.</p>
            </div>
        )
    }

    const handleRun = async () => {
        setIsRunning(true)
        setOutput('')

        try {
            // Simple execution for demo
            const logs: string[] = []
            const originalLog = console.log
            console.log = (...args: any[]) => {
                logs.push(args.map(arg => String(arg)).join(' '))
            }

            // Append the first test case logger to ensure users see something
            // This helps when they define a function but don't call it
            const firstTestCase = currentChallenge.testCases[0]
            const enhancedCode = `
                ${code}
                
                // --- Auto-generated Test Run ---
                try {
                    console.log('--- Sample Test Case ---');
                    console.log('Input: ' + ${JSON.stringify(firstTestCase.input)});
                    
                    // Execute input using eval to handle multi-statement inputs and capture result
                    const result = eval(${JSON.stringify(firstTestCase.input)});
                    console.log('Output:', result);
                } catch (e) {
                   // Ignore auto-run errors if the user code itself fails
                }
            `

            // Using Function constructor instead of eval for slightly better safety
            new Function(enhancedCode)()

            // Wait for potential async logs (like setTimeout)
            await new Promise(resolve => setTimeout(resolve, 300))

            console.log = originalLog
            setOutput(logs.join('\n') || 'No output (Check console logs or return value)')
            toast.success('Code executed successfully')

            // Auto-save code on run
            if (user) {
                await updateTopicProgress(topicId, { last_code: code })
            }
        } catch (error: any) {
            setOutput(`Error: ${error.message}`)
            toast.error('Execution failed')
        } finally {
            setIsRunning(false)
        }
    }

    const handleSubmit = async () => {
        if (!user) return
        setIsRunning(true)
        setTestResults(null)

        try {
            const results = await runTestCasesLocally(code, currentChallenge.testCases)
            setTestResults(results)

            const passedAll = results.failed === 0

            // Save submission to DB
            await db.saveCodeSubmission(user.id, topicId, code, results.results, passedAll)

            // Persistence: Always save the last code and update completion status
            // Note: Currently tracking overall challenge completion, not per difficulty
            await updateTopicProgress(topicId, {
                challenge_completed: isCompleted || passedAll,
                last_code: code
            })

            if (passedAll) {
                toast.success('All test cases passed! 🎉')
                await updateStreak()
            } else {
                toast.error(`${results.failed} test case(s) failed. Keep debugging!`)
            }

        } catch (error: any) {
            console.error('Submission failed:', error)
            toast.error('Failed to run test cases')
        } finally {
            setIsRunning(false)
        }
    }

    return (
        <div className="space-y-6">
            {challenges && (
                <div className="flex justify-center">
                    <Tabs value={difficulty} onValueChange={(v) => setDifficulty(v as any)} className="w-[400px]">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="easy" className="data-[state=active]:bg-green-500/10 data-[state=active]:text-green-600">Easy</TabsTrigger>
                            <TabsTrigger value="medium" className="data-[state=active]:bg-yellow-500/10 data-[state=active]:text-yellow-600">Medium</TabsTrigger>
                            <TabsTrigger value="hard" className="data-[state=active]:bg-red-500/10 data-[state=active]:text-red-600">Hard</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Side: Description & Examples */}
                <div className="space-y-6">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <span className="p-2 bg-primary/10 rounded-lg">🚀</span>
                                    {currentChallenge.title}
                                </div>
                                {isCompleted && (
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-green-600 bg-green-500/10 px-2 py-1 rounded-md border border-green-500/20">
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                        Task Solved
                                    </div>
                                )}
                            </CardTitle>
                            <CardDescription className="text-sm leading-relaxed">
                                {currentChallenge.description}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Sample Test Cases */}
                            <div className="space-y-3">
                                <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4" />
                                    Test Cases
                                </h4>
                                <div className="space-y-3">
                                    {currentChallenge.testCases
                                        .filter((tc) => !tc.isHidden)
                                        .map((tc, index) => (
                                            <div key={index} className="bg-muted/50 border border-border/50 p-3 rounded-lg text-sm font-mono overflow-x-auto">
                                                <div className="flex gap-2 mb-1">
                                                    <span className="text-primary font-bold">Input:</span>
                                                    <span>{tc.input}</span>
                                                </div>
                                                <div className="flex gap-2">
                                                    <span className="text-green-500 font-bold">Output:</span>
                                                    <span>{tc.expectedOutput}</span>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>

                            {/* Hints & Solution Buttons */}
                            <div className="flex flex-wrap gap-3 pt-4 border-t">
                                {currentChallenge.hints && currentChallenge.hints.length > 0 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-8 border-yellow-500/50 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-500/10"
                                        onClick={() => {
                                            const nextHintIndex = currentChallenge.hints!.findIndex(h => !revealedHints.includes(h));
                                            if (nextHintIndex !== -1) {
                                                setRevealedHints([...revealedHints, currentChallenge.hints![nextHintIndex]]);
                                            } else {
                                                toast.success("All hints revealed!");
                                            }
                                        }}
                                    >
                                        <span className="mr-1.5">💡</span>
                                        {revealedHints.length === 0 ? "Get Hint" : "Next Hint"}
                                    </Button>
                                )}

                                {currentChallenge.solution && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-8 border-green-500/50 text-green-600 dark:text-green-400 hover:bg-green-500/10"
                                        onClick={() => {
                                            if (window.confirm("Show the solution? This will overwrite your current code.")) {
                                                setCode(currentChallenge.solution!);
                                                toast.success("Solution loaded! Click Run to test it.");
                                            }
                                        }}
                                    >
                                        <Eye className="h-3.5 w-3.5 mr-1.5" />
                                        Show Answer
                                    </Button>
                                )}
                            </div>

                            {revealedHints.length > 0 && (
                                <div className="space-y-2 bg-yellow-500/5 p-3 rounded-lg border border-yellow-500/20">
                                    {revealedHints.map((hint, index) => (
                                        <p key={index} className="text-sm text-muted-foreground/90 italic flex gap-2">
                                            <span className="text-yellow-500 font-bold">•</span>
                                            {hint}
                                        </p>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Side: Editor & Output */}
                <div className="space-y-6">
                    <Card className="overflow-hidden border-2 border-primary/10">
                        <div className="bg-muted/50 p-2 flex items-center justify-between border-b px-4">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mr-2">JavaScript</span>
                                {isCompleted && (
                                    <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20 text-[10px] py-0 h-5 font-bold flex items-center gap-1">
                                        <CheckCircle2 className="h-3 w-3" />
                                        PASSED
                                    </Badge>
                                )}
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    onClick={handleRun}
                                    disabled={isRunning || !user}
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 hover:bg-primary/10 hover:text-primary font-bold text-xs"
                                >
                                    <Play className="h-3.5 w-3.5 mr-1.5" />
                                    Run
                                </Button>
                                <Button
                                    onClick={handleSubmit}
                                    disabled={isRunning || !user}
                                    size="sm"
                                    className={`h-8 transition-all font-bold text-xs ${testResults?.failed === 0 ? 'bg-green-600 hover:bg-green-700 shadow-md' : 'bg-primary hover:bg-primary/90'}`}
                                >
                                    {isRunning ? (
                                        <>
                                            <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                                            Submitting...
                                        </>
                                    ) : testResults?.failed === 0 ? (
                                        <>
                                            <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
                                            Passed
                                        </>
                                    ) : (
                                        <>
                                            <Send className="h-3.5 w-3.5 mr-1.5" />
                                            {isCompleted ? 'Re-submit' : 'Submit'}
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                        <div className="border-b bg-background">
                            <Editor
                                height="450px"
                                defaultLanguage="javascript"
                                value={code}
                                onChange={(value) => setCode(value || '')}
                                theme={theme === 'dark' ? 'vs-dark' : 'light'}
                                options={{
                                    minimap: { enabled: false },
                                    fontSize: 14,
                                    lineNumbers: 'on',
                                    scrollBeyondLastLine: false,
                                    automaticLayout: true,
                                    padding: { top: 10, bottom: 10 },
                                    fontFamily: 'JetBrains Mono, Menlo, Monaco, monospace',
                                }}
                            />
                        </div>

                        {/* Tabbed Output/Results Area */}
                        <div className="h-[250px] overflow-y-auto bg-muted/20">
                            {!testResults && !output && (
                                <div className="h-full flex flex-col items-center justify-center text-muted-foreground text-sm space-y-2 opacity-50">
                                    <p>Ready to compile...</p>
                                    <p className="text-[10px]">Click Run to check your logic or Submit to run tests.</p>
                                </div>
                            )}

                            {output && (
                                <div className="p-4 space-y-2">
                                    <h4 className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                                        Console Output
                                    </h4>
                                    <pre className="bg-black/10 dark:bg-black/40 p-3 rounded text-xs font-mono whitespace-pre-wrap border border-black/5">
                                        {output}
                                    </pre>
                                </div>
                            )}

                            {testResults && (
                                <div className="p-4 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-xs font-bold uppercase text-muted-foreground">Test Results</h4>
                                        <Badge className={testResults.failed === 0 ? 'bg-green-500' : 'bg-red-500'}>
                                            {testResults.passed} / {testResults.passed + testResults.failed} Passed
                                        </Badge>
                                    </div>
                                    <div className="grid gap-2">
                                        {testResults.results.map((result: any, index: number) => (
                                            <div
                                                key={index}
                                                className={`p-3 rounded-lg border-l-4 text-xs ${result.passed
                                                    ? 'bg-green-500/5 border-green-500'
                                                    : 'bg-red-500/5 border-red-500'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-2 font-bold mb-1">
                                                    {result.passed ? (
                                                        <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                                                    ) : (
                                                        <XCircle className="h-3.5 w-3.5 text-red-500" />
                                                    )}
                                                    Case {result.testCase}
                                                </div>
                                                {!result.passed && (
                                                    <div className="ml-5 space-y-1 opacity-80">
                                                        <p>Expected: <code className="bg-black/5 px-1 rounded">{result.expectedOutput}</code></p>
                                                        <p>Actual: <code className="bg-black/5 px-1 rounded">{result.actualOutput}</code></p>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
