// Tipos para o sistema de missões

export type MissionSubject = 
  | 'matematica'
  | 'portugues'
  | 'direito-constitucional'
  | 'raciocinio-logico'
  | 'informatica'
  | 'direito-administrativo'
  | 'atualidades';

export type HouseComponentType =
  | 'alicerce'
  | 'paredes'
  | 'telhado'
  | 'porta'
  | 'janela'
  | 'piso'
  | 'armario'
  | 'cama'
  | 'sofa'
  | 'mesa'
  | 'estante'
  | 'geladeira'
  | 'fogao'
  | 'tv'
  | 'computador'
  | 'encanamento'
  | 'eletrica'
  | 'piscina'
  | 'jardim'
  | 'varanda';

export interface HouseComponent {
  id: string;
  type: HouseComponentType;
  name: string;
  icon: string;
  description: string;
  value: number; // Valor em pontos
  category: 'estrutura' | 'mobilia' | 'eletronicos' | 'area-externa';
  unlocked: boolean;
}

export interface MissionQuestion {
  id: string;
  question: string;
  options: {
    id: string;
    text: string;
  }[];
  correctAnswer: string;
  explanation: string;
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  story: string; // História temática
  subject: MissionSubject;
  difficulty: 'facil' | 'medio' | 'dificil';
  totalQuestions: number;
  completedQuestions: number;
  reward: HouseComponent;
  questions: MissionQuestion[];
  timeLimit?: number; // Em minutos
  expiresAt: Date;
  completed: boolean;
  locked: boolean;
  requiredLevel?: number;
}

export interface MissionProgress {
  missionId: string;
  startedAt: Date;
  currentQuestion: number;
  correctAnswers: number;
  completed: boolean;
  completedAt?: Date;
  timeSpent: number; // Em segundos
}

export interface UserHouse {
  components: HouseComponent[];
  points: number;
  level: number;
  constructionProgress: number; // 0-100%
}
