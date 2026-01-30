import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

export function formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`
}

export function calculateCompletionPercentage(progress: {
    learn_completed: boolean
    examples_completed: boolean
    quiz_completed: boolean
    challenge_completed: boolean
    interview_completed: boolean
}): number {
    const completed = [
        progress.learn_completed,
        progress.examples_completed,
        progress.quiz_completed,
        progress.challenge_completed,
        progress.interview_completed,
    ].filter(Boolean).length

    return Math.round((completed / 5) * 100)
}

export function getDifficultyColor(difficulty: string): string {
    switch (difficulty.toLowerCase()) {
        case 'easy':
        case 'beginner':
            return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30'
        case 'medium':
        case 'intermediate':
            return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30'
        case 'hard':
        case 'advanced':
            return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30'
        default:
            return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30'
    }
}

export function debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: ReturnType<typeof setTimeout> | null = null

    return function executedFunction(...args: Parameters<T>) {
        const later = () => {
            timeout = null
            func(...args)
        }

        if (timeout) {
            clearTimeout(timeout)
        }
        timeout = setTimeout(later, wait)
    }
}
