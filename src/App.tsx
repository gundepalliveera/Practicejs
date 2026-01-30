import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/authStore'
import { useThemeStore } from './store/themeStore'

// Pages
import Login from '@/pages/Login'
import Home from '@/pages/Home'
import Topics from '@/pages/Topics'
import TopicDetailPage from '@/pages/TopicDetailPage'
import CompilerPractice from '@/pages/CompilerPractice'
import YouTubeRecommendations from '@/pages/YouTubeRecommendations'
import InterviewResources from '@/pages/InterviewResources'
import Profile from '@/pages/Profile'

// Layout
import MainLayout from '@/components/layout/MainLayout'
import ProtectedRoute from '@/components/layout/ProtectedRoute'

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 5 * 60 * 1000, // 5 minutes
        },
    },
})

function App() {
    const initialize = useAuthStore((state) => state.initialize)
    const isLoading = useAuthStore((state) => state.isLoading)
    const theme = useThemeStore((state) => state.theme)

    useEffect(() => {
        initialize()
    }, [initialize])

    useEffect(() => {
        // Apply theme on mount
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [theme])

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center bg-background">
                <div className="text-center">
                    <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
                    <p className="text-muted-foreground">Loading...</p>
                </div>
            </div>
        )
    }

    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />

                    <Route element={<MainLayout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/topics" element={<ProtectedRoute><Topics /></ProtectedRoute>} />
                        <Route path="/topics/:slug" element={<ProtectedRoute><TopicDetailPage /></ProtectedRoute>} />
                        <Route path="/compiler" element={<ProtectedRoute><CompilerPractice /></ProtectedRoute>} />
                        <Route path="/youtube" element={<ProtectedRoute><YouTubeRecommendations /></ProtectedRoute>} />
                        <Route path="/resources" element={<ProtectedRoute><InterviewResources /></ProtectedRoute>} />
                        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>

            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: 'hsl(var(--card))',
                        color: 'hsl(var(--card-foreground))',
                        border: '1px solid hsl(var(--border))',
                    },
                }}
            />
        </QueryClientProvider>
    )
}

export default App
