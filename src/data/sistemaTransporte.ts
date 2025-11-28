/**
 * 🚗 SISTEMA DE TRANSPORTE
 * 
 * Uber, Moto, Taxi, Ônibus, Metrô, Avião
 */

export type TipoTransporte = 'uber' | 'moto' | 'taxi' | 'onibus' | 'metro' | 'aviao';

export interface Transporte {
  tipo: TipoTransporte;
  nome: string;
  icone: string;
  descricao: string;
  velocidade: number; // px/segundo
  custoBase: number; // moedas
  custoKm: number; // moedas por unidade de distância
  nivelMinimo: number;
  capacidade: number;
  tempoEspera: number; // segundos
  disponivel: boolean;
  cor: string;
}

export interface Viagem {
  id: string;
  transporte: Transporte;
  origem: { x: number; y: number; nome: string };
  destino: { x: number; y: number; nome: string };
  distancia: number;
  custoTotal: number;
  tempoEstimado: number; // segundos
  status: 'aguardando' | 'em_viagem' | 'finalizada' | 'cancelada';
  dataInicio?: Date;
  dataFim?: Date;
}

export interface Motorista {
  id: string;
  nome: string;
  avatar: string;
  avaliacao: number;
  viagens: number;
  veiculo: {
    modelo: string;
    placa: string;
    cor: string;
  };
}

// ========================================
// TIPOS DE TRANSPORTE DISPONÍVEIS
// ========================================

export const transportesDisponiveis: Transporte[] = [
  {
    tipo: 'moto',
    nome: 'Moto-Táxi',
    icone: '🏍️',
    descricao: 'Rápido, barato e ágil. Perfeito para distâncias curtas.',
    velocidade: 800,
    custoBase: 5,
    custoKm: 0.5,
    nivelMinimo: 1,
    capacidade: 1,
    tempoEspera: 30,
    disponivel: true,
    cor: '#f59e0b'
  },
  {
    tipo: 'taxi',
    nome: 'Táxi',
    icone: '🚕',
    descricao: 'Conforto e segurança. Preço justo.',
    velocidade: 600,
    custoBase: 10,
    custoKm: 1,
    nivelMinimo: 1,
    capacidade: 4,
    tempoEspera: 60,
    disponivel: true,
    cor: '#eab308'
  },
  {
    tipo: 'uber',
    nome: 'Uber',
    icone: '🚗',
    descricao: 'Tecnologia e praticidade. Melhor custo-benefício.',
    velocidade: 650,
    custoBase: 8,
    custoKm: 0.8,
    nivelMinimo: 1,
    capacidade: 4,
    tempoEspera: 45,
    disponivel: true,
    cor: '#000000'
  },
  {
    tipo: 'onibus',
    nome: 'Ônibus',
    icone: '🚌',
    descricao: 'Econômico! Viaje para outras cidades por um preço fixo.',
    velocidade: 400,
    custoBase: 15,
    custoKm: 0,
    nivelMinimo: 2,
    capacidade: 50,
    tempoEspera: 300,
    disponivel: true,
    cor: '#6366f1'
  },
  {
    tipo: 'metro',
    nome: 'Metrô',
    icone: '🚇',
    descricao: 'Grátis! Viaje entre estações instantaneamente.',
    velocidade: 9999,
    custoBase: 0,
    custoKm: 0,
    nivelMinimo: 1,
    capacidade: 200,
    tempoEspera: 0,
    disponivel: true,
    cor: '#f59e0b'
  },
  {
    tipo: 'aviao',
    nome: 'Avião',
    icone: '✈️',
    descricao: 'Teleporte! Viaje para qualquer estado do Brasil instantaneamente.',
    velocidade: 99999,
    custoBase: 50,
    custoKm: 0,
    nivelMinimo: 5,
    capacidade: 180,
    tempoEspera: 120,
    disponivel: true,
    cor: '#0ea5e9'
  }
];

// ========================================
// MOTORISTAS DISPONÍVEIS
// ========================================

export const motoristas: Motorista[] = [
  {
    id: 'motorista-1',
    nome: 'José Silva',
    avatar: '👨‍✈️',
    avaliacao: 4.9,
    viagens: 2543,
    veiculo: {
      modelo: 'Honda CG 160',
      placa: 'ABC-1234',
      cor: 'Vermelha'
    }
  },
  {
    id: 'motorista-2',
    nome: 'Maria Oliveira',
    avatar: '👩‍✈️',
    avaliacao: 5.0,
    viagens: 3210,
    veiculo: {
      modelo: 'Toyota Corolla',
      placa: 'XYZ-5678',
      cor: 'Prata'
    }
  },
  {
    id: 'motorista-3',
    nome: 'Carlos Santos',
    avatar: '👨‍💼',
    avaliacao: 4.8,
    viagens: 1876,
    veiculo: {
      modelo: 'Hyundai HB20',
      placa: 'DEF-9012',
      cor: 'Branco'
    }
  },
  {
    id: 'motorista-4',
    nome: 'Ana Costa',
    avatar: '👩‍💼',
    avaliacao: 4.95,
    viagens: 4123,
    veiculo: {
      modelo: 'Yamaha Fazer 250',
      placa: 'GHI-3456',
      cor: 'Preta'
    }
  },
  {
    id: 'motorista-5',
    nome: 'Pedro Lima',
    avatar: '👨‍🔧',
    avaliacao: 4.7,
    viagens: 987,
    veiculo: {
      modelo: 'Chevrolet Onix',
      placa: 'JKL-7890',
      cor: 'Azul'
    }
  }
];

