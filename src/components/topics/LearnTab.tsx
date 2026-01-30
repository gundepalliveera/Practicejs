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
    const { topicProgress, updateTopicProgress } = useAuthStore()
    const progress = topicProgress.find(p => p.topic_id === topicId)
    const isCompleted = progress?.learn_completed || false

    const handleComplete = async () => {
        try {
            await updateTopicProgress(topicId, { learn_completed: true })
            toast.success('Section marked as complete!')
        } catch (error) {
            toast.error('Failed to update progress')
        }
    }

    return (
        <div className="space-y-6">
            {/* Definition */}
            <div>
                <h3 className="text-lg font-semibold mb-2">Definition</h3>
                <p className="text-muted-foreground leading-relaxed">{content.definition}</p>
            </div>

            {/* Syntax */}
            <div>
                <h3 className="text-lg font-semibold mb-2">Syntax</h3>
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto border border-border">
                    <code className="text-sm font-mono">{content.syntax}</code>
                </pre>
            </div>

            {/* Key Points */}
            <div>
                <h3 className="text-lg font-semibold mb-2">Key Points</h3>
                <ul className="space-y-2">
                    {content.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            <span className="text-muted-foreground">{point}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Mark Complete Button */}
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
    )
}
