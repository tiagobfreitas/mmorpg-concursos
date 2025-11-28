// Sistema de rastreamento de visitas do Anjo da Guarda

const STORAGE_KEY = 'anjo_ultima_visita';

export interface AnjoVisitData {
  ultimaVisita: string; // Data no formato YYYY-MM-DD
  totalVisitas: number;
  mensagensVistas: number;
}

// Verifica se o Anjo deve aparecer hoje
export const deveAnjoCriarAparecerHoje = (): boolean => {
  const hoje = getDataHoje();
  const dados = getAnjoVisitData();
  
  // Se nunca visitou OU se a última visita não foi hoje
  return !dados.ultimaVisita || dados.ultimaVisita !== hoje;
};

// Registra que o Anjo apareceu hoje
export const registrarVisitaDoAnjo = (): void => {
  const dados = getAnjoVisitData();
  const hoje = getDataHoje();
  
  // Atualizar dados
  const novosDados: AnjoVisitData = {
    ultimaVisita: hoje,
    totalVisitas: dados.totalVisitas + 1,
    mensagensVistas: dados.mensagensVistas + 1
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(novosDados));
};

// Obter dados de visitas do Anjo
export const getAnjoVisitData = (): AnjoVisitData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Erro ao ler dados do Anjo:', error);
  }
  
  // Dados padrão
  return {
    ultimaVisita: '',
    totalVisitas: 0,
    mensagensVistas: 0
  };
};

// Obter data de hoje no formato YYYY-MM-DD
const getDataHoje = (): string => {
  const hoje = new Date();
  return hoje.toISOString().split('T')[0];
};

// Obter estatísticas do Anjo
export const getAnjoStats = () => {
  const dados = getAnjoVisitData();
  const dataInicio = new Date(2024, 0, 1); // 1 de janeiro de 2024
  const hoje = new Date();
  const diasDesdeInicio = Math.floor((hoje.getTime() - dataInicio.getTime()) / 86400000);
  
  return {
    totalVisitas: dados.totalVisitas,
    mensagensVistas: dados.mensagensVistas,
    diasDesdeInicio: diasDesdeInicio,
    ultimaVisita: dados.ultimaVisita,
    visitouHoje: dados.ultimaVisita === getDataHoje()
  };
};

// Forçar visita do Anjo (para testes ou casos especiais)
export const forcarVisitaDoAnjo = (): void => {
  const dados = getAnjoVisitData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    ...dados,
    ultimaVisita: ''
  }));
};

// Resetar todas as visitas (para testes)
export const resetarVisitasDoAnjo = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
