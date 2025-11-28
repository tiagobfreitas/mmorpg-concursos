import { ChevronLeft, Play, BookOpen, Edit3 } from 'lucide-react';
import { Button } from '../../components/ui/button';

export default function MateriaDetail({ navigate }: any) {
  return (
    <div className="min-h-screen bg-muted p-6">
      <button onClick={() => navigate('concurso')} className="mb-4">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <h1 className="mb-6">Matéria Detail</h1>
      <div className="space-y-4">
        <Button onClick={() => navigate('simulado')} className="w-full">
          <Play className="w-5 h-5 mr-2" />
          Simulado
        </Button>
        <Button onClick={() => navigate('regras')} variant="outline" className="w-full">
          <BookOpen className="w-5 h-5 mr-2" />
          Regras da Matéria
        </Button>
        <Button onClick={() => navigate('rascunho')} variant="outline" className="w-full">
          <Edit3 className="w-5 h-5 mr-2" />
          Quadro de Rascunho
        </Button>
      </div>
    </div>
  );
}
