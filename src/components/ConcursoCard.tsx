import { Lock } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import CoinDisplay from './CoinDisplay';

interface ConcursoCardProps {
  concurso: {
    id: string;
    name: string;
    fullName: string;
    image?: string;
    locked: boolean;
    unlockCost: number;
  };
  onClick: () => void;
  onUnlock?: () => void;
}

export default function ConcursoCard({ concurso, onClick, onUnlock }: ConcursoCardProps) {
  return (
    <div
      className="relative bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-border hover:shadow-xl transition-all duration-300 cursor-pointer"
      onClick={!concurso.locked ? onClick : undefined}
    >
      {/* Image/Header */}
      <div className="h-40 bg-gradient-to-br from-navy via-accent to-ninja-red flex items-center justify-center relative">
        <div className="text-white text-center z-10">
          <h3 className="mb-1">{concurso.name}</h3>
          <p className="text-sm opacity-90">{concurso.fullName}</p>
        </div>
        
        {/* Lock Overlay */}
        {concurso.locked && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center text-white">
              <Lock className="w-12 h-12 mx-auto mb-2" />
              <p className="text-sm mb-2">Bloqueado</p>
              <CoinDisplay amount={concurso.unlockCost} size="sm" />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <Badge variant={concurso.locked ? 'secondary' : 'default'}>
            {concurso.locked ? 'Bloqueado' : 'Desbloqueado'}
          </Badge>
        </div>

        {concurso.locked && onUnlock ? (
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onUnlock();
            }}
            className="w-full bg-ninja-red hover:bg-red-700"
          >
            Desbloquear
          </Button>
        ) : (
          <Button
            onClick={onClick}
            className="w-full bg-navy hover:bg-navy/90"
          >
            Acessar
          </Button>
        )}
      </div>
    </div>
  );
}
