import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { useAuthStore } from '@/store/authStore'
import { isDemoMode } from '@/lib/supabase'
import { Award, Zap, Code, CheckCircle, Settings, LogOut, Edit2, X, Github, Twitter, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import toast from 'react-hot-toast'

export default function Profile() {
    const navigate = useNavigate()
    const { user, topicProgress, streak, signOut, updateProfile } = useAuthStore()
    const [isEditing, setIsEditing] = useState(false)
    const [editForm, setEditForm] = useState({
        full_name: user?.full_name || '',
        bio: user?.bio || ''
    })
    const [isSaving, setIsSaving] = useState(false)

    const completedTopics = topicProgress.filter(p => p.overall_completed).length
    const challengesSolved = topicProgress.filter(p => p.challenge_completed).length
    const quizzesPassed = topicProgress.filter(p => p.quiz_completed).length

    const handleSave = async () => {
        setIsSaving(true)
        const { error } = await updateProfile(editForm)
        if (error) {
            toast.error(error.message || 'Failed to update profile')
        } else {
            toast.success('Profile updated!')
            setIsEditing(false)
        }
        setIsSaving(false)
    }

    const handleSignOut = async () => {
        await signOut()
        toast.success('Signed out successfully')
    }

    return (
        <div className="space-y-8 max-w-6xl mx-auto pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8">
                <div className="flex items-center gap-6">
                    <div className="relative group">
                        <div className="h-24 w-24 md:h-32 md:w-32 rounded-3xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground text-4xl md:text-5xl font-black shadow-xl ring-4 ring-background">
                            {user?.full_name?.[0].toUpperCase() || user?.email?.[0].toUpperCase() || 'U'}
                        </div>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="absolute -bottom-2 -right-2 p-2 bg-background rounded-xl shadow-lg border border-border hover:bg-muted transition-colors"
                        >
                            <Edit2 className="h-4 w-4" />
                        </button>
                    </div>
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight italic uppercase">
                                {user?.full_name || user?.email?.split('@')[0] || 'Member'}
                            </h1>
                            <Badge className="bg-primary/10 text-primary font-bold">PRO</Badge>
                        </div>
                        <p className="text-muted-foreground mt-2 max-w-md line-clamp-2">
                            {user?.bio || "No bio yet. Tell the community about your JavaScript journey!"}
                        </p>
                        <div className="flex items-center gap-4 mt-4">
                            <Button variant="outline" size="sm" className="gap-2 h-8 text-xs font-bold" onClick={() => setIsEditing(true)}>
                                <Edit2 className="h-3 w-3" />
                                Edit Profile
                            </Button>
                            <div className="flex items-center gap-2">
                                <Github className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
                                <Twitter className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        onClick={async () => {
                            if (window.confirm('Are you sure? This will permanently erase your progress.')) {
                                if (isDemoMode) {
                                    localStorage.removeItem(`js_prep_progress_demo-user`);
                                    localStorage.removeItem(`js_prep_streak_demo-user`);
                                    window.location.reload();
                                }
                                toast.success('Progress reset successfully');
                            }
                        }}
                        className="gap-2 font-bold border-orange-500/20 text-orange-500 hover:bg-orange-500 hover:text-white transition-all"
                    >
                        <Zap className="h-4 w-4" />
                        Reset Progress
                    </Button>
                    <Button variant="outline" onClick={handleSignOut} className="gap-2 font-bold border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all">
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </Button>
                </div>
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="bg-muted/50 p-1">
                    <TabsTrigger value="overview" className="data-[state=active]:bg-background data-[state=active]:shadow-sm font-bold gap-2">
                        <Zap className="h-4 w-4" /> Overview
                    </TabsTrigger>
                    <TabsTrigger value="achievements" className="data-[state=active]:bg-background data-[state=active]:shadow-sm font-bold gap-2">
                        <Award className="h-4 w-4" /> Achievements
                    </TabsTrigger>
                    <TabsTrigger value="settings" className="data-[state=active]:bg-background data-[state=active]:shadow-sm font-bold gap-2">
                        <Settings className="h-4 w-4" /> Settings
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-8 mt-0">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <StatCard
                            icon={<CheckCircle className="h-6 w-6 text-blue-500" />}
                            label="Topics Mastered"
                            subLabel="of 35 total"
                            value={completedTopics}
                            color="bg-blue-500/10"
                        />
                        <StatCard
                            icon={<Code className="h-6 w-6 text-green-500" />}
                            label="Challenges Solved"
                            subLabel="Algorithmic logic"
                            value={challengesSolved}
                            color="bg-green-500/10"
                        />
                        <StatCard
                            icon={<Award className="h-6 w-6 text-yellow-500" />}
                            label="Quizzes Passed"
                            subLabel="Theory expertise"
                            value={quizzesPassed}
                            color="bg-yellow-500/10"
                        />
                        <StatCard
                            icon={<Zap className="h-6 w-6 text-orange-500" />}
                            label="Day Streak"
                            subLabel="Consecutive learning"
                            value={streak?.current_streak || 0}
                            color="bg-orange-500/10"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <Card className="lg:col-span-2">
                            <CardHeader>
                                <CardTitle>Activity Insights</CardTitle>
                                <CardDescription>Your learning consistency over time</CardDescription>
                            </CardHeader>
                            <CardContent className="h-[200px] flex items-center justify-center border-2 border-dashed rounded-xl m-6">
                                <p className="text-muted-foreground text-sm italic">Activity heatmap coming soon...</p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Next Milestones</CardTitle>
                                <CardDescription>Focus on these to level up</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="p-3 rounded-lg border bg-muted/30 flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-sm">Level 6 Marathon</p>
                                        <p className="text-xs text-muted-foreground">Complete all Async topics</p>
                                    </div>
                                    <Badge className="bg-primary/20 text-primary">5/8</Badge>
                                </div>
                                <div className="p-3 rounded-lg border bg-muted/30 flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-sm">Logic Master</p>
                                        <p className="text-xs text-muted-foreground">Solve 10 Hard challenges</p>
                                    </div>
                                    <Badge className="border border-border">2/10</Badge>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button variant="ghost" className="w-full text-primary font-bold text-xs" onClick={() => navigate('/topics')}>
                                    Continue Roadmap <ExternalLink className="h-3 w-3 ml-2" />
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="achievements">
                    <Card>
                        <CardHeader>
                            <CardTitle>Your Badges</CardTitle>
                            <CardDescription>Digital rewards for your hard work</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-8 py-4">
                                <BadgeItem icon="🚀" name="Early Adopter" date="Jan 2026" />
                                <BadgeItem icon="🔥" name="7 Day Streak" date="In Progress" grayscale />
                                <BadgeItem icon="💻" name="Coder" date="Jan 2026" />
                                <BadgeItem icon="🧠" name="Logic King" date="Locked" grayscale />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="settings">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Account Details</CardTitle>
                                <CardDescription>Manage your public information</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold">Email</label>
                                    <Input value={user?.email || ''} disabled className="bg-muted/50" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold">Role</label>
                                    <div className="p-2 rounded border bg-muted/30 text-sm font-medium">Software Engineer Intern</div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-red-500">Danger Zone</CardTitle>
                                <CardDescription>Permanent account actions</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-xs text-muted-foreground">Once you delete your account, there is no going back. Please be certain.</p>
                                <Button variant="destructive" className="w-full font-bold">Delete Account</Button>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>

            {/* Edit Profile Modal */}
            <AnimatePresence>
                {isEditing && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="w-full max-w-lg"
                        >
                            <Card className="shadow-2xl border-primary/20">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <CardTitle>Edit Profile</CardTitle>
                                        <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}>
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <CardDescription>Update your public identity on the platform</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-tight">Full Name</label>
                                        <Input
                                            value={editForm.full_name}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditForm(prev => ({ ...prev, full_name: e.target.value }))}
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-tight">Bio</label>
                                        <Textarea
                                            value={editForm.bio}
                                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                                            placeholder="Write a short bio..."
                                            rows={4}
                                        />
                                    </div>
                                </CardContent>
                                <CardFooter className="flex gap-3">
                                    <Button variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>Cancel</Button>
                                    <Button className="flex-1" onClick={handleSave} disabled={isSaving}>
                                        {isSaving ? 'Saving...' : 'Save Changes'}
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}

function StatCard({ icon, label, subLabel, value, color }: { icon: React.ReactNode, label: string, subLabel: string, value: number | string, color: string }) {
    return (
        <div className="flex flex-col gap-3 p-6 rounded-3xl border border-border/50 bg-card hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center`}>
                {icon}
            </div>
            <div>
                <p className="text-3xl font-black">{value}</p>
                <p className="text-sm font-bold uppercase tracking-tight">{label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{subLabel}</p>
            </div>
        </div>
    )
}

function BadgeItem({ icon, name, date, grayscale = false }: { icon: string, name: string, date: string, grayscale?: boolean }) {
    return (
        <div className={`flex flex-col items-center gap-2 group ${grayscale ? 'opacity-40 grayscale' : ''}`}>
            <div className={`h-16 w-16 bg-muted rounded-2xl flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform`}>
                {icon}
            </div>
            <div className="text-center">
                <p className="text-xs font-bold leading-none">{name}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{date}</p>
            </div>
        </div>
    )
}

function Badge({ children, className = "" }: { children: React.ReactNode, className?: string }) {
    return (
        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-black ${className}`}>
            {children}
        </span>
    )
}
