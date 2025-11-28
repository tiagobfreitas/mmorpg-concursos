/**
 * 📝 SISTEMA DE QUESTÕES - MODO ESTUDO
 * 
 * Design Instrucional Avançado:
 * - Imagem ilustrativa
 * - 3 níveis de dificuldade
 * - Análise na lousa após resposta
 * - Feedback verde/vermelho
 * - Vídeo de gabarito
 * - Referências bibliográficas
 * - Navegação intuitiva
 */

import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Home, HelpCircle, CheckCircle, XCircle, Play, Book, Lightbulb, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

interface Questao {
  id: string;
  nivel: 'Fácil' | 'Intermediário' | 'Difícil';
  materia: string;
  topico: string;
  pergunta: string;
  imagemIlustrativa?: string;
  alternativas: { letra: string; texto: string }[];
  respostaCorreta: string;
  explicacao: string;
  analiseLousa: {
    passos: string[];
    pontoChave: string;
    erroComum: string;
  };
  videoGabarito?: string;
  referencias: {
    titulo: string;
    autor: string;
    pagina?: string;
  }[];
  conexoes: string[]; // Tópicos relacionados
  reflexao: string; // Pergunta de reflexão
}

interface EstudoQuestaoProps {
  navigate: (screen: string) => void;
  materia: string;
}

