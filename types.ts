export enum ContentType {
    VIDEO = 'VIDEO',
    ARTICLE = 'ARTICLE',
    AUDIO = 'AUDIO',
    TEXT = 'TEXT',
    PDF = 'PDF',
    IMAGE = 'IMAGE'
}

export enum Platform {
    INSTAGRAM = 'INSTAGRAM',
    LINKEDIN = 'LINKEDIN',
    TIKTOK = 'TIKTOK',
    YOUTUBE = 'YOUTUBE',
    TWITTER = 'TWITTER',
    UPLOAD = 'UPLOAD',
    WEB = 'WEB',
    UNKNOWN = 'UNKNOWN'
}

export enum ProcessingStatus {
    PENDING = 'PENDING',
    ANALYZING = 'ANALYZING',
    MAPPING = 'MAPPING', // For knowledge graph
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED'
}

export enum OutputFormat {
    SUMMARY_VIDEO = 'SUMMARY_VIDEO',
    STUDY_GUIDE = 'STUDY_GUIDE',
    PODCAST_SCRIPT = 'PODCAST_SCRIPT',
    FLASHCARDS = 'FLASHCARDS'
}

export interface ActionItem {
    id: string;
    text: string;
    completed: boolean;
}

export interface ContentItem {
    id: string;
    title: string;
    url?: string;
    platform: Platform;
    type: ContentType;
    thumbnail?: string;
    summary?: string;
    transcription?: string;
    rawText?: string;
    tags: string[];
    topics: string[]; // Broader categories for clustering
    actionItems: ActionItem[];
    dateSaved: Date;
    status: ProcessingStatus;
    // Knowledge Graph
    connectedIds: string[]; // IDs of related content
    relevanceScore?: number;
    difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
    timeToRead?: string;
}

export interface UserStats {
    totalSaved: number;
    itemsReviewed: number;
    streakDays: number;
    topTags: { name: string; count: number }[];
}

export interface TopicCluster {
    name: string;
    count: number;
    color: string;
}
