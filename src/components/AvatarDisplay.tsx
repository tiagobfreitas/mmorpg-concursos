import { User } from 'lucide-react';

interface Avatar {
  skin: string;
  hair: string;
  eyes: string;
  clothes: string;
  accessories: string[];
  pose: string;
}

interface AvatarDisplayProps {
  avatar: Avatar;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showBorder?: boolean;
  online?: boolean;
  className?: string;
}

export default function AvatarDisplay({ 
  avatar, 
  size = 'md', 
  showBorder = true,
  online = false,
  className = ''
}: AvatarDisplayProps) {
  
  // Mapeamento de cores de pele
  const skinColors: Record<string, string> = {
    'light': '#FFD1A1',
    'medium': '#E0AC69',
    'tan': '#C68642',
    'dark': '#8D5524',
    'pale': '#FFE5D9'
  };

  // Mapeamento de cores de cabelo
  const hairColors: Record<string, string> = {
    'black': '#1a1a1a',
    'brown': '#6F4E37',
    'blonde': '#F4C430',
    'red': '#C1440E',
    'white': '#E8E8E8',
    'blue': '#3A86FF',
    'pink': '#FF006E',
    'green': '#06A77D'
  };

  // Extrair cor do cabelo do estilo (ex: "short-black" -> "black")
  const getHairColor = (hairStyle: string) => {
    const parts = hairStyle.split('-');
    const colorKey = parts[parts.length - 1];
    return hairColors[colorKey] || hairColors['black'];
  };

  // Extrair estilo do cabelo (ex: "short-black" -> "short")
  const getHairStyle = (hairStyle: string) => {
    return hairStyle.split('-')[0];
  };

  // Tamanhos
  const sizes = {
    xs: 'w-8 h-8',
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  };

  const skinColor = skinColors[avatar.skin] || skinColors['light'];
  const hairColor = getHairColor(avatar.hair);
  const hairStyle = getHairStyle(avatar.hair);

  return (
    <div className={`relative ${sizes[size]} ${className}`}>
      <div className={`w-full h-full rounded-full overflow-hidden ${showBorder ? 'border-4 border-white/20' : ''} bg-gradient-to-br from-gray-800 to-gray-900 shadow-lg`}>
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Fundo */}
          <rect width="100" height="100" fill="url(#grad)" />
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#1a1a2e', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#16213e', stopOpacity: 1 }} />
            </linearGradient>
          </defs>

          {/* Corpo/Roupas */}
          {avatar.clothes.includes('ninja') && (
            <g>
              {/* Corpo ninja */}
              <path
                d="M 30 70 Q 30 60 35 55 L 35 90 Q 50 95 65 90 L 65 55 Q 70 60 70 70 L 70 95 L 30 95 Z"
                fill="#1a1a1a"
              />
              {/* Detalhe vermelho */}
              <rect x="45" y="65" width="10" height="25" fill="#E63946" />
            </g>
          )}

          {/* Cabeça/Rosto */}
          <circle cx="50" cy="40" r="20" fill={skinColor} />

          {/* Cabelo */}
          {hairStyle === 'short' && (
            <g>
              <ellipse cx="50" cy="28" rx="22" ry="15" fill={hairColor} />
              <rect x="28" y="28" width="44" height="8" fill={hairColor} />
            </g>
          )}
          {hairStyle === 'long' && (
            <g>
              <ellipse cx="50" cy="28" rx="22" ry="15" fill={hairColor} />
              <path d="M 28 35 Q 25 50 28 65 L 32 65 L 32 38 Z" fill={hairColor} />
              <path d="M 72 35 Q 75 50 72 65 L 68 65 L 68 38 Z" fill={hairColor} />
            </g>
          )}
          {hairStyle === 'spiky' && (
            <g>
              <path d="M 35 30 L 30 18 L 38 28 Z" fill={hairColor} />
              <path d="M 45 28 L 45 15 L 50 26 Z" fill={hairColor} />
              <path d="M 55 28 L 55 15 L 50 26 Z" fill={hairColor} />
              <path d="M 65 30 L 70 18 L 62 28 Z" fill={hairColor} />
            </g>
          )}
          {hairStyle === 'bald' && (
            <ellipse cx="50" cy="28" rx="20" ry="12" fill={skinColor} />
          )}

          {/* Máscara Ninja */}
          {avatar.clothes.includes('ninja') && (
            <g>
              <rect x="30" y="38" width="40" height="15" fill="#1a1a1a" rx="2" />
              {/* Faixa */}
              <rect x="28" y="36" width="44" height="4" fill="#E63946" />
            </g>
          )}

          {/* Olhos */}
          {avatar.clothes.includes('ninja') ? (
            // Olhos ninja (apenas)
            <g>
              <ellipse cx="40" cy="43" rx="4" ry="3" fill="white" />
              <ellipse cx="60" cy="43" rx="4" ry="3" fill="white" />
              <circle cx="40" cy="43" r="2" fill="#1a1a1a" />
              <circle cx="60" cy="43" r="2" fill="#1a1a1a" />
            </g>
          ) : (
            // Olhos normais
            <g>
              <circle cx="40" cy="40" r="3" fill="white" />
              <circle cx="60" cy="40" r="3" fill="white" />
              <circle cx="40" cy="40" r="2" fill={avatar.eyes === 'blue' ? '#3A86FF' : '#1a1a1a'} />
              <circle cx="60" cy="40" r="2" fill={avatar.eyes === 'blue' ? '#3A86FF' : '#1a1a1a'} />
            </g>
          )}

          {/* Boca (se não tiver máscara) */}
          {!avatar.clothes.includes('ninja') && (
            <path d="M 42 50 Q 50 52 58 50" stroke={skinColor} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          )}

          {/* Acessórios */}
          {avatar.accessories.includes('headband') && (
            <g>
              <rect x="28" y="30" width="44" height="4" fill="#E63946" />
              <circle cx="30" cy="32" r="2" fill="#FFBE0B" />
            </g>
          )}
          {avatar.accessories.includes('glasses') && (
            <g>
              <circle cx="40" cy="40" r="5" stroke="#1a1a1a" strokeWidth="1.5" fill="none" />
              <circle cx="60" cy="40" r="5" stroke="#1a1a1a" strokeWidth="1.5" fill="none" />
              <line x1="45" y1="40" x2="55" y2="40" stroke="#1a1a1a" strokeWidth="1.5" />
            </g>
          )}
          {avatar.accessories.includes('sword') && (
            <g>
              <rect x="75" y="45" width="3" height="25" fill="#C0C0C0" transform="rotate(45 75 50)" />
              <rect x="75" y="42" width="3" height="5" fill="#8B4513" transform="rotate(45 75 50)" />
            </g>
          )}

          {/* Pose (efeitos) */}
          {avatar.pose === 'fighting' && (
            <g opacity="0.3">
              <circle cx="20" cy="50" r="3" fill="#FFBE0B" />
              <circle cx="80" cy="50" r="3" fill="#FFBE0B" />
            </g>
          )}
        </svg>
      </div>

      {/* Indicador Online */}
      {online && (
        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-900 animate-pulse" />
      )}
    </div>
  );
}
