import React from 'react';
import { motion } from 'framer-motion';
import { Play, FileText, Mic, MoreHorizontal, ArrowUpRight } from 'lucide-react';
import { ContentItem, ContentType, Platform } from '../types';
import { PLATFORM_ICONS } from '../constants';

interface PostCardProps {
    item: ContentItem;
    onClick: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ item, onClick }) => {
    const Icon = PLATFORM_ICONS[item.platform];
    const typeIcon = {
        [ContentType.VIDEO]: <Play size={14} className="fill-current" />,
        [ContentType.ARTICLE]: <FileText size={14} />,
        [ContentType.AUDIO]: <Mic size={14} />,
        [ContentType.TEXT]: <FileText size={14} />
    }[item.type];

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onClick={onClick}
            className="group relative flex flex-col glass-card rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300"
        >
            {/* Thumbnail Section */}
            <div className="relative aspect-video bg-gray-900 overflow-hidden">
                {item.thumbnail ? (
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                        <span className="text-gray-600">{typeIcon}</span>
                    </div>
                )}
                
                <div className="absolute top-3 right-3 flex gap-2">
                    <div className="bg-black/40 backdrop-blur-md text-white p-1.5 rounded-full">
                        <Icon size={14} />
                    </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                    <div className="bg-white/10 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1.5 text-xs text-white/90 font-medium">
                        {typeIcon}
                        <span>{item.type}</span>
                    </div>
                    {item.dateSaved && (
                        <span className="text-[10px] text-gray-300 font-medium bg-black/40 px-2 py-1 rounded-full backdrop-blur-sm">
                            {new Date(item.dateSaved).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                    )}
                </div>
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-1">
                <h3 className="text-gray-100 font-semibold text-lg leading-tight mb-2 line-clamp-2 group-hover:text-indigo-300 transition-colors">
                    {item.title}
                </h3>
                
                <p className="text-sm text-gray-400 line-clamp-2 mb-4 leading-relaxed">
                    {item.summary || item.transcription || "No summary available."}
                </p>

                <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                        {item.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="text-[10px] uppercase tracking-wider font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <motion.div 
                        whileHover={{ scale: 1.1 }}
                        className="text-gray-500 hover:text-white transition-colors"
                    >
                        <ArrowUpRight size={16} />
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

export default PostCard;
