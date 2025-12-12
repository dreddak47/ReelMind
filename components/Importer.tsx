import React, { useState, useRef } from 'react';
import { Upload, Link as LinkIcon, X, Sparkles, FileText, CheckCircle2, BrainCircuit } from 'lucide-react';
import { analyzeContent } from '../services/geminiService';
import { ContentItem, ContentType, Platform, ProcessingStatus } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface ImporterProps {
    onClose: () => void;
    onImport: (item: ContentItem) => void;
}

const STEPS = [
    { label: "Ingesting Data", icon: Upload },
    { label: "Gemini Analysis", icon: BrainCircuit },
    { label: "Mapping Knowledge", icon: Sparkles },
    { label: "Complete", icon: CheckCircle2 }
];

const Importer: React.FC<ImporterProps> = ({ onClose, onImport }) => {
    const [inputMode, setInputMode] = useState<'universal' | 'processing'>('universal');
    const [currentStep, setCurrentStep] = useState(0);
    const [inputValue, setInputValue] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [dragActive, setDragActive] = useState(false);

    const simulateProgress = async (finalData: any) => {
        setInputMode('processing');
        
        // Step 1: Ingest
        setCurrentStep(0);
        await new Promise(r => setTimeout(r, 1000));
        
        // Step 2: Analyze
        setCurrentStep(1);
        await new Promise(r => setTimeout(r, 1500)); // Simulate AI time
        
        // Step 3: Map
        setCurrentStep(2);
        await new Promise(r => setTimeout(r, 800));

        // Step 4: Done
        setCurrentStep(3);
        await new Promise(r => setTimeout(r, 500));

        onImport(finalData);
        onClose();
    };

    const handleFile = async (file: File) => {
        if (!file) return;
        try {
            setInputMode('processing');
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64String = (reader.result as string).split(',')[1];
                // Real Gemini Call
                const analysis = await analyzeContent(base64String, file.type, 'file');
                
                const newItem: ContentItem = {
                    id: crypto.randomUUID(),
                    title: analysis.title || file.name,
                    platform: Platform.UPLOAD,
                    type: file.type.includes('video') ? ContentType.VIDEO : file.type.includes('pdf') ? ContentType.PDF : ContentType.IMAGE,
                    status: ProcessingStatus.COMPLETED,
                    dateSaved: new Date(),
                    summary: analysis.summary,
                    tags: analysis.tags || [],
                    topics: analysis.topics || [],
                    actionItems: analysis.actionItems || [],
                    connectedIds: [],
                    thumbnail: undefined
                };
                await simulateProgress(newItem); // Just visuals for the steps
            };
            reader.readAsDataURL(file);
        } catch(e) { 
            console.error(e); 
            setInputMode('universal'); // Reset on error
        }
    };

    const handleUrl = async () => {
        if (!inputValue) return;
        setInputMode('processing');
        try {
            // Real Gemini Call
            const analysis = await analyzeContent(inputValue, '', 'text');
             const newItem: ContentItem = {
                id: crypto.randomUUID(),
                title: analysis.title || "New Link",
                platform: Platform.WEB,
                type: ContentType.ARTICLE,
                status: ProcessingStatus.COMPLETED,
                dateSaved: new Date(),
                summary: analysis.summary,
                tags: analysis.tags || [],
                topics: analysis.topics || [],
                actionItems: analysis.actionItems || [],
                url: inputValue,
                connectedIds: []
            };
            await simulateProgress(newItem);
        } catch(e) {
             console.error(e);
             setInputMode('universal');
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[60] flex items-center justify-center p-4"
        >
            <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-2xl bg-[#13131F] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative"
            >
                 <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors z-20">
                    <X size={20} />
                </button>

                <div className="p-12 min-h-[400px] flex flex-col justify-center relative">
                    {/* Decorative Gradients */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                        <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.05),transparent_70%)]" />
                    </div>

                    <AnimatePresence mode="wait">
                        {inputMode === 'universal' ? (
                            <motion.div 
                                key="input"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center text-center z-10"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20">
                                    <Sparkles className="text-white" size={32} />
                                </div>
                                <h2 className="text-3xl font-display font-bold text-white mb-2">Add to Knowledge Cloud</h2>
                                <p className="text-gray-400 mb-8 max-w-md">Drop any PDF, Video, Audio, or paste a URL. Gemini will analyze, categorize, and link it.</p>

                                <div 
                                    className={`w-full p-1 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 transition-all duration-300 ${dragActive ? 'scale-[1.02] ring-2 ring-indigo-500' : ''}`}
                                    onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                                    onDragLeave={() => setDragActive(false)}
                                    onDrop={(e) => { 
                                        e.preventDefault(); 
                                        setDragActive(false);
                                        if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
                                    }}
                                >
                                    <div className="bg-[#0A0A0F] rounded-xl p-6 flex flex-col gap-4">
                                        {/* URL Input */}
                                        <div className="flex gap-2">
                                            <div className="flex-1 relative">
                                                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                                <input 
                                                    type="text" 
                                                    placeholder="Paste URL (YouTube, LinkedIn, Article)..."
                                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                                                    value={inputValue}
                                                    onChange={(e) => setInputValue(e.target.value)}
                                                    onKeyDown={(e) => e.key === 'Enter' && handleUrl()}
                                                />
                                            </div>
                                            <button 
                                                onClick={handleUrl}
                                                disabled={!inputValue}
                                                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 rounded-xl font-medium transition-colors"
                                            >
                                                Analyze
                                            </button>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="h-px flex-1 bg-white/5" />
                                            <span className="text-xs text-gray-600 font-medium uppercase">OR</span>
                                            <div className="h-px flex-1 bg-white/5" />
                                        </div>

                                        {/* File Drop Trigger */}
                                        <button 
                                            onClick={() => fileInputRef.current?.click()}
                                            className="w-full py-8 border-2 border-dashed border-white/10 rounded-xl hover:bg-white/5 hover:border-indigo-500/30 transition-all group"
                                        >
                                            <div className="flex flex-col items-center gap-2">
                                                <Upload className="text-gray-500 group-hover:text-indigo-400 transition-colors" size={24} />
                                                <span className="text-sm text-gray-400">Click to upload or drag and drop</span>
                                                <span className="text-xs text-gray-600">PDF, MP4, MP3, JPG up to 50MB</span>
                                            </div>
                                        </button>
                                        <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="processing"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center w-full max-w-md mx-auto z-10"
                            >
                                <div className="w-full space-y-6">
                                    {STEPS.map((step, idx) => {
                                        const isActive = idx === currentStep;
                                        const isCompleted = idx < currentStep;
                                        
                                        return (
                                            <motion.div 
                                                key={idx}
                                                initial={{ x: -20, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                transition={{ delay: idx * 0.1 }}
                                                className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-500 ${
                                                    isActive 
                                                    ? 'bg-indigo-500/10 border-indigo-500/50 shadow-lg shadow-indigo-900/20' 
                                                    : isCompleted 
                                                        ? 'bg-white/5 border-white/5 opacity-50' 
                                                        : 'bg-transparent border-transparent opacity-30'
                                                }`}
                                            >
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                                                    isActive ? 'bg-indigo-500 text-white' : isCompleted ? 'bg-green-500 text-white' : 'bg-white/10 text-gray-500'
                                                }`}>
                                                    <step.icon size={18} className={isActive ? 'animate-pulse' : ''} />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className={`font-medium ${isActive ? 'text-white' : 'text-gray-400'}`}>{step.label}</h3>
                                                    {isActive && (
                                                        <motion.div className="h-1 bg-indigo-500/30 rounded-full mt-2 overflow-hidden">
                                                            <motion.div 
                                                                className="h-full bg-indigo-500" 
                                                                initial={{ width: "0%" }}
                                                                animate={{ width: "100%" }}
                                                                transition={{ duration: 1.5, ease: "linear" }}
                                                            />
                                                        </motion.div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Importer;
