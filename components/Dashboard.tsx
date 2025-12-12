import React, { useState } from 'react';
import { ContentItem } from '../types';
import PostCard from './PostCard';
import KnowledgeGraph from './KnowledgeGraph';
import { motion } from 'framer-motion';
import { Sparkles, Activity, BookOpen, Clock, LayoutGrid, Network } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Cell, XAxis } from 'recharts';

interface DashboardProps {
    items: ContentItem[];
    onSelectItem: (item: ContentItem) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ items, onSelectItem }) => {
    const [viewMode, setViewMode] = useState<'grid' | 'graph'>('graph');

    const totalSaved = items.length;
    // Mock data for chart
    const data = [
        { name: 'Mon', val: 4 },
        { name: 'Tue', val: 3 },
        { name: 'Wed', val: 7 },
        { name: 'Thu', val: 2 },
        { name: 'Fri', val: 6 },
        { name: 'Sat', val: 8 },
        { name: 'Sun', val: 5 },
    ];

    return (
        <div className="p-8 pb-32 max-w-[1800px] mx-auto space-y-8">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Knowledge', val: totalSaved, icon: BookOpen, color: '#6366F1' },
                    { label: 'Action Items', val: '12', icon: Activity, color: '#10B981' },
                    { label: 'Learning Streak', val: '5 Days', icon: Sparkles, color: '#F59E0B' },
                    { label: 'Time Saved', val: '4.2h', icon: Clock, color: '#EC4899' },
                ].map((stat, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="glass-card p-6 rounded-2xl flex items-center justify-between group hover:border-white/10 transition-colors"
                    >
                        <div>
                            <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-display font-bold text-white">{stat.val}</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/50 group-hover:text-white group-hover:bg-white/10 transition-all" style={{color: stat.color}}>
                            <stat.icon size={24} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* View Switcher & Title */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white tracking-tight">Your Knowledge Cloud</h2>
                <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                    <button 
                        onClick={() => setViewMode('graph')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === 'graph' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                    >
                        <Network size={16} /> Graph
                    </button>
                    <button 
                        onClick={() => setViewMode('grid')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === 'grid' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                    >
                        <LayoutGrid size={16} /> Grid
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex flex-col xl:flex-row gap-8 min-h-[600px]">
                {/* Center Stage: Graph or Grid */}
                <div className="flex-[2] relative">
                    {viewMode === 'graph' ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                        >
                            <KnowledgeGraph items={items} onSelect={onSelectItem} />
                        </motion.div>
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                        >
                            {items.length === 0 ? (
                                <div className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-2xl">
                                    <p className="text-gray-500">Your knowledge base is empty.</p>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <PostCard key={item.id} item={item} onClick={() => onSelectItem(item)} />
                                ))
                            )}
                        </motion.div>
                    )}
                </div>

                {/* Right Panel - Context & Activity */}
                <div className="w-full xl:w-96 space-y-6">
                    {/* Activity Chart */}
                    <div className="glass-card p-6 rounded-2xl">
                        <h3 className="font-bold text-white mb-4 flex items-center gap-2 text-sm uppercase tracking-wider text-gray-400">
                            Activity Pulse
                        </h3>
                        <div className="h-32">
                             <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <Bar dataKey="val" radius={[4, 4, 4, 4]}>
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={index === 5 ? '#6366F1' : '#334155'} />
                                        ))}
                                    </Bar>
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* AI Insight Card */}
                    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-32 bg-indigo-600/20 blur-3xl rounded-full pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-70" />
                        
                        <div className="relative z-10">
                            <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                                <Sparkles size={16} className="text-indigo-400" /> 
                                Weekly Synthesis
                            </h3>
                            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                                Gemini has identified a convergence in your reading on <strong>"React Server Components"</strong> and <strong>"AI Engineering"</strong>.
                            </p>
                            <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2">
                                View Synthesized Guide
                            </button>
                        </div>
                    </div>

                    {/* Quick Topics */}
                     <div className="glass-card p-6 rounded-2xl">
                        <h3 className="font-bold text-gray-400 text-sm uppercase tracking-wider mb-4">Top Topics</h3>
                        <div className="space-y-3">
                            {[
                                { name: 'React', count: 12, color: 'bg-indigo-500' },
                                { name: 'AI & ML', count: 8, color: 'bg-pink-500' },
                                { name: 'Productivity', count: 5, color: 'bg-emerald-500' },
                            ].map((topic) => (
                                <div key={topic.name} className="flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${topic.color}`} />
                                        <span className="text-gray-300 group-hover:text-white transition-colors">{topic.name}</span>
                                    </div>
                                    <span className="text-xs text-gray-600 font-mono">{topic.count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
