import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ContentItem, ContentType, Platform } from '../types';
import { X, CheckCircle, Circle, Play, MessageSquare, List, ExternalLink, Calendar, Tag, ChevronRight, FileText } from 'lucide-react';

interface DetailViewProps {
    item: ContentItem;
    onClose: () => void;
}

const DetailView: React.FC<DetailViewProps> = ({ item, onClose }) => {
    const [activeTab, setActiveTab] = useState<'insights' | 'transcript' | 'chat'>('insights');

    const getYouTubeId = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const renderMedia = () => {
        if (item.platform === Platform.YOUTUBE && item.url) {
            const videoId = getYouTubeId(item.url);
            if (videoId) {
                return (
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${videoId}`}
                        title={item.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                    />
                );
            }
        }

        if (item.type === ContentType.VIDEO) {
             return (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/10 mb-6 group cursor-pointer hover:bg-indigo-600 transition-colors">
                        <Play className="text-white fill-white ml-1 group-hover:scale-110 transition-transform" size={32} />
                    </div>
                    <p className="text-gray-500 text-sm">Direct playback unavailable for this file.</p>
                </div>
            );
        }

        return (
            <div className="p-12 text-center">
                <h2 className="text-3xl font-display font-bold text-white mb-6 leading-tight">{item.title}</h2>
                <a 
                    href={item.url} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-all"
                >
                    Visit Source <ExternalLink size={16} />
                </a>
            </div>
        );
    };

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
                onClick={onClose}
            >
                <motion.div 
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-6xl h-[90vh] bg-[#13131F] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
                >
                    {/* Media Column */}
                    <div className="w-full md:w-[45%] bg-black relative flex flex-col">
                        <div className="flex-1 relative flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
                           {renderMedia()}
                            
                            {/* Meta Overlay - Only show if not playing a full video overlay */}
                            {(item.platform !== Platform.YOUTUBE) && (
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent pointer-events-none">
                                    <div className="flex items-center gap-4 text-sm text-gray-300">
                                        <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/5">
                                            <Calendar size={14} /> 
                                            {new Date(item.dateSaved).toLocaleDateString()}
                                        </span>
                                        <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/5 uppercase tracking-wider text-xs font-bold">
                                            {item.platform}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className="flex-1 flex flex-col bg-[#13131F] text-gray-200">
                        {/* Header */}
                        <div className="p-6 border-b border-white/5 flex items-center justify-between">
                            <h2 className="text-xl font-bold font-display truncate pr-4 text-white">{item.title}</h2>
                            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Tabs */}
                        <div className="flex border-b border-white/5 px-6">
                            {[
                                { id: 'insights', label: 'AI Insights', icon: List },
                                { id: 'transcript', label: 'Transcript', icon: FileText },
                                { id: 'chat', label: 'Chat', icon: MessageSquare },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                                        activeTab === tab.id 
                                        ? 'border-indigo-500 text-indigo-400' 
                                        : 'border-transparent text-gray-500 hover:text-gray-300'
                                    }`}
                                >
                                    <tab.icon size={16} />
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Body */}
                        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                            {activeTab === 'insights' && (
                                <div className="space-y-8 animate-fadeIn">
                                    <section>
                                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                            Summary
                                        </h3>
                                        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 text-gray-300 leading-relaxed text-lg">
                                            {item.summary || "Generating summary..."}
                                        </div>
                                    </section>

                                    <section>
                                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Action Items</h3>
                                        <div className="space-y-3">
                                            {item.actionItems.map((action, idx) => (
                                                <motion.div 
                                                    key={idx} 
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 transition-colors group cursor-pointer"
                                                >
                                                    <div className={`mt-1 transition-colors ${action.completed ? 'text-green-500' : 'text-gray-600 group-hover:text-indigo-500'}`}>
                                                        {action.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
                                                    </div>
                                                    <span className={`text-gray-300 ${action.completed ? 'line-through opacity-50' : ''}`}>
                                                        {action.text}
                                                    </span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </section>

                                    <section>
                                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Tags</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {item.tags.map((tag, i) => (
                                                <span key={i} className="flex items-center gap-1 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-3 py-1.5 rounded-lg text-sm font-medium">
                                                    <Tag size={12} /> {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </section>
                                </div>
                            )}

                            {activeTab === 'transcript' && (
                                <div className="font-mono text-sm leading-loose text-gray-400">
                                    {item.transcription || "No transcription available."}
                                </div>
                            )}

                             {activeTab === 'chat' && (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                                    <MessageSquare size={48} className="mb-4 text-gray-600" />
                                    <p>AI Chat Context Loaded</p>
                                </div>
                            )}
                        </div>
                        
                        {/* Footer Actions */}
                        <div className="p-6 border-t border-white/5 flex justify-end gap-4 bg-[#13131F]">
                           <button className="px-6 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 text-gray-300 font-medium transition-all">
                               Mark as Reviewed
                           </button>
                           <button className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-lg shadow-indigo-500/20 transition-all">
                               Generate Quiz
                           </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default DetailView;