import { motion, AnimatePresence } from 'framer-motion';
import type { HistoryItem } from '../../hooks/useCalculator';
import { Trash2, Clock, X } from 'lucide-react';

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onClear: () => void;
  onSelect: (result: string) => void;
}

export const HistoryPanel = ({ isOpen, onClose, history, onClear, onSelect }: HistoryPanelProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          className="absolute inset-y-0 right-0 w-80 bg-black/80 backdrop-blur-2xl border-l border-white/10 z-50 shadow-2xl"
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center text-white font-medium">
                <Clock className="w-5 h-5 mr-2 text-cyan-400" />
                History
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {history.length === 0 ? (
                <div className="text-center text-gray-500 mt-10">No history yet</div>
              ) : (
                history.map((item, index) => (
                  <motion.button
                    key={item.timestamp}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => onSelect(item.result)}
                    className="w-full text-right p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all group"
                  >
                    <div className="text-xs text-gray-400 mb-1 group-hover:text-cyan-400 transition-colors">
                      {item.expression} =
                    </div>
                    <div className="text-lg font-mono text-white font-medium">
                      {item.result}
                    </div>
                  </motion.button>
                ))
              )}
            </div>

            <div className="p-4 border-t border-white/10">
              <button
                onClick={onClear}
                className="w-full flex items-center justify-center p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear History
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
