import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../../components/ui/button';
import { ChevronRight } from 'lucide-react';
import NinjaCat from '../../components/NinjaCat';

const slides = [
  {
    title: 'Bem-vindo ao Concurseiro Ninja',
    description: 'Sua mudança de vida começa agora.',
    showNinjaCat: true
  },
  {
    title: 'Simulados Inteligentes',
    description: 'Treine como um ninja, aprenda como um mestre.',
    icon: '🎯'
  },
  {
    title: 'Avatar Personalizável',
    description: 'Desbloqueie roupas, poses e acessórios.',
    icon: '👤'
  },
  {
    title: 'Ganhe moedas estudando',
    description: 'Cada questão correta te aproxima da aprovação e de recompensas incríveis!',
    icon: '💰'
  }
];

export default function Onboarding({ navigate }: any) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('login');
    }
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-accent to-ninja-red flex flex-col">
      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="text-center max-w-md"
          >
            {/* Icon/NinjaCat */}
            <div className="mb-8 flex justify-center">
              {slide.showNinjaCat ? (
                <NinjaCat size="xl" animate={true} />
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.6 }}
                  className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-7xl"
                >
                  {slide.icon}
                </motion.div>
              )}
            </div>

            {/* Text */}
            <h1 className="text-white mb-4">{slide.title}</h1>
            <p className="text-white/90 text-lg">{slide.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Section */}
      <div className="p-6 space-y-4">
        {/* Indicators */}
        <div className="flex justify-center gap-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Button */}
        <Button
          onClick={nextSlide}
          size="lg"
          className="w-full bg-white text-navy hover:bg-white/90 font-semibold"
        >
          {currentSlide === slides.length - 1 ? 'Começar Agora' : 'Próximo'}
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>

        {currentSlide < slides.length - 1 && (
          <button
            onClick={() => navigate('login')}
            className="w-full text-white/70 hover:text-white text-sm py-2"
          >
            Pular
          </button>
        )}
      </div>
    </div>
  );
}
