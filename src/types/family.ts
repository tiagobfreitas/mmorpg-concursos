// Tipos para o sistema de família e negócios

export type FamilyMemberType = 
  | 'mae'
  | 'pai'
  | 'vovo'
  | 'vova'
  | 'irmao'
  | 'irma'
  | 'tio'
  | 'tia'
  | 'primo'
  | 'prima';

export type PetType = 
  | 'cachorro'
  | 'gato'
  | 'papagaio'
  | 'peixe'
  | 'hamster'
  | 'tartaruga'
  | 'coelho';

export type BusinessType = 
  | 'padaria'
  | 'oficina'
  | 'loja-acai'
  | 'banca-jornal'
  | 'mini-mercado'
  | 'lava-jato'
  | 'lanchonete'
  | 'pet-shop';

export type JobType =
  | 'advogado'
  | 'engenheiro'
  | 'professor'
  | 'medico'
  | 'policial'
  | 'bombeiro';

export type VehicleType =
  | 'carro'
  | 'moto'
  | 'bicicleta'
  | 'skate'
  | 'patinete'
  | 'patins';

export interface Job {
  id: string;
  type: JobType;
  name: string;
  icon: string;
  description: string;
  salary: number; // Moedas por dia
  prestige: number; // Prestígio (1-10)
  unlocked: boolean;
  benefits: string[];
}

export interface Vehicle {
  id: string;
  type: VehicleType;
  name: string;
  icon: string;
  description: string;
  speed: number; // 1-10
  style: number; // 1-10
  unlocked: boolean;
  color?: string;
}

export interface FamilyMember {
  id: string;
  type: FamilyMemberType;
  name: string;
  nickname: string;
  icon: string;
  age: number;
  personality: string;
  description: string;
  dialogue: string[];
  dailyQuest?: string;
  unlocked: boolean;
  happiness: number; // 0-100
  relationship: number; // 0-100
}

export interface Pet {
  id: string;
  type: PetType;
  name: string;
  icon: string;
  description: string;
  sound: string;
  unlocked: boolean;
  happiness: number; // 0-100
  hunger: number; // 0-100
  energy: number; // 0-100
}

export interface Business {
  id: string;
  type: BusinessType;
  name: string;
  icon: string;
  description: string;
  revenue: number; // Moedas por hora
  level: number;
  maxLevel: number;
  unlocked: boolean;
  upgradeCost: number;
}

export interface FamilyMission {
  id: string;
  title: string;
  description: string;
  story: string;
  emotionalMessage: string; // Mensagem tocante ao desbloquear
  subject: string;
  difficulty: 'facil' | 'medio' | 'dificil';
  totalQuestions: number;
  completedQuestions: number;
  rewardType: 'family' | 'pet' | 'business' | 'job' | 'vehicle';
  reward: FamilyMember | Pet | Business | Job | Vehicle;
  questions: any[];
  timeLimit?: number;
  expiresAt: Date;
  completed: boolean;
  locked: boolean;
  requiredLevel?: number;
}

export interface HouseOccupant {
  id: string;
  type: 'family' | 'pet';
  position: { x: number; y: number };
  activity: string; // "cooking", "reading", "sleeping", "playing"
}