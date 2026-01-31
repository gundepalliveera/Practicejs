import { createClient } from '@supabase/supabase-js'
import { topicsData } from '@/data/topics'

const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

// Basic URL validation to prevent Supabase client from throwing on invalid placeholder strings
const isValidUrl = (url: string) => {
    try {
        if (!url || url.includes('your_supabase_project_url') || url.includes('placeholder')) return false;
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

const supabaseUrl = isValidUrl(rawSupabaseUrl) ? rawSupabaseUrl : 'https://placeholder.supabase.co';

// If in demo mode, create a proxy or a dummy client that doesn't attempt real connections
// This prevents the "Failed to fetch" errors in the console
export const supabase = (isValidUrl(rawSupabaseUrl) && supabaseAnonKey !== 'your_supabase_anon_key')
    ? createClient(supabaseUrl, supabaseAnonKey)
    : createClient('https://placeholder-project.supabase.co', 'placeholder-key', {
        auth: { persistSession: false },
        global: { fetch: (..._args) => Promise.reject(new Error('Supabase is in Demo Mode. Connect a real project to enable this feature.')) }
    })


export const isDemoMode = !isValidUrl(rawSupabaseUrl);

// Browser Storage Helpers for Demo Mode
const storage = {
    get: (key: string) => {
        const data = localStorage.getItem(`js_prep_${key}`);
        return data ? JSON.parse(data) : null;
    },
    set: (key: string, value: any) => {
        localStorage.setItem(`js_prep_${key}`, JSON.stringify(value));
    }
};

// Auth helpers
export const authHelpers = {
    async signUp(email: string, password: string, fullName?: string) {
        if (isDemoMode) {
            const user = {
                id: 'demo-user',
                email,
                full_name: fullName,
                created_at: new Date().toISOString()
            };
            storage.set('user', user);
            return {
                data: {
                    user,
                    session: { access_token: 'demo-token', user }
                },
                error: null
            };
        }
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName
                }
            }
        })
        return { data, error }
    },

    async signIn(email: string, password: string) {
        if (isDemoMode) {
            const user = storage.get('user') || {
                id: 'demo-user',
                email,
                full_name: 'Demo User',
                created_at: new Date().toISOString()
            };
            storage.set('user', user);
            return {
                data: {
                    user,
                    session: { access_token: 'demo-token', user }
                },
                error: null
            };
        }
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        return { data, error }
    },

    async updateProfile(updates: { full_name?: string, bio?: string, avatar_url?: string }) {
        if (isDemoMode) {
            const user = storage.get('user');
            if (!user) return { error: { message: 'User not found' } };
            const updatedUser = { ...user, ...updates };
            storage.set('user', updatedUser);
            return { data: { user: updatedUser }, error: null };
        }
        const { data, error } = await supabase.auth.updateUser({
            data: updates
        })
        return { data, error }
    },

    async signOut() {
        if (isDemoMode) {
            storage.set('user', null);
            return { error: null };
        }
        const { error } = await supabase.auth.signOut()
        return { error }
    },

    async getCurrentUser() {
        if (isDemoMode) {
            return storage.get('user');
        }
        const { data: { user } } = await supabase.auth.getUser()
        return user
    },

    async getSession() {
        if (isDemoMode) {
            const user = await this.getCurrentUser();
            return user ? { access_token: 'demo-token', user } : null;
        }
        const { data: { session } } = await supabase.auth.getSession()
        return session
    },
}

