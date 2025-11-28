/**
 * 🏦 ESCOLHER BANCA PARA SIMULADO
 * 
 * Tela onde o aluno escolhe qual banca quer fazer o simulado
 * Exemplo: Português - FGV, Português - CESPE, etc.
 */

import { useState } from 'react';
import { ArrowLeft, Play, BookOpen, CheckCircle } from 'lucide-react';

interface Banca {
  id: number;
  nome: string;
  sigla: string;
  questoes: number;
  logo: string;
  cor: string;
  anos: string;
  descricao: string;
}

interface EscolherBancaSimuladoProps {
  materia: {
    nome: string;
    icone: string;
  };
  onVoltar: () => void;
  onIniciar: (bancaId: number) => void;
}

export default function EscolherBancaSimulado({ materia, onVoltar, onIniciar }: EscolherBancaSimuladoProps) {
  const [bancaSelecionada, setBancaSelecionada] = useState<number | null>(null);

  // Dados de exemplo - viriam do backend
  const bancas: Banca[] = [
    {
      id: 1,
      nome: 'FGV - Fundação Getúlio Vargas',
      sigla: 'FGV',
      questoes: 500,
      logo: '🏛️',
      cor: '#3B82F6',
      anos: '2021-2022',
      descricao: '500+ questões cobradas pela FGV nos últimos 2 anos. Ideal para Receita Federal!'
    },
    {
      id: 2,
      nome: 'CESPE/CEBRASPE',
      sigla: 'CESPE',
      questoes: 350,
      logo: '🎓',
      cor: '#10B981',
      anos: '2020-2022',
      descricao: 'Questões do estilo CESPE: certo ou errado. Prepare-se para o padrão da banca!'
    },
    {
      id: 3,
      nome: 'FCC - Fundação Carlos Chagas',
      sigla: 'FCC',
      questoes: 400,
      logo: '📋',
      cor: '#8B5CF6',
      anos: '2019-2022',
      descricao: 'Questões objetivas da FCC. Treine com o estilo mais tradicional!'
    },
    {
      id: 4,
      nome: 'VUNESP',
      sigla: 'VUNESP',
      questoes: 280,
      logo: '📝',
      cor: '#F59E0B',
      anos: '2020-2022',
      descricao: 'Banco de questões VUNESP atualizado. Perfeito para concursos de SP!'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 md:px-8 py-6 shadow-lg">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={onVoltar}
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl">
              {materia.icone}
            </div>
            <div>
              <h1 className="text-white text-2xl mb-1">{materia.nome}</h1>
              <p className="text-white/80">Escolha a banca examinadora do simulado</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 space-y-6">
        
        {/* Info */}
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <BookOpen className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-navy font-semibold mb-1">
                Por que escolher por banca?
              </h3>
              <p className="text-sm text-blue-900">
                Cada banca tem um estilo próprio de cobrança. Treinar com questões específicas da banca do seu concurso aumenta muito suas chances de aprovação! 🎯
              </p>
            </div>
          </div>
        </div>

        {/* Grid de Bancas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bancas.map((banca) => (
            <button
              key={banca.id}
              onClick={() => setBancaSelecionada(banca.id)}
              className={`text-left bg-white rounded-2xl p-6 border-2 transition-all hover:shadow-lg ${
                bancaSelecionada === banca.id
                  ? 'border-blue-600 shadow-lg scale-105'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              {/* Header do Card */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
                    style={{ backgroundColor: `${banca.cor}20` }}
                  >
                    {banca.logo}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-navy font-bold">{banca.sigla}</h3>
                      {bancaSelecionada === banca.id && (
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{banca.nome}</p>
                  </div>
                </div>
              </div>

              {/* Descrição */}
              <p className="text-sm text-muted-foreground mb-4">
                {banca.descricao}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-2xl font-bold text-navy">{banca.questoes}</p>
                  <p className="text-xs text-muted-foreground">Questões</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy">{banca.anos}</p>
                  <p className="text-xs text-muted-foreground">Anos cobrados</p>
                </div>
              </div>

              {/* Badge Selecionado */}
              {bancaSelecionada === banca.id && (
                <div className="mt-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-center text-sm font-bold">
                  ✓ Banca Selecionada
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Botão Iniciar Simulado */}
        {bancaSelecionada && (
          <div className="bg-white rounded-2xl p-6 border-2 border-green-200 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-navy font-bold mb-1">Pronto para começar?</h3>
                <p className="text-sm text-muted-foreground">
                  Você selecionou: <strong>{bancas.find(b => b.id === bancaSelecionada)?.sigla}</strong>
                </p>
              </div>
              <button
                onClick={() => onIniciar(bancaSelecionada)}
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:opacity-90 transition-opacity font-bold shadow-lg"
              >
                <Play className="w-5 h-5" />
                Iniciar Simulado
              </button>
            </div>
          </div>
        )}

        {/* Info Adicional */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-sm font-semibold text-navy mb-1">Foco Total</p>
            <p className="text-xs text-muted-foreground">
              Treine apenas com questões da banca do seu concurso
            </p>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
            <div className="text-3xl mb-2">📊</div>
            <p className="text-sm font-semibold text-navy mb-1">Análise Detalhada</p>
            <p className="text-xs text-muted-foreground">
              Veja seu desempenho específico por banca
            </p>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
            <div className="text-3xl mb-2">🏆</div>
            <p className="text-sm font-semibold text-navy mb-1">Preparação Real</p>
            <p className="text-xs text-muted-foreground">
              Se prepare com o estilo real da prova
            </p>
          </div>
        </div>

        {/* Bancas Disponíveis */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
          <h3 className="text-navy font-bold mb-4">🏦 Todas as Bancas Disponíveis</h3>
          <div className="flex flex-wrap gap-2">
            {bancas.map((banca) => (
              <div
                key={banca.id}
                className="px-4 py-2 bg-white rounded-lg border border-gray-200 text-sm"
              >
                <span className="font-bold text-navy">{banca.sigla}</span>
                <span className="text-muted-foreground"> • {banca.questoes} questões</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
