/**
 * 🎓 GERENCIAR CONTEÚDO DAS MATÉRIAS - ADMIN
 * 
 * Painel para adicionar todo o conteúdo das matérias:
 * - Conteúdo teórico (regras, macetes, vídeos)
 * - Questões por nível (básico, intermediário, difícil)
 * - Sistema automático de organização
 */

import { useState } from 'react';
import { Plus, Edit, Trash2, BookOpen, HelpCircle, Video, Lightbulb, Upload, CheckCircle } from 'lucide-react';

export default function GerenciarConteudoMateria() {
  const [abaSelecionada, setAbaSelecionada] = useState<'conteudo' | 'questoes'>('conteudo');
  const [materiaSelecionada, setMateriaSelecionada] = useState('portugues');
  const [mostrarFormConteudo, setMostrarFormConteudo] = useState(false);
  const [mostrarFormQuestao, setMostrarFormQuestao] = useState(false);

  // Matérias disponíveis
  const materias = [
    { id: 'portugues', nome: 'Português', icone: '📚' },
    { id: 'matematica', nome: 'Matemática', icone: '🧮' },
    { id: 'direito_administrativo', nome: 'Direito Administrativo', icone: '⚖️' },
    { id: 'legislacao_transito', nome: 'Legislação de Trânsito', icone: '🚦' },
    { id: 'artigo_5_cf', nome: 'Artigo 5º da Constituição Federal', icone: '📜' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-navy text-xl mb-1">🎓 Gerenciar Conteúdo das Matérias</h2>
        <p className="text-sm text-muted-foreground">
          Adicione conteúdo teórico e questões. O sistema organiza automaticamente por nível.
        </p>
      </div>

      {/* Seletor de Matéria */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
        <h3 className="text-navy font-bold mb-4">Selecione a Matéria</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {materias.map((materia) => (
            <button
              key={materia.id}
              onClick={() => setMateriaSelecionada(materia.id)}
              className={`p-4 rounded-xl border-2 transition-all ${
                materiaSelecionada === materia.id
                  ? 'bg-blue-50 border-blue-500 shadow-lg'
                  : 'bg-white border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-3xl mb-2">{materia.icone}</div>
              <p className="text-sm font-semibold text-navy text-center">{materia.nome}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-t-2xl border-b-2 border-gray-200 flex">
        <button
          onClick={() => setAbaSelecionada('conteudo')}
          className={`flex-1 px-6 py-4 font-bold transition-colors ${
            abaSelecionada === 'conteudo'
              ? 'text-blue-600 border-b-4 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <BookOpen className="w-5 h-5" />
            Conteúdo Teórico
          </div>
        </button>
        <button
          onClick={() => setAbaSelecionada('questoes')}
          className={`flex-1 px-6 py-4 font-bold transition-colors ${
            abaSelecionada === 'questoes'
              ? 'text-green-600 border-b-4 border-green-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <HelpCircle className="w-5 h-5" />
            Questões
          </div>
        </button>
      </div>

      {/* Conteúdo das Tabs */}
      <div className="bg-white rounded-b-2xl shadow-lg p-6">
        {abaSelecionada === 'conteudo' && (
          <div className="space-y-6">
            {/* Header com Botão */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-navy font-bold text-lg">Conteúdo Teórico - {materias.find(m => m.id === materiaSelecionada)?.nome}</h3>
                <p className="text-sm text-muted-foreground">Adicione regras, macetes, vídeos e mapas mentais</p>
              </div>
              <button
                onClick={() => setMostrarFormConteudo(true)}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Novo Conteúdo
              </button>
            </div>

            {/* Formulário de Conteúdo */}
            {mostrarFormConteudo && (
              <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 space-y-4">
                <h4 className="text-navy font-bold text-lg">➕ Adicionar Conteúdo Teórico</h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">
                      Título do Conteúdo
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Acentuação Gráfica"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">
                      Categoria
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Ortografia, Fonética, Sintaxe"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-navy mb-2">
                      Descrição
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Breve descrição do conteúdo..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-navy mb-2 flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      Regras (uma por linha)
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Digite cada regra em uma linha:&#10;Regra 1: Oxítonas acentuam quando...&#10;Regra 2: Paroxítonas acentuam quando...&#10;Regra 3: Proparoxítonas sempre acentuam"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                    ></textarea>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-navy mb-2 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-yellow-600" />
                      Macetes e Dicas (uma por linha)
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Digite cada macete em uma linha:&#10;🎯 MACETE: ProparOxítona = TOdas com Ô&#10;📝 DICA: Paroxítona é ao contrário da oxítona!&#10;💡 LEMBRE: Todas as proparoxítonas são acentuadas"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2 flex items-center gap-2">
                      <Video className="w-4 h-4 text-red-600" />
                      URL do Vídeo (opcional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://youtube.com/watch?v=..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">
                      Mapa Mental (imagem)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button className="px-4 py-3 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors">
                        <Upload className="w-5 h-5 text-gray-700" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-blue-200">
                  <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    💾 Salvar Conteúdo
                  </button>
                  <button
                    onClick={() => setMostrarFormConteudo(false)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            {/* Lista de Conteúdos Existentes */}
            <div className="space-y-3">
              <h4 className="text-navy font-semibold">Conteúdos Cadastrados</h4>
              
              <div className="grid gap-3">
                {/* Exemplo */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h5 className="text-navy font-bold">Acentuação Gráfica</h5>
                        <p className="text-sm text-muted-foreground">Ortografia • 3 regras • 2 macetes</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h5 className="text-navy font-bold">Uso da Crase</h5>
                        <p className="text-sm text-muted-foreground">Sintaxe • 3 regras • 3 macetes • Vídeo</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {abaSelecionada === 'questoes' && (
          <div className="space-y-6">
            {/* Header com Botão */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-navy font-bold text-lg">Questões - {materias.find(m => m.id === materiaSelecionada)?.nome}</h3>
                <p className="text-sm text-muted-foreground">Sistema classifica automaticamente por nível de dificuldade</p>
              </div>
              <button
                onClick={() => setMostrarFormQuestao(true)}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Nova Questão
              </button>
            </div>

            {/* Formulário de Questão */}
            {mostrarFormQuestao && (
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6 space-y-4">
                <h4 className="text-navy font-bold text-lg">➕ Adicionar Questão</h4>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        Nível de Dificuldade
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option value="basico">Básico</option>
                        <option value="intermediario">Intermediário</option>
                        <option value="dificil">Difícil</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        Tópico
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Acentuação, Crase, Regência"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">
                      Enunciado da Questão
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Digite o enunciado completo da questão..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    ></textarea>
                  </div>

                  {/* Alternativas */}
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-navy">
                      Alternativas
                    </label>
                    {['A', 'B', 'C', 'D', 'E'].map((letra) => (
                      <div key={letra} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center font-bold">
                          {letra}
                        </div>
                        <input
                          type="text"
                          placeholder={`Alternativa ${letra}`}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">
                      Gabarito (Resposta Correta)
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                      <option value="">Selecione...</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                      <option value="E">E</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-yellow-600" />
                      Explicação Completa (aparecerá na lousa)
                    </label>
                    <textarea
                      rows={8}
                      placeholder="Digite a explicação detalhada:&#10;&#10;🎯 RESPOSTA CORRETA: A)&#10;&#10;📚 EXPLICAÇÃO:&#10;Aqui você explica o porquê...&#10;&#10;📝 REGRA:&#10;A regra aplicada é...&#10;&#10;💡 MACETE:&#10;Para lembrar..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 font-mono text-sm"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2 flex items-center gap-2">
                      <Video className="w-4 h-4 text-red-600" />
                      URL do Vídeo Explicativo (opcional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://youtube.com/watch?v=..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-green-200">
                  <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    💾 Salvar Questão
                  </button>
                  <button
                    onClick={() => setMostrarFormQuestao(false)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            {/* Estatísticas por Nível */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="text-navy font-bold">Básico</h5>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-green-600 mb-1">50</p>
                <p className="text-sm text-muted-foreground">questões cadastradas</p>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="text-navy font-bold">Intermediário</h5>
                  <CheckCircle className="w-5 h-5 text-orange-600" />
                </div>
                <p className="text-3xl font-bold text-orange-600 mb-1">40</p>
                <p className="text-sm text-muted-foreground">questões cadastradas</p>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="text-navy font-bold">Difícil</h5>
                  <CheckCircle className="w-5 h-5 text-red-600" />
                </div>
                <p className="text-3xl font-bold text-red-600 mb-1">30</p>
                <p className="text-sm text-muted-foreground">questões cadastradas</p>
              </div>
            </div>

            {/* Lista de Questões */}
            <div className="space-y-3">
              <h4 className="text-navy font-semibold">Questões Cadastradas</h4>
              
              <div className="space-y-2">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-bold">
                        Básico
                      </div>
                      <div className="flex-1">
                        <p className="text-navy font-semibold">Questão sobre acentuação gráfica</p>
                        <p className="text-sm text-muted-foreground">Tópico: Acentuação • Com vídeo explicativo</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-bold">
                        Intermediário
                      </div>
                      <div className="flex-1">
                        <p className="text-navy font-semibold">Questão sobre uso da crase</p>
                        <p className="text-sm text-muted-foreground">Tópico: Crase • Com explicação detalhada</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
        <h4 className="text-navy font-bold mb-3 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-600" />
          Sistema Automático de Organização
        </h4>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Todo conteúdo inserido é automaticamente organizado dentro da matéria correspondente</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Questões são classificadas por nível (básico, intermediário, difícil) automaticamente</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Alunos progridem de nível conforme resolvem questões corretamente</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Cada questão tem explicação em lousa (quadro negro) com regras e macetes</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
