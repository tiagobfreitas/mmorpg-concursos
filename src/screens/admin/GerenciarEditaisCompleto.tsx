/**
 * 📋 GERENCIAR EDITAIS - COMPLETO
 * 
 * Cadastro e gerenciamento de editais de concursos
 */

import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, Calendar, Users, DollarSign, MapPin, FileText, X } from 'lucide-react';

export default function GerenciarEditaisCompleto() {
  const [editais, setEditais] = useState([
    {
      id: 1,
      orgao: 'TRE-SP',
      cargo: 'Técnico Judiciário',
      vagas: 45,
      salario: 'R$ 8.529,65',
      inscricoes: '01/12/2025 - 15/12/2025',
      prova: '25/01/2026',
      status: 'Aberto',
      nivel: 'Médio',
      banca: 'FCC'
    },
    {
      id: 2,
      orgao: 'PMERJ',
      cargo: 'Soldado PM',
      vagas: 2000,
      salario: 'R$ 4.174,00',
      inscricoes: '10/01/2026 - 30/01/2026',
      prova: '15/03/2026',
      status: 'Em breve',
      nivel: 'Médio',
      banca: 'IBFC'
    }
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [abaSelecionada, setAbaSelecionada] = useState('dados-gerais');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-navy text-xl mb-1">📋 Editais de Concursos</h2>
          <p className="text-sm text-muted-foreground">
            Cadastre e gerencie todos os editais disponíveis
          </p>
        </div>
        <button
          onClick={() => setMostrarFormulario(true)}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Novo Edital
        </button>
      </div>

      {/* Formulário */}
      {mostrarFormulario && (
        <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-indigo-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-navy text-lg">➕ Cadastrar Novo Edital</h3>
            <button
              onClick={() => setMostrarFormulario(false)}
              className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Abas */}
          <div className="flex items-center gap-2 mb-6 border-b border-gray-200">
            {[
              { id: 'dados-gerais', nome: 'Dados Gerais' },
              { id: 'conteudo', nome: 'Conteúdo Programático' },
              { id: 'cronograma', nome: 'Cronograma' },
              { id: 'documentos', nome: 'Documentos' }
            ].map((aba) => (
              <button
                key={aba.id}
                onClick={() => setAbaSelecionada(aba.id)}
                className={`px-4 py-2 font-semibold text-sm transition-colors ${
                  abaSelecionada === aba.id
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {aba.nome}
              </button>
            ))}
          </div>

          {/* DADOS GERAIS */}
          {abaSelecionada === 'dados-gerais' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-navy mb-2">
                  Órgão/Instituição
                </label>
                <input
                  type="text"
                  placeholder="Ex: Tribunal Regional Eleitoral de São Paulo"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Sigla do Órgão
                </label>
                <input
                  type="text"
                  placeholder="Ex: TRE-SP"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Cargo
                </label>
                <input
                  type="text"
                  placeholder="Ex: Técnico Judiciário"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Número de Vagas
                </label>
                <input
                  type="number"
                  placeholder="45"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Salário
                </label>
                <input
                  type="text"
                  placeholder="R$ 8.529,65"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Nível de Escolaridade
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Fundamental</option>
                  <option>Médio</option>
                  <option>Superior</option>
                  <option>Pós-graduação</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Banca Organizadora
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>FCC</option>
                  <option>CESPE/CEBRASPE</option>
                  <option>FGV</option>
                  <option>VUNESP</option>
                  <option>IBFC</option>
                  <option>Outra</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Estado
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>São Paulo</option>
                  <option>Rio de Janeiro</option>
                  <option>Nacional</option>
                  {/* Adicionar mais estados */}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Cidade
                </label>
                <input
                  type="text"
                  placeholder="São Paulo"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Status do Edital
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Previsto</option>
                  <option>Aberto</option>
                  <option>Em andamento</option>
                  <option>Provas realizadas</option>
                  <option>Encerrado</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-navy mb-2">
                  Descrição Resumida
                </label>
                <textarea
                  rows={3}
                  placeholder="Breve descrição do concurso..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                ></textarea>
              </div>
            </div>
          )}

          {/* CONTEÚDO PROGRAMÁTICO */}
          {abaSelecionada === 'conteudo' && (
            <div className="space-y-4 mb-6">
              <p className="text-sm text-muted-foreground mb-4">
                Adicione as matérias que constam no edital
              </p>

              {/* Lista de Matérias */}
              <div className="space-y-2">
                {[
                  'Língua Portuguesa',
                  'Raciocínio Lógico',
                  'Direito Constitucional',
                  'Direito Administrativo'
                ].map((materia, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="w-5 h-5" defaultChecked />
                      <span className="text-navy font-semibold">{materia}</span>
                    </div>
                    <input
                      type="number"
                      placeholder="Questões"
                      className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                ))}
              </div>

              <button className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                <Plus className="w-4 h-4" />
                Adicionar Matéria
              </button>
            </div>
          )}

          {/* CRONOGRAMA */}
          {abaSelecionada === 'cronograma' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  📅 Início das Inscrições
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  📅 Fim das Inscrições
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  📅 Data da Prova Objetiva
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  📅 Data da Prova Discursiva
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  📅 Previsão de Resultado
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  📅 Validade do Concurso
                </label>
                <input
                  type="text"
                  placeholder="Ex: 2 anos"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          )}

          {/* DOCUMENTOS */}
          {abaSelecionada === 'documentos' && (
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  📄 Link do Edital Oficial
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  📄 Upload do PDF do Edital
                </label>
                <input
                  type="file"
                  accept=".pdf"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  🔗 Link para Inscrição
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          )}

          {/* Botões */}
          <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold">
              💾 Salvar Edital
            </button>
            <button
              onClick={() => setMostrarFormulario(false)}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Cards de Editais */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {editais.map((edital) => (
          <div
            key={edital.id}
            className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 hover:shadow-lg transition-shadow"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-navy text-xl font-bold">{edital.orgao}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    edital.status === 'Aberto' ? 'bg-green-100 text-green-700' :
                    edital.status === 'Em breve' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {edital.status}
                  </span>
                </div>
                <p className="text-muted-foreground">{edital.cargo}</p>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-navy">{edital.vagas} vagas</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-600" />
                <span className="text-sm text-navy">{edital.salario}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-navy">{edital.prova}</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-navy">{edital.banca}</span>
              </div>
            </div>

            {/* Período de Inscrição */}
            <div className="bg-blue-50 rounded-lg p-3 mb-4">
              <p className="text-xs text-blue-900 font-semibold mb-1">📝 Inscrições</p>
              <p className="text-sm text-blue-700">{edital.inscricoes}</p>
            </div>

            {/* Ações */}
            <div className="flex items-center gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-semibold">
                <Edit className="w-4 h-4" />
                Editar
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm font-semibold">
                <Eye className="w-4 h-4" />
                Visualizar
              </button>
              <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
