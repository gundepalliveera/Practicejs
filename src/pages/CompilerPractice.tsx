import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import toast from 'react-hot-toast'

export default function CompilerPractice() {
    const theme = useThemeStore((state) => state.theme)
    const [code, setCode] = useState(`// Write your JavaScript code here
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet("World"));`)
    const [output, setOutput] = useState('')

    const handleRun = () => {
        setOutput('')

        try {
            const logs: string[] = []
            const originalLog = console.log
            const originalError = console.error

            console.log = (...args: any[]) => {
                logs.push(args.map(arg => {
                    if (typeof arg === 'object') return JSON.stringify(arg, null, 2)
                    return String(arg)
                }).join(' '))
            }
            console.error = (...args: any[]) => {
                logs.push('Error: ' + args.map(arg => {
                    if (typeof arg === 'object') return JSON.stringify(arg, null, 2)
                    return String(arg)
                }).join(' '))
            }

            new Function(code)()

            console.log = originalLog
            console.error = originalError

            setOutput(logs.join('\n\n') || 'Executed successfully (no output)')
            toast.success('Code executed successfully')
        } catch (error: any) {
            setOutput(`Error: ${error.message}`)
            toast.error('Execution failed')
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Compiler Practice</h1>
                <p className="text-muted-foreground mt-2">
                    Write and execute JavaScript code in real-time
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Editor */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Code Editor</CardTitle>
                            <Button onClick={handleRun} size="sm">
                                <Play className="h-4 w-4 mr-2" />
                                Run Code
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="border rounded-lg overflow-hidden">
                            <Editor
                                height="500px"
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
                                }}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Output */}
                <Card>
                    <CardHeader>
                        <CardTitle>Output</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="bg-muted p-4 rounded-lg min-h-[500px] overflow-auto text-sm font-mono">
                            {output || 'Run your code to see output here...'}
                        </pre>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
