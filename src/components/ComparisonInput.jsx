import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const ComparisonInput = ({ onSubmit, isAnalyzing }) => {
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

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        onSubmit({
            optionA: formData.get('optionA'),
            optionB: formData.get('optionB'),
            context: formData.get('context'),
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-[700px] mx-auto"
        >
            <form
                ref={containerRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onSubmit={handleSubmit}
                className="glass border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col gap-10 relative overflow-hidden group backdrop-blur-xl"
            >
                <div
                    className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 -z-10"
                    style={{
                        opacity,
                        background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.06), transparent 40%)`
                    }}
                />

                {/* Header */}
                <div className="text-center mb-6 relative z-10 space-y-2">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">Comparison Engine</h2>
                    <p className="text-slate-400 text-sm md:text-base font-light">Evaluate trade-offs with AI-driven precision.</p>
                </div>

                {/* Inputs Row */}
                <div className="flex flex-col md:flex-row gap-6 items-end relative z-10">

                    {/* Option A */}
                    <div className="flex-1 w-full space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest ml-1">Option A</label>
                        <input
                            name="optionA"
                            type="text"
                            placeholder="e.g. Next.js"
                            required
                            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:bg-white/[0.05] focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all font-medium text-lg text-center"
                        />
                    </div>

                    {/* VS Badge - Minimal */}
                    <div className="flex items-center justify-center pb-4 px-2 opacity-50">
                        <span className="text-slate-600 font-display font-bold text-sm italic">VS</span>
                    </div>

                    {/* Option B */}
                    <div className="flex-1 w-full space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest ml-1">Option B</label>
                        <input
                            name="optionB"
                            type="text"
                            placeholder="e.g. Remix"
                            required
                            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:bg-white/[0.05] focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all font-medium text-lg text-center"
                        />
                    </div>
                </div>

                {/* Context Input */}
                <div className="space-y-2 relative z-10">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest ml-1">Context & Constraints</label>
                    <textarea
                        name="context"
                        rows="3"
                        placeholder="Briefly describe your project requirements..."
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:bg-white/[0.05] focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all font-medium resize-none text-base leading-relaxed"
                    />
                </div>

                {/* Action Button - refined */}
                <button
                    type="submit"
                    disabled={isAnalyzing}
                    className="w-full py-4 bg-white text-black hover:bg-slate-200 rounded-xl font-bold text-lg transition-all transform active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed mt-4 relative z-10 shadow-xl shadow-white/5"
                >
                    {isAnalyzing ? "Analyzing..." : "Analyze Options"}
                </button>
            </form>
        </motion.div>
    );
};

export default ComparisonInput;