// Database helpers
export const db = {
    // Topics
    async getTopics() {
        if (isDemoMode) {
            return { data: topicsData.map(t => t.topic), error: null };
        }
        const { data, error } = await supabase
            .from('topics')
            .select('*')
            .order('order_index')
        return { data, error }
    },

    async getTopicBySlug(slug: string) {
        if (isDemoMode) {
            const topicContent = topicsData.find(t => t.topic.slug === slug);
            return { data: topicContent ? topicContent.topic : null, error: null };
        }
        const { data, error } = await supabase
            .from('topics')
            .select('*')
            .eq('slug', slug)
            .single()
        return { data, error }
    },

    // Topic Progress
    async getTopicProgress(userId: string) {
        if (isDemoMode) {
            const progress = storage.get(`progress_${userId}`) || [];
            console.log(`[STORAGE] Fetched progress for user ${userId}:`, progress);
            return { data: progress, error: null };
        }
        const { data, error } = await supabase
            .from('topic_progress')
            .select('*')
            .eq('user_id', userId)
        return { data, error }
    },

    async updateTopicProgress(userId: string, topicId: number, updates: Partial<any>) {
        if (isDemoMode) {
            console.log(`[STORAGE] Updating progress for user ${userId}, topic ${topicId}:`, updates);
            const allProgress = storage.get(`progress_${userId}`) || [];
            const index = allProgress.findIndex((p: any) => p.topic_id === topicId);

            const now = new Date().toISOString();
            let record;

            if (index > -1) {
                record = { ...allProgress[index], ...updates, last_accessed: now };
                allProgress[index] = record;
            } else {
                record = {
                    user_id: userId,
                    topic_id: topicId,
                    learn_completed: false,
                    examples_completed: false,
                    quiz_completed: false,
                    challenge_completed: false,
                    interview_completed: false,
                    overall_completed: false,
                    ...updates,
                    last_accessed: now
                };
                allProgress.push(record);
            }

            storage.set(`progress_${userId}`, allProgress);
            return { data: record, error: null };
        }

        const { data, error } = await supabase
            .from('topic_progress')
            .upsert({
                user_id: userId,
                topic_id: topicId,
                ...updates,
                last_accessed: new Date().toISOString(),
            })
            .select()
            .single()
        return { data, error }
    },

    // Quiz Attempts
    async saveQuizAttempt(userId: string, topicId: number, score: number, totalQuestions: number, answers: Record<string, string>) {
        if (isDemoMode) return { data: {}, error: null };
        const { data, error } = await supabase
            .from('quiz_attempts')
            .insert({
                user_id: userId,
                topic_id: topicId,
                score,
                total_questions: totalQuestions,
                answers,
            })
            .select()
            .single()
        return { data, error }
    },

    // Code Submissions
    async saveCodeSubmission(userId: string, topicId: number, code: string, test_results: any[], passed: boolean) {
        if (isDemoMode) return { data: {}, error: null };
        const { data, error } = await supabase
            .from('code_submissions')
            .insert({
                user_id: userId,
                topic_id: topicId,
                code,
                test_results,
                passed,
            })
            .select()
            .single()
        return { data, error }
    },

    // Streaks
    async getStreak(userId: string) {
        if (isDemoMode) {
            return { data: storage.get(`streak_${userId}`), error: null };
        }
        const { data, error } = await supabase
            .from('streaks')
            .select('*')
            .eq('user_id', userId)
            .single()
        return { data, error }
    },

    async updateStreak(userId: string) {
        const today = new Date().toISOString().split('T')[0]

        if (isDemoMode) {
            const existingStreak = storage.get(`streak_${userId}`) || {
                user_id: userId,
                current_streak: 0,
                longest_streak: 0,
                last_activity_date: null
            };

            const lastActivity = existingStreak.last_activity_date ? new Date(existingStreak.last_activity_date) : null;
            const todayDate = new Date(today);

            let newStreak = existingStreak.current_streak;

            if (!lastActivity) {
                newStreak = 1;
            } else {
                const diffDays = Math.floor((todayDate.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));
                if (diffDays === 1) {
                    newStreak += 1;
                } else if (diffDays > 1) {
                    newStreak = 1;
                }
            }

            const updatedStreak = {
                ...existingStreak,
                current_streak: newStreak,
                longest_streak: Math.max(newStreak, existingStreak.longest_streak),
                last_activity_date: today
            };

            storage.set(`streak_${userId}`, updatedStreak);
            return { data: updatedStreak, error: null };
        }

        const { data: existingStreak } = await this.getStreak(userId)

        if (!existingStreak) {
            const { data, error } = await supabase
                .from('streaks')
                .insert({
                    user_id: userId,
                    current_streak: 1,
                    longest_streak: 1,
                    last_activity_date: today,
                })
                .select()
                .single()
            return { data, error }
        }

        const lastActivity = new Date(existingStreak.last_activity_date)
        const todayDate = new Date(today)
        const diffDays = Math.floor((todayDate.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24))

        let newStreak = existingStreak.current_streak
        if (diffDays === 1) {
            newStreak += 1
        } else if (diffDays > 1) {
            newStreak = 1
        }

        const { data, error } = await supabase
            .from('streaks')
            .update({
                current_streak: newStreak,
                longest_streak: Math.max(newStreak, existingStreak.longest_streak),
                last_activity_date: today,
            })
            .eq('user_id', userId)
            .select()
            .single()

        return { data, error }
    },

    // Badges
    async getUserBadges(userId: string) {
        if (isDemoMode) return { data: [], error: null };
        const { data, error } = await supabase
            .from('user_badges')
            .select('*, badge:badges(*)')
            .eq('user_id', userId)
        return { data, error }
    },

    // YouTube Videos
    async getVideosByTopic(topicId: number) {
        if (isDemoMode) return { data: [], error: null };
        const { data, error } = await supabase
            .from('youtube_videos')
            .select('*')
            .eq('topic_id', topicId)
        return { data, error }
    },

    async getWatchStatus(userId: string, videoId: number) {
        if (isDemoMode) return { data: null, error: null };
        const { data, error } = await supabase
            .from('youtube_watch_status')
            .select('*')
            .eq('user_id', userId)
            .eq('video_id', videoId)
            .single()
        return { data, error }
    },

    async updateWatchStatus(userId: string, videoId: number, watched: boolean) {
        if (isDemoMode) return { data: {}, error: null };
        const { data, error } = await supabase
            .from('youtube_watch_status')
            .upsert({
                user_id: userId,
                video_id: videoId,
                watched,
                watched_at: watched ? new Date().toISOString() : null,
            })
            .select()
            .single()
        return { data, error }
    },
}
