import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { topicsData } from '@/data/topics'
import { getDifficultyColor } from '@/lib/utils'
import LearnTab from '@/components/topics/LearnTab'
import ExamplesTab from '@/components/topics/ExamplesTab'
import QuizTab from '@/components/topics/QuizTab'
import ChallengeTab from '@/components/topics/ChallengeTab'
import InterviewTab from '@/components/topics/InterviewTab'

export default function TopicDetailPage() {
    const { slug } = useParams<{ slug: string }>()
    const [activeTab, setActiveTab] = useState('learn')

    const topicContent = topicsData.find((t) => t.topic.slug === slug)

    if (!topicContent) {
        return (
            <div className="flex items-center justify-center h-96">
                <p className="text-muted-foreground">Topic not found</p>
            </div>
        )
    }

    const { topic, learn, examples, quiz, challenge, interviewQA } = topicContent

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">{topic.title}</h1>
                        <p className="text-muted-foreground mt-2">{topic.description}</p>
                    </div>
                    <div className="flex gap-2">
                        <Badge className={getDifficultyColor(topic.difficulty)}>
                            {topic.difficulty}
                        </Badge>
                        <Badge variant="outline">{topic.category}</Badge>
                    </div>
                </div>
            </motion.div>

            {/* Tabs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <Card className="p-6">
                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                        <TabsList className="grid w-full grid-cols-5">
                            <TabsTrigger value="learn">Learn</TabsTrigger>
                            <TabsTrigger value="examples">Examples</TabsTrigger>
                            <TabsTrigger value="quiz">Quiz</TabsTrigger>
                            <TabsTrigger value="challenge">Challenge</TabsTrigger>
                            <TabsTrigger value="interview">Interview Q&A</TabsTrigger>
                        </TabsList>

                        <TabsContent value="learn" className="mt-6">
                            <LearnTab content={learn} topicId={topic.id} />
                        </TabsContent>

                        <TabsContent value="examples" className="mt-6">
                            <ExamplesTab examples={examples} topicId={topic.id} />
                        </TabsContent>

                        <TabsContent value="quiz" className="mt-6">
                            <QuizTab questions={quiz} topicId={topic.id} />
                        </TabsContent>

                        <TabsContent value="challenge" className="mt-6">
                            <ChallengeTab challenge={challenge} topicId={topic.id} />
                        </TabsContent>

                        <TabsContent value="interview" className="mt-6">
                            <InterviewTab questions={interviewQA} topicId={topic.id} />
                        </TabsContent>
                    </Tabs>
                </Card>
            </motion.div>
        </div>
    )
}