// ========================================
// PONTOS DE INTERESSE (DESTINOS RÁPIDOS)
// ========================================

export interface PontoInteresse {
  id: string;
  nome: string;
  categoria: string;
  coordenadas: { x: number; y: number };
  icone: string;
}

export const destinosRapidos: PontoInteresse[] = [
  // Educação
  { id: 'biblioteca', nome: 'Biblioteca Nacional', categoria: 'Educação', coordenadas: { x: 1000, y: 950 }, icone: '📚' },
  { id: 'museu', nome: 'Museu de História', categoria: 'Educação', coordenadas: { x: 1050, y: 920 }, icone: '🏛️' },
  { id: 'geografia', nome: 'Instituto Geográfico', categoria: 'Educação', coordenadas: { x: 1100, y: 900 }, icone: '🗺️' },
  { id: 'matematica', nome: 'Academia de Matemática', categoria: 'Educação', coordenadas: { x: 950, y: 880 }, icone: '➗' },
  { id: 'alfabetizacao', nome: 'Escola de Alfabetização', categoria: 'Educação', coordenadas: { x: 850, y: 1100 }, icone: '✏️' },
  
  // Concursos
  { id: 'pm-rj', nome: 'Academia PM-RJ', categoria: 'Concursos', coordenadas: { x: 800, y: 950 }, icone: '👮' },
  { id: 'bombeiros', nome: 'Corpo de Bombeiros', categoria: 'Concursos', coordenadas: { x: 750, y: 1000 }, icone: '🚒' },
  { id: 'inss', nome: 'Instituto INSS', categoria: 'Concursos', coordenadas: { x: 1200, y: 1000 }, icone: '📋' },
  
  // Residencial
  { id: 'minha-casa', nome: 'Minha Casa', categoria: 'Residencial', coordenadas: { x: 500, y: 1200 }, icone: '🏠' },
  { id: 'casa-joao', nome: 'Casa do João', categoria: 'Residencial', coordenadas: { x: 450, y: 1250 }, icone: '🏡' },
  { id: 'mansao-pedro', nome: 'Mansão do Pedro', categoria: 'Residencial', coordenadas: { x: 400, y: 1150 }, icone: '🏰' },
  
  // Social
  { id: 'praca', nome: 'Praça Central', categoria: 'Social', coordenadas: { x: 1000, y: 1100 }, icone: '🌳' },
  { id: 'cinema', nome: 'Cinema Educativo', categoria: 'Social', coordenadas: { x: 1150, y: 1150 }, icone: '🎬' },
  { id: 'estadio', nome: 'Estádio', categoria: 'Social', coordenadas: { x: 1350, y: 1200 }, icone: '⚽' },
  { id: 'guild-hall', nome: 'Salão das Guildas', categoria: 'Social', coordenadas: { x: 700, y: 1150 }, icone: '🏰' },
  
  // Transporte
  { id: 'rodoviaria', nome: 'Rodoviária', categoria: 'Transporte', coordenadas: { x: 500, y: 900 }, icone: '🚌' },
  { id: 'aeroporto', nome: 'Aeroporto', categoria: 'Transporte', coordenadas: { x: 1400, y: 800 }, icone: '✈️' },
  { id: 'metro', nome: 'Estação de Metrô', categoria: 'Transporte', coordenadas: { x: 1000, y: 1000 }, icone: '🚇' }
];

// ========================================
// FUNÇÕES
// ========================================

export function calcularDistancia(
  origem: { x: number; y: number },
  destino: { x: number; y: number }
): number {
  const dx = destino.x - origem.x;
  const dy = destino.y - origem.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function calcularCustoViagem(
  transporte: Transporte,
  distancia: number
): number {
  if (transporte.custoKm === 0) {
    return transporte.custoBase;
  }
  return transporte.custoBase + (distancia * transporte.custoKm);
}

export function calcularTempoViagem(
  transporte: Transporte,
  distancia: number
): number {
  if (transporte.velocidade >= 9999) {
    return 0; // Instantâneo
  }
  return (distancia / transporte.velocidade) + transporte.tempoEspera;
}

export function criarViagem(
  transporte: Transporte,
  origem: { x: number; y: number; nome: string },
  destino: { x: number; y: number; nome: string }
): Viagem {
  const distancia = calcularDistancia(origem, destino);
  const custoTotal = calcularCustoViagem(transporte, distancia);
  const tempoEstimado = calcularTempoViagem(transporte, distancia);

  return {
    id: `viagem-${Date.now()}`,
    transporte,
    origem,
    destino,
    distancia: Math.round(distancia),
    custoTotal: Math.round(custoTotal),
    tempoEstimado: Math.round(tempoEstimado),
    status: 'aguardando',
  };
}

export function obterMotoristaAleatorio(): Motorista {
  return motoristas[Math.floor(Math.random() * motoristas.length)];
}

export function formatarTempo(segundos: number): string {
  if (segundos === 0) return 'Instantâneo';
  if (segundos < 60) return `${segundos}s`;
  const minutos = Math.floor(segundos / 60);
  const segs = segundos % 60;
  if (segs === 0) return `${minutos}min`;
  return `${minutos}min ${segs}s`;
}

export function formatarDistancia(pixels: number): string {
  // 1 pixel = ~10 metros na escala do jogo
  const metros = pixels * 10;
  if (metros < 1000) return `${Math.round(metros)}m`;
  const km = (metros / 1000).toFixed(1);
  return `${km}km`;
}
