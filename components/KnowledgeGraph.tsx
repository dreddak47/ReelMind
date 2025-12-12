import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ContentItem } from '../types';
import { TOPIC_COLORS } from '../constants';

interface KnowledgeGraphProps {
    items: ContentItem[];
    onSelect: (item: ContentItem) => void;
}

// Simple force-simulation logic for the demo
const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({ items, onSelect }) => {
    const [hoveredNode, setHoveredNode] = useState<string | null>(null);

    // Calculate positions based on topics (Clustering)
    const graphData = useMemo(() => {
        // 1. Identify Unique Topics
        const allTopics = Array.from(new Set(items.flatMap(i => i.topics)));
        
        // 2. Assign center points for topics in a circle
        const topicCenters: Record<string, { x: number, y: number }> = {};
        const radius = 35; // % of container
        allTopics.forEach((topic, i) => {
            const angle = (i / allTopics.length) * 2 * Math.PI;
            topicCenters[topic] = {
                x: 50 + radius * Math.cos(angle),
                y: 50 + radius * Math.sin(angle)
            };
        });

        // 3. Position Nodes near their primary topic center with random jitter
        const nodes = items.map(item => {
            const primaryTopic = item.topics[0] || 'Other';
            const center = topicCenters[primaryTopic] || { x: 50, y: 50 };
            return {
                ...item,
                x: center.x + (Math.random() - 0.5) * 15, // Jitter
                y: center.y + (Math.random() - 0.5) * 15,
                color: TOPIC_COLORS[primaryTopic] || '#FFFFFF'
            };
        });

        // 4. Create Links based on connectedIds OR shared topics
        const links: { source: any, target: any }[] = [];
        nodes.forEach((source, i) => {
            nodes.forEach((target, j) => {
                if (i >= j) return; // Avoid duplicates
                const isConnected = source.connectedIds?.includes(target.id) || 
                                  target.connectedIds?.includes(source.id);
                const sharedTopic = source.topics.some(t => target.topics.includes(t));
                
                if (isConnected || sharedTopic) {
                    links.push({ source, target });
                }
            });
        });

        return { nodes, links };
    }, [items]);

    return (
        <div className="w-full h-[600px] bg-[#05050A] rounded-3xl relative overflow-hidden border border-white/5 shadow-inner">
            {/* Background Grid/Mesh Effect */}
            <div className="absolute inset-0 opacity-20" 
                style={{ 
                    backgroundImage: 'radial-gradient(circle at center, #6366F1 1px, transparent 1px)', 
                    backgroundSize: '40px 40px' 
                }} 
            />
            
            {/* SVG Layer for Connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {graphData.links.map((link, i) => {
                    const isHovered = hoveredNode && (hoveredNode === link.source.id || hoveredNode === link.target.id);
                    return (
                        <motion.line
                            key={i}
                            x1={`${link.source.x}%`}
                            y1={`${link.source.y}%`}
                            x2={`${link.target.x}%`}
                            y2={`${link.target.y}%`}
                            stroke={isHovered ? link.source.color : "rgba(255,255,255,0.1)"}
                            strokeWidth={isHovered ? 2 : 1}
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: isHovered ? 1 : 0.2 }}
                            transition={{ duration: 1 }}
                        />
                    );
                })}
            </svg>

            {/* Nodes */}
            {graphData.nodes.map((node) => (
                <motion.div
                    key={node.id}
                    className="absolute w-4 h-4 -ml-2 -mt-2 rounded-full cursor-pointer z-10"
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ 
                        scale: hoveredNode === node.id ? 2 : 1, 
                        opacity: hoveredNode && hoveredNode !== node.id ? 0.3 : 1,
                        boxShadow: `0 0 20px ${node.color}`
                    }}
                    whileHover={{ scale: 2.5 }}
                    onHoverStart={() => setHoveredNode(node.id)}
                    onHoverEnd={() => setHoveredNode(null)}
                    onClick={() => onSelect(node)}
                >
                    <div className="w-full h-full rounded-full bg-white relative">
                        <div className="absolute inset-0 rounded-full opacity-50 animate-pulse" style={{ backgroundColor: node.color }} />
                        <div className="absolute inset-0.5 rounded-full bg-[#0A0A0F]" />
                        <div className="absolute inset-1 rounded-full" style={{ backgroundColor: node.color }} />
                    </div>

                    {/* Tooltip */}
                    <AnimatePresence>
                        {hoveredNode === node.id && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-3 py-2 rounded-lg border border-white/10 whitespace-nowrap min-w-[150px] z-20 pointer-events-none"
                            >
                                <p className="text-xs font-bold text-white mb-1">{node.title}</p>
                                <div className="flex gap-1">
                                    {node.topics.slice(0, 2).map(t => (
                                        <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-gray-300">{t}</span>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            ))}

            {/* Ambient Particles */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={`p-${i}`}
                    className="absolute w-1 h-1 bg-white rounded-full opacity-20"
                    initial={{ 
                        x: Math.random() * 100 + '%', 
                        y: Math.random() * 100 + '%' 
                    }}
                    animate={{ 
                        y: [null, Math.random() * 100 + '%'],
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{ 
                        duration: 10 + Math.random() * 20, 
                        repeat: Infinity,
                        ease: "linear" 
                    }}
                />
            ))}
        </div>
    );
};

export default KnowledgeGraph;
