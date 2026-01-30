import { motion } from 'framer-motion'
import { Lock, CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { topicsData } from '@/data/topics'
import { getDifficultyColor } from '@/lib/utils'
import { useAuthStore } from '@/store/authStore'

export default function Topics() {
    const navigate = useNavigate()
    const { topicProgress, user } = useAuthStore()

    // Helper to check if a specific topic is fully completed
    const isCompleted = (topicId: number) => {
        const progress = topicProgress.find((p) => p.topic_id === topicId)
        return progress?.overall_completed || false
    }

    // Group topics by level
    const topicsByLevel = topicsData.reduce((acc, topicContent) => {
        const level = topicContent.topic.level || 1
        if (!acc[level]) {
            acc[level] = []
        }
        acc[level].push(topicContent)
        return acc
    }, {} as Record<number, typeof topicsData>)

    const levels = Object.keys(topicsByLevel).map(Number).sort((a, b) => a - b)

    // Level metadata
    const levelInfo: Record<number, string> = {
        1: 'JS Fundamentals (Basics)',
        2: 'Arrays & Strings (Most Important)',
        3: 'Objects & OOP',
        4: 'Advanced Functions (Interview Core)',
        5: 'DOM & Browser (Real Projects)',
        6: 'Async JavaScript (Super Important)',
        7: 'ES6+ Modern JavaScript',
        8: 'Interview Problem Solving + Patterns',
        9: 'JavaScript + System/Real World'
    }

    return (
        <div className="space-y-12">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-3xl font-bold">JavaScript Roadmap</h1>
                <p className="text-muted-foreground mt-2">
                    Follow this curated path to master JavaScript from basics to advanced interview concepts.
                </p>
            </motion.div>

            {/* Levels */}
            {levels.map((level) => (
                <div key={level} className="space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                            {level}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Level {level}</h2>
                            <p className="text-sm text-muted-foreground">{levelInfo[level]}</p>
                        </div>
                        <div className="h-px flex-1 bg-border" />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {topicsByLevel[level].map((topicContent, topicIndex) => {
                            const { topic } = topicContent

                            // A topic is unlocked if:
                            // 1. User is logged in AND:
                            //    a. It has no prerequisite
                            //    b. Its prerequisite is completed
                            const isUnlocked = !!user && (!topic.prerequisite_topic_id || isCompleted(topic.prerequisite_topic_id))

                            // Find progress for this specific topic
                            const progress = topicProgress.find(p => p.topic_id === topic.id)

                            // Calculate percentage based on 5 parts (Learn, Examples, Quiz, Challenge, Interview)
                            let completionPercentage = 0;
                            if (progress) {
                                let parts = 0;
                                if (progress.learn_completed) parts += 20;
                                if (progress.examples_completed) parts += 20;
                                if (progress.quiz_completed) parts += 20;
                                if (progress.challenge_completed) parts += 20;
                                if (progress.interview_completed) parts += 20;
                                completionPercentage = parts;

                                // Cap at 100 if overall is set
                                if (progress.overall_completed) completionPercentage = 100;
                            }

                            return (
                                <motion.div
                                    key={topic.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: topicIndex * 0.1 }}
                                >
                                    <Card
                                        className={`relative overflow-hidden transition-all h-full flex flex-col ${isUnlocked
                                            ? 'cursor-pointer hover:shadow-lg hover:border-primary/50'
                                            : 'opacity-60 bg-muted/30'
                                            }`}
                                        onClick={() => isUnlocked && navigate(`/topics/${topic.slug}`)}
                                    >
                                        {/* Lock Icon */}
                                        {!isUnlocked && (
                                            <div className="absolute top-4 right-4 z-10">
                                                <Lock className="h-4 w-4 text-muted-foreground" />
                                            </div>
                                        )}

                                        <CardHeader>
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <CardTitle className="text-lg flex items-center gap-2">
                                                        {topic.title}
                                                        {isCompleted(topic.id) && (
                                                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                                                        )}
                                                    </CardTitle>
                                                    <CardDescription className="mt-2 line-clamp-2">
                                                        {topic.description}
                                                    </CardDescription>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 mt-3">
                                                <Badge className={getDifficultyColor(topic.difficulty)}>
                                                    {topic.difficulty}
                                                </Badge>
                                                <Badge variant="secondary" className="text-[10px] uppercase font-bold tracking-wider">
                                                    {topic.category}
                                                </Badge>
                                            </div>
                                        </CardHeader>

                                        <div className="mt-auto">
                                            <CardContent className="pt-0">
                                                <div className="space-y-2">
                                                    <div className="flex justify-between text-xs">
                                                        <span className="text-muted-foreground uppercase tracking-tight font-medium">Progress</span>
                                                        <span className="font-bold">
                                                            {completionPercentage}%
                                                        </span>
                                                    </div>
                                                    <Progress value={completionPercentage} className="h-1.5" />
                                                </div>

                                                <Button
                                                    className="w-full mt-4"
                                                    disabled={!isUnlocked}
                                                    variant={isUnlocked ? 'default' : 'outline'}
                                                    size="sm"
                                                >
                                                    {!isUnlocked
                                                        ? 'Locked'
                                                        : completionPercentage === 0
                                                            ? 'Start Learning'
                                                            : completionPercentage === 100
                                                                ? 'Review'
                                                                : 'Continue'}
                                                </Button>
                                            </CardContent>
                                        </div>
                                    </Card>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            ))}
        </div>
    )
}
