/**
 * 📚 GERENCIAR MATÉRIAS COM BANCAS - COMPLETO
 * 
 * Sistema de matérias organizadas por banca examinadora
 * Exemplo: Português - FGV, Português - CESPE, etc.
 */

import { useState } from 'react';
import { Plus, Edit, Trash2, Filter, Search, ChevronDown, ChevronRight } from 'lucide-react';

interface Banca {
  id: number;
  nome: string;
  sigla: string;
  questoes: number;
  ativo: boolean;
}

interface Materia {
  id: number;
  nome: string;
  icone: string;
  cor: string;
  bancas: Banca[];
  totalQuestoes: number;
  expandido?: boolean;
}

export default function GerenciarMateriasComBancas() {
  const [materias, setMaterias] = useState<Materia[]>([
    {
      id: 1,
      nome: 'Português',
      icone: '📚',
      cor: '#3B82F6',
      totalQuestoes: 1250,
      expandido: false,
      bancas: [
        { id: 1, nome: 'FGV - Fundação Getúlio Vargas', sigla: 'FGV', questoes: 500, ativo: true },
        { id: 2, nome: 'CESPE/CEBRASPE', sigla: 'CESPE', questoes: 350, ativo: true },
        { id: 3, nome: 'FCC - Fundação Carlos Chagas', sigla: 'FCC', questoes: 400, ativo: true }
      ]
    },
    {
      id: 2,
      nome: 'Raciocínio Lógico',
      icone: '🧮',
      cor: '#10B981',
      totalQuestoes: 800,
      expandido: false,
      bancas: [
        { id: 4, nome: 'FGV - Fundação Getúlio Vargas', sigla: 'FGV', questoes: 300, ativo: true },
        { id: 5, nome: 'CESPE/CEBRASPE', sigla: 'CESPE', questoes: 250, ativo: true },
        { id: 6, nome: 'VUNESP', sigla: 'VUNESP', questoes: 250, ativo: true }
      ]
    },
    {
      id: 3,
      nome: 'Direito Constitucional',
      icone: '⚖️',
      cor: '#8B5CF6',
      totalQuestoes: 950,
      expandido: false,
      bancas: [
        { id: 7, nome: 'FGV - Fundação Getúlio Vargas', sigla: 'FGV', questoes: 400, ativo: true },
        { id: 8, nome: 'CESPE/CEBRASPE', sigla: 'CESPE', questoes: 350, ativo: true },
        { id: 9, nome: 'FCC - Fundação Carlos Chagas', sigla: 'FCC', questoes: 200, ativo: true }
      ]
    }
  ]);

  const [mostrarFormMateria, setMostrarFormMateria] = useState(false);
  const [mostrarFormBanca, setMostrarFormBanca] = useState(false);
  const [materiaSelecionada, setMateriaSelecionada] = useState<number | null>(null);

  const toggleMateria = (id: number) => {
    setMaterias(materias.map(m => 
      m.id === id ? { ...m, expandido: !m.expandido } : m
    ));
  };

  const adicionarBanca = (materiaId: number) => {
    setMateriaSelecionada(materiaId);
    setMostrarFormBanca(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-navy text-xl mb-1">📚 Matérias por Banca</h2>
          <p className="text-sm text-muted-foreground">
            Organize suas matérias por banca examinadora
          </p>
        </div>
        <button
          onClick={() => setMostrarFormMateria(true)}
          className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Nova Matéria
        </button>
      </div>

      {/* Filtros */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar matéria ou banca..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
          <Filter className="w-5 h-5" />
          Filtros
        </button>
      </div>

      {/* Formulário Nova Matéria */}
      {mostrarFormMateria && (
        <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-green-200">
          <h3 className="text-navy mb-4">➕ Adicionar Nova Matéria</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-navy mb-2">
                Nome da Matéria
              </label>
              <input
                type="text"
                placeholder="Ex: Língua Portuguesa"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Ícone (Emoji)
              </label>
              <input
                type="text"
                placeholder="📚"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Cor Destaque
              </label>
              <input
                type="color"
                defaultValue="#3B82F6"
                className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-navy mb-2">
                Descrição
              </label>
              <textarea
                rows={2}
                placeholder="Descreva o conteúdo da matéria..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              ></textarea>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold">
              💾 Salvar Matéria
            </button>
            <button
              onClick={() => setMostrarFormMateria(false)}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Formulário Nova Banca */}
      {mostrarFormBanca && (
        <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-200">
          <h3 className="text-navy mb-4">➕ Adicionar Banca à Matéria</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-navy mb-2">
                Banca Examinadora
              </label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Selecione uma banca...</option>
                <option value="fgv">FGV - Fundação Getúlio Vargas</option>
                <option value="cespe">CESPE/CEBRASPE</option>
                <option value="fcc">FCC - Fundação Carlos Chagas</option>
                <option value="vunesp">VUNESP</option>
                <option value="ibfc">IBFC</option>
                <option value="consulplan">CONSULPLAN</option>
                <option value="quadrix">QUADRIX</option>
                <option value="aocp">AOCP</option>
                <option value="outras">Outra (especificar)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Sigla da Banca
              </label>
              <input
                type="text"
                placeholder="Ex: FGV"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Número de Questões
              </label>
              <input
                type="number"
                placeholder="500"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 text-blue-600" defaultChecked />
                <span className="text-sm font-semibold text-navy">Banca ativa (visível para os alunos)</span>
              </label>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              💾 Salvar Banca
            </button>
            <button
              onClick={() => setMostrarFormBanca(false)}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Lista de Matérias com Bancas */}
      <div className="space-y-4">
        {materias.map((materia) => (
          <div key={materia.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Header da Matéria */}
            <div className="p-6 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <button
                    onClick={() => toggleMateria(materia.id)}
                    className="w-10 h-10 rounded-lg bg-white flex items-center justify-center hover:bg-gray-100 transition-colors"
                  >
                    {materia.expandido ? (
                      <ChevronDown className="w-5 h-5 text-navy" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-navy" />
                    )}
                  </button>

                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
                    style={{ backgroundColor: `${materia.cor}20` }}
                  >
                    {materia.icone}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-navy text-xl font-bold mb-1">{materia.nome}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>📝 {materia.totalQuestoes} questões totais</span>
                      <span>🏦 {materia.bancas.length} bancas</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => adicionarBanca(materia.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-semibold"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar Banca
                  </button>
                  <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm font-semibold">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-semibold">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Lista de Bancas (Expandível) */}
            {materia.expandido && (
              <div className="p-6 space-y-3">
                {materia.bancas.map((banca) => (
                  <div
                    key={banca.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                        <span className="text-xl font-bold text-blue-700">{banca.sigla}</span>
                      </div>
                      
                      <div>
                        <h4 className="text-navy font-semibold mb-1">{banca.nome}</h4>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>📝 {banca.questoes} questões</span>
                          {banca.ativo ? (
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                              Ativo
                            </span>
                          ) : (
                            <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-bold">
                              Inativo
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                        Editar
                      </button>
                      <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm">
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}

                {materia.bancas.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>Nenhuma banca cadastrada</p>
                    <button
                      onClick={() => adicionarBanca(materia.id)}
                      className="mt-3 text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      + Adicionar primeira banca
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-900">
          💡 <strong>Dica:</strong> Organize suas questões por banca para que os alunos possam fazer simulados específicos da banca do concurso deles!
        </p>
      </div>

      {/* Estatísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-2xl font-bold text-blue-600 mb-1">{materias.length}</div>
          <p className="text-sm text-muted-foreground">Matérias</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-2xl font-bold text-green-600 mb-1">
            {materias.reduce((acc, m) => acc + m.bancas.length, 0)}
          </div>
          <p className="text-sm text-muted-foreground">Bancas Cadastradas</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-2xl font-bold text-purple-600 mb-1">
            {materias.reduce((acc, m) => acc + m.totalQuestoes, 0).toLocaleString()}
          </div>
          <p className="text-sm text-muted-foreground">Questões Totais</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-2xl font-bold text-orange-600 mb-1">8</div>
          <p className="text-sm text-muted-foreground">Bancas Únicas</p>
        </div>
      </div>
    </div>
  );
}
