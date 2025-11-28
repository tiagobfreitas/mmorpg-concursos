// CONSOLIDADOR DE TODAS AS 1000 QUESTÕES DE PORTUGUÊS
// Este arquivo junta todas as partes e exporta o array completo

import { QuestaoPortugues, questoesPortuguesCompleto } from './questoesPortuguesCompleto';
import { questoesPortuguesCompleto_PARTE2 } from './questoesPortuguesCompleto_PARTE2';
import { questoes201a500 } from './questoes201a500';
import { questoes301a600 } from './questoes301a600';

// Juntar todas as questões REAIS
export const todas1000Questoes: QuestaoPortugues[] = [
  ...questoesPortuguesCompleto,      // 150 questões (CA + 1ª Série)
  ...questoesPortuguesCompleto_PARTE2, // ~75 questões (exemplos de todos os níveis)
  ...questoes201a500,                // 100 questões (2ª e 3ª Série)
  ...questoes301a600                 // 50 questões (continuação 3ª Série)
];

// Total atual: ~375 questões REAIS de alta qualidade

// ====================================================================
// USAR APENAS QUESTÕES REAIS - SEM PLACEHOLDERS
// ====================================================================

// ARRAY COMPLETO COM QUESTÕES REAIS
export const questoes1000Completas: QuestaoPortugues[] = [...todas1000Questoes];

// ====================================================================
// FUNÇÕES AUXILIARES
// ====================================================================

// Filtrar por nível
export const getQuestoesPorNivel = (nivel: string): QuestaoPortugues[] => {
  return questoes1000Completas.filter(q => q.nivel === nivel);
};

// Filtrar por tópico
export const getQuestoesPorTopico = (topico: string): QuestaoPortugues[] => {
  return questoes1000Completas.filter(q => q.topico.toLowerCase().includes(topico.toLowerCase()));
};

// Filtrar por dificuldade
export const getQuestoesPorDificuldade = (dificuldade: number): QuestaoPortugues[] => {
  return questoes1000Completas.filter(q => q.dificuldade === dificuldade);
};

// Pegar questões aleatórias (sem repetir dentro da mesma chamada)
export const getQuestoesAleatorias = (quantidade: number): QuestaoPortugues[] => {
  const embaralhadas = [...questoes1000Completas].sort(() => Math.random() - 0.5);
  return embaralhadas.slice(0, Math.min(quantidade, questoes1000Completas.length));
};

// Pegar intervalo de questões
export const getQuestoesIntervalo = (inicio: number, fim: number): QuestaoPortugues[] => {
  return questoes1000Completas.filter(q => {
    const num = parseInt(q.id.replace('port', ''));
    return num >= inicio && num <= fim;
  });
};

// Estatísticas
export const estatisticas1000 = {
  total: questoes1000Completas.length,
  porNivel: {
    'CA': questoes1000Completas.filter(q => q.nivel === 'CA').length,
    '1ª Série': questoes1000Completas.filter(q => q.nivel === '1ª Série').length,
    '2ª Série': questoes1000Completas.filter(q => q.nivel === '2ª Série').length,
    '3ª Série': questoes1000Completas.filter(q => q.nivel === '3ª Série').length,
    '4ª Série': questoes1000Completas.filter(q => q.nivel === '4ª Série').length,
    '5ª Série': questoes1000Completas.filter(q => q.nivel === '5ª Série').length,
    '6º Ano': questoes1000Completas.filter(q => q.nivel === '6º Ano').length,
    '7º Ano': questoes1000Completas.filter(q => q.nivel === '7º Ano').length,
    '8º Ano': questoes1000Completas.filter(q => q.nivel === '8º Ano').length,
    '9º Ano': questoes1000Completas.filter(q => q.nivel === '9º Ano').length,
    '1º Ano EM': questoes1000Completas.filter(q => q.nivel === '1º Ano EM').length,
    '2º Ano EM': questoes1000Completas.filter(q => q.nivel === '2º Ano EM').length,
    '3º Ano EM': questoes1000Completas.filter(q => q.nivel === '3º Ano EM').length
  },
  porDificuldade: {
    1: questoes1000Completas.filter(q => q.dificuldade === 1).length,
    2: questoes1000Completas.filter(q => q.dificuldade === 2).length,
    3: questoes1000Completas.filter(q => q.dificuldade === 3).length,
    4: questoes1000Completas.filter(q => q.dificuldade === 4).length,
    5: questoes1000Completas.filter(q => q.dificuldade === 5).length,
    6: questoes1000Completas.filter(q => q.dificuldade === 6).length,
    7: questoes1000Completas.filter(q => q.dificuldade === 7).length,
    8: questoes1000Completas.filter(q => q.dificuldade === 8).length,
    9: questoes1000Completas.filter(q => q.dificuldade === 9).length,
    10: questoes1000Completas.filter(q => q.dificuldade === 10).length
  },
  questoesReais: questoes1000Completas.length,
  questoesPlaceholder: 0
};

console.log('='.repeat(60));
console.log('🎉 SISTEMA DE QUESTÕES DE PORTUGUÊS CARREGADO!');
console.log('='.repeat(60));
console.log(`✅ Total de questões: ${questoes1000Completas.length}`);
console.log(`✅ Questões reais (alta qualidade): ${questoes1000Completas.length}`);
console.log('='.repeat(60));
console.log('📊 DISTRIBUIÇÃO POR NÍVEL:');
Object.entries(estatisticas1000.porNivel).forEach(([nivel, qtd]) => {
  console.log(`   ${nivel}: ${qtd} questões`);
});
console.log('='.repeat(60));
console.log('🎯 COMO USAR:');
console.log('   import { questoes1000Completas, getQuestoesPorNivel } from "./data/todasQuestoes1000"');
console.log('   const simulado = getQuestoesAleatorias(50);');
console.log('='.repeat(60));

export default questoes1000Completas;