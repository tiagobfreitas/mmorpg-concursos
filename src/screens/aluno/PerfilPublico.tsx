import { ArrowLeft, Award, TrendingUp, Target, Coins, Flame, Trophy, Briefcase, MapPin, Heart, Calendar, Sparkles } from 'lucide-react';
import type { AlunoPublico } from '../../data/alunosData';
import { Button } from '../../components/ui/button';

interface PerfilPublicoProps {
  navigate: (screen: string, data?: any) => void;
  aluno: AlunoPublico;
}

export default function PerfilPublico({ navigate, aluno }: PerfilPublicoProps) {
  // Proteção contra aluno undefined
  if (!aluno) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Perfil não encontrado</h2>
          <p className="text-gray-600 mb-6">O perfil que você está tentando acessar não existe ou não foi carregado corretamente.</p>
          <Button onClick={() => navigate('comunidade')} className="w-full">
            Voltar para Comunidade
          </Button>
        </div>
      </div>
    );
  }

  const calcularNivelProgresso = () => {
    const xpParaProximoNivel = (aluno.nivel + 1) * 500;
    const xpNivelAtual = aluno.nivel * 500;
    const xpProgresso = aluno.xp - xpNivelAtual;
    const xpNecessario = xpParaProximoNivel - xpNivelAtual;
    return Math.round((xpProgresso / xpNecessario) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pb-20">
      {/* Header com Banner */}
      <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 px-4 pt-6 pb-24 shadow-xl">
        {/* Padrão de fundo decorativo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Button
              onClick={() => navigate('buscar-alunos')}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>

            {aluno.online && (
              <div className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                Online agora
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card do Perfil (sobreposto ao header) */}
      <div className="max-w-4xl mx-auto px-4 -mt-16 relative z-10">
        {/* Card Principal */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          <div className="flex items-start gap-6 mb-6">
            {/* Avatar Grande */}
            <div className="relative">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-5xl shadow-xl border-4 border-white">
                {aluno.avatar}
              </div>
              {aluno.online && (
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white" />
              )}
            </div>

            {/* Info Principal */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full shadow-lg">
                  {aluno.studentId}
                </span>
                {aluno.rank <= 10 && (
                  <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
                    <Trophy className="w-4 h-4" />
                    Top {aluno.rank}
                  </div>
                )}
              </div>

              <h1 className="text-3xl font-bold text-slate-800 mb-2">{aluno.name}</h1>
              <p className="text-lg text-blue-600 mb-4">{aluno.vulgo}</p>

              {/* Localização e Info Extra */}
              <div className="flex flex-wrap gap-3 text-sm text-slate-600">
                {aluno.cidade && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {aluno.cidade}
                  </div>
                )}
                {aluno.idade && (
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {aluno.idade} anos
                  </div>
                )}
                {aluno.estadoCivil && (
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {aluno.estadoCivil}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bio Pessoal */}
          {aluno.bio && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-6 border-2 border-blue-100">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <h3 className="font-bold text-slate-800">Sobre mim</h3>
              </div>
              <p className="text-slate-700 leading-relaxed">{aluno.bio}</p>
            </div>
          )}

          {/* Estatísticas Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 text-center">
              <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-900">Nv {aluno.nivel}</div>
              <div className="text-xs text-purple-700">Nível</div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 text-center">
              <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-900">{aluno.accuracy}%</div>
              <div className="text-xs text-green-700">Precisão</div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 text-center">
              <Flame className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-orange-900">{aluno.streak}</div>
              <div className="text-xs text-orange-700">Sequência</div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-4 text-center">
              <Coins className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-900">{aluno.coins}</div>
              <div className="text-xs text-yellow-700">Moedas</div>
            </div>
          </div>

          {/* Barra de Progresso de Nível */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-slate-700">
                Progresso para Nível {aluno.nivel + 1}
              </span>
              <span className="text-sm font-bold text-purple-600">
                {calcularNivelProgresso()}%
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-purple-600 to-pink-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${calcularNivelProgresso()}%` }}
              />
            </div>
          </div>

          {/* Questões e Acertos */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-50 rounded-2xl p-4">
              <div className="text-sm text-slate-600 mb-1">Questões Respondidas</div>
              <div className="text-3xl font-bold text-blue-900">{aluno.totalQuestions}</div>
            </div>
            <div className="bg-green-50 rounded-2xl p-4">
              <div className="text-sm text-slate-600 mb-1">Acertos</div>
              <div className="text-3xl font-bold text-green-900">{aluno.correctAnswers}</div>
            </div>
          </div>

          {/* Concurso Foco */}
          {aluno.concursoFoco && (
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-6 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5" />
                <h3 className="font-bold">Concurso em Foco</h3>
              </div>
              <p className="text-2xl font-bold">{aluno.concursoFoco}</p>
            </div>
          )}

          {/* Conquistas */}
          {aluno.conquistas && aluno.conquistas.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-yellow-600" />
                <h3 className="font-bold text-slate-800">
                  Conquistas ({aluno.conquistas.length})
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {aluno.conquistas.map((conquista, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold border-2 border-yellow-200"
                  >
                    🏆 {conquista.replace(/-/g, ' ')}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bio para Investidores - Card Especial */}
        {aluno.bioInvestidores && (
          <div className="bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 rounded-3xl p-1 shadow-2xl mb-6">
            <div className="bg-white rounded-[22px] p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-700 to-orange-700 bg-clip-text text-transparent">
                    Pitch para Investidores
                  </h3>
                  <p className="text-sm text-slate-600">💡 Ideia de Negócio</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200">
                <p className="text-slate-800 leading-relaxed text-lg">
                  {aluno.bioInvestidores}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between bg-yellow-50 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-sm text-yellow-800">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-semibold">Projeto em busca de investimento</span>
                </div>
                <Button
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold"
                >
                  💼 Entrar em Contato
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Hobby */}
        {aluno.hobby && (
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-pink-600" />
              <h3 className="font-bold text-slate-800">Hobbies e Interesses</h3>
            </div>
            <p className="text-slate-700">{aluno.hobby}</p>
          </div>
        )}

        {/* Footer Actions */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-slate-800 mb-1">Gostou do perfil?</h4>
              <p className="text-sm text-slate-600">
                Entre em contato para trocar experiências e estudar junto!
              </p>
            </div>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
              💬 Enviar Mensagem
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
