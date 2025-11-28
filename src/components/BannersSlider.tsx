import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function BannersSlider() {
  const { banners, setCurrentConcurso, concursos } = useApp();
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Filtrar apenas banners ativos
  const activeBanners = banners.filter(b => b.ativo);

  // Auto-play para trocar de imagem dentro do banner
  useEffect(() => {
    if (activeBanners.length === 0) return;

    const currentBanner = activeBanners[currentBannerIndex];
    const totalImages = currentBanner?.imagens?.length || 0;

    if (totalImages <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % totalImages);
    }, 3000); // Troca a cada 3 segundos

    return () => clearInterval(interval);
  }, [currentBannerIndex, activeBanners]);

  // Reset image index quando troca de banner
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [currentBannerIndex]);

  const goToPreviousBanner = () => {
    setCurrentBannerIndex((prev) => 
      prev === 0 ? activeBanners.length - 1 : prev - 1
    );
  };

  const goToNextBanner = () => {
    setCurrentBannerIndex((prev) => (prev + 1) % activeBanners.length);
  };

  const handleBannerClick = (banner: any) => {
    if (banner.concursoRelacionado) {
      const concurso = concursos.find(c => c.id === banner.concursoRelacionado);
      if (concurso) {
        setCurrentConcurso(concurso);
      }
    }
  };

  if (activeBanners.length === 0) {
    return (
      <div className="w-full h-64 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center text-muted-foreground">
        <div className="text-center">
          <p className="text-lg font-semibold mb-1">Nenhum banner disponível</p>
          <p className="text-sm">Os banners aparecerão aqui quando forem criados</p>
        </div>
      </div>
    );
  }

  const currentBanner = activeBanners[currentBannerIndex];
  const bannerImages = currentBanner.imagens || [currentBanner.imagemUrl];
  const currentImage = bannerImages[currentImageIndex];

  return (
    <div className="relative w-full">
      {/* Slider Container */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl group">
        {/* Banner Image Slider */}
        <div
          className="w-full h-full bg-cover bg-center transition-all duration-700"
          style={{
            backgroundImage: currentImage 
              ? `url(${currentImage})` 
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}
          onClick={() => handleBannerClick(currentBanner)}
        >
          {/* Overlay gradiente */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
            <h2 className="text-white mb-2">{currentBanner.titulo}</h2>
            {currentBanner.concursoRelacionado && (
              <p className="text-white/90 text-sm">
                Relacionado: {concursos.find(c => c.id === currentBanner.concursoRelacionado)?.name}
              </p>
            )}
          </div>
        </div>

        {/* Navigation Arrows - Banners */}
        {activeBanners.length > 1 && (
          <>
            <button
              onClick={goToPreviousBanner}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10"
            >
              <ChevronLeft className="w-6 h-6 text-gray-800" />
            </button>
            
            <button
              onClick={goToNextBanner}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10"
            >
              <ChevronRight className="w-6 h-6 text-gray-800" />
            </button>
          </>
        )}
      </div>

      {/* Indicators - Banners */}
      {activeBanners.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {activeBanners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBannerIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentBannerIndex 
                  ? 'w-8 bg-navy' 
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      )}

      {/* Image Counter - Dentro do banner atual */}
      {bannerImages.length > 1 && (
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
          <div className="flex gap-1">
            {bannerImages.map((_, idx) => (
              <div
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex ? 'bg-white w-3' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
          <span>{currentImageIndex + 1}/{bannerImages.length}</span>
        </div>
      )}

      {/* Banner Counter */}
      {activeBanners.length > 1 && (
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
          Banner {currentBannerIndex + 1}/{activeBanners.length}
        </div>
      )}
    </div>
  );
}
