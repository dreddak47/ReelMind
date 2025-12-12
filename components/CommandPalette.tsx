import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, ArrowRight } from 'lucide-react';

interface CommandPaletteProps {
    isOpen: boolean;
    onClose: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                isOpen ? onClose() : null; // Logic handled in parent mostly, but good safety
            }
            if (e.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', down);
        return () => document.removeEventListener('keydown', down);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[20vh] px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                className="w-full max-w-2xl bg-[#13131F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
                <div className="flex items-center px-4 py-4 border-b border-white/5 gap-3">
                    <Search className="text-gray-500" size={20} />
                    <input 
                        autoFocus
                        placeholder="Search for reels, concepts, or actions..." 
                        className="flex-1 bg-transparent border-none outline-none text-lg text-white placeholder-gray-600"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <div className="px-2 py-1 rounded bg-white/5 border border-white/5 text-xs text-gray-500 font-mono">ESC</div>
                </div>
                
                <div className="p-2 max-h-[400px] overflow-y-auto">
                    {query === '' ? (
                        <div className="px-2 py-2">
                             <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 px-2">Suggested</div>
                             <div className="space-y-1">
                                {['Add New Content', 'View Dashboard', 'Generate Learning Plan'].map((item, i) => (
                                    <button key={i} className="w-full flex items-center justify-between px-3 py-3 text-left text-gray-300 hover:bg-white/5 hover:text-white rounded-lg group transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Command size={16} className="text-gray-600 group-hover:text-indigo-400" />
                                            <span>{item}</span>
                                        </div>
                                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-indigo-400" />
                                    </button>
                                ))}
                             </div>
                        </div>
                    ) : (
                        <div className="px-4 py-8 text-center text-gray-500">
                            Searching for "{query}"...
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default CommandPalette;
