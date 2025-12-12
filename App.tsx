import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import CommandPalette from './components/CommandPalette';
import Importer from './components/Importer';
import DetailView from './components/DetailView';
import OutputGenerator from './components/OutputGenerator';
import { ContentItem } from './types';
import { MOCK_INITIAL_DATA } from './constants';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [view, setView] = useState<'dashboard' | 'library' | 'explore' | 'graph'>('dashboard');
    const [items, setItems] = useState<ContentItem[]>(MOCK_INITIAL_DATA);
    
    // UI States
    const [isImporterOpen, setIsImporterOpen] = useState(false);
    const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);
    const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setIsCommandPaletteOpen(prev => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleImport = (newItem: ContentItem) => {
        setItems(prev => [newItem, ...prev]);
    };

    if (!isAuthenticated) {
        return <LandingPage onGetStarted={() => setIsAuthenticated(true)} />;
    }

    return (
        <div className="min-h-screen bg-[#0A0A0F] text-gray-100 font-sans flex overflow-hidden">
            {/* Sidebar */}
            <Sidebar 
                view={view} 
                setView={setView} 
                onAdd={() => setIsImporterOpen(true)}
                onSearch={() => setIsCommandPaletteOpen(true)}
                onGenerate={() => setIsGeneratorOpen(true)}
            />

            {/* Main Content */}
            <main className="flex-1 md:ml-64 relative min-h-screen overflow-y-auto">
                {/* Top Mesh Gradient for ambiance */}
                <div className="fixed top-0 left-0 right-0 h-96 bg-gradient-to-b from-indigo-900/10 to-transparent pointer-events-none" />
                
                <Dashboard 
                    items={items} 
                    onSelectItem={setSelectedItem}
                />
            </main>

            {/* Overlays */}
            <CommandPalette 
                isOpen={isCommandPaletteOpen} 
                onClose={() => setIsCommandPaletteOpen(false)} 
            />

            <AnimatePresence>
                {isImporterOpen && (
                    <Importer 
                        onClose={() => setIsImporterOpen(false)} 
                        onImport={handleImport} 
                    />
                )}
                
                {isGeneratorOpen && (
                     <OutputGenerator 
                        items={items}
                        onClose={() => setIsGeneratorOpen(false)}
                     />
                )}
            </AnimatePresence>

            {selectedItem && (
                <DetailView 
                    item={selectedItem} 
                    onClose={() => setSelectedItem(null)} 
                />
            )}
        </div>
    );
};

export default App;
