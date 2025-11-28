import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import AvatarWithBackpack from './AvatarWithBackpack';

interface CastleEntranceProps {
  gender: 'male' | 'female';
  userName: string;
  onEnterComplete: () => void;
}

export default function CastleEntrance({ gender, userName, onEnterComplete }: CastleEntranceProps) {
  const [stage, setStage] = useState<'walking' | 'knocking' | 'doorOpening' | 'entering' | 'complete'>('walking');
  const [knockCount, setKnockCount] = useState(0);
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    // Sequência de animações
    const timer1 = setTimeout(() => {
      // Avatar chegou na porta
      setStage('knocking');
    }, 2000);

    const timer2 = setTimeout(() => {
      // Primeira batida
      setKnockCount(1);
      playKnockSound();
    }, 2500);

    const timer3 = setTimeout(() => {
      // Segunda batida
      setKnockCount(2);
      playKnockSound();
    }, 3000);

    const timer4 = setTimeout(() => {
      // Terceira batida
      setKnockCount(3);
      playKnockSound();
    }, 3500);

    const timer5 = setTimeout(() => {
      // Porta começa a abrir
      setStage('doorOpening');
      setShowParticles(true);
      playDoorSound();
    }, 4000);

    const timer6 = setTimeout(() => {
      // Avatar entra
      setStage('entering');
    }, 5000);

    const timer7 = setTimeout(() => {
      // Transição completa
      setStage('complete');
    }, 6500);

    const timer8 = setTimeout(() => {
      // Chama callback para ir pra Home
      onEnterComplete();
    }, 7500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(timer6);
      clearTimeout(timer7);
      clearTimeout(timer8);
    };
  }, [onEnterComplete]);

  const playKnockSound = () => {
    // Som de batida (mock - você pode adicionar audio real depois)
    console.log('🚪 TOC TOC');
  };

  const playDoorSound = () => {
    // Som de porta abrindo (mock)
    console.log('🚪 CRREEEAK...');
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#1a1042] via-[#2d1b69] to-[#1a1042] overflow-hidden">
      {/* Estrelas no fundo */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Imagem do Castelo */}
      <div className="absolute inset-0 flex items-end justify-center">
        <motion.div
          className="relative w-full h-full"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <img
            src="https://images.unsplash.com/photo-1649603645194-cc41325dd8d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWdpY2FsJTIwY2FzdGxlJTIwc2Nob29sJTIwZmFudGFzeXxlbnwxfHx8fDE3NjM5Mzg5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Academia Ninja"
            className="w-full h-full object-cover"
          />
          {/* Overlay escuro para destacar elementos */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
        </motion.div>
      </div>

      {/* Texto de Boas-Vindas */}
      <motion.div
        className="absolute top-8 left-0 right-0 text-center z-10"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-2xl">
          🏰 Academia Ninja
        </h1>
        <p className="text-xl md:text-2xl text-yellow-300 drop-shadow-lg">
          Bem-vindo, {userName}! ✨
        </p>
      </motion.div>

      {/* Porta do Castelo */}
      <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 z-20">
        <motion.div
          className="relative"
          animate={stage === 'knocking' ? {
            scale: [1, 1.02, 1],
          } : {}}
          transition={{
            duration: 0.2,
            repeat: knockCount > 0 ? 1 : 0,
          }}
        >
          {/* Porta Fechada */}
          <AnimatePresence>
            {stage !== 'doorOpening' && stage !== 'entering' && stage !== 'complete' && (
              <motion.div
                exit={{ scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.8 }}
                style={{ transformOrigin: 'left center' }}
              >
                <svg width="200" height="300" viewBox="0 0 200 300" className="drop-shadow-2xl">
                  {/* Porta */}
                  <rect x="10" y="0" width="180" height="300" rx="15" fill="#4A3520" />
                  <rect x="15" y="5" width="170" height="290" rx="12" fill="#5D4E37" />
                  
                  {/* Detalhes da porta */}
                  <rect x="25" y="20" width="150" height="120" rx="8" fill="#4A3520" />
                  <rect x="25" y="160" width="150" height="120" rx="8" fill="#4A3520" />
                  
                  {/* Maçaneta */}
                  <circle cx="160" cy="150" r="10" fill="#FFD700" />
                  <circle cx="160" cy="150" r="6" fill="#FFA500" />
                  
                  {/* Detalhes decorativos */}
                  <circle cx="100" cy="80" r="30" fill="none" stroke="#8B7355" strokeWidth="3" />
                  <path d="M 70 80 L 130 80" stroke="#8B7355" strokeWidth="3" />
                  <path d="M 100 50 L 100 110" stroke="#8B7355" strokeWidth="3" />
                  
                  {/* Símbolo ninja na porta */}
                  <text x="100" y="230" fontSize="40" fill="#FFD700" textAnchor="middle" fontWeight="bold">忍</text>
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Porta Abrindo (Luz Dourada) */}
          {(stage === 'doorOpening' || stage === 'entering' || stage === 'complete') && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <motion.div
                className="w-[180px] h-[300px] bg-gradient-to-t from-yellow-300 via-yellow-100 to-white rounded-2xl"
                animate={{
                  opacity: [0.6, 1, 0.6],
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>
          )}
        </motion.div>

        {/* Contador de Batidas */}
        {stage === 'knocking' && knockCount > 0 && (
          <motion.div
            className="absolute -top-16 left-1/2 -translate-x-1/2 text-white text-4xl"
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            key={knockCount}
          >
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                rotate: [-10, 10, -10, 0],
              }}
              transition={{ duration: 0.3 }}
            >
              🔊 TOC!
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Avatar andando */}
      <motion.div
        className="absolute z-30"
        initial={{ 
          left: '-10%',
          bottom: '10%',
        }}
        animate={{
          left: stage === 'walking' ? '45%' : '45%',
          bottom: stage === 'entering' ? '50%' : stage === 'complete' ? '70%' : '10%',
          scale: stage === 'entering' ? 0.5 : stage === 'complete' ? 0.1 : 1,
          opacity: stage === 'complete' ? 0 : 1,
        }}
        transition={{
          duration: stage === 'walking' ? 2 : stage === 'entering' ? 1.5 : 1,
          ease: 'easeInOut',
        }}
        style={{
          transform: 'translateX(-50%)',
        }}
      >
        <AvatarWithBackpack 
          gender={gender} 
          size={120} 
          animate={stage === 'walking'}
        />
      </motion.div>

      {/* Partículas Mágicas */}
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none z-40">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                left: '50%',
                bottom: '30%',
                background: `hsl(${Math.random() * 60 + 40}, 100%, 70%)`,
              }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{
                x: (Math.random() - 0.5) * 400,
                y: -(Math.random() * 300 + 200),
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random(),
                delay: Math.random() * 0.5,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Fade to White (Transição Final) */}
      <AnimatePresence>
        {stage === 'complete' && (
          <motion.div
            className="absolute inset-0 bg-white z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />
        )}
      </AnimatePresence>

      {/* Mensagem de Loading */}
      {stage === 'complete' && (
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="text-6xl mb-4"
          >
            🥷
          </motion.div>
          <p className="text-2xl text-gray-800 font-bold">Entrando na Academia...</p>
        </motion.div>
      )}
    </div>
  );
}
