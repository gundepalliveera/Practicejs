import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { InterviewQA } from '@/types'
import { useAuthStore } from '@/store/authStore'
import { Check, Trophy } from 'lucide-react'

interface InterviewTabProps {
    questions: InterviewQA[]
    topicId: number
}

export default function InterviewTab({ questions, topicId }: InterviewTabProps) {
    const { topicProgress, updateTopicProgress, updateStreak } = useAuthStore()
    const progress = topicProgress.find(p => p.topic_id === topicId)
    const isCompleted = progress?.interview_completed || false

    const handleComplete = async () => {
        await updateTopicProgress(topicId, { interview_completed: true })
        await updateStreak()
    }

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                {questions.map((qa, index) => (
                    <Card key={index} className="border-l-4 border-l-primary/30">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base leading-snug">
                                <span className="text-primary mr-2 font-black">Q.</span>
                                {qa.question}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-muted/30 p-4 rounded-lg border border-border/50">
                                <p className="text-muted-foreground leading-relaxed text-sm">
                                    <span className="font-bold text-foreground block mb-1">Standard Answer:</span>
                                    {qa.answer}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="pt-4 border-t">
                <Button
                    variant={isCompleted ? "outline" : "default"}
                    className="w-full gap-2 py-6 text-base font-bold"
                    onClick={handleComplete}
                    disabled={isCompleted}
                >
                    {isCompleted ? (
                        <>
                            <Check className="h-5 w-5" />
                            Interview Mastered
                        </>
                    ) : (
                        <>
                            <Trophy className="h-5 w-5" />
                            I've Mastered these Questions
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}
