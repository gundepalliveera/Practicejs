import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { QuizQuestion } from '@/types'
import { CheckCircle2, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/store/authStore'
import { db } from '@/lib/supabase'

interface QuizTabProps {
    questions: QuizQuestion[]
    topicId: number
}

export default function QuizTab({ questions, topicId }: QuizTabProps) {
    const { user, topicProgress, updateTopicProgress, updateStreak } = useAuthStore()
    const progress = topicProgress.find(p => p.topic_id === topicId)
    const isCompleted = progress?.quiz_completed || false
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({})
    const [showResults, setShowResults] = useState(false)
    const [score, setScore] = useState(0)
    const [saving, setSaving] = useState(false)

    const handleSelectAnswer = (questionId: string, answer: string) => {
        setSelectedAnswers((prev) => ({ ...prev, [questionId]: answer }))
    }

    const handleSubmit = async () => {
        if (!user) return

        // If already completed and just reviewing, skip the DB save but show results
        if (isCompleted && Object.keys(selectedAnswers).length === 0) {
            setShowResults(true)
            return
        }

        setSaving(true)
        let correctCount = 0
        questions.forEach((q) => {
            if (selectedAnswers[q.id] === q.correctAnswer) {
                correctCount++
            }
        })
        setScore(correctCount)
        setShowResults(true)

        const percentage = Math.round((correctCount / questions.length) * 100)

        try {
            await db.saveQuizAttempt(user.id, topicId, correctCount, questions.length, selectedAnswers)
            if (percentage >= 70) {
                await updateTopicProgress(topicId, { quiz_completed: true })
                toast.success(`Great job! You passed with ${percentage}%`)
            } else {
                toast.error(`You scored ${percentage}%. Try again to pass (need 70%)!`)
            }
            await updateStreak()
        } catch (error) {
            console.error('Failed to save results:', error)
        } finally {
            setSaving(false)
        }
    }

    const handleReset = () => {
        setCurrentQuestion(0)
        setSelectedAnswers({})
        setShowResults(false)
        setScore(0)
    }

    if (showResults) {
        return (
            <div className="space-y-6">
                <Card className="border-2 border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-center">Quiz Results</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-center space-y-4">
                            <div className="text-5xl font-extrabold text-primary">
                                {score}/{questions.length}
                            </div>
                            <div className="space-y-1">
                                <p className="text-xl font-medium">
                                    {Math.round((score / questions.length) * 100)}% Correct
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {score / questions.length >= 0.7
                                        ? "Congratulations! You've mastered this section."
                                        : "Almost there! Keep practicing to improve your score."}
                                </p>
                            </div>
                            <div className="flex gap-3 justify-center pt-4">
                                <Button onClick={handleReset} variant="outline">Try Again</Button>
                                <Button
                                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                                    onClick={() => {
                                        // Scroll to review section
                                        document.getElementById('quiz-review')?.scrollIntoView({ behavior: 'smooth' })
                                    }}
                                >
                                    Review All Answers
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Review */}
                <div id="quiz-review" className="space-y-4 scroll-mt-6">
                    <h3 className="text-lg font-bold px-1">Detailed Review</h3>
                    {questions.map((question, index) => {
                        const userAnswer = selectedAnswers[question.id]
                        const isCorrect = userAnswer === question.correctAnswer

                        return (
                            <Card key={question.id} className={`border-l-4 ${isCorrect ? 'border-l-green-500' : 'border-l-red-500'}`}>
                                <CardHeader className="py-4">
                                    <div className="flex items-start justify-between gap-4">
                                        <CardTitle className="text-base font-semibold">
                                            {index + 1}. {question.question}
                                        </CardTitle>
                                        {isCorrect ? (
                                            <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                                        ) : (
                                            <XCircle className="h-5 w-5 text-red-500 shrink-0" />
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-3 py-0 pb-4">
                                    <div className="grid gap-2 text-sm">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-muted-foreground w-20">Your Answer:</span>
                                            <span className={isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                                                {userAnswer || 'Not answered'}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-muted-foreground w-20 uppercase text-[10px]">Answer:</span>
                                            <span className="text-green-600 font-bold">{question.correctAnswer}</span>
                                        </div>
                                    </div>
                                    <div className="mt-2 bg-muted/50 p-3 rounded-md border border-border/50">
                                        <p className="text-xs italic text-muted-foreground">
                                            <span className="font-bold not-italic mr-1">Why?</span>
                                            {question.explanation}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            </div>
        )
    }

    const question = questions[currentQuestion]

    return (
        <div className="space-y-6">
            {/* Progress */}
            <div className="flex items-center justify-between bg-muted/30 p-2 px-4 rounded-full border border-border/50">
                <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Question {currentQuestion + 1} of {questions.length}
                    </span>
                    {isCompleted && (
                        <div className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                            <CheckCircle2 className="h-3 w-3" />
                            Quiz Solved
                        </div>
                    )}
                </div>
                <Badge variant="secondary" className="text-[10px] uppercase">{question.type}</Badge>
            </div>

            {/* Question Card */}
            <Card className="border-2 border-border/50 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-xl leading-snug">{question.question}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {question.type === 'multiple-choice' && question.options ? (
                        <div className="grid gap-3">
                            {question.options.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => handleSelectAnswer(question.id, option)}
                                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${selectedAnswers[question.id] === option
                                        ? 'border-primary bg-primary/5 text-primary shadow-sm'
                                        : 'border-border hover:border-primary/30 hover:bg-accent'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${selectedAnswers[question.id] === option ? 'border-primary' : 'border-muted-foreground/30'
                                            }`}>
                                            {selectedAnswers[question.id] === option && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
                                        </div>
                                        <span className="font-medium">{option}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <input
                                type="text"
                                placeholder="Type your answer here..."
                                value={selectedAnswers[question.id] || ''}
                                onChange={(e) => handleSelectAnswer(question.id, e.target.value)}
                                className="w-full p-4 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-mono"
                            />
                            <p className="text-[10px] text-muted-foreground px-1 italic">Note: Answers are case-sensitive where applicable.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between items-center pt-2">
                <Button
                    variant="ghost"
                    onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
                    disabled={currentQuestion === 0}
                    className="font-bold"
                >
                    Previous
                </Button>

                <div className="flex gap-2">
                    <div className="flex gap-1">
                        {questions.map((_, i) => (
                            <div
                                key={i}
                                className={`h-1.5 w-1.5 rounded-full transition-all ${i === currentQuestion ? 'bg-primary w-4' : 'bg-muted-foreground/20'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {currentQuestion < questions.length - 1 ? (
                    <Button
                        onClick={() => setCurrentQuestion((prev) => prev + 1)}
                        className="min-w-[100px] font-bold"
                        disabled={!selectedAnswers[question.id]}
                    >
                        Next
                    </Button>
                ) : (
                    <Button
                        onClick={handleSubmit}
                        className={`min-w-[120px] font-bold ${isCompleted ? 'bg-green-600 hover:bg-green-700 shadow-md' : 'bg-primary hover:bg-primary/90'}`}
                        disabled={(!selectedAnswers[question.id] && !isCompleted) || saving}
                    >
                        {saving ? 'Saving...' : (isCompleted ? (
                            <div className="flex items-center gap-1.5">
                                <CheckCircle2 className="h-4 w-4" />
                                Review Results
                            </div>
                        ) : 'Finish Quiz')}
                    </Button>
                )}
            </div>
        </div>
    )
}
