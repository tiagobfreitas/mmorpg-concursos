import { useEffect, useState } from 'react';
import { User, Sparkles } from 'lucide-react';

interface Avatar3DViewerProps {
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  autoRotate?: boolean;
  showControls?: boolean;
  showFallback?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function Avatar3DViewer({
  avatarUrl,
  size = 'md',
  autoRotate = true,
  showControls = true,
  showFallback = true,
  className = '',
  style = {}
}: Avatar3DViewerProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Reset estado quando URL mudar
    setIsLoaded(false);
    setHasError(false);
  }, [avatarUrl]);

  const sizes = {
    sm: { width: '120px', height: '120px' },
    md: { width: '200px', height: '200px' },
    lg: { width: '300px', height: '300px' },
    xl: { width: '400px', height: '400px' }
  };

  const containerSize = sizes[size];

  // Se não tem URL do avatar e não deve mostrar fallback
  if (!avatarUrl && !showFallback) {
    return null;
  }

  // Se não tem avatar 3D, mostra fallback
  if (!avatarUrl || hasError) {
    return (
      <div 
        className={`relative flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 rounded-full ${className}`}
        style={{ ...containerSize, ...style }}
      >
        <User className="w-1/2 h-1/2 text-white" />
        {showFallback && (
          <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-900 rounded-full p-2">
            <Sparkles className="w-4 h-4" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div 
      className={`relative ${className}`}
      style={{ ...containerSize, ...style }}
    >
      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 rounded-full animate-pulse">
          <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Model Viewer */}
      <model-viewer
        src={avatarUrl}
        alt="Avatar 3D"
        auto-rotate={autoRotate}
        camera-controls={showControls}
        shadow-intensity="1"
        environment-image="neutral"
        exposure="1"
        style={{ 
          width: '100%', 
          height: '100%',
          background: 'transparent',
          borderRadius: size === 'sm' || size === 'md' ? '50%' : '1rem'
        }}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
      />

      {/* Badge 3D */}
      {isLoaded && (
        <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full px-2 py-1 text-xs font-bold flex items-center gap-1 shadow-lg">
          <Sparkles className="w-3 h-3" />
          3D
        </div>
      )}

      {/* Adicionar Script do Model Viewer se ainda não foi carregado */}
      <script 
        type="module" 
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.3.0/model-viewer.min.js"
      />
    </div>
  );
}
