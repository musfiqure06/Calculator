import { useState } from 'react';
import { useCalculator } from '../../hooks/useCalculator';
import type { CalculatorMode } from '../../lib/math-utils';
import { Display } from './Display';
import { ModeSwitcher } from './ModeSwitcher';
import { StandardMode } from './StandardMode';
import { ScientificMode } from './ScientificMode';
import { ProgrammerMode } from './ProgrammerMode';
import { StatisticsMode } from './StatisticsMode';
import { HistoryPanel } from './HistoryPanel';
import { Calculator as CalcIcon, History } from 'lucide-react';
import { motion } from 'framer-motion';

export const Calculator = () => {
  const [mode, setMode] = useState<CalculatorMode>('standard');
  const [showHistory, setShowHistory] = useState(false);
  const calc = useCalculator();

  return (
    <div className="relative w-full max-w-md mx-auto glass-panel rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col h-[85vh] md:h-auto md:min-h-[700px]">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/5 bg-black/20 backdrop-blur-md z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <CalcIcon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-wide">INFINITY</h1>
            <p className="text-[10px] text-cyan-400 font-mono tracking-wider">SCIENTIFIC</p>
          </div>
        </div>
        
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className={`p-2 rounded-lg transition-colors ${showHistory ? 'bg-white/10 text-cyan-400' : 'hover:bg-white/5 text-gray-400'}`}
        >
          <History className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col p-4 overflow-hidden relative z-10">
        <Display 
          value={calc.display} 
          expression={calc.expression}
          error={calc.error}
        />
        
        <ModeSwitcher currentMode={mode} onModeChange={setMode} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar relative">
          <motion.div
            key={mode}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {mode === 'standard' && <StandardMode calc={calc} />}
            {mode === 'scientific' && <ScientificMode calc={calc} />}
            {mode === 'programmer' && <ProgrammerMode calc={calc} />}
            {mode === 'statistics' && <StatisticsMode />}
          </motion.div>
        </div>
      </div>

      {/* History Sidebar */}
      <HistoryPanel 
        isOpen={showHistory} 
        onClose={() => setShowHistory(false)}
        history={calc.history}
        onClear={calc.clearHistory}
        onSelect={(val) => {
          calc.setDisplay(val);
          setShowHistory(false);
        }}
      />

      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[100px]" />
      </div>
    </div>
  );
};
