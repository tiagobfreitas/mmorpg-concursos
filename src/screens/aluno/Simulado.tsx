import { Button } from '../../components/ui/button';
import { ArrowLeft, Clock, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useEffect } from 'react';

export default function Simulado({ navigate }: any) {
  const { concursos, currentConcurso, setCurrentConcurso } = useApp();

  // Selecionar o primeiro concurso se não houver nenhum selecionado
  useEffect(() => {
    if (!currentConcurso && concursos.length > 0) {
      setCurrentConcurso(concursos[0]);
    }
  }, [currentConcurso, concursos, setCurrentConcurso]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={() => navigate('hub-estudos')}
            variant="outline"
            size="sm"
            className="mb-4 bg-white/20 border-white/30 text-white hover:bg-white/30"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <div className="text-center text-white">
            <div className="text-6xl mb-4">🎯</div>
            <h1 className="text-3xl font-bold mb-2">Simulado Completo</h1>
            <p className="text-white/90">
              {currentConcurso?.fullName || 'Simulado Geral'}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Informações do Simulado */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Instruções</h2>
          
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="font-bold text-2xl text-blue-600">50</p>
              <p className="text-sm text-slate-600">Questões</p>
            </div>
            
            <div className="bg-purple-50 rounded-xl p-4 text-center">
              <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="font-bold text-2xl text-purple-600">120 min</p>
              <p className="text-sm text-slate-600">Duração</p>
            </div>
            
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🏆</div>
              <p className="font-bold text-2xl text-green-600">100 XP</p>
              <p className="text-sm text-slate-600">Recompensa</p>
            </div>
          </div>

          <div className="space-y-3 text-slate-700">
            <p>✓ Leia cada questão com atenção</p>
            <p>✓ Você pode marcar questões para revisar</p>
            <p>✓ O tempo é cronometrado automaticamente</p>
            <p>✓ Você receberá feedback detalhado ao final</p>
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="grid md:grid-cols-2 gap-4">
          <Button
            onClick={() => navigate('questoes')}
            className="h-16 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            Iniciar Simulado
          </Button>
          
          <Button
            onClick={() => navigate('hub-estudos')}
            variant="outline"
            className="h-16 text-lg"
          >
            Voltar para Estudos
          </Button>
        </div>

        {/* Histórico de Simulados */}
        <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Simulados Anteriores</h3>
          
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-800">Simulado FGV - 01/12/2024</p>
                  <p className="text-sm text-slate-600">45 acertos de 50 questões</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">90%</p>
                  <p className="text-xs text-slate-600">Aproveitamento</p>
                </div>
              </div>
            </div>
            
            <p className="text-center text-slate-500 text-sm py-4">
              Complete mais simulados para ver seu histórico completo
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
