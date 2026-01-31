export interface User {
    id: string;
    email: string;
    username?: string;
    full_name?: string;
    bio?: string;
    avatar_url?: string;
    created_at: string;
}

export interface Topic {
    id: number;
    slug: string;
    title: string;
    description: string;
    level: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    category: string;
    order_index: number;
    prerequisite_topic_id?: number;
}

export interface TopicProgress {
    id: number;
    user_id: string;
    topic_id: number;
    learn_completed: boolean;
    examples_completed: boolean;
    quiz_completed: boolean;
    challenge_completed: boolean;
    interview_completed: boolean;
    overall_completed: boolean;
    last_code?: string;
    last_accessed: string;
}

export interface TopicWithProgress extends Topic {
    progress?: TopicProgress;
    isUnlocked: boolean;
    completionPercentage: number;
}

export interface LearnSubTopic {
    title: string;
    definition: string;
    syntax?: string;
}

export interface LearnContent {
    definition: string;
    syntax: string;
    subTopics?: LearnSubTopic[]; // For detailed breakdown
    keyPoints: string[];
}

export interface CodeExample {
    title: string;
    code: string;
    explanation: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface QuizQuestion {
    id: string;
    question: string;
    type: 'multiple-choice' | 'output-based';
    options?: string[];
    correctAnswer: string;
    explanation: string;
}

export interface TestCase {
    input: string;
    expectedOutput: string;
    isHidden?: boolean;
}

export interface CodeChallenge {
    title: string;
    description: string;
    starterCode: string;
    testCases: TestCase[];
    hints?: string[];
    solution?: string;
}

export interface InterviewQA {
    question: string;
    answer: string;
}

export interface TopicContent {
    topic: Topic;
    learn: LearnContent;
    examples: CodeExample[];
    quiz: QuizQuestion[];
    challenge?: CodeChallenge; // Singular
    challenges?: {
        easy: CodeChallenge;
        medium: CodeChallenge;
        hard: CodeChallenge;
    };
    interviewQA: InterviewQA[];
}

export interface QuizAttempt {
    id: number;
    user_id: string;
    topic_id: number;
    score: number;
    total_questions: number;
    answers: Record<string, string>;
    completed_at: string;
}

export interface CodeSubmission {
    id: number;
    user_id: string;
    topic_id: number;
    code: string;
    language: string;
    test_results: TestResult[];
    passed: boolean;
    submitted_at: string;
}

export interface TestResult {
    testCase: number;
    passed: boolean;
    input: string;
    expectedOutput: string;
    actualOutput: string;
    error?: string;
}

export interface Streak {
    id: number;
    user_id: string;
    current_streak: number;
    longest_streak: number;
    last_activity_date: string;
}

export interface Badge {
    id: number;
    name: string;
    description: string;
    icon: string;
    criteria: Record<string, any>;
}

export interface UserBadge {
    id: number;
    user_id: string;
    badge_id: number;
    badge: Badge;
    earned_at: string;
}

export interface YouTubeVideo {
    id: number;
    topic_id: number;
    video_id: string;
    title: string;
    thumbnail_url: string;
    duration: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    tags: string[];
}

export interface YouTubeWatchStatus {
    id: number;
    user_id: string;
    video_id: number;
    watched: boolean;
    watched_at?: string;
}

export interface Judge0Submission {
    source_code: string;
    language_id: number;
    stdin?: string;
    expected_output?: string;
}

export interface Judge0Result {
    stdout: string | null;
    stderr: string | null;
    compile_output: string | null;
    message: string | null;
    status: {
        id: number;
        description: string;
    };
    time: string | null;
    memory: number | null;
}
