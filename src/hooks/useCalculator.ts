import { useState, useEffect } from 'react';
import { evaluateExpression } from '../lib/math-utils';

export type HistoryItem = {
  expression: string;
  result: string;
  timestamp: number;
};

export const useCalculator = () => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [memory, setMemory] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [isNewCalculation, setIsNewCalculation] = useState(true);

  useEffect(() => {
    const savedHistory = localStorage.getItem('calc_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const addToHistory = (expr: string, res: string) => {
    const newItem = { expression: expr, result: res, timestamp: Date.now() };
    const newHistory = [newItem, ...history].slice(0, 50);
    setHistory(newHistory);
    localStorage.setItem('calc_history', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('calc_history');
  };

  const handleInput = (value: string) => {
    setError(null);
    if (isNewCalculation) {
      setDisplay(value);
      setIsNewCalculation(false);
    } else {
      setDisplay(display === '0' ? value : display + value);
    }
  };

  const handleOperator = (op: string) => {
    setError(null);
    setIsNewCalculation(false);
    // Prevent multiple operators in a row if needed, or let mathjs handle it
    setDisplay(display + op);
  };

  const calculate = () => {
    try {
      const result = evaluateExpression(display);
      addToHistory(display, result);
      setDisplay(result);
      setExpression(display + ' =');
      setIsNewCalculation(true);
    } catch (err) {
      setError('Error');
      setIsNewCalculation(true);
    }
  };

  const clear = () => {
    setDisplay('0');
    setExpression('');
    setError(null);
    setIsNewCalculation(true);
  };

  const backspace = () => {
    if (isNewCalculation) {
      clear();
      return;
    }
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };

  const memoryAdd = () => {
    try {
      const val = parseFloat(display);
      setMemory(m => m + val);
    } catch {}
  };

  const memorySubtract = () => {
    try {
      const val = parseFloat(display);
      setMemory(m => m - val);
    } catch {}
  };

  const memoryRecall = () => {
    setDisplay(memory.toString());
    setIsNewCalculation(true);
  };

  const memoryClear = () => setMemory(0);

  return {
    display,
    expression,
    history,
    error,
    handleInput,
    handleOperator,
    calculate,
    clear,
    backspace,
    memoryAdd,
    memorySubtract,
    memoryRecall,
    memoryClear,
    clearHistory,
    setDisplay
  };
};
