import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface LoadingDebugProps {
  onComplete: () => void;
}

export default function LoadingDebug({ onComplete }: LoadingDebugProps) {
  const [progress, setProgress] = useState(0);
  const [loadingSteps, setLoadingSteps] = useState<string[]>([]);

  useEffect(() => {
    const steps = [
      'Iniciando aplicação...',
      'Carregando componentes...',
      'Preparando dados...',
      'Quase pronto...',
      'Completo! 🎉'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setLoadingSteps(prev => [...prev, steps[currentStep]]);
        setProgress(((currentStep + 1) / steps.length) * 100);
        currentStep++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 500);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D1B2A] via-[#3A86FF] to-[#E63946] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="text-8xl mb-4"
          >
            🥷
          </motion.div>
          <h1 className="text-white text-3xl font-bold mb-2">
            Concurseiro Ninja
          </h1>
          <p className="text-white/80">
            Carregando sua experiência...
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="bg-white/20 rounded-full h-3 mb-6 overflow-hidden">
          <motion.div
            className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Loading Steps */}
        <div className="space-y-2">
          {loadingSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-white/90 text-sm flex items-center gap-2"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              {step}
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center text-white/60 text-xs">
          {Math.round(progress)}% completo
        </div>
      </div>
    </div>
  );
}
