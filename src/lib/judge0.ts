import type { Judge0Result, TestCase } from '@/types'

const JUDGE0_API_KEY = import.meta.env.VITE_JUDGE0_API_KEY || ''
const JUDGE0_API_HOST = import.meta.env.VITE_JUDGE0_API_HOST || 'https://judge0-ce.p.rapidapi.com'

// JavaScript language ID for Judge0
const JAVASCRIPT_LANGUAGE_ID = 63

export async function executeCode(code: string, stdin?: string): Promise<Judge0Result> {
    // Fallback if no API key is provided
    if (!JUDGE0_API_KEY || JUDGE0_API_KEY === 'your_judge0_api_key') {
        const localResult = executeJavaScriptLocally(code, stdin);
        return {
            stdout: localResult.output,
            stderr: localResult.error || null,
            compile_output: null,
            message: null,
            status: { id: localResult.error ? 11 : 3, description: localResult.error ? 'Runtime Error' : 'Accepted' },
            time: "0",
            memory: 0
        };
    }

    try {
        // Create submission
        const submissionResponse = await fetch(`${JUDGE0_API_HOST}/submissions?base64_encoded=false&wait=true`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-RapidAPI-Key': JUDGE0_API_KEY,
                'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
            },
            body: JSON.stringify({
                source_code: code,
                language_id: JAVASCRIPT_LANGUAGE_ID,
                stdin: stdin || '',
            }),
        })

        if (!submissionResponse.ok) {
            throw new Error('Failed to submit code')
        }

        const result = await submissionResponse.json()
        return result
    } catch (error) {
        console.error('Judge0 execution error:', error)
        // Final fallback on network failure
        const localResult = executeJavaScriptLocally(code, stdin);
        return {
            stdout: localResult.output,
            stderr: localResult.error || null,
            compile_output: null,
            message: null,
            status: { id: localResult.error ? 11 : 3, description: localResult.error ? 'Runtime Error' : 'Accepted' },
            time: "0",
            memory: 0
        };
    }
}

export async function runTestCases(code: string, testCases: TestCase[]): Promise<{
    passed: number
    failed: number
    results: Array<{
        testCase: number
        passed: boolean
        input: string
        expectedOutput: string
        actualOutput: string
        error?: string
    }>
}> {
    // If no API key, use local testing immediately to avoid overhead
    if (!JUDGE0_API_KEY || JUDGE0_API_KEY === 'your_judge0_api_key') {
        return runTestCasesLocally(code, testCases);
    }

    const results = []
    let passed = 0
    let failed = 0

    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i]
        try {
            const result = await executeCode(code, testCase.input)

            const actualOutput = (result.stdout || '').trim()
            const expectedOutput = testCase.expectedOutput.trim()
            const isPassed = actualOutput === expectedOutput && result.status.id === 3

            if (isPassed) {
                passed++
            } else {
                failed++
            }

            results.push({
                testCase: i + 1,
                passed: isPassed,
                input: testCase.input,
                expectedOutput: testCase.expectedOutput,
                actualOutput: actualOutput || result.stderr || result.compile_output || 'No output',
                error: result.stderr || result.compile_output || undefined,
            })
        } catch (error) {
            failed++
            results.push({
                testCase: i + 1,
                passed: false,
                input: testCase.input,
                expectedOutput: testCase.expectedOutput,
                actualOutput: '',
                error: error instanceof Error ? error.message : 'Unknown error',
            })
        }
    }

    return { passed, failed, results }
}

// Client-side JavaScript execution (fallback when Judge0 is not available)
export function executeJavaScriptLocally(code: string, input?: string): {
    output: string
    error?: string
} {
    try {
        // Capture console.log output
        const logs: string[] = []
        const originalLog = console.log
        console.log = (...args: any[]) => {
            logs.push(args.map(arg => String(arg)).join(' '))
        }

        // Create a function from the code and execute it
        const func = new Function('input', `
      ${code}
      ${input ? `\nconst input = ${JSON.stringify(input)};` : ''}
    `)

        func(input)

        // Restore console.log
        console.log = originalLog

        return {
            output: logs.join('\n'),
        }
    } catch (error) {
        console.log = console.log
        return {
            output: '',
            error: error instanceof Error ? error.message : 'Unknown error',
        }
    }
}

export async function runTestCasesLocally(code: string, testCases: TestCase[]): Promise<{
    passed: number
    failed: number
    results: Array<{
        testCase: number
        passed: boolean
        input: string
        expectedOutput: string
        actualOutput: string
        error?: string
    }>
}> {
    const results = []
    let passed = 0
    let failed = 0

    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i]
        const result = executeJavaScriptLocally(code, testCase.input)

        const actualOutput = result.output.trim()
        const expectedOutput = testCase.expectedOutput.trim()
        const isPassed = actualOutput === expectedOutput && !result.error

        if (isPassed) {
            passed++
        } else {
            failed++
        }

        results.push({
            testCase: i + 1,
            passed: isPassed,
            input: testCase.input,
            expectedOutput: testCase.expectedOutput,
            actualOutput: actualOutput || 'No output',
            error: result.error,
        })
    }

    return { passed, failed, results }
}
