import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

const ResultCard = ({ result, onReset }) => {
    const containerRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        setOpacity(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-5xl mx-auto space-y-12"
        >
            {/* Verdict Header */}
            <div className="text-center space-y-8">
                <button onClick={onReset} className="text-slate-500 hover:text-white text-xs uppercase tracking-widest font-bold transition-colors bg-white/5 px-4 py-2 rounded-full">
                    ← New Analysis
                </button>
                <div className="py-4">
                    <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-none mb-6 tracking-tight heading-gradient">
                        {result.verdict}
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed max-w-4xl mx-auto text-balance">
                        {result.summary}
                    </p>
                </div>
            </div>

            {/* Winner Badge - Minimal */}
            <div className="flex items-center justify-center gap-4">
                <span className="text-slate-500 text-sm font-bold uppercase tracking-widest">Recommendation</span>
                <span className="bg-white text-black px-6 py-2 rounded-full text-base font-bold shadow-lg shadow-white/20">
                    {result.winner_name}
                </span>
            </div>

            {/* Trade-offs Grid */}
            <div
                className="grid md:grid-cols-3 gap-6 pt-8 border-t border-white/5"
            >
                {result.tradeoffs.map((item, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * idx }}
                        className="glass-card flex flex-col items-start gap-4"
                    >
                        <div className="w-full flex justify-between items-start border-b border-white/5 pb-4 mb-2">
                            <h3 className="text-white font-display font-semibold text-lg tracking-tight">{item.aspect}</h3>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">{item.winner} wins</span>
                        </div>

                        <p className="text-slate-400 text-sm leading-7">
                            {item.comment}
                        </p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default ResultCard;
