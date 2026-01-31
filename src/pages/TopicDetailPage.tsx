import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { topicsData } from '@/data/topics'
import { useAuthStore } from '@/store/authStore'
import { getDifficultyColor } from '@/lib/utils'
import LearnTab from '@/components/topics/LearnTab'
import ExamplesTab from '@/components/topics/ExamplesTab'
import QuizTab from '@/components/topics/QuizTab'
import ChallengeTab from '@/components/topics/ChallengeTab'
import InterviewTab from '@/components/topics/InterviewTab'

export default function TopicDetailPage() {
    const { slug } = useParams<{ slug: string }>()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('learn')
    const { topicProgress } = useAuthStore()

    const topicContent = topicsData.find((t) => t.topic.slug === slug)

    if (!topicContent) {
        return (
            <div className="flex items-center justify-center h-96">
                <p className="text-muted-foreground">Topic not found</p>
            </div>
        )
    }

    const { topic, learn, examples, quiz, challenges, challenge, interviewQA } = topicContent
    const progress = topicProgress.find(p => p.topic_id === topic.id)



    return (
        <div className="space-y-6">
            <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/topics')}
                className="gap-2 text-muted-foreground hover:text-foreground -ml-2"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Roadmap
            </Button>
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
                            <TabsTrigger value="learn" className="relative">
                                Learn
                                {progress?.learn_completed && <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />}
                            </TabsTrigger>
                            <TabsTrigger value="examples" className="relative">
                                Examples
                                {progress?.examples_completed && <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />}
                            </TabsTrigger>
                            <TabsTrigger value="quiz" className="relative">
                                Quiz
                                {progress?.quiz_completed && <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />}
                            </TabsTrigger>
                            <TabsTrigger value="challenge" className="relative">
                                Challenge
                                {progress?.challenge_completed && <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />}
                            </TabsTrigger>
                            <TabsTrigger value="interview" className="relative">
                                Interview Q&A
                                {progress?.interview_completed && <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />}
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="learn" className="mt-6">
                            <LearnTab key={`learn-${topic.id}`} content={learn} topicId={topic.id} />
                        </TabsContent>

                        <TabsContent value="examples" className="mt-6">
                            <ExamplesTab key={`examples-${topic.id}`} examples={examples} topicId={topic.id} />
                        </TabsContent>

                        <TabsContent value="quiz" className="mt-6">
                            <QuizTab key={`quiz-${topic.id}`} questions={quiz} topicId={topic.id} />
                        </TabsContent>

                        <TabsContent value="challenge" className="mt-6">
                            <ChallengeTab key={`challenge-${topic.id}`} challenges={challenges} challenge={challenge} topicId={topic.id} />
                        </TabsContent>

                        <TabsContent value="interview" className="mt-6">
                            <InterviewTab key={`interview-${topic.id}`} questions={interviewQA} topicId={topic.id} />
                        </TabsContent>
                    </Tabs>
                </Card>
            </motion.div>
        </div>
    )
}
