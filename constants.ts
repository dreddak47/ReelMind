import { Platform, ContentType, ProcessingStatus, ContentItem } from './types';
import { Instagram, Linkedin, FileVideo, Youtube, Globe, Twitter, FileText, Mic, Image as ImageIcon } from 'lucide-react';

export const PLATFORM_ICONS = {
    [Platform.INSTAGRAM]: Instagram,
    [Platform.LINKEDIN]: Linkedin,
    [Platform.TIKTOK]: FileVideo,
    [Platform.YOUTUBE]: Youtube,
    [Platform.TWITTER]: Twitter,
    [Platform.UPLOAD]: FileVideo,
    [Platform.WEB]: Globe,
    [Platform.UNKNOWN]: Globe,
};

export const TYPE_ICONS = {
    [ContentType.VIDEO]: FileVideo,
    [ContentType.ARTICLE]: FileText,
    [ContentType.AUDIO]: Mic,
    [ContentType.TEXT]: FileText,
    [ContentType.PDF]: FileText,
    [ContentType.IMAGE]: ImageIcon
};

export const TOPIC_COLORS: Record<string, string> = {
    'React': '#6366F1', // Indigo
    'AI & ML': '#EC4899', // Pink
    'Productivity': '#10B981', // Emerald
    'Design': '#F59E0B', // Amber
    'Business': '#8B5CF6', // Violet
    'Other': '#64748B' // Slate
};

// Knowledge Cloud Mock Data with Connections
export const MOCK_INITIAL_DATA: ContentItem[] = [
    {
        id: '1',
        title: 'Mastering React Server Components',
        platform: Platform.YOUTUBE,
        type: ContentType.VIDEO,
        status: ProcessingStatus.COMPLETED,
        dateSaved: new Date('2024-03-10'),
        summary: 'Deep dive into RSC architecture. Moves data fetching to the server to reduce bundle size.',
        tags: ['React', 'Architecture', 'Performance'],
        topics: ['React'],
        actionItems: [{ id: 'a1', text: 'Refactor dashboard to Server Actions', completed: false }],
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
        connectedIds: ['4', '5'],
        difficulty: 'Advanced',
        timeToRead: '15 min'
    },
    {
        id: '2',
        title: '10 Productivity Hacks for Leaders',
        platform: Platform.LINKEDIN,
        type: ContentType.ARTICLE,
        status: ProcessingStatus.COMPLETED,
        dateSaved: new Date('2024-03-12'),
        summary: 'Focus Blocks and Async-First Communication are key. Limit meetings to 2 days/week.',
        tags: ['Leadership', 'Productivity', 'Management'],
        topics: ['Productivity'],
        actionItems: [{ id: 'b1', text: 'Block out Tuesday for deep work', completed: false }],
        thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
        connectedIds: ['4'],
        difficulty: 'Beginner',
        timeToRead: '5 min'
    },
    {
        id: '3',
        title: 'Generative UI: The Future',
        platform: Platform.INSTAGRAM,
        type: ContentType.VIDEO,
        status: ProcessingStatus.COMPLETED,
        dateSaved: new Date('2024-03-14'),
        summary: 'Interfaces shifting from "clicking" to "intent". AI generates UI on the fly.',
        tags: ['AI', 'UX Design', 'Future'],
        topics: ['AI & ML', 'Design'],
        actionItems: [],
        thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
        connectedIds: ['1', '5'],
        difficulty: 'Intermediate',
        timeToRead: '1 min'
    },
    {
        id: '4',
        title: 'Q2 Engineering Strategy',
        platform: Platform.UPLOAD,
        type: ContentType.PDF,
        status: ProcessingStatus.COMPLETED,
        dateSaved: new Date('2024-03-15'),
        summary: 'Internal doc. Priorities: Mobile app refactor (React Native) and Async workflow adoption.',
        tags: ['Strategy', 'Internal', 'Planning'],
        topics: ['Business', 'React'],
        actionItems: [{ id: 'c1', text: 'Update Jira', completed: false }],
        thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
        connectedIds: ['1', '2'],
        difficulty: 'Intermediate',
        timeToRead: '10 min'
    },
    {
        id: '5',
        title: 'LLMs in Production',
        platform: Platform.WEB,
        type: ContentType.ARTICLE,
        status: ProcessingStatus.COMPLETED,
        dateSaved: new Date('2024-03-16'),
        summary: 'How to deploy LLMs. Discusses RAG, vector DBs, and latency optimization.',
        tags: ['AI', 'Engineering', 'Backend'],
        topics: ['AI & ML'],
        actionItems: [],
        thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80',
        connectedIds: ['1', '3'],
        difficulty: 'Advanced',
        timeToRead: '20 min'
    }
];