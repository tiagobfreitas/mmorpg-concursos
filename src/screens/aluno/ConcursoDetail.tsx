import { ChevronLeft, Calendar, FileText, Trophy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import MateriaCard from '../../components/MateriaCard';
import { useModo } from '../../context/ModoContext';

export default function ConcursoDetail({ navigate }: any) {
  const { currentConcurso, setCurrentMateria } = useApp();
  const { getHomeScreen } = useModo();

  if (!currentConcurso) return null;

  const handleMateriaClick = (materia: any) => {
    setCurrentMateria(materia);
    navigate('materia');
  };

  const voltarParaHome = () => navigate(getHomeScreen());

  return (
    <div className="min-h-screen bg-muted pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy to-accent px-6 pt-6 pb-8 rounded-b-3xl">
        <button onClick={voltarParaHome} className="text-white mb-4 flex items-center">
          <ChevronLeft className="w-6 h-6" />
        </button>

        <h1 className="text-white mb-2">{currentConcurso.name}</h1>
        <p className="text-white/90 text-sm mb-4">{currentConcurso.fullName}</p>

        <div className="flex gap-2">
          <Badge className="bg-white/20 text-white">Taxa: {currentConcurso.inscricaoTaxa}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-4 space-y-4">
        {/* Info Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
            <FileText className="w-6 h-6" />
            Ver Edital
          </Button>
          <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
            <Calendar className="w-6 h-6" />
            Calendário
          </Button>
        </div>

        {/* Matérias */}
        <div className="space-y-3">
          <h3>Matérias</h3>
          <div className="grid grid-cols-1 gap-4">
            {currentConcurso.materias.map((materia: any) => (
              <MateriaCard
                key={materia.id}
                materia={materia}
                onClick={() => handleMateriaClick(materia)}
              />
            ))}
          </div>
        </div>

        {/* Simulado Button */}
        <Button
          onClick={() => navigate('simulado')}
          size="lg"
          className="w-full bg-ninja-red hover:bg-red-700"
        >
          <Trophy className="w-5 h-5 mr-2" />
          Fazer Simulado Completo
        </Button>
      </div>
    </div>
  );
}
