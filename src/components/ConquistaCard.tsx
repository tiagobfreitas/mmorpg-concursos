import { motion } from 'motion/react';
import { Lock, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ConquistaCardProps {
  conquista: {
    id: string;
    title: string;
    description: string;
    icon: string;
    unlocked: boolean;
    rarity: 'comum' | 'raro' | 'epico' | 'lendario';
    unlockedAt?: string;
  };
  onShare?: () => void;
}

export default function ConquistaCard({ conquista, onShare }: ConquistaCardProps) {
  const rarityColors = {
    comum: 'from-gray-400 to-gray-500',
    raro: 'from-blue-400 to-blue-600',
    epico: 'from-purple-400 to-purple-600',
    lendario: 'from-yellow-400 to-orange-500'
  };

  const rarityLabels = {
    comum: 'Comum',
    raro: 'Raro',
    epico: 'Épico',
    lendario: 'Lendário'
  };

  return (
    <motion.div
      whileHover={conquista.unlocked ? { scale: 1.05 } : {}}
      className={`relative bg-white rounded-2xl shadow-lg overflow-hidden border-2 ${
        conquista.unlocked ? 'border-accent' : 'border-border'
      }`}
    >
      {/* Header com gradiente */}
      <div className={`h-32 bg-gradient-to-br ${rarityColors[conquista.rarity]} flex items-center justify-center relative ${
        !conquista.unlocked && 'grayscale opacity-50'
      }`}>
        <div className="text-6xl">{conquista.icon}</div>
        
        {!conquista.unlocked && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <Lock className="w-10 h-10 text-white" />
          </div>
        )}

        <div className="absolute top-2 right-2">
          <Badge className={`bg-gradient-to-r ${rarityColors[conquista.rarity]} text-white border-none`}>
            {rarityLabels[conquista.rarity]}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h4 className="mb-2">{conquista.title}</h4>
        <p className="text-sm text-muted-foreground mb-3">
          {conquista.description}
        </p>

        {conquista.unlocked && (
          <>
            <p className="text-xs text-muted-foreground mb-3">
              Desbloqueado em: {conquista.unlockedAt || 'Recentemente'}
            </p>
            {onShare && (
              <Button
                onClick={onShare}
                variant="outline"
                size="sm"
                className="w-full"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Compartilhar
              </Button>
            )}
          </>
        )}

        {!conquista.unlocked && (
          <div className="text-center py-2">
            <Badge variant="secondary">Bloqueado</Badge>
          </div>
        )}
      </div>
    </motion.div>
  );
}
