import { create } from 'zustand'
import type { User, TopicProgress, Streak } from '@/types'
import { supabase, authHelpers, db } from '@/lib/supabase'

interface AuthState {
    user: User | null
    session: any | null
    isLoading: boolean
    isAuthenticated: boolean
    topicProgress: TopicProgress[]
    streak: Streak | null
    signIn: (email: string, password: string) => Promise<{ error: any }>
    signUp: (email: string, password: string, fullName?: string) => Promise<{ error: any }>
    signOut: () => Promise<void>
    updateProfile: (updates: { full_name?: string, bio?: string, avatar_url?: string }) => Promise<{ error: any }>
    initialize: () => Promise<void>
    updateTopicProgress: (topicId: number, updates: Partial<TopicProgress>) => Promise<void>
    refreshProgress: () => Promise<void>
    updateStreak: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    session: null,
    isLoading: true,
    isAuthenticated: false,
    topicProgress: [],
    streak: null,

    signIn: async (email: string, password: string) => {
        const { data, error } = await authHelpers.signIn(email, password)
        if (data?.user) {
            set({
                user: {
                    ...data.user,
                    full_name: (data.user as any).user_metadata?.full_name || (data.user as any).full_name,
                    bio: (data.user as any).user_metadata?.bio || (data.user as any).bio
                } as User,
                session: data.session,
                isAuthenticated: true,
            })
        }
        return { error }
    },

    signUp: async (email: string, password: string, fullName?: string) => {
        const { data, error } = await authHelpers.signUp(email, password, fullName)
        if (data?.user) {
            set({
                user: {
                    ...data.user,
                    full_name: (data.user as any).user_metadata?.full_name || (data.user as any).full_name,
                    bio: (data.user as any).user_metadata?.bio || (data.user as any).bio
                } as User,
                session: data.session,
                isAuthenticated: true,
            })
        }
        return { error }
    },

    updateProfile: async (updates: { full_name?: string, bio?: string, avatar_url?: string }) => {
        const { data, error } = await authHelpers.updateProfile(updates)
        if (data?.user) {
            set((state) => ({
                user: state.user ? {
                    ...state.user,
                    ...updates,
                    full_name: (data.user as any).user_metadata?.full_name || (data.user as any).full_name || updates.full_name,
                    bio: (data.user as any).user_metadata?.bio || (data.user as any).bio || updates.bio
                } : null
            }))
        }
        return { error }
    },

    signOut: async () => {
        await authHelpers.signOut()
        set({
            user: null,
            session: null,
            isAuthenticated: false,
            topicProgress: [],
            streak: null
        })
    },

    initialize: async () => {
        set({ isLoading: true })
        console.log('Initializing Auth Store...')

        try {
            const session = await authHelpers.getSession()
            const user = await authHelpers.getCurrentUser()

            if (user) {
                const { data: progress } = await db.getTopicProgress(user.id)
                const { data: streak } = await db.getStreak(user.id)

                set({
                    user: {
                        ...user,
                        full_name: (user as any).user_metadata?.full_name || (user as any).full_name,
                        bio: (user as any).user_metadata?.bio || (user as any).bio
                    } as User,
                    session,
                    isAuthenticated: true,
                    topicProgress: progress || [],
                    streak: streak || null,
                    isLoading: false,
                })
            } else {
                set({
                    user: null,
                    session: null,
                    isAuthenticated: false,
                    isLoading: false,
                })
            }

            // Listen for auth changes
            supabase.auth.onAuthStateChange(async (_event, session) => {
                if (session?.user) {
                    const { data: progress } = await db.getTopicProgress(session.user.id)
                    const { data: streak } = await db.getStreak(session.user.id)
                    set({
                        user: {
                            ...session.user,
                            full_name: (session.user as any).user_metadata?.full_name || (session.user as any).full_name,
                            bio: (session.user as any).user_metadata?.bio || (session.user as any).bio
                        } as User,
                        session,
                        isAuthenticated: true,
                        topicProgress: progress || [],
                        streak: streak || null
                    })
                } else {
                    set({
                        user: null,
                        session: null,
                        isAuthenticated: false,
                        topicProgress: [],
                        streak: null
                    })
                }
            })
            console.log('Auth Store initialized successfully.')
        } catch (error) {
            console.error('Failed to initialize auth store:', error)
            set({
                user: null,
                session: null,
                isAuthenticated: false,
                isLoading: false,
                topicProgress: [],
                streak: null
            })
        }
    },

    refreshProgress: async () => {
        const { user } = useAuthStore.getState()
        if (!user) return

        const { data: progress } = await db.getTopicProgress(user.id)
        set({ topicProgress: progress || [] })
    },

    updateTopicProgress: async (topicId: number, updates: Partial<TopicProgress>) => {
        const { user, topicProgress } = useAuthStore.getState()
        if (!user) return

        // Check current progress
        const current = topicProgress.find(p => p.topic_id === topicId)

        // Merge updates with current
        const merged = {
            learn_completed: current?.learn_completed || false,
            examples_completed: current?.examples_completed || false,
            quiz_completed: current?.quiz_completed || false,
            challenge_completed: current?.challenge_completed || false,
            interview_completed: current?.interview_completed || false,
            ...updates
        }

        // Determine if overall is completed (all 5 sections)
        const overall_completed =
            merged.learn_completed &&
            merged.examples_completed &&
            merged.quiz_completed &&
            merged.challenge_completed &&
            merged.interview_completed

        const { data, error } = await db.updateTopicProgress(user.id, topicId, {
            ...updates,
            overall_completed
        })

        if (data && !error) {
            const newProgress = [...topicProgress]
            const index = newProgress.findIndex(p => p.topic_id === topicId)
            if (index > -1) {
                newProgress[index] = data
            } else {
                newProgress.push(data)
            }
            set({ topicProgress: newProgress })
        }
    },

    updateStreak: async () => {
        const { user } = useAuthStore.getState()
        if (!user) return

        const { data, error } = await db.updateStreak(user.id)
        if (data && !error) {
            set({ streak: data })
        }
    }
}))
