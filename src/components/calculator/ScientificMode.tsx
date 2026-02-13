import { CalculatorButton } from '../ui/Button';
import { useCalculator } from '../../hooks/useCalculator';

interface ScientificModeProps {
  calc: ReturnType<typeof useCalculator>;
}

export const ScientificMode = ({ calc }: ScientificModeProps) => {
  const { handleInput, handleOperator, calculate, clear, backspace } = calc;

  const buttons = [
    // Row 1
    { label: '2nd', action: () => {}, variant: 'secondary' },
    { label: 'deg', action: () => {}, variant: 'secondary' },
    { label: 'sin', action: () => handleOperator('sin('), variant: 'secondary' },
    { label: 'cos', action: () => handleOperator('cos('), variant: 'secondary' },
    { label: 'tan', action: () => handleOperator('tan('), variant: 'secondary' },
    
    // Row 2
    { label: 'xʸ', action: () => handleOperator('^'), variant: 'secondary' },
    { label: 'log', action: () => handleOperator('log('), variant: 'secondary' },
    { label: 'ln', action: () => handleOperator('ln('), variant: 'secondary' },
    { label: '(', action: () => handleInput('('), variant: 'secondary' },
    { label: ')', action: () => handleInput(')'), variant: 'secondary' },
    
    // Row 3
    { label: '√', action: () => handleOperator('sqrt('), variant: 'secondary' },
    { label: 'C', action: () => clear(), variant: 'danger' },
    { label: '⌫', action: () => backspace(), variant: 'danger' },
    { label: '%', action: () => handleOperator('%'), variant: 'secondary' },
    { label: '÷', action: () => handleOperator('/'), variant: 'accent' },

    // Row 4
    { label: 'x!', action: () => handleOperator('!'), variant: 'secondary' },
    { label: '7', action: () => handleInput('7') },
    { label: '8', action: () => handleInput('8') },
    { label: '9', action: () => handleInput('9') },
    { label: '×', action: () => handleOperator('*'), variant: 'accent' },

    // Row 5
    { label: '1/x', action: () => handleOperator('^(-1)'), variant: 'secondary' },
    { label: '4', action: () => handleInput('4') },
    { label: '5', action: () => handleInput('5') },
    { label: '6', action: () => handleInput('6') },
    { label: '-', action: () => handleOperator('-'), variant: 'accent' },

    // Row 6
    { label: 'π', action: () => handleInput('pi'), variant: 'secondary' },
    { label: '1', action: () => handleInput('1') },
    { label: '2', action: () => handleInput('2') },
    { label: '3', action: () => handleInput('3') },
    { label: '+', action: () => handleOperator('+'), variant: 'accent' },

    // Row 7
    { label: 'e', action: () => handleInput('e'), variant: 'secondary' },
    { label: '±', action: () => handleInput('-'), variant: 'secondary' },
    { label: '0', action: () => handleInput('0') },
    { label: '.', action: () => handleInput('.') },
    { label: '=', action: () => calculate(), variant: 'accent', className: 'bg-cyan-600 hover:bg-cyan-500 border-cyan-400' },
  ];

  return (
    <div className="grid grid-cols-5 gap-2 p-4">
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
