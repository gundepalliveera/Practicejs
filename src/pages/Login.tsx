import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Github, Mail, Lock, User as UserIcon, ArrowRight, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Login() {
    const navigate = useNavigate()
    const signIn = useAuthStore((state) => state.signIn)
    const signUp = useAuthStore((state) => state.signUp)

    const [isSignUp, setIsSignUp] = useState(false)
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const { error } = isSignUp
                ? await signUp(email, password, fullName)
                : await signIn(email, password)

            if (error) {
                toast.error(error.message || 'Authentication failed')
            } else {
                toast.success(isSignUp ? 'Account created!' : 'Welcome back!')
                navigate('/')
            }
        } catch (error) {
            toast.error('An error occurred')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
            </div>

            <div className="relative z-10 w-full max-w-[1100px] grid grid-cols-1 md:grid-cols-2 gap-8 p-4 md:p-8">
                {/* Left Side: Branding/Value Prop */}
                <div className="hidden md:flex flex-col justify-center space-y-8 pr-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6 font-sans">
                            <Sparkles className="h-3 w-3" />
                            Next Gen JS Learning
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight font-heading tracking-tight">
                            Master the <span className="text-primary italic">JavaScript.</span>
                        </h1>
                        <p className="text-xl text-zinc-400 max-w-md mt-6 font-medium leading-relaxed font-sans">
                            Structured roadmaps, real-time compilers, and curated resources for modern JavaScript developers.
                        </p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-2 gap-6 pt-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="space-y-2">
                            <p className="text-3xl font-bold text-white font-heading">35+</p>
                            <p className="text-sm text-zinc-500 font-bold uppercase tracking-wider font-sans">Core Topics</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-3xl font-bold text-white font-heading">9 Levels</p>
                            <p className="text-sm text-zinc-500 font-bold uppercase tracking-wider font-sans">Expert Roadmap</p>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: Auth Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <Card className="bg-zinc-900/50 backdrop-blur-xl border-zinc-800 shadow-2xl overflow-hidden rounded-2xl">
                        <CardContent className="p-8 md:p-12">
                            <div className="space-y-2 mb-8 text-center md:text-left">
                                <h2 className="text-3xl font-bold text-white font-heading tracking-tight">
                                    {isSignUp ? 'Join the Fleet' : 'Welcome Back'}
                                </h2>
                                <p className="text-zinc-500 font-medium font-sans">
                                    {isSignUp ? 'Create your account to start tracking progress.' : 'Enter your credentials to continue your journey.'}
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <AnimatePresence mode="wait">
                                    {isSignUp && (
                                        <motion.div
                                            key="fullname"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="space-y-2"
                                        >
                                            <div className="relative group">
                                                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600 group-focus-within:text-primary transition-colors" />
                                                <Input
                                                    type="text"
                                                    placeholder="FULL NAME"
                                                    value={fullName}
                                                    onChange={(e) => setFullName(e.target.value)}
                                                    required={isSignUp}
                                                    className="pl-10 h-12 bg-zinc-900/40 border-zinc-800 text-white placeholder:text-zinc-700 focus:ring-1 focus:ring-primary/40 focus:border-primary/50 transition-all font-sans"
                                                />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="space-y-2">
                                    <div className="relative group">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600 group-focus-within:text-primary transition-colors" />
                                        <Input
                                            type="email"
                                            placeholder="EMAIL ADDRESS"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="pl-10 h-12 bg-zinc-900/40 border-zinc-800 text-white placeholder:text-zinc-700 focus:ring-1 focus:ring-primary/40 focus:border-primary/50 transition-all font-sans"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="relative group">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600 group-focus-within:text-primary transition-colors" />
                                        <Input
                                            type="password"
                                            placeholder="PASSWORD"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            minLength={6}
                                            className="pl-10 h-12 bg-zinc-900/40 border-zinc-800 text-white placeholder:text-zinc-700 focus:ring-1 focus:ring-primary/40 focus:border-primary/50 transition-all font-sans"
                                        />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider disabled:opacity-50 transition-all rounded-xl"
                                    disabled={loading}
                                >
                                    {loading ? 'Processing...' : (
                                        <span className="flex items-center gap-2">
                                            {isSignUp ? 'Create Profile' : 'Authenticate'}
                                            <ArrowRight className="h-4 w-4" />
                                        </span>
                                    )}
                                </Button>
                            </form>

                            <div className="relative my-8">
                                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-zinc-800/50" /></div>
                                <div className="relative flex justify-center text-[10px] uppercase tracking-[0.2em]"><span className="bg-[#121212] px-4 text-zinc-600 font-bold">Or continue with</span></div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <Button variant="outline" className="bg-transparent border-zinc-800 hover:bg-zinc-800/50 text-white h-11 font-semibold text-xs uppercase tracking-wide rounded-xl">
                                    <Github className="h-4 w-4 mr-2" /> GitHub
                                </Button>
                                <Button variant="outline" className="bg-transparent border-zinc-800 hover:bg-zinc-800/50 text-white h-11 font-semibold text-xs uppercase tracking-wide rounded-xl">
                                    <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                    </svg> Google
                                </Button>
                            </div>

                            <div className="mt-8 text-center pt-6 border-t border-zinc-900">
                                <button
                                    type="button"
                                    onClick={() => setIsSignUp(!isSignUp)}
                                    className="text-primary font-bold uppercase text-[10px] tracking-[0.2em] hover:brightness-125 transition-all"
                                >
                                    {isSignUp ? 'Already a member? Sign In' : 'New here? Create Account'}
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}
