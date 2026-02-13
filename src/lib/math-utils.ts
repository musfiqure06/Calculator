import { create, all } from 'mathjs';

const math = create(all, {
  number: 'BigNumber',
  precision: 64
});

export type CalculatorMode = 'standard' | 'scientific' | 'programmer' | 'statistics';

export const evaluateExpression = (expression: string): string => {
  try {
    // Replace visual symbols with mathjs compatible ones
    const sanitized = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt')
      .replace(/\^/g, '^')
      .replace(/e/g, 'e');

    const result = math.evaluate(sanitized);
    
    if (result === undefined || result === null) return '';
    return math.format(result, { precision: 14 });
  } catch (error) {
    throw new Error('Invalid Expression');
  }
};

export const solveQuadratic = (a: number, b: number, c: number) => {
  const d = b * b - 4 * a * c;
  if (d < 0) return { x1: 'Complex', x2: 'Complex' };
  const x1 = (-b + Math.sqrt(d)) / (2 * a);
  const x2 = (-b - Math.sqrt(d)) / (2 * a);
  return { x1, x2 };
};

export const calculateStats = (numbers: number[]) => {
  if (numbers.length === 0) return null;
  const mean = math.mean(numbers);
  const median = math.median(numbers);
  const mode = math.mode(numbers);
  const std = math.std(numbers);
  const variance = math.variance(numbers);
  return { mean, median, mode, std, variance };
};

export const baseConvert = (value: string, fromBase: number, toBase: number): string => {
  try {
    const decimal = parseInt(value, fromBase);
    if (isNaN(decimal)) return 'Error';
    return decimal.toString(toBase).toUpperCase();
  } catch {
    return 'Error';
  }
};
