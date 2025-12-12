import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Video, FileText, Mic, BrainCircuit, Wand2, Check } from 'lucide-react';
import { ContentItem, OutputFormat } from '../types';
import { synthesizeContent } from '../services/geminiService';

interface OutputGeneratorProps {
    items: ContentItem[];
    onClose: () => void;
}

const OutputGenerator: React.FC<OutputGeneratorProps> = ({ items, onClose }) => {
    const [selectedFormat, setSelectedFormat] = useState<OutputFormat | null>(null);
    const [generatedContent, setGeneratedContent] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!selectedFormat) return;
        setLoading(true);
        try {
            const result = await synthesizeContent(items, selectedFormat);
            setGeneratedContent(result);
        } catch (e) {
            console.error(e);
        }
        setLoading(false);
    };

    const FORMATS = [
        { id: OutputFormat.SUMMARY_VIDEO, label: 'Viral Video Script', icon: Video, desc: '60s script for TikTok/Reels' },
        { id: OutputFormat.STUDY_GUIDE, label: 'Study Guide', icon: FileText, desc: 'Structured objectives & quiz' },
        { id: OutputFormat.PODCAST_SCRIPT, label: 'Podcast Script', icon: Mic, desc: 'Conversational dialogue' },
        { id: OutputFormat.FLASHCARDS, label: 'Flashcards', icon: BrainCircuit, desc: 'Active recall set' },
    ];

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[70] flex items-center justify-center p-4">
            <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-4xl bg-[#13131F] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[80vh]"
            >
                {/* Left: Configuration */}
                <div className="w-full md:w-1/3 bg-[#0A0A0F] border-r border-white/5 flex flex-col p-6">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <Wand2 className="text-indigo-400" /> Synthesis
                        </h2>
                        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400">
                            <X size={18} />
                        </button>
                    </div>

                    <div className="mb-6">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Sources</p>
                        <div className="flex -space-x-2 overflow-hidden mb-2">
                             {items.slice(0, 4).map((item, i) => (
                                 <div key={i} className="w-8 h-8 rounded-full border border-[#0A0A0F] bg-gray-800 flex items-center justify-center text-xs text-white">
                                     {item.title[0]}
                                 </div>
                             ))}
                             {items.length > 4 && (
                                 <div className="w-8 h-8 rounded-full border border-[#0A0A0F] bg-gray-800 flex items-center justify-center text-xs text-gray-400">
                                     +{items.length - 4}
                                 </div>
                             )}
                        </div>
                        <p className="text-xs text-gray-400">{items.length} items selected</p>
                    </div>

                    <div className="flex-1 space-y-3">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Output Format</p>
                        {FORMATS.map((fmt) => (
                            <button
                                key={fmt.id}
                                onClick={() => setSelectedFormat(fmt.id)}
                                className={`w-full text-left p-4 rounded-xl border transition-all ${
                                    selectedFormat === fmt.id 
                                    ? 'bg-indigo-600 border-indigo-500 text-white' 
                                    : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                            >
                                <div className="flex items-center gap-3 mb-1">
                                    <fmt.icon size={18} />
                                    <span className="font-semibold text-sm">{fmt.label}</span>
                                </div>
                                <p className={`text-xs ${selectedFormat === fmt.id ? 'text-indigo-200' : 'text-gray-600'}`}>{fmt.desc}</p>
                            </button>
                        ))}
                    </div>

                    <button 
                        onClick={handleGenerate}
                        disabled={!selectedFormat || loading}
                        className="mt-6 w-full py-4 rounded-xl bg-white text-black font-bold disabled:opacity-50 hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                Synthesizing...
                            </>
                        ) : (
                            <>
                                Generate Output
                                <Wand2 size={16} />
                            </>
                        )}
                    </button>
                </div>

                {/* Right: Preview */}
                <div className="flex-1 bg-[#13131F] relative flex flex-col">
                    {generatedContent ? (
                        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
                            <div className="max-w-2xl mx-auto bg-white text-black p-8 rounded-sm shadow-xl min-h-full whitespace-pre-wrap font-mono text-sm leading-relaxed">
                                {generatedContent}
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 opacity-30">
                            <div className="w-32 h-32 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center mb-6">
                                <FileText size={48} className="text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Ready to Create</h3>
                            <p className="text-gray-400 max-w-xs">Select a format on the left to transform your knowledge into something new.</p>
                        </div>
                    )}
                    
                    {generatedContent && (
                        <div className="p-4 border-t border-white/5 bg-[#0A0A0F] flex justify-end gap-3">
                            <button className="px-4 py-2 rounded-lg border border-white/10 text-white text-sm hover:bg-white/5">Copy Text</button>
                            <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500">Download PDF</button>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default OutputGenerator;
