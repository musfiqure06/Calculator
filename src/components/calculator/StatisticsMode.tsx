import { useState } from 'react';
import { CalculatorButton } from '../ui/Button';
import { calculateStats } from '../../lib/math-utils';
import { Trash2, Plus } from 'lucide-react';

export const StatisticsMode = () => {
  const [data, setData] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addData = () => {
    const num = parseFloat(inputValue);
    if (!isNaN(num)) {
      setData([...data, num]);
      setInputValue('');
    }
  };

  const clearData = () => setData([]);
  
  const stats = calculateStats(data);

  return (
    <div className="flex flex-col gap-4 p-4 h-full">
      <div className="flex gap-2">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter number"
          className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors"
          onKeyDown={(e) => e.key === 'Enter' && addData()}
        />
        <CalculatorButton onClick={addData} variant="accent" className="w-12 h-10 p-0">
          <Plus className="w-5 h-5" />
        </CalculatorButton>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/20 rounded-xl border border-white/10 p-4 h-64 overflow-y-auto">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">Dataset ({data.length})</span>
            <button onClick={clearData} className="text-red-400 hover:text-red-300">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-1">
            {data.map((num, i) => (
              <div key={i} className="bg-white/5 px-3 py-1 rounded text-sm font-mono flex justify-between">
                <span className="text-gray-500">#{i + 1}</span>
                <span>{num}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-black/20 rounded-xl border border-white/10 p-4 space-y-2 font-mono">
          <StatRow label="Mean" value={stats?.mean} />
          <StatRow label="Median" value={stats?.median} />
          <StatRow label="Mode" value={stats?.mode?.toString()} />
          <StatRow label="Std Dev" value={stats?.std} />
          <StatRow label="Variance" value={stats?.variance} />
        </div>
      </div>
    </div>
  );
};

const StatRow = ({ label, value }: { label: string, value: any }) => (
  <div className="flex justify-between border-b border-white/5 pb-1">
    <span className="text-gray-400 text-sm">{label}</span>
    <span className="text-cyan-300 text-sm">{value !== undefined && value !== null ? Number(value).toFixed(4) : '-'}</span>
  </div>
);
