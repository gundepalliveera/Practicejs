import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, ExternalLink } from 'lucide-react'

export default function InterviewResources() {
    const resources = [
        {
            title: 'JavaScript Interview Questions',
            description: 'Comprehensive list of common JavaScript interview questions',
            link: 'https://github.com/sudheerj/javascript-interview-questions',
        },
        {
            title: 'You Don\'t Know JS',
            description: 'Deep dive into JavaScript mechanics and concepts',
            link: 'https://github.com/getify/You-Dont-Know-JS',
        },
        {
            title: 'MDN Web Docs',
            description: 'Official JavaScript documentation and guides',
            link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        },
        {
            title: 'JavaScript.info',
            description: 'Modern JavaScript tutorial from basics to advanced',
            link: 'https://javascript.info/',
        },
    ]

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Interview Resources</h1>
                <p className="text-muted-foreground mt-2">
                    Curated resources to help you prepare for JavaScript interviews
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {resources.map((resource, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-start gap-3">
                                <FileText className="h-6 w-6 text-primary mt-1" />
                                <div className="flex-1">
                                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                                    <CardDescription className="mt-2">
                                        {resource.description}
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <a
                                href={resource.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-primary hover:underline"
                            >
                                <ExternalLink className="h-4 w-4" />
                                Visit Resource
                            </a>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
