import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ThemeState {
    theme: 'light' | 'dark'
    toggleTheme: () => void
    setTheme: (theme: 'light' | 'dark') => void
}

export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ({
            theme: 'dark',

            toggleTheme: () =>
                set((state) => {
                    const newTheme = state.theme === 'light' ? 'dark' : 'light'
                    // Update document class
                    if (newTheme === 'dark') {
                        document.documentElement.classList.add('dark')
                    } else {
                        document.documentElement.classList.remove('dark')
                    }
                    return { theme: newTheme }
                }),

            setTheme: (theme) =>
                set(() => {
                    // Update document class
                    if (theme === 'dark') {
                        document.documentElement.classList.add('dark')
                    } else {
                        document.documentElement.classList.remove('dark')
                    }
                    return { theme }
                }),
        }),
        {
            name: 'theme-storage',
        }
    )
)

// Initialize theme on load
const storedTheme = localStorage.getItem('theme-storage')
if (storedTheme) {
    try {
        const { state } = JSON.parse(storedTheme)
        if (state.theme === 'dark') {
            document.documentElement.classList.add('dark')
        }
    } catch (e) {
        // Ignore parse errors
    }
}
