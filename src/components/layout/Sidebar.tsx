import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    Home,
    BookOpen,
    Code,
    Youtube,
    FileText,
    ChevronLeft,
    ChevronRight,
    Lock,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/authStore'

interface SidebarProps {
    isOpen: boolean
    onToggle: () => void
}

const menuItems = [
    { icon: Home, label: 'Home', path: '/', isPublic: true },
    { icon: BookOpen, label: 'Topics', path: '/topics', isPublic: false },
    { icon: Code, label: 'Compiler Practice', path: '/compiler', isPublic: false },
    { icon: Youtube, label: 'YouTube', path: '/youtube', isPublic: false },
    { icon: FileText, label: 'Resources', path: '/resources', isPublic: false },
]

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
    const location = useLocation()
    const { user } = useAuthStore()

    return (
        <motion.aside
            initial={false}
            animate={{ width: isOpen ? 256 : 80 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className={cn(
                "relative flex-col border-r bg-card h-full transition-all duration-300",
                isOpen ? "flex shadow-xl md:shadow-none" : "hidden md:flex"
            )}
        >
            {/* Logo */}
            <div className="flex h-16 items-center justify-between px-4 border-b">
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="flex items-center gap-2"
                    >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-black font-heading italic text-sm">
                            JS
                        </div>
                        <span className="font-bold text-lg font-heading tracking-tight italic">JS Master.</span>
                    </motion.div>
                )}
                {!isOpen && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-black font-heading italic mx-auto text-sm">
                        JS
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 p-4">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path
                    const Icon = item.icon
                    const isLocked = !item.isPublic && !user

                    return (
                        <Link
                            key={item.path}
                            to={isLocked ? '#' : item.path}
                            className={cn(
                                'flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                                isLocked && 'opacity-60 cursor-not-allowed'
                            )}
                            onClick={(e) => {
                                if (isLocked) {
                                    e.preventDefault()
                                }
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <Icon className="h-5 w-5 flex-shrink-0" />
                                {isOpen && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.1 }}
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </div>
                            {isLocked && isOpen && (
                                <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                            )}
                        </Link>
                    )
                })}
            </nav>

            {/* Toggle Button */}
            <button
                onClick={onToggle}
                className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border bg-background shadow-md hover:bg-accent"
            >
                {isOpen ? (
                    <ChevronLeft className="h-4 w-4" />
                ) : (
                    <ChevronRight className="h-4 w-4" />
                )}
            </button>
        </motion.aside>
    )
}
