import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Zap, Layers, Play } from 'lucide-react';

interface LandingPageProps {
    onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
    return (
        <div className="min-h-screen bg-[#0A0A0F] text-white overflow-hidden font-sans">
            {/* Background Effects */}
            <div className="fixed inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-purple-600/20 rounded-full blur-[100px]" />
                <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[150px]" />
            </div>

            {/* Nav */}
            <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold">R</div>
                    <span className="text-xl font-bold tracking-tight">ReelMind</span>
                </div>
                <div className="flex items-center gap-6">
                    <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Features</button>
                    <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Pricing</button>
                    <button 
                        onClick={onGetStarted}
                        className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/5 backdrop-blur-md text-sm font-medium transition-all"
                    >
                        Sign In
                    </button>
                </div>
            </nav>

            {/* Hero */}
            <main className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6"
                    >
                        <Zap size={12} className="fill-current" />
                        <span>Powered by Gemini 2.5 Flash & 3 Pro</span>
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-7xl font-bold tracking-tight mb-8"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">Transform Scroll into</span>
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Actionable Knowledge</span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-400 max-w-2xl mb-10 leading-relaxed"
                    >
                        ReelMind captures your fleeting digital discoveries—reels, tweets, and articles—and uses advanced AI to organize, summarize, and turn them into a structured learning path.
                    </motion.p>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <button 
                            onClick={onGetStarted}
                            className="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 group"
                        >
                            Get Started Free
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 backdrop-blur-sm text-white font-semibold transition-all flex items-center justify-center gap-2">
                            <Play size={18} />
                            Watch Demo
                        </button>
                    </motion.div>
                </div>

                {/* Simulated 3D Dashboard Preview */}
                <motion.div 
                    initial={{ opacity: 0, y: 40, rotateX: 10 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="relative rounded-xl border border-white/10 bg-[#13131F]/80 backdrop-blur-2xl shadow-2xl overflow-hidden aspect-[16/9] max-w-5xl mx-auto group"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-purple-500/5" />
                    {/* Abstract UI Representation */}
                    <div className="p-8 h-full flex gap-6">
                        <div className="w-16 md:w-56 h-full bg-white/5 rounded-lg border border-white/5" />
                        <div className="flex-1 flex flex-col gap-6">
                            <div className="h-32 w-full bg-white/5 rounded-lg border border-white/5" />
                            <div className="flex-1 grid grid-cols-3 gap-6">
                                <div className="bg-white/5 rounded-lg border border-white/5" />
                                <div className="bg-white/5 rounded-lg border border-white/5" />
                                <div className="bg-white/5 rounded-lg border border-white/5" />
                            </div>
                        </div>
                    </div>
                    
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
                    {[
                        { icon: Brain, title: "Deep Understanding", desc: "Gemini 3 Pro analyzes video content, extracting meaning, not just keywords." },
                        { icon: Layers, title: "Automated Organization", desc: "Content is auto-tagged and categorized into a semantic knowledge graph." },
                        { icon: Zap, title: "Instant Action Items", desc: "Turn passive consumption into active to-do lists and learning goals." }
                    ].map((feature, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all backdrop-blur-sm group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default LandingPage;
