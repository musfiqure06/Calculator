import { CalculatorButton } from '../ui/Button';
import { useCalculator } from '../../hooks/useCalculator';

interface StandardModeProps {
  calc: ReturnType<typeof useCalculator>;
}

export const StandardMode = ({ calc }: StandardModeProps) => {
  const { handleInput, handleOperator, calculate, clear, backspace } = calc;

  const buttons = [
    { label: '%', action: () => handleOperator('%'), variant: 'secondary' },
    { label: 'CE', action: () => clear(), variant: 'danger' },
    { label: 'C', action: () => clear(), variant: 'danger' },
    { label: '⌫', action: () => backspace(), variant: 'danger' },
    
    { label: '1/x', action: () => handleOperator('^(-1)'), variant: 'secondary' },
    { label: 'x²', action: () => handleOperator('^2'), variant: 'secondary' },
    { label: '√x', action: () => handleOperator('sqrt('), variant: 'secondary' },
    { label: '÷', action: () => handleOperator('/'), variant: 'accent' },
    
    { label: '7', action: () => handleInput('7') },
    { label: '8', action: () => handleInput('8') },
    { label: '9', action: () => handleInput('9') },
    { label: '×', action: () => handleOperator('*'), variant: 'accent' },
    
    { label: '4', action: () => handleInput('4') },
    { label: '5', action: () => handleInput('5') },
    { label: '6', action: () => handleInput('6') },
    { label: '-', action: () => handleOperator('-'), variant: 'accent' },
    
    { label: '1', action: () => handleInput('1') },
    { label: '2', action: () => handleInput('2') },
    { label: '3', action: () => handleInput('3') },
    { label: '+', action: () => handleOperator('+'), variant: 'accent' },
    
    { label: '±', action: () => handleInput('-'), variant: 'secondary' },
    { label: '0', action: () => handleInput('0') },
    { label: '.', action: () => handleInput('.') },
    { label: '=', action: () => calculate(), variant: 'accent', className: 'bg-cyan-600 hover:bg-cyan-500 border-cyan-400' },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 p-4">
      {buttons.map((btn, i) => (
        <CalculatorButton
          key={i}
          variant={btn.variant as any}
          onClick={btn.action}
          className={btn.className}
        >
          {btn.label}
        </CalculatorButton>
      ))}
    </div>
  );
};
