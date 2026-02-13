import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../components/ui/Button';

interface DisplayProps {
  value: string;
  expression: string;
  error: string | null;
}

export const Display = ({ value, expression, error }: DisplayProps) => {
  return (
    <div className="relative w-full rounded-2xl bg-black/20 backdrop-blur-xl border border-white/10 p-6 mb-4 text-right overflow-hidden shadow-inner">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-50" />
      
      <div className="h-8 text-gray-400 text-sm font-mono mb-1 overflow-hidden text-ellipsis whitespace-nowrap">
        {expression}
      </div>
      
      <AnimatePresence mode="wait">
        {error ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-4xl font-bold text-red-400"
          >
            {error}
          </motion.div>
        ) : (
          <motion.div
            key="value"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "text-5xl font-bold tracking-tight text-white break-all font-mono",
              value.length > 12 && "text-3xl",
              value.length > 20 && "text-2xl"
            )}
          >
            {value}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
