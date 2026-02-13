import type { LucideIcon } from 'lucide-react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: 'default' | 'accent' | 'secondary' | 'ghost' | 'danger' | 'success';
  icon?: LucideIcon;
  label?: string;
}

export const CalculatorButton = ({ 
  variant = 'default', 
  className, 
  children, 
  icon: Icon,
  label,
  ...props 
}: ButtonProps) => {
  const variants = {
    default: 'bg-white/5 hover:bg-white/10 text-white border-white/10',
    accent: 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]',
    secondary: 'bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border-purple-500/30',
    ghost: 'bg-transparent hover:bg-white/5 text-gray-400',
    danger: 'bg-red-500/20 hover:bg-red-500/30 text-red-300 border-red-500/30',
    success: 'bg-green-500/20 hover:bg-green-500/30 text-green-300 border-green-500/30'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'relative flex items-center justify-center rounded-xl border backdrop-blur-md p-4 text-lg font-medium transition-colors',
        variants[variant],
        className
      )}
      {...props}
    >
      {Icon && <Icon className={cn("w-5 h-5", children ? "mr-2" : "")} />}
      {children || (label as any)}
    </motion.button>
  );
};
