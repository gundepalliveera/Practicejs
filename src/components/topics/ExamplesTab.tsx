import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import type { CodeExample } from '@/types'
import { getDifficultyColor } from '@/lib/utils'
import { useAuthStore } from '@/store/authStore'
import { Check, BookOpen } from 'lucide-react'

interface ExamplesTabProps {
    examples: CodeExample[]
    topicId: number
}

export default function ExamplesTab({ examples, topicId }: ExamplesTabProps) {
    const { topicProgress, updateTopicProgress, updateStreak } = useAuthStore()
    const progress = topicProgress.find(p => p.topic_id === topicId)
    const isCompleted = progress?.examples_completed || false

    const easyExamples = examples.filter((e) => e.difficulty === 'Easy')
    const mediumExamples = examples.filter((e) => e.difficulty === 'Medium')
    const hardExamples = examples.filter((e) => e.difficulty === 'Hard')

    const handleComplete = async () => {
        await updateTopicProgress(topicId, { examples_completed: true })
        await updateStreak()
    }

    return (
        <div className="space-y-6">
            <Tabs defaultValue="easy" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="easy">Easy ({easyExamples.length})</TabsTrigger>
                    <TabsTrigger value="medium">Medium ({mediumExamples.length})</TabsTrigger>
                    <TabsTrigger value="hard">Hard ({hardExamples.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="easy" className="space-y-4 mt-6">
                    {easyExamples.map((example, index) => (
                        <ExampleCard key={index} example={example} />
                    ))}
                </TabsContent>

                <TabsContent value="medium" className="space-y-4 mt-6">
                    {mediumExamples.map((example, index) => (
                        <ExampleCard key={index} example={example} />
                    ))}
                </TabsContent>

                <TabsContent value="hard" className="space-y-4 mt-6">
                    {hardExamples.map((example, index) => (
                        <ExampleCard key={index} example={example} />
                    ))}
                </TabsContent>
            </Tabs>

            <div className="pt-4 border-t">
                <Button
                    variant={isCompleted ? "outline" : "default"}
                    className="w-full gap-2"
                    onClick={handleComplete}
                    disabled={isCompleted}
                >
                    {isCompleted ? (
                        <>
                            <Check className="h-4 w-4" />
                            Examples Reviewed
                        </>
                    ) : (
                        <>
                            <BookOpen className="h-4 w-4" />
                            Mark Examples as Studied
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}

function ExampleCard({ example }: { example: CodeExample }) {
    return (
        <Card className="overflow-hidden border-2 border-border/50 hover:border-primary/30 transition-colors">
            <CardHeader className="bg-muted/30">
                <div className="flex items-start justify-between">
                    <CardTitle className="text-base font-bold">{example.title}</CardTitle>
                    <Badge className={getDifficultyColor(example.difficulty)}>
                        {example.difficulty}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
                <div className="relative group">
                    <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto font-mono text-xs leading-relaxed">
                        <code>{example.code}</code>
                    </pre>
                </div>
                <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Deep Dive</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{example.explanation}</p>
                </div>
            </CardContent>
        </Card>
    )
}
