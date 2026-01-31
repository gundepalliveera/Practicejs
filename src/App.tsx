import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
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

const queryClient = new QueryClient();

function App() {
    const initialize = useAuthStore((state) => state.initialize)
    const isLoading = useAuthStore((state) => state.isLoading)
    const theme = useThemeStore((state) => state.theme)

    console.log('App Rendering - isLoading:', isLoading);

    useEffect(() => {
        console.log('App Mounting - Initializing Auth...');
        initialize()

        // Safety timeout: If still loading after 5s, force it to false
        const timer = setTimeout(() => {
            if (useAuthStore.getState().isLoading) {
                console.warn('Safety timeout triggered!');
                useAuthStore.setState({ isLoading: false });
            }
        }, 5000);

        return () => clearTimeout(timer);
    }, [initialize])

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [theme])

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#0A0A0A]">
                <div className="text-center">
                    <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
                    <p className="text-zinc-400 font-medium">Booting Platform...</p>
                </div>
            </div>
        )
    }

    return (
        <QueryClientProvider client={queryClient}>
            <div className="fixed bottom-0 right-0 bg-black/80 text-white z-[9999] p-2 text-[10px] font-mono border border-white/10 rounded-tl-lg pointer-events-none">
                ENV: {import.meta.env.MODE} | AUTH: {useAuthStore.getState().isAuthenticated ? 'YES' : 'NO'}
            </div>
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
                </Routes>
            </BrowserRouter>
            <Toaster position="top-right" />
        </QueryClientProvider>
    )
}

export default App
