import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Code, Trophy, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useAuthStore } from '@/store/authStore'
import { topicsData } from '@/data/topics'

export default function Home() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const { topicProgress, streak } = useAuthStore()

    const completedTopics = topicProgress.filter(p => p.overall_completed).length
    const totalTopics = topicsData.length
    const challengesSolved = topicProgress.filter(p => p.challenge_completed).length
    const quizzesPassed = topicProgress.filter(p => p.quiz_completed).length
    const overallCompletion = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0

    const stats = [
        { label: 'Topics Completed', value: `${completedTopics}/${totalTopics}`, icon: BookOpen, color: 'text-blue-500' },
        { label: 'Challenges Solved', value: challengesSolved.toString(), icon: Code, color: 'text-green-500' },
        { label: 'Quizzes Passed', value: quizzesPassed.toString(), icon: Trophy, color: 'text-yellow-500' },
        { label: 'Current Streak', value: `${streak?.current_streak || 0} days`, icon: TrendingUp, color: 'text-orange-500' },
    ]

    return (
        <div className="space-y-6">
            {/* Welcome Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-heading">Welcome to the <span className="text-primary italic">JavaScript Workspace.</span> 🚀</h1>
                    <p className="text-muted-foreground mt-2 font-medium font-sans">
                        {user ? 'Continue your journey to master JavaScript concepts.' : 'Sign in to unlock the roadmap and start your JavaScript mastery journey.'}
                    </p>
                </div>
                {!user && (
                    <Button onClick={() => navigate('/login')} variant="outline" className="font-bold uppercase tracking-wider border-primary text-primary hover:bg-primary hover:text-primary-foreground font-sans">
                        Join to Unlock All Content
                    </Button>
                )}
            </motion.div>

            {/* Stats Grid */}
            <div className={`grid gap-4 md:grid-cols-2 lg:grid-cols-4 ${!useAuthStore.getState().user ? 'opacity-50 grayscale pointer-events-none' : ''}`}>
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="hover:shadow-md transition-shadow">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-sans">
                                        {stat.label}
                                    </CardTitle>
                                    <Icon className={`h-4 w-4 ${stat.color}`} />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold font-heading">{stat.value}</div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )
                })}
            </div>

            {/* Progress Section / Guest Info */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                {useAuthStore.getState().user ? (
                    <Card className="bg-gradient-to-br from-card to-secondary/10 border-none shadow-md">
                        <CardHeader>
                            <CardTitle className="tracking-tight font-bold font-heading">Your Learning Progress</CardTitle>
                            <CardDescription className="font-medium font-sans">
                                Complete topics to unlock new levels and challenges
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 font-sans">
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="font-bold uppercase tracking-wider text-[10px] text-muted-foreground">Overall Completion</span>
                                    <span className="font-bold text-primary">{overallCompletion}%</span>
                                </div>
                                <Progress value={overallCompletion} className="h-2" />
                            </div>
                            <Button onClick={() => navigate('/topics')} className="w-full font-bold uppercase tracking-wider rounded-xl">
                                {overallCompletion === 0 ? 'Start Learning' : 'Continue Journey'}
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="border-dashed border-2 bg-muted/20">
                        <CardHeader className="text-center">
                            <CardTitle className="tracking-tight font-bold font-heading">Ready to Level Up?</CardTitle>
                            <CardDescription className="font-medium font-sans">
                                Create an account to track your progress, solve quizzes, and save your solutions.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex justify-center pb-8">
                            <Button onClick={() => navigate('/login')} size="lg" className="font-bold uppercase tracking-wider px-8 rounded-xl font-sans">
                                Get Started for Free
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </motion.div>

            {/* Quick Actions */}
            <div className="grid gap-4 md:grid-cols-3">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    <Card className="group cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-primary" onClick={() => navigate('/topics')}>
                        <CardHeader>
                            <BookOpen className="h-8 w-8 text-primary mb-2 group-hover:scale-110 transition-transform" />
                            <CardTitle>Browse Topics</CardTitle>
                            <CardDescription>
                                Explore JavaScript concepts from basics to advanced
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <Card className="group cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-green-500" onClick={() => navigate('/compiler')}>
                        <CardHeader>
                            <Code className="h-8 w-8 text-green-500 mb-2 group-hover:scale-110 transition-transform" />
                            <CardTitle>Practice Coding</CardTitle>
                            <CardDescription>
                                Solve challenges in our built-in code editor
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                >
                    <Card className="group cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-yellow-500" onClick={() => navigate('/youtube')}>
                        <CardHeader>
                            <Trophy className="h-8 w-8 text-yellow-500 mb-2 group-hover:scale-110 transition-transform" />
                            <CardTitle>Watch Videos</CardTitle>
                            <CardDescription>
                                Curated YouTube tutorials for every topic
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}
