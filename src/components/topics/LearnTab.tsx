import { Button } from '@/components/ui/button'
import type { LearnContent } from '@/types'
import { useAuthStore } from '@/store/authStore'
import { Check } from 'lucide-react'
import toast from 'react-hot-toast'

interface LearnTabProps {
    content: LearnContent
    topicId: number
}

export default function LearnTab({ content, topicId }: LearnTabProps) {
    const { topicProgress, updateTopicProgress, updateStreak } = useAuthStore()
    const progress = topicProgress.find(p => p.topic_id === topicId)
    const isCompleted = progress?.learn_completed || false

    const handleComplete = async () => {
        try {
            await updateTopicProgress(topicId, { learn_completed: true })
            await updateStreak()
            toast.success('Section marked as complete!')
        } catch (error) {
            toast.error('Failed to update progress')
        }
    }

    return (
        <div className="space-y-8">
            {/* Sub Topics (Detailed Breakdown) */}
            {content.subTopics?.map((subTopic, index) => (
                <div key={index} className="border-t border-border pt-6">
                    <h3 className="text-xl font-bold mb-4 text-foreground">{subTopic.title}</h3>

                    <div className="space-y-4">
                        <div className="bg-secondary/20 p-4 rounded-md border border-secondary/30">
                            <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                                Interviewer Definition
                            </h4>
                            <p className="text-foreground/90 leading-relaxed font-medium">
                                {subTopic.definition}
                            </p>
                        </div>

                        {subTopic.syntax && (
                            <div>
                                <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                                    Syntax & Usage
                                </h4>
                                <pre className="bg-muted p-4 rounded-lg overflow-x-auto border border-border">
                                    <code className="text-sm font-mono">{subTopic.syntax}</code>
                                </pre>
                            </div>
                        )}
                    </div>
                </div>
            ))}

            {/* Main Overview */}
            <div className="space-y-6 border-t border-border pt-6">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Overview</h3>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {content.definition}
                    </p>
                </div>

                {content.syntax && (
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Basic Syntax</h3>
                        <pre className="bg-muted p-4 rounded-lg overflow-x-auto border border-border">
                            <code className="text-sm font-mono">{content.syntax}</code>
                        </pre>
                    </div>
                )}
            </div>

            {/* Key Points */}
            <div className="border-t border-border pt-6">
                <h3 className="text-lg font-semibold mb-4">Key Takeaways</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                    {content.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start gap-2 bg-muted/50 p-3 rounded-md">
                            <span className="text-primary mt-1">•</span>
                            <span className="text-sm text-muted-foreground">{point}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Mark Complete Button */}
            <div className="pt-4">
                <Button
                    className="w-full flex items-center justify-center gap-2"
                    onClick={handleComplete}
                    variant={isCompleted ? "outline" : "default"}
                    disabled={isCompleted}
                >
                    {isCompleted ? (
                        <>
                            <Check className="h-4 w-4" />
                            Completed
                        </>
                    ) : (
                        'Mark as Complete'
                    )}
                </Button>
            </div>
        </div>
    )
}
