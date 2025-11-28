import { ChevronLeft, Play, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { useEffect } from 'react';

export default function GradeMaterias({ navigate }: any) {
  const { currentConcurso, setCurrentMateria, concursos, setCurrentConcurso } = useApp();

  // Selecionar o primeiro concurso automaticamente se não houver nenhum selecionado
  useEffect(() => {
    if (!currentConcurso && concursos.length > 0) {
      setCurrentConcurso(concursos[0]);
    }
  }, [currentConcurso, concursos, setCurrentConcurso]);

  // Mostrar loading enquanto carrega
  if (!currentConcurso) {
    return (
      <div className="min-h-screen bg-muted flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">📚</div>
          <p className="text-muted-foreground">Carregando matérias...</p>
        </div>
      </div>
    );
  }

  const handleMateriaClick = (materia: any) => {
    setCurrentMateria(materia);
    navigate('questoes');
  };

  return (
    <div className="min-h-screen bg-muted pb-6">
      {/* Header */}
      <div
        className="px-4 md:px-8 pt-6 pb-8 rounded-b-3xl shadow-lg"
        style={{ background: currentConcurso.sliderImage }}
      >
        <button onClick={() => navigate('edital')} className="text-white mb-4 flex items-center hover:opacity-80 transition-opacity">
          <ChevronLeft className="w-6 h-6" />
          <span className="ml-2">Voltar ao Edital</span>
        </button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-white mb-2">Grade de Estudos</h1>
          <p className="text-white/90">{currentConcurso.fullName}</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 lg:px-12 -mt-4 max-w-6xl mx-auto space-y-6">
        {/* Vídeo no Topo (se existir) */}
        {currentConcurso.videoUrl && (
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Play className="w-5 h-5 text-ninja-red" />
              <h3>Aula Destaque</h3>
            </div>
            <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center">
              <Play className="w-16 h-16 text-white" />
            </div>
          </div>
        )}

        {/* Grade de Matérias */}
        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2>Matérias do Edital</h2>
            <div className="text-sm text-muted-foreground">
              {currentConcurso.materias.length} matérias
            </div>
          </div>

          {/* Grid Responsivo de Matérias */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentConcurso.materias.map((materia) => (
              <div
                key={materia.id}
                onClick={() => handleMateriaClick(materia)}
                className="group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border-2 border-border hover:border-navy transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
                  {/* Icon & Progress Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${materia.color} flex items-center justify-center text-3xl shadow-md`}>
                      {materia.icon}
                    </div>
                    <div className="text-right">
                      <div className="inline-block bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-semibold">
                        {materia.progress}%
                      </div>
                    </div>
                  </div>

                  {/* Nome */}
                  <h4 className="mb-3 group-hover:text-navy transition-colors">{materia.name}</h4>

                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${materia.color} rounded-full transition-all duration-500`}
                        style={{ width: `${materia.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Award className="w-4 h-4" />
                      <span>{materia.acertadas}/{materia.totalQuestoes}</span>
                    </div>
                    <span className="text-xs">
                      {materia.totalQuestoes - materia.acertadas} restantes
                    </span>
                  </div>

                  {/* Hover Arrow */}
                  <div className="mt-4 pt-4 border-t flex items-center justify-center text-navy opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-semibold">Começar a Estudar →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-4 md:p-6">
          <p className="text-sm md:text-base text-center">
            💡 <strong>Dica:</strong> Clique em qualquer matéria para começar a responder questões e ganhar moedas!
          </p>
        </div>
      </div>
    </div>
  );
}