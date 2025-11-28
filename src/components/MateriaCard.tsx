import { Badge } from './ui/badge';
import { Play } from 'lucide-react';

interface MateriaCardProps {
  materia: {
    id: string;
    name: string;
    icon: string;
    progress: number;
    totalAulas: number;
    assistidas: number;
    color: string;
  };
  onClick: () => void;
}

export default function MateriaCard({ materia, onClick }: MateriaCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border-2 border-border"
    >
      {/* Header com gradiente */}
      <div className={`h-24 bg-gradient-to-br ${materia.color} flex items-center justify-center relative`}>
        <div className="text-5xl">{materia.icon}</div>
        <div className="absolute top-3 right-3">
          <Badge className="bg-white/90 text-navy">
            {materia.progress}%
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h4 className="mb-3">{materia.name}</h4>
        
        {/* Progress Bar */}
        <div className="mb-3">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${materia.color} rounded-full transition-all duration-500`}
              style={{ width: `${materia.progress}%` }}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Play className="w-4 h-4" />
            <span>{materia.assistidas}/{materia.totalAulas} aulas</span>
          </div>
          <span>{materia.totalAulas - materia.assistidas} restantes</span>
        </div>
      </div>
    </div>
  );
}
