import { useNavigate } from 'react-router-dom'
import { Search, Flame, Bell, Menu, Moon, Sun, User, LogOut } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface NavbarProps {
    onMenuClick: () => void
}

export default function Navbar({ onMenuClick }: NavbarProps) {
    const navigate = useNavigate()
    const theme = useThemeStore((state) => state.theme)
    const toggleTheme = useThemeStore((state) => state.toggleTheme)
    const signOut = useAuthStore((state) => state.signOut)
    const user = useAuthStore((state) => state.user)
    const streak = useAuthStore((state) => state.streak)

    const handleSignOut = async () => {
        await signOut()
        navigate('/login')
    }

    return (
        <header className="flex h-16 items-center justify-between border-b bg-card px-6">
            {/* Left: Menu + Search */}
            <div className="flex items-center gap-4 flex-1">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onMenuClick}
                    className="md:hidden"
                >
                    <Menu className="h-5 w-5" />
                </Button>

                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search topics..."
                        className="pl-10"
                    />
                </div>
            </div>

            {/* Right: Streak, Notifications, Theme, Profile */}
            <div className="flex items-center gap-2">
                {/* Streak */}
                <div className="flex items-center gap-1 rounded-lg bg-orange-100 dark:bg-orange-900/30 px-3 py-1.5">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span className="text-sm font-semibold text-orange-700 dark:text-orange-400">
                        {streak?.current_streak || 0}
                    </span>
                </div>

                {/* Notifications */}
                <Button variant="ghost" size="icon">
                    <Bell className="h-5 w-5" />
                </Button>

                {/* Theme Toggle */}
                <Button variant="ghost" size="icon" onClick={toggleTheme}>
                    {theme === 'dark' ? (
                        <Sun className="h-5 w-5" />
                    ) : (
                        <Moon className="h-5 w-5" />
                    )}
                </Button>

                {/* Profile Dropdown or Login */}
                {user ? (
                    <div className="relative group">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full"
                            onClick={() => navigate('/profile')}
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold uppercase">
                                {user?.full_name?.[0] || user?.email?.[0] || 'U'}
                            </div>
                        </Button>

                        {/* Dropdown Menu */}
                        <div className="absolute right-0 mt-2 w-48 rounded-xl border bg-card shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                            <div className="p-2">
                                <button
                                    onClick={() => navigate('/profile')}
                                    className="w-full flex items-center rounded-md px-3 py-2 text-left text-sm hover:bg-accent transition-colors"
                                >
                                    <User className="h-4 w-4 mr-2" />
                                    Profile
                                </button>
                                <button
                                    onClick={handleSignOut}
                                    className="w-full flex items-center rounded-md px-3 py-2 text-left text-sm text-destructive hover:bg-red-500/10 transition-colors"
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <Button
                        size="sm"
                        className="font-bold uppercase tracking-tight italic h-8 px-4"
                        onClick={() => navigate('/login')}
                    >
                        Sign In
                    </Button>
                )}
            </div>
        </header>
    )
}
