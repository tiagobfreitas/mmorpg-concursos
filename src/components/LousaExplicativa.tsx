import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2 } from 'lucide-react';

interface PassoExplicacao {
  texto: string;
  calculo?: string;
  destaque?: boolean;
}

interface LousaExplicativaProps {
  passos: PassoExplicacao[];
  onComplete?: () => void;
  autoPlay?: boolean;
}

export default function LousaExplicativa({ passos, onComplete, autoPlay = true }: LousaExplicativaProps) {
  const [passoAtual, setPassoAtual] = useState(0);
  const [mostrarCalculo, setMostrarCalculo] = useState(false);
  const [gizAnimando, setGizAnimando] = useState(false);

  useEffect(() => {
    if (autoPlay && passoAtual < passos.length) {
      // Anima o giz escrevendo
      setGizAnimando(true);
      
      const timer = setTimeout(() => {
        setMostrarCalculo(true);
        setGizAnimando(false);
        
        // Passa para o próximo passo após 2.5 segundos
        const nextTimer = setTimeout(() => {
          if (passoAtual < passos.length - 1) {
            setPassoAtual(passoAtual + 1);
            setMostrarCalculo(false);
          } else if (onComplete) {
            onComplete();
          }
        }, 2500);
        
        return () => clearTimeout(nextTimer);
      }, 800);
      
      return () => clearTimeout(timer);
    }
  }, [passoAtual, autoPlay, passos.length, onComplete]);

  const proximoPasso = () => {
    if (passoAtual < passos.length - 1) {
      setPassoAtual(passoAtual + 1);
      setMostrarCalculo(false);
    } else if (onComplete) {
      onComplete();
    }
  };

  const passoAnterior = () => {
    if (passoAtual > 0) {
      setPassoAtual(passoAtual - 1);
      setMostrarCalculo(false);
    }
  };

  const passo = passos[passoAtual];

  return (
    <div className="w-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-6 relative overflow-hidden">
      {/* Moldura de madeira */}
      <div className="absolute inset-0 border-8 border-amber-800 rounded-2xl pointer-events-none" />
      <div className="absolute inset-0 border-4 border-amber-700 rounded-2xl pointer-events-none" style={{ margin: '8px' }} />
      
      {/* Lousa verde escuro */}
      <div className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-900 rounded-xl p-6 min-h-[400px] shadow-inner">
        {/* Textura de giz apagado */}
        <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,.1)_10px,rgba(255,255,255,.1)_20px)]" />
        
        {/* Professor Ninja */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="absolute -left-2 top-4 text-6xl"
        >
          👨‍🏫
        </motion.div>

        {/* Apagador */}
        <motion.div
          animate={{ 
            rotate: [0, -10, 0],
            y: [0, -5, 0]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -right-2 top-4 text-4xl"
        >
          🧽
        </motion.div>

        {/* Giz animado */}
        {gizAnimando && (
          <motion.div
            animate={{ 
              x: [0, 20, 40, 60, 80, 100],
              y: [0, -2, 0, -2, 0, -2]
            }}
            transition={{ duration: 0.8 }}
            className="absolute left-24 top-20 text-3xl"
          >
            ✏️
          </motion.div>
        )}

        {/* Conteúdo */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[350px] pt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={passoAtual}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center w-full"
            >
              {/* Texto do professor */}
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                className="mb-6"
              >
                <div className="inline-block bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border-2 border-white/30 mb-4">
                  <p className="text-white text-lg" style={{ fontFamily: "'Patrick Hand', cursive" }}>
                    {passo.texto}
                  </p>
                </div>
              </motion.div>

              {/* Cálculo na lousa */}
              {passo.calculo && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: mostrarCalculo ? 1 : 0 }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className={`text-3xl md:text-5xl font-mono tracking-wider ${
                    passo.destaque 
                      ? 'text-yellow-300 font-bold drop-shadow-[0_0_15px_rgba(253,224,71,0.5)]' 
                      : 'text-white'
                  }`}>
                    {passo.calculo}
                  </div>
                  
                  {/* Linha de giz embaixo se for destaque */}
                  {passo.destaque && mostrarCalculo && (
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.5 }}
                      className="h-1 bg-yellow-300 rounded-full max-w-md"
                    />
                  )}
                </motion.div>
              )}

              {/* Indicador de passos */}
              <div className="flex justify-center gap-2 mt-8">
                {passos.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === passoAtual 
                        ? 'bg-yellow-300 w-8' 
                        : index < passoAtual 
                        ? 'bg-green-400' 
                        : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bandeja de giz */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          <div className="w-12 h-3 bg-white rounded-full shadow-lg" />
          <div className="w-12 h-3 bg-yellow-200 rounded-full shadow-lg" />
          <div className="w-12 h-3 bg-blue-200 rounded-full shadow-lg" />
          <div className="w-12 h-3 bg-red-200 rounded-full shadow-lg" />
        </div>
      </div>

      {/* Controles */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={passoAnterior}
          disabled={passoAtual === 0}
          className="px-4 py-2 bg-gray-700 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors"
        >
          ← Anterior
        </button>
        
        <div className="text-white text-sm">
          Passo {passoAtual + 1} de {passos.length}
        </div>
        
        <button
          onClick={proximoPasso}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {passoAtual < passos.length - 1 ? 'Próximo →' : 'Finalizar ✓'}
        </button>
      </div>
    </div>
  );
}