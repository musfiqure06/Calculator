import { useState } from 'react';
import { CalculatorButton } from '../ui/Button';
import { useCalculator } from '../../hooks/useCalculator';

interface ProgrammerModeProps {
  calc: ReturnType<typeof useCalculator>;
}

export const ProgrammerMode = ({ calc }: ProgrammerModeProps) => {
  const { handleInput, handleOperator, calculate, clear, display } = calc;
  const [base, setBase] = useState<10 | 2 | 8 | 16>(10);

  // Helper to convert current display value to other bases for display
  const getBaseValue = (b: number) => {
    try {
      const val = parseInt(display, base); // Parse current display as current base
      if (isNaN(val)) return '0';
      return val.toString(b).toUpperCase();
    } catch {
      return 'Error';
    }
  };

  const switchBase = (newBase: 10 | 2 | 8 | 16) => {
    // Convert current value to new base
    try {
      const val = parseInt(display, base);
      if (!isNaN(val)) {
        calc.setDisplay(val.toString(newBase).toUpperCase());
        setBase(newBase);
      }
    } catch {}
  };

  const buttons = [
    // Hex keys A-F
    { label: 'A', action: () => handleInput('A'), disabled: base !== 16 },
    { label: 'B', action: () => handleInput('B'), disabled: base !== 16 },
    { label: 'C', action: () => handleInput('C'), disabled: base !== 16 },
    { label: 'D', action: () => handleInput('D'), disabled: base !== 16 },
    { label: 'E', action: () => handleInput('E'), disabled: base !== 16 },
    { label: 'F', action: () => handleInput('F'), disabled: base !== 16 },
    
    // Bitwise
    { label: 'AND', action: () => handleOperator('&'), variant: 'secondary' },
    { label: 'OR', action: () => handleOperator('|'), variant: 'secondary' },
    { label: 'XOR', action: () => handleOperator('^|'), variant: 'secondary' }, // Custom operator for XOR
    { label: 'NOT', action: () => handleOperator('~'), variant: 'secondary' },
    
    // Standard Num Pad (filtered by base)
    { label: '7', action: () => handleInput('7'), disabled: base < 8 },
    { label: '8', action: () => handleInput('8'), disabled: base < 9 },
    { label: '9', action: () => handleInput('9'), disabled: base < 10 },
    { label: '÷', action: () => handleOperator('/'), variant: 'accent' },

    { label: '4', action: () => handleInput('4'), disabled: base < 5 },
    { label: '5', action: () => handleInput('5'), disabled: base < 6 },
    { label: '6', action: () => handleInput('6'), disabled: base < 7 },
    { label: '×', action: () => handleOperator('*'), variant: 'accent' },

    { label: '1', action: () => handleInput('1'), disabled: base < 2 },
    { label: '2', action: () => handleInput('2'), disabled: base < 3 },
    { label: '3', action: () => handleInput('3'), disabled: base < 4 },
    { label: '-', action: () => handleOperator('-'), variant: 'accent' },

    { label: '0', action: () => handleInput('0') },
    { label: '.', action: () => handleInput('.'), disabled: true }, // No float in programmer mode usually
    { label: 'C', action: () => clear(), variant: 'danger' },
    { label: '+', action: () => handleOperator('+'), variant: 'accent' },
    
    { label: '(', action: () => handleInput('('), variant: 'secondary' },
    { label: ')', action: () => handleInput(')'), variant: 'secondary' },
    { label: '=', action: () => calculate(), variant: 'accent', className: 'col-span-2 bg-cyan-600' },
  ];

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Base Display Panel */}
      <div className="grid grid-cols-1 gap-2 bg-black/20 p-4 rounded-xl border border-white/5 font-mono text-sm">
        <button onClick={() => switchBase(16)} className={`flex justify-between p-2 rounded ${base === 16 ? 'bg-cyan-500/20 text-cyan-300' : 'text-gray-400'}`}>
          <span>HEX</span> <span>{getBaseValue(16)}</span>
        </button>
        <button onClick={() => switchBase(10)} className={`flex justify-between p-2 rounded ${base === 10 ? 'bg-cyan-500/20 text-cyan-300' : 'text-gray-400'}`}>
          <span>DEC</span> <span>{getBaseValue(10)}</span>
        </button>
        <button onClick={() => switchBase(8)} className={`flex justify-between p-2 rounded ${base === 8 ? 'bg-cyan-500/20 text-cyan-300' : 'text-gray-400'}`}>
          <span>OCT</span> <span>{getBaseValue(8)}</span>
        </button>
        <button onClick={() => switchBase(2)} className={`flex justify-between p-2 rounded ${base === 2 ? 'bg-cyan-500/20 text-cyan-300' : 'text-gray-400'}`}>
          <span>BIN</span> <span>{getBaseValue(2)}</span>
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {buttons.map((btn, i) => (
          <CalculatorButton
            key={i}
            variant={btn.variant as any}
            onClick={btn.action}
            disabled={btn.disabled}
            className={btn.className + (btn.disabled ? ' opacity-20 cursor-not-allowed' : '')}
          >
            {btn.label}
          </CalculatorButton>
        ))}
      </div>
    </div>
  );
};
