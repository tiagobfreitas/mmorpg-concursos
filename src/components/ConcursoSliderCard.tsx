import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ConcursoSliderCardProps {
  concurso: any;
  onClick: () => void;
}

export default function ConcursoSliderCard({ concurso, onClick }: ConcursoSliderCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = concurso.sliderImages || [];

  // Auto-play
  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000); // Troca a cada 4 segundos

    return () => clearInterval(interval);
  }, [images.length]);

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      onClick={onClick}
      className="relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-xl hover:scale-105 transition-transform group"
    >
      {/* Background Image Slider */}
      {images.length > 0 ? (
        <div className="absolute inset-0">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
        </div>
      ) : (
        <div 
          className="absolute inset-0"
          style={{ background: concurso.sliderImage }}
        />
      )}

      {/* Overlay gradiente */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-between">
        {/* Top - Ícone */}
        <div className="flex justify-end">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-4xl border-2 border-white/30">
            {concurso.id === 'PMERJ' ? '👮' : concurso.id === 'CBMERJ' ? '🚒' : '📋'}
          </div>
        </div>

        {/* Bottom - Info */}
        <div>
          <h3 className="text-white mb-2">{concurso.name}</h3>
          <p className="text-white/90 text-sm mb-4">{concurso.fullName}</p>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-white/90 text-sm">
              <span>Vagas:</span>
              <span className="font-semibold">{concurso.vagas}</span>
            </div>
            <div className="flex items-center justify-between text-white/90 text-sm">
              <span>Taxa:</span>
              <span className="font-semibold">{concurso.inscricaoTaxa}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows - Apenas se houver múltiplas imagens */}
      {images.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
          >
            <ChevronLeft className="w-5 h-5 text-gray-800" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
          >
            <ChevronRight className="w-5 h-5 text-gray-800" />
          </button>
        </>
      )}

      {/* Indicators - Apenas se houver múltiplas imagens */}
      {images.length > 1 && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {images.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all ${
                index === currentImageIndex 
                  ? 'w-6 bg-white' 
                  : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      )}

      {/* Counter */}
      {images.length > 1 && (
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs z-10">
          {currentImageIndex + 1}/{images.length}
        </div>
      )}
    </div>
  );
}
