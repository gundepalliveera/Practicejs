import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { CodeChallenge } from '@/types'
import { Play, Send, CheckCircle2, XCircle } from 'lucide-react'
import { runTestCasesLocally } from '@/lib/judge0'
import { useThemeStore } from '@/store/themeStore'
import { useAuthStore } from '@/store/authStore'
import { db } from '@/lib/supabase'
import toast from 'react-hot-toast'

interface ChallengeTabProps {
    challenge: CodeChallenge
    topicId: number
}

export default function ChallengeTab({ challenge, topicId }: ChallengeTabProps) {
    const theme = useThemeStore((state) => state.theme)
    const { user, updateTopicProgress, updateStreak } = useAuthStore()
    const [code, setCode] = useState(challenge.starterCode)
    const [output, setOutput] = useState('')
    const [testResults, setTestResults] = useState<any>(null)
    const [isRunning, setIsRunning] = useState(false)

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

            // Using Function constructor instead of eval for slightly better safety
            new Function(code)()

            console.log = originalLog
            setOutput(logs.join('\n') || 'No output (Check console logs or return value)')
            toast.success('Code executed successfully')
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
            const results = await runTestCasesLocally(code, challenge.testCases)
            setTestResults(results)

            const passedAll = results.failed === 0

            // Save submission to DB
            await db.saveCodeSubmission(user.id, topicId, code, results.results, passedAll)

            if (passedAll) {
                toast.success('All test cases passed! 🎉')
                await updateTopicProgress(topicId, { challenge_completed: true })
            } else {
                toast.error(`${results.failed} test case(s) failed. Keep debugging!`)
            }

            // Update streak on any submission attempt
            await updateStreak()
        } catch (error: any) {
            console.error('Submission failed:', error)
            toast.error('Failed to run test cases')
        } finally {
            setIsRunning(false)
        }
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Side: Description & Examples */}
                <div className="space-y-6">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <span className="p-2 bg-primary/10 rounded-lg">🚀</span>
                                {challenge.title}
                            </CardTitle>
                            <CardDescription className="text-sm leading-relaxed">
                                {challenge.description}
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
                                    {challenge.testCases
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

                            {/* Hints */}
                            {challenge.hints && challenge.hints.length > 0 && (
                                <div className="pt-4 border-t">
                                    <details className="group">
                                        <summary className="cursor-pointer font-bold text-sm text-primary flex items-center gap-2">
                                            <span className="group-open:rotate-90 transition-transform">▶</span>
                                            Need a hint?
                                        </summary>
                                        <div className="mt-3 space-y-2 bg-yellow-500/5 p-3 rounded-lg border border-yellow-500/20">
                                            {challenge.hints.map((hint, index) => (
                                                <p key={index} className="text-sm text-muted-foreground/90 italic">
                                                    • {hint}
                                                </p>
                                            ))}
                                        </div>
                                    </details>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Side: Editor & Output */}
                <div className="space-y-6">
                    <Card className="overflow-hidden border-2 border-primary/10">
                        <div className="bg-muted/50 p-2 flex items-center justify-between border-b px-4">
                            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">JavaScript</span>
                            <div className="flex gap-2">
                                <Button
                                    onClick={handleRun}
                                    disabled={isRunning}
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 hover:bg-primary/10 hover:text-primary"
                                >
                                    <Play className="h-3.5 w-3.5 mr-1.5" />
                                    Run
                                </Button>
                                <Button
                                    onClick={handleSubmit}
                                    disabled={isRunning}
                                    size="sm"
                                    className="h-8 bg-primary hover:bg-primary/90"
                                >
                                    <Send className="h-3.5 w-3.5 mr-1.5" />
                                    Submit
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