export default function EstudoQuestao({ navigate, materia }: EstudoQuestaoProps) {
  const [questaoAtual, setQuestaoAtual] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState<string | null>(null);
  const [mostrarAnalise, setMostrarAnalise] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [erros, setErros] = useState(0);

  // Exemplo de questões (virá do banco de dados)
  const questoes: Questao[] = [
    {
      id: 'q001',
      nivel: 'Fácil',
      materia: 'Língua Portuguesa',
      topico: 'Ortografia - R e RR',
      pergunta: 'Qual palavra está escrita CORRETAMENTE?',
      imagemIlustrativa: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800',
      alternativas: [
        { letra: 'A', texto: 'CARO (preço alto)' },
        { letra: 'B', texto: 'CARRO (veículo)' },
        { letra: 'C', texto: 'Ambas estão corretas' },
        { letra: 'D', texto: 'Nenhuma está correta' },
        { letra: 'E', texto: 'Apenas A está correta' }
      ],
      respostaCorreta: 'C',
      explicacao: 'Ambas as palavras estão corretas! CARO (com R simples) significa "preço alto" ou "querido". CARRO (com RR) é o veículo. São palavras diferentes com significados diferentes.',
      analiseLousa: {
        passos: [
          '1️⃣ R SIMPLES (entre vogais) = SOM FRACO',
          '   Exemplos: CARO, PARA, MURO',
          '',
          '2️⃣ RR DUPLO (entre vogais) = SOM FORTE',
          '   Exemplos: CARRO, PARRA, MURRO',
          '',
          '3️⃣ São palavras DIFERENTES:',
          '   CARO → expensive/dear (R fraco)',
          '   CARRO → car (RR forte)'
        ],
        pontoChave: '💡 O número de Rs muda o som E o significado!',
        erroComum: '❌ Erro comum: Achar que só uma forma está correta'
      },
      videoGabarito: 'https://youtube.com/exemplo',
      referencias: [
        {
          titulo: 'Nova Gramática do Português Contemporâneo',
          autor: 'Celso Cunha & Lindley Cintra',
          pagina: 'p. 42-45'
        },
        {
          titulo: 'Moderna Gramática Portuguesa',
          autor: 'Evanildo Bechara',
          pagina: 'p. 88-90'
        }
      ],
      conexoes: [
        'Fonética e Fonologia',
        'Encontros Consonantais',
        'Ortografia Oficial'
      ],
      reflexao: '🤔 Por que você acha que a língua portuguesa precisa de RR para representar o som forte?'
    }
  ];

  const questao = questoes[questaoAtual];
  const totalQuestoes = questoes.length;
  const progresso = ((questaoAtual + 1) / totalQuestoes) * 100;

  const handleResposta = (letra: string) => {
    if (mostrarAnalise) return; // Já respondeu
    
    setRespostaSelecionada(letra);
    setMostrarAnalise(true);
    
    if (letra === questao.respostaCorreta) {
      setAcertos(acertos + 1);
    } else {
      setErros(erros + 1);
    }
  };

  const proximaQuestao = () => {
    if (questaoAtual < totalQuestoes - 1) {
      setQuestaoAtual(questaoAtual + 1);
      setRespostaSelecionada(null);
      setMostrarAnalise(false);
    } else {
      // Fim do simulado
      navigate('estudo-resultado');
    }
  };

  const voltarQuestao = () => {
    if (questaoAtual > 0) {
      setQuestaoAtual(questaoAtual - 1);
      setRespostaSelecionada(null);
      setMostrarAnalise(false);
    }
  };

  const correta = respostaSelecionada === questao.respostaCorreta;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Minimalista */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Navegação */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('modo-estudo')}
                className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                title="Voltar ao menu"
              >
                <Home className="w-4 h-4 text-gray-700" />
              </button>
              <button
                onClick={voltarQuestao}
                disabled={questaoAtual === 0}
                className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                title="Questão anterior"
              >
                <ChevronLeft className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            {/* Progresso */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                {questaoAtual + 1} / {totalQuestoes}
              </span>
              <div className="w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${progresso}%` }}
                ></div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-green-600 font-semibold">✓ {acertos}</span>
                <span className="text-red-600 font-semibold">✗ {erros}</span>
              </div>
            </div>

            {/* Ajuda */}
            <button className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <HelpCircle className="w-4 h-4 text-gray-700" />
            </button>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        
        {/* Badge de Nível */}
        <div className="flex items-center gap-3 mb-6">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            questao.nivel === 'Fácil' ? 'bg-green-100 text-green-700' :
            questao.nivel === 'Intermediário' ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            {questao.nivel}
          </span>
          <span className="text-sm text-muted-foreground">{questao.topico}</span>
        </div>

        {/* Card da Questão */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          
          {/* Imagem Ilustrativa */}
          {questao.imagemIlustrativa && (
            <div className="w-full h-64 bg-gray-100 overflow-hidden">
              <ImageWithFallback
                src={questao.imagemIlustrativa}
                alt="Ilustração da questão"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Pergunta */}
          <div className="p-8">
            <h2 className="text-navy mb-6">{questao.pergunta}</h2>

            {/* Alternativas */}
            <div className="space-y-3">
              {questao.alternativas.map((alt) => {
                const selecionada = respostaSelecionada === alt.letra;
                const estaCorreta = alt.letra === questao.respostaCorreta;
                
                let className = "w-full p-4 rounded-xl text-left transition-all border-2 ";
                
                if (!mostrarAnalise) {
                  // Antes de responder
                  className += "border-gray-200 hover:border-blue-400 hover:bg-blue-50";
                } else {
                  // Depois de responder
                  if (estaCorreta) {
                    className += "border-green-500 bg-green-50";
                  } else if (selecionada && !estaCorreta) {
                    className += "border-red-500 bg-red-50";
                  } else {
                    className += "border-gray-200 bg-gray-50";
                  }
                }

                return (
                  <button
                    key={alt.letra}
                    onClick={() => handleResposta(alt.letra)}
                    disabled={mostrarAnalise}
                    className={className}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold flex-shrink-0 ${
                        !mostrarAnalise ? 'bg-gray-100 text-gray-700' :
                        estaCorreta ? 'bg-green-500 text-white' :
                        selecionada && !estaCorreta ? 'bg-red-500 text-white' :
                        'bg-gray-100 text-gray-400'
                      }`}>
                        {alt.letra}
                      </div>
                      <span className="text-navy">{alt.texto}</span>
                      
                      {mostrarAnalise && estaCorreta && (
                        <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                      )}
                      {mostrarAnalise && selecionada && !estaCorreta && (
                        <XCircle className="w-5 h-5 text-red-500 ml-auto" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ANÁLISE NA LOUSA (após responder) */}
        {mostrarAnalise && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Feedback Imediato */}
            <div className={`rounded-2xl p-6 ${
              correta ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'
            }`}>
              <div className="flex items-center gap-3 mb-3">
                {correta ? (
                  <CheckCircle className="w-8 h-8 text-green-600" />
                ) : (
                  <XCircle className="w-8 h-8 text-red-600" />
                )}
                <h3 className={correta ? 'text-green-900' : 'text-red-900'}>
                  {correta ? '✅ Resposta Correta!' : '❌ Resposta Incorreta'}
                </h3>
              </div>
              <p className={`text-sm ${correta ? 'text-green-800' : 'text-red-800'}`}>
                {questao.explicacao}
              </p>
            </div>

            {/* LOUSA - Análise Passo a Passo */}
            <div className="bg-[#2d3e50] rounded-2xl p-8 text-white shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                </div>
                <h3 className="text-white">📝 Análise na Lousa</h3>
              </div>

              {/* Passos da Resolução */}
              <div className="bg-white/5 rounded-xl p-6 mb-6 font-mono text-sm leading-relaxed">
                {questao.analiseLousa.passos.map((passo, idx) => (
                  <div key={idx}>{passo}</div>
                ))}
              </div>

              {/* Ponto-Chave */}
              <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-xl p-4 mb-4">
                <p className="text-yellow-100 font-semibold">{questao.analiseLousa.pontoChave}</p>
              </div>

              {/* Erro Comum */}
              <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-4">
                <p className="text-red-100 font-semibold">{questao.analiseLousa.erroComum}</p>
              </div>
            </div>

            {/* Vídeo de Gabarito */}
            {questao.videoGabarito && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-navy">🎥 Vídeo Explicativo</h4>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    <Play className="w-4 h-4" />
                    Assistir
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Professor explica detalhadamente o "porquê" desta questão
                </p>
              </div>
            )}

            {/* Referências Bibliográficas */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h4 className="text-navy mb-4">📚 Referências para Aprofundamento</h4>
              <div className="space-y-3">
                {questao.referencias.map((ref, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <Book className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-navy">{ref.titulo}</p>
                      <p className="text-xs text-muted-foreground">
                        {ref.autor} {ref.pagina && `• ${ref.pagina}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Conexões com Outros Tópicos */}
            <div className="bg-purple-50 rounded-2xl p-6 border border-purple-200">
              <h4 className="text-navy mb-3">🔗 Tópicos Relacionados</h4>
              <div className="flex flex-wrap gap-2">
                {questao.conexoes.map((conexao, idx) => (
                  <button
                    key={idx}
                    className="px-3 py-1 bg-white rounded-lg text-sm text-purple-700 hover:bg-purple-100 transition-colors border border-purple-200"
                  >
                    {conexao}
                  </button>
                ))}
              </div>
            </div>

            {/* Pergunta de Reflexão */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
              <h4 className="text-navy mb-3">💭 Reflexão</h4>
              <p className="text-sm text-blue-900">{questao.reflexao}</p>
            </div>
          </div>
        )}

        {/* Botão Próxima Questão */}
        {mostrarAnalise && (
          <div className="flex justify-end mt-8">
            <button
              onClick={proximaQuestao}
              className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Próxima Questão
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
