import { Calculator } from './components/calculator/Calculator';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute w-[800px] h-[800px] bg-cyan-600/10 rounded-full blur-[120px] -top-40 -left-40 animate-pulse-slow"></div>
        <div className="absolute w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute w-[700px] h-[700px] bg-pink-600/10 rounded-full blur-[120px] -bottom-40 -right-40 animate-pulse-slow delay-1000"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:50px_50px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-4xl flex flex-col items-center gap-8"
      >
        <header className="text-center space-y-2 mb-8">
          <motion.h1 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)] tracking-tight"
          >
            MUSFIQURE RAHMAN
          </motion.h1>
          <p className="text-gray-400 text-lg md:text-xl font-light tracking-widest uppercase">
            Engineering the Future of Calculation
          </p>
        </header>

        <Calculator />

        <footer className="mt-12 text-gray-500 text-sm font-mono">
          © {new Date().getFullYear()} Infinity Systems. All rights reserved.
        </footer>
      </motion.div>
    </div>
  );
}

export default App;
