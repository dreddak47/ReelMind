import React from 'react';
import { LayoutGrid, Library, Settings, Plus, Command, LogOut, Compass, Network, Wand2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
    view: 'dashboard' | 'library' | 'explore' | 'graph';
    setView: (view: any) => void;
    onAdd: () => void;
    onSearch: () => void;
    onGenerate: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ view, setView, onAdd, onSearch, onGenerate }) => {
    const navItems = [
        { id: 'dashboard', icon: LayoutGrid, label: 'Dashboard' },
        { id: 'graph', icon: Network, label: 'Knowledge Graph' },
        { id: 'library', icon: Library, label: 'Library' },
        { id: 'explore', icon: Compass, label: 'Explore' },
    ];

    return (
        <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 border-r border-white/5 bg-[#0A0A0F]/90 backdrop-blur-xl z-30">
            <div className="p-6">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <span className="font-bold text-white text-lg">R</span>
                    </div>
                    <span className="font-display font-bold text-xl tracking-tight text-white">ReelMind</span>
                </div>

                <div className="mb-6 space-y-2">
                    <button 
                        onClick={onAdd}
                        className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-lg shadow-indigo-900/40 transition-all flex items-center justify-center gap-2 group border border-indigo-400/20"
                    >
                        <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                        <span>Add Content</span>
                    </button>
                    <button 
                        onClick={onGenerate}
                        className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium border border-white/5 transition-all flex items-center justify-center gap-2 group"
                    >
                        <Wand2 size={18} className="text-indigo-400 group-hover:scale-110 transition-transform" />
                        <span>Synthesize</span>
                    </button>
                </div>

                <nav className="space-y-1">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setView(item.id as any)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                                view === item.id 
                                ? 'bg-white/10 text-white shadow-inner' 
                                : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                            }`}
                        >
                            <item.icon size={18} className={view === item.id ? 'text-indigo-400' : 'text-gray-500 group-hover:text-gray-400'} />
                            <span className="font-medium text-sm">{item.label}</span>
                            {view === item.id && (
                                <motion.div 
                                    layoutId="active-nav"
                                    className="ml-auto w-1 h-1 rounded-full bg-indigo-500"
                                />
                            )}
                        </button>
                    ))}
                </nav>

                <div className="mt-8">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">Collections</h3>
                    <div className="space-y-1">
                        {['React Server Comp.', 'AI Engineering', 'Management'].map((tag) => (
                            <button key={tag} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-white/5 text-sm transition-colors">
                                <div className="w-1.5 h-1.5 rounded-full bg-gray-700" />
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-auto p-4 border-t border-white/5">
                <button 
                    onClick={onSearch}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:bg-white/5 transition-colors text-sm mb-1"
                >
                    <Command size={18} />
                    <span>Search</span>
                    <kbd className="ml-auto text-xs bg-white/10 px-1.5 py-0.5 rounded text-gray-400">⌘K</kbd>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:bg-white/5 transition-colors text-sm">
                    <Settings size={18} />
                    <span>Settings</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
