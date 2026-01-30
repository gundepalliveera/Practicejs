import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Youtube } from 'lucide-react'

export default function YouTubeRecommendations() {
    // Sample video data using Collage Coders, Bro Code, and CodeWithHarry channels
    const videos = [
        {
            id: 1,
            title: 'Complete JavaScript Interview Preparation - Collage Coders',
            thumbnail: 'https://img.youtube.com/vi/U2mUckXf8Cg/maxresdefault.jpg',
            duration: 'Playlist',
            difficulty: 'All Levels',
            topicId: 1,
            url: 'https://www.youtube.com/watch?v=U2mUckXf8Cg&list=PLD7HLs2NCdoU7aqlOpVrkBOU8EEzkMEnE',
            channel: 'Collage Coders'
        },
        {
            id: 2,
            title: 'JavaScript Full Course for Beginners 2024 - Bro Code',
            thumbnail: 'https://img.youtube.com/vi/Ihy0QziLDf0/maxresdefault.jpg',
            duration: '12:00:00',
            difficulty: 'Beginner',
            topicId: 1,
            url: 'https://www.youtube.com/watch?v=Ihy0QziLDf0&list=PLZPZq0r_RZOO1zkgO4bIdfuLpizCeHYKv',
            channel: 'Bro Code'
        },
        {
            id: 3,
            title: 'JavaScript Tutorial in Hindi - Sigma Web Development Course',
            thumbnail: 'https://img.youtube.com/vi/ER9SspLe4Hg/maxresdefault.jpg',
            duration: 'Playlist',
            difficulty: 'Beginner',
            topicId: 1,
            url: 'https://www.youtube.com/watch?v=ER9SspLe4Hg&list=PLu0W_9lII9ahR1blWXxgSlL4y9iQBnLpR',
            channel: 'CodeWithHarry'
        },
    ]

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">YouTube Recommendations</h1>
                <p className="text-muted-foreground mt-2">
                    Curated video tutorials from <span className="font-semibold text-primary">Collage Coders</span>, <span className="font-semibold text-primary">Bro Code</span>, and <span className="font-semibold text-primary">CodeWithHarry</span> for your interview prep.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {videos.map((video) => (
                    <Card key={video.id} className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                        <div className="relative" onClick={() => window.open(video.url, '_blank')}>
                            <img
                                src={video.thumbnail}
                                alt={video.title}
                                className="w-full h-48 object-cover"
                            />
                            <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs">
                                {video.duration}
                            </div>
                        </div>
                        <CardHeader>
                            <CardTitle className="text-base line-clamp-2">{video.title}</CardTitle>
                            <div className="flex items-center gap-2 mt-2">
                                <Badge variant="outline">{video.difficulty}</Badge>
                                <span className="text-xs text-muted-foreground">{video.channel}</span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Button
                                variant="ghost"
                                className="w-full justify-start gap-2 p-0 h-auto hover:bg-transparent text-primary hover:text-primary/80"
                                onClick={() => window.open(video.url, '_blank')}
                            >
                                <Youtube className="h-4 w-4" />
                                Watch on YouTube
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
