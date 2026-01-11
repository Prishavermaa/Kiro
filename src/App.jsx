import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale } from 'lucide-react';
import ComparisonInput from './components/ComparisonInput';
import ResultCard from './components/ResultCard';

import { getAnalysis } from './data/mockData';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = ({ optionA, optionB, context }) => {
    setLoading(true);
    setTimeout(() => {
      const analysis = getAnalysis(optionA, optionB, context);
      setResult(analysis);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="h-screen w-full bg-[#0B0C10] text-white font-sans selection:bg-blue-500/30 flex flex-col relative overflow-hidden">



      {/* Animated Aurora Background - Ambient & Professional */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden bg-[#0f172a]">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[100px] animate-aurora-1 mix-blend-screen" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-slate-800/30 rounded-full blur-[100px] animate-aurora-2 mix-blend-screen" />
        <div className="absolute -bottom-32 left-1/3 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px] animate-aurora-3 mix-blend-screen" />
      </div>

      <main className="relative z-10 container mx-auto px-4 flex-grow flex flex-col justify-center items-center h-full overflow-y-auto no-scrollbar py-10">

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="search"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              className="w-full max-w-4xl mx-auto"
            >
              <ComparisonInput onSubmit={handleAnalyze} isAnalyzing={loading} />
              <p className="text-center text-slate-600 text-xs mt-8">© 2026 The Referee. Built for AI for Bharat.</p>
            </motion.div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ResultCard key="result" result={result} onReset={() => setResult(null)} />
            </div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}

export default App;
