import { ChevronLeft, FileText, Calendar, DollarSign, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { useEffect } from 'react';
import { useModo } from '../../context/ModoContext';

export default function Edital({ navigate }: any) {
  const { currentConcurso } = useApp();
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());

  // Redirecionar para home se não houver concurso selecionado
  useEffect(() => {
    if (!currentConcurso) {
      voltarParaHome();
    }
  }, [currentConcurso]);

  // Não renderizar nada se não houver concurso
  if (!currentConcurso) {
    return null;
  }

  const handleAcessarMaterias = () => {
    navigate('grade-materias');
  };

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <div
        className="px-4 md:px-8 pt-6 pb-8 rounded-b-3xl shadow-lg"
        style={{ background: currentConcurso.sliderImage }}
      >
        <button onClick={voltarParaHome} className="text-white mb-4 flex items-center hover:opacity-80 transition-opacity">
          <ChevronLeft className="w-6 h-6" />
          <span className="ml-2">Voltar</span>
        </button>

        <div className="max-w-4xl mx-auto text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <span className="text-5xl">
              {currentConcurso.id === 'PMERJ' ? '👮' : currentConcurso.id === 'CBMERJ' ? '🚒' : '📋'}
            </span>
          </div>
          <h1 className="text-white mb-2">{currentConcurso.name}</h1>
          <p className="text-white/90">{currentConcurso.fullName}</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 lg:px-12 py-8 max-w-4xl mx-auto space-y-6">
        {/* Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <Users className="w-6 h-6 mx-auto mb-2 text-navy" />
            <p className="text-xs text-muted-foreground mb-1">Vagas</p>
            <p className="font-semibold">{currentConcurso.vagas}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <DollarSign className="w-6 h-6 mx-auto mb-2 text-green-600" />
            <p className="text-xs text-muted-foreground mb-1">Taxa</p>
            <p className="font-semibold">{currentConcurso.inscricaoTaxa}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <FileText className="w-6 h-6 mx-auto mb-2 text-blue-600" />
            <p className="text-xs text-muted-foreground mb-1">Matérias</p>
            <p className="font-semibold">{currentConcurso.materias.length}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <Calendar className="w-6 h-6 mx-auto mb-2 text-purple-600" />
            <p className="text-xs text-muted-foreground mb-1">Status</p>
            <p className="font-semibold text-green-600">Aberto</p>
          </div>
        </div>

        {/* Edital Text */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-6 h-6 text-navy" />
            <h2>Edital Completo</h2>
          </div>

          <div className="prose max-w-none">
            <pre className="whitespace-pre-wrap text-sm md:text-base text-foreground leading-relaxed font-sans">
              {currentConcurso.editalText}
            </pre>
          </div>

          <div className="mt-6 pt-6 border-t">
            <p className="text-sm text-muted-foreground mb-4">
              📄 Este é um resumo do edital. Para acessar o documento completo em PDF, clique no botão abaixo.
            </p>
            <Button variant="outline" className="w-full md:w-auto">
              <FileText className="w-4 h-4 mr-2" />
              Baixar Edital Completo (PDF)
            </Button>
          </div>
        </div>

        {/* CTA Button */}
        <div className="sticky bottom-20 md:bottom-6">
          <Button
            onClick={handleAcessarMaterias}
            size="lg"
            className="w-full bg-gradient-to-r from-navy to-accent hover:opacity-90 transition-opacity shadow-2xl text-lg py-6"
          >
            📚 Acessar Grade de Matérias
          </Button>
        </div>
      </div>
    </div>
  );
}