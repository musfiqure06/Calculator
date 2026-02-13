import type { CalculatorMode } from '../../lib/math-utils';
import { motion } from 'framer-motion';
import { Calculator, Binary, Activity, PieChart } from 'lucide-react';

interface ModeSwitcherProps {
  currentMode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
}

export const ModeSwitcher = ({ currentMode, onModeChange }: ModeSwitcherProps) => {
  const modes = [
    { id: 'standard', label: 'Standard', icon: Calculator },
    { id: 'scientific', label: 'Scientific', icon: Activity },
    { id: 'programmer', label: 'Programmer', icon: Binary },
    { id: 'statistics', label: 'Statistics', icon: PieChart },
  ] as const;

  return (
    <div className="flex p-1 bg-black/20 backdrop-blur-md rounded-xl border border-white/5 mb-4 overflow-x-auto gap-1">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isActive = currentMode === mode.id;
        
        return (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            className={`relative flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              isActive ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeMode"
                className="absolute inset-0 bg-white/10 rounded-lg shadow-sm backdrop-blur-sm border border-white/10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <Icon className="w-4 h-4 mr-2 relative z-10" />
            <span className="relative z-10">{mode.label}</span>
          </button>
        );
      })}
    </div>
  );
};
