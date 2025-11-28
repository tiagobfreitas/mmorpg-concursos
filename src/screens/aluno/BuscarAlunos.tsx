import { useState } from 'react';
import { Search, ArrowLeft, TrendingUp, Award, Target, Clock } from 'lucide-react';
import { buscarAlunos, todosAlunos } from '../../data/alunosData';
import type { AlunoPublico } from '../../data/alunosData';
import { Button } from '../../components/ui/button';
import { useModo } from '../../context/ModoContext';

interface BuscarAlunosProps {
  navigate: (screen: string, data?: any) => void;
}

export default function BuscarAlunos({ navigate }: BuscarAlunosProps) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());
  const [termoBusca, setTermoBusca] = useState('');
  const [resultados, setResultados] = useState<AlunoPublico[]>(todosAlunos);
  const [buscaRealizada, setBuscaRealizada] = useState(false);

  const handleBuscar = (termo: string) => {
    setTermoBusca(termo);
    setBuscaRealizada(true);
    
    if (termo.trim() === '') {
      setResultados(todosAlunos);
    } else {
      const resultadosBusca = buscarAlunos(termo);
      setResultados(resultadosBusca);
    }
  };

  const handleVerPerfil = (aluno: AlunoPublico) => {
    navigate('perfil-publico', { aluno });
  };

  const formatarUltimoAcesso = (data: Date) => {
    const agora = new Date();
    const diff = agora.getTime() - data.getTime();
    const minutos = Math.floor(diff / 60000);
    const horas = Math.floor(diff / 3600000);
    const dias = Math.floor(diff / 86400000);

    if (minutos < 1) return 'Agora';
    if (minutos < 60) return `${minutos}min atrás`;
    if (horas < 24) return `${horas}h atrás`;
    return `${dias}d atrás`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Button
              onClick={voltarParaHome}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <h1 className="text-white flex-1">🔍 Buscar Alunos</h1>
          </div>

          {/* Barra de Busca */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={termoBusca}
              onChange={(e) => handleBuscar(e.target.value)}
              placeholder="Busque por #ID, nome ou @vulgo..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-white/30 bg-white/95 backdrop-blur-sm text-lg focus:border-white focus:outline-none shadow-xl"
            />
          </div>

          {/* Info */}
          <div className="mt-4 text-center">
            <p className="text-white/90 text-sm">
              💡 Exemplos: <span className="font-mono font-bold">#1</span>, <span className="font-mono font-bold">#2</span>, <span className="font-bold">Tiago</span>, <span className="font-bold">@AnaEstudante</span>
            </p>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Info dos resultados */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-slate-800">
            {buscaRealizada && termoBusca ? (
              <>Resultados para "<span className="text-blue-600">{termoBusca}</span>"</>
            ) : (
              'Todos os Alunos'
            )}
          </h2>
          <span className="text-sm text-slate-600 bg-white px-4 py-2 rounded-full shadow-sm">
            {resultados.length} {resultados.length === 1 ? 'aluno' : 'alunos'}
          </span>
        </div>

        {/* Lista de Resultados */}
        {resultados.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-lg">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-slate-800 mb-2">Nenhum aluno encontrado</h3>
            <p className="text-slate-600">
              Tente buscar por outro termo
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {resultados.map((aluno) => (
              <button
                key={aluno.id}
                onClick={() => handleVerPerfil(aluno)}
                className="w-full bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all hover:scale-[1.02] text-left group"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl shadow-lg">
                      {aluno.avatar}
                    </div>
                    {aluno.online && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-4 border-white" />
                    )}
                  </div>

                  {/* Info Principal */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full">
                        {aluno.studentId}
                      </span>
                      {aluno.rank <= 3 && (
                        <span className="text-lg">
                          {aluno.rank === 1 ? '🥇' : aluno.rank === 2 ? '🥈' : '🥉'}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
                      {aluno.name}
                    </h3>
                    
                    <p className="text-sm text-blue-600 mb-2">{aluno.vulgo}</p>

                    {aluno.bio && (
                      <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                        {aluno.bio}
                      </p>
                    )}

                    {/* Stats Grid */}
                    <div className="grid grid-cols-4 gap-3">
                      <div className="flex items-center gap-1 text-xs">
                        <TrendingUp className="w-3 h-3 text-purple-600" />
                        <span className="text-slate-600">Nv {aluno.nivel}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs">
                        <Target className="w-3 h-3 text-green-600" />
                        <span className="text-slate-600">{aluno.accuracy}%</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs">
                        <Award className="w-3 h-3 text-orange-600" />
                        <span className="text-slate-600">#{aluno.rank}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs">
                        <Clock className="w-3 h-3 text-blue-600" />
                        <span className="text-slate-600">{formatarUltimoAcesso(aluno.ultimoAcesso)}</span>
                      </div>
                    </div>

                    {/* Concurso Foco */}
                    {aluno.concursoFoco && (
                      <div className="mt-3">
                        <span className="inline-block text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                          🎯 {aluno.concursoFoco}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Botão Ver Perfil */}
                  <div className="flex flex-col items-end gap-2">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Ver Perfil
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Footer Info */}
        {resultados.length > 0 && (
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200">
            <div className="flex items-start gap-3">
              <div className="text-3xl">💡</div>
              <div>
                <h4 className="font-bold text-slate-800 mb-2">Dica:</h4>
                <p className="text-sm text-slate-700">
                  Clique em qualquer aluno para ver o perfil completo com bio, conquistas, estatísticas detalhadas e pitch para investidores!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
