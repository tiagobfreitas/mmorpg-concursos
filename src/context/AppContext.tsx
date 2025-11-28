import { createContext, useContext, useState, ReactNode } from 'react';

interface Avatar {
  skin: string;
  hair: string;
  eyes: string;
  clothes: string;
  accessories: string[];
  pose: string;
}

interface User {
  id: string;
  studentId: string; // ID único do aluno com hashtag (ex: #1, #2, #3)
  name: string;
  email: string;
  role: 'aluno' | 'professor' | 'admin';
  coins: number;
  avatar: Avatar;
  avatar3D?: string; // URL do avatar 3D do Ready Player Me
  unlockedConcursos: string[];
  conquistas: string[];
  totalQuestions: number;
  correctAnswers: number;
  streak: number;
  vulgo: string; // Apelido único com #
  bio?: string; // Bio curta do usuário
  bioInvestidores?: string; // Bio especial para investidores - Pitch de ideia/negócio
  concursoFoco?: string;
  // Campos expandidos de perfil
  temBebe?: boolean;
  temFilhos?: boolean;
  estadoCivil?: 'solteiro' | 'solteira' | 'casado' | 'casada' | 'divorciado' | 'divorciada' | 'viuvo' | 'viuva';
  idade?: number;
  dataAniversario?: string; // formato: DD/MM
  hobby?: string;
  online?: boolean;
}

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

interface Conversation {
  userId: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
}

interface RankingUser {
  id: string;
  name: string;
  vulgo: string;
  avatar: Avatar;
  correctAnswers: number;
  totalQuestions: number;
  accuracy: number;
  coins: number;
  rank: number;
  concursoFoco?: string;
}

interface Questao {
  id: string;
  enunciado: string;
  alternativas: string[];
  respostaCorreta: number; // índice 0-4 (A-E)
  explicacao: string;
  materiaId: string;
}

interface Materia {
  id: string;
  name: string;
  icon: string;
  progress: number;
  totalQuestoes: number;
  acertadas: number;
  color: string;
}

interface Concurso {
  id: string;
  name: string;
  fullName: string;
  sliderImage: string;
  sliderImages: string[]; // Array de até 5 imagens para o slider
  editalUrl: string;
  editalText: string;
  inscricaoTaxa: string;
  vagas: number;
  materias: Materia[];
  videoUrl?: string;
}

interface Banner {
  id: string;
  titulo: string;
  imagemUrl: string;
  imagens: string[]; // Array de imagens para o slider
  concursoRelacionado?: string;
  ordem: number;
  ativo: boolean;
}

interface AppContextType {
  user: User;
  updateUser: (data: Partial<User>) => void;
  updateAvatar: (avatar: Partial<Avatar>) => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  unlockConcurso: (concursoId: string) => void;
  concursos: Concurso[];
  currentConcurso: Concurso | null;
  setCurrentConcurso: (concurso: Concurso) => void;
  currentMateria: Materia | null;
  setCurrentMateria: (materia: Materia) => void;
  questoes: Questao[];
  banners: Banner[];
  addBanner: (banner: Omit<Banner, 'id'>) => void;
  updateBanner: (id: string, data: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;
  addConcursoImage: (concursoId: string, imageUrl: string) => void;
  removeConcursoImage: (concursoId: string, imageIndex: number) => void;
  updateConcursoImage: (concursoId: string, imageIndex: number, newImageUrl: string) => void;
}

const defaultAvatar: Avatar = {
  skin: 'light',
  hair: 'short-black',
  eyes: 'normal',
  clothes: 'ninja-basic',
  accessories: [],
  pose: 'default'
};

// Mock de questões
const mockQuestoes: Questao[] = [
  {
    id: '1',
    enunciado: 'Assinale a alternativa em que a concordância verbal está CORRETA:',
    alternativas: [
      'Fazem dois anos que não nos vemos.',
      'Houveram muitos problemas na reunião.',
      'Devem haver soluções para este caso.',
      'Faz dois meses que ele partiu.',
      'Haviam muitas pessoas no evento.'
    ],
    respostaCorreta: 3,
    explicacao: 'O verbo \"fazer\" quando indica tempo decorrido é impessoal, ficando sempre na 3ª pessoa do singular.',
    materiaId: 'portugues'
  },
  {
    id: '2',
    enunciado: 'Qual das frases apresenta uso correto da crase?',
    alternativas: [
      'Vou à Paris nas férias.',
      'Refiro-me à aquela situação.',
      'Ela chegou à uma hora da tarde.',
      'Entregue o documento à diretora.',
      'Fui à pé até a escola.'
    ],
    respostaCorreta: 3,
    explicacao: 'A crase ocorre antes de palavras femininas determinadas. \"Diretora\" é feminino e está determinada pelo artigo.',
    materiaId: 'portugues'
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>({
    id: '1',
    studentId: '#1', // ID único do aluno
    name: 'Ninja Estudante',
    email: 'ninja@email.com',
    role: 'aluno',
    coins: 100,
    avatar: defaultAvatar,
    unlockedConcursos: ['PMERJ'],
    conquistas: ['primeira-questao'],
    totalQuestions: 10,
    correctAnswers: 7,
    streak: 3,
    vulgo: '#NinjaEstudante',
    bio: 'Estudante dedicado em busca da aprovação! 🥷',
    bioInvestidores: 'Tenho uma ideia inovadora de criar um aplicativo de estudos gamificado que revoluciona a forma como as pessoas se preparam para concursos públicos. Busco investidores que acreditem no poder da educação transformadora! 💡🚀'
  });

  // Apenas concursos do RJ
  const [concursos, setConcursos] = useState<Concurso[]>([
    {
      id: 'PMERJ',
      name: 'PM-ERJ',
      fullName: 'Polícia Militar do Estado do Rio de Janeiro',
      sliderImage: 'linear-gradient(135deg, #0D1B2A 0%, #1B4965 100%)',
      sliderImages: [
        'https://images.unsplash.com/photo-1759663176274-6d3fa700b87a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpY2UlMjBvZmZpY2VyJTIwYmx1ZSUyMHVuaWZvcm0lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYzOTU0MjkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1688997794202-e53ca1356ea0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpY2UlMjB0cmFpbmluZyUyMHRhY3RpY2FsJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2Mzk1Mzk1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1629165934297-67c131760bd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHBvbGljZSUyMHBhdHJvbCUyMHZlaGljbGUlMjBzdHJlZXR8ZW58MXx8fHwxNzYzOTUzOTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ],
      editalUrl: '#',
      editalText: 'Edital nº 001/2024 - PM-ERJ\n\nO Comando Geral da Polícia Militar do Estado do Rio de Janeiro torna público o presente Edital.\n\nVagas: 2000\nInscrições: 01/12/2024 a 31/12/2024\nSalário Inicial: R$ 4.800,00\nEscolaridade: Ensino Médio Completo\n\nEtapas:\n1. Prova Objetiva\n2. Teste de Aptidão Física\n3. Avaliação Psicológica\n4. Investigação Social\n5. Curso de Formação',
      inscricaoTaxa: 'R$ 80,00',
      vagas: 2000,
      videoUrl: '',
      materias: [
        { id: 'portugues', name: 'Português', icon: '📝', progress: 35, totalQuestoes: 375, acertadas: 52, color: 'from-blue-500 to-blue-600' },
        { id: 'matematica', name: 'Matemática', icon: '🔢', progress: 20, totalQuestoes: 120, acertadas: 24, color: 'from-purple-500 to-purple-600' },
        { id: 'direito', name: 'Direito Constitucional', icon: '⚖️', progress: 50, totalQuestoes: 180, acertadas: 90, color: 'from-red-500 to-red-600' },
        { id: 'informatica', name: 'Informática', icon: '💻', progress: 60, totalQuestoes: 80, acertadas: 48, color: 'from-green-500 to-green-600' }
      ]
    },
    {
      id: 'CBMERJ',
      name: 'CBM-ERJ',
      fullName: 'Corpo de Bombeiros Militar do Estado do Rio de Janeiro',
      sliderImage: 'linear-gradient(135deg, #E63946 0%, #C1121F 100%)',
      sliderImages: [
        'https://images.unsplash.com/photo-1667441771137-cba5c00af594?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlZmlnaHRlcnMlMjByZXNjdWUlMjBvcGVyYXRpb24lMjBlbWVyZ2VuY3l8ZW58MXx8fHwxNzYzOTUzOTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1762913921081-88c9787e6e30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwdHJ1Y2slMjBsYWRkZXIlMjByZXNjdWUlMjB0ZWFtfGVufDF8fHx8MTc2Mzk1Mzk1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1757967771758-d9b2ea992b3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlZmlnaHRlciUyMHRyYWluaW5nJTIwZXhlcmNpc2UlMjB3YXRlcnxlbnwxfHx8fDE3NjM5NTM5NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ],
      editalUrl: '#',
      editalText: 'Edital nº 002/2024 - CBM-ERJ\n\nO Corpo de Bombeiros Militar do Estado do Rio de Janeiro torna público o presente Edital.\n\nVagas: 1500\nInscrições: 15/12/2024 a 15/01/2025\nSalário Inicial: R$ 4.500,00\nEscolaridade: Ensino Médio Completo\n\nEtapas:\n1. Prova Objetiva\n2. Teste de Aptidão Física\n3. Avaliação Psicológica\n4. Investigação Social\n5. Curso de Formação',
      inscricaoTaxa: 'R$ 70,00',
      vagas: 1500,
      videoUrl: '',
      materias: [
        { id: 'portugues', name: 'Português', icon: '📝', progress: 0, totalQuestoes: 140, acertadas: 0, color: 'from-blue-500 to-blue-600' },
        { id: 'matematica', name: 'Matemática', icon: '🔢', progress: 0, totalQuestoes: 110, acertadas: 0, color: 'from-purple-500 to-purple-600' },
        { id: 'direito', name: 'Direito Constitucional', icon: '⚖️', progress: 0, totalQuestoes: 160, acertadas: 0, color: 'from-red-500 to-red-600' }
      ]
    },
    {
      id: 'INSS',
      name: 'INSS',
      fullName: 'Instituto Nacional do Seguro Social',
      sliderImage: 'linear-gradient(135deg, #3A86FF 0%, #0466C8 100%)',
      sliderImages: [
        'https://images.unsplash.com/photo-1563198797-31e0a0dc15c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBzZWN1cml0eSUyMG9mZmljZSUyMHNlcnZpY2UlMjBkZXNrfGVufDF8fHx8MTc2Mzk1Mzk1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1700732813265-e551398cb0bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwZW1wbG95ZWUlMjBoZWxwaW5nJTIwY2l0aXplbnxlbnwxfHx8fDE3NjM5NTM5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1559268191-087643399ef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaWMlMjBzZXJ2aWNlJTIwb2ZmaWNlJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2Mzk1Mzk1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ],
      editalUrl: '#',
      editalText: 'Edital nº 003/2024 - INSS\\n\\nO Instituto Nacional do Seguro Social torna público o presente Edital.\\n\\nVagas: 1000 (500 para o RJ)\\nInscrições: 20/12/2024 a 20/01/2025\\nSalário Inicial: R$ 5.900,00\\nEscolaridade: Ensino Médio Completo\\n\\nEtapas:\\n1. Prova Objetiva\\n2. Curso de Formação',
      inscricaoTaxa: 'R$ 90,00',
      vagas: 500,
      videoUrl: '',
      materias: [
        { id: 'portugues', name: 'Português', icon: '📝', progress: 0, totalQuestoes: 130, acertadas: 0, color: 'from-blue-500 to-blue-600' },
        { id: 'raciocinio', name: 'Raciocínio Lógico', icon: '🧩', progress: 0, totalQuestoes: 100, acertadas: 0, color: 'from-yellow-500 to-yellow-600' },
        { id: 'direito', name: 'Direito Constitucional', icon: '⚖️', progress: 0, totalQuestoes: 150, acertadas: 0, color: 'from-red-500 to-red-600' },
        { id: 'informatica', name: 'Informática', icon: '💻', progress: 0, totalQuestoes: 90, acertadas: 0, color: 'from-green-500 to-green-600' }
      ]
    },
    {
      id: 'ALFABETIZACAO',
      name: 'Alfabetização',
      fullName: 'Alfabetização de Crianças e Adultos',
      sliderImage: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
      sliderImages: [
        'https://images.unsplash.com/photo-1758612898373-1032cb4d15cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwbWFuJTIwbGVhcm5pbmclMjByZWFkaW5nJTIwd3JpdGluZ3xlbnwxfHx8fDE3NjM5NjA4Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1712249239085-2161afc54d60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZCUyMHJlYWRpbmclMjBhbHBoYWJldCUyMGJvb2t8ZW58MXx8fHwxNzYzOTYwODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ],
      editalUrl: '#',
      editalText: 'Programa de Alfabetização de Crianças e Adultos\\n\\nPrograma de educação inclusiva para todas as idades.\\n\\nModalidades: Presencial e Online\\nDuração: Flexível conforme o ritmo do aluno\\nMaterial Didático: 100% Gratuito\\nCertificado: Sim\\n\\nConteúdo:\\n1. Alfabeto e Vogais\\n2. Formação de Sílabas\\n3. Leitura e Escrita de Palavras\\n4. Interpretação de Textos Simples\\n5. Matemática Básica',
      inscricaoTaxa: 'Gratuito',
      vagas: 0, // Ilimitado
      videoUrl: '',
      materias: [
        { id: 'alfabeto', name: 'Alfabeto e Vogais', icon: '🔤', progress: 0, totalQuestoes: 50, acertadas: 0, color: 'from-pink-500 to-pink-600' },
        { id: 'silabas', name: 'Formação de Sílabas', icon: '📖', progress: 0, totalQuestoes: 80, acertadas: 0, color: 'from-purple-500 to-purple-600' },
        { id: 'palavras', name: 'Leitura e Escrita', icon: '✍️', progress: 0, totalQuestoes: 100, acertadas: 0, color: 'from-blue-500 to-blue-600' },
        { id: 'interpretacao', name: 'Interpretação de Textos', icon: '📚', progress: 0, totalQuestoes: 60, acertadas: 0, color: 'from-green-500 to-green-600' },
        { id: 'matematicabasica', name: 'Matemática Básica', icon: '🔢', progress: 0, totalQuestoes: 70, acertadas: 0, color: 'from-yellow-500 to-yellow-600' }
      ]
    }
  ]);

  const [currentConcurso, setCurrentConcurso] = useState<Concurso | null>(null);
  const [currentMateria, setCurrentMateria] = useState<Materia | null>(null);

  const [banners, setBanners] = useState<Banner[]>([
    {
      id: '1',
      titulo: 'Prepare-se para PM-ERJ 2025',
      imagemUrl: 'https://images.unsplash.com/photo-1757691078862-f1c87e2faf1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpY2UlMjBhY2FkZW15JTIwdHJhaW5pbmd8ZW58MXx8fHwxNzYzOTA0NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      imagens: [
        'https://images.unsplash.com/photo-1757691078862-f1c87e2faf1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpY2UlMjBhY2FkZW15JTIwdHJhaW5pbmd8ZW58MXx8fHwxNzYzOTA0NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1758525861622-f4e7ac86a2d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMGJvb2tzJTIwZXhhbSUyMHByZXBhcmF0aW9ufGVufDF8fHx8MTc2MzkwNDYyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1759984782106-4b56d0aa05b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMHN0dWRlbnR8ZW58MXx8fHwxNzYzOTA0NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080'
      ],
      concursoRelacionado: 'PMERJ',
      ordem: 1,
      ativo: true
    },
    {
      id: '2',
      titulo: 'Curso Completo - Todos os Concursos',
      imagemUrl: 'https://images.unsplash.com/photo-1651368615152-0f793d44e32e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlZmlnaHRlciUyMHRyYWluaW5nJTIwc2Nob29sfGVufDF8fHx8MTc2MzkwNDYyOHww&ixlib=rb-4.1.0&q=80&w=1080',
      imagens: [
        'https://images.unsplash.com/photo-1651368615152-0f793d44e32e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlZmlnaHRlciUyMHRyYWluaW5nJTIwc2Nob29sfGVufDF8fHx8MTc2MzkwNDYyOHww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1589395937658-0557e7d89fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjb3Vyc2UlMjBsZWFybmluZ3xlbnwxfHx8fDE3NjM5MDQ2Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
      ],
      ordem: 2,
      ativo: true
    }
  ]);

  const updateUser = (data: Partial<User>) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  const updateAvatar = (avatarData: Partial<Avatar>) => {
    setUser(prev => ({
      ...prev,
      avatar: { ...prev.avatar, ...avatarData }
    }));
  };

  const addCoins = (amount: number) => {
    setUser(prev => ({ ...prev, coins: prev.coins + amount }));
  };

  const spendCoins = (amount: number): boolean => {
    if (user.coins >= amount) {
      setUser(prev => ({ ...prev, coins: prev.coins - amount }));
      return true;
    }
    return false;
  };

  const unlockConcurso = (concursoId: string) => {
    setUser(prev => ({
      ...prev,
      unlockedConcursos: [...prev.unlockedConcursos, concursoId]
    }));
  };

  const addBanner = (banner: Omit<Banner, 'id'>) => {
    setBanners(prev => [
      ...prev,
      { ...banner, id: (prev.length + 1).toString() }
    ]);
  };

  const updateBanner = (id: string, data: Partial<Banner>) => {
    setBanners(prev => prev.map(banner => (
      banner.id === id ? { ...banner, ...data } : banner
    )));
  };

  const deleteBanner = (id: string) => {
    setBanners(prev => prev.filter(banner => banner.id !== id));
  };

  const addConcursoImage = (concursoId: string, imageUrl: string) => {
    setConcursos(prev => prev.map(concurso => (
      concurso.id === concursoId ? { ...concurso, sliderImages: [...concurso.sliderImages, imageUrl] } : concurso
    )));
  };

  const removeConcursoImage = (concursoId: string, imageIndex: number) => {
    setConcursos(prev => prev.map(concurso => (
      concurso.id === concursoId ? { ...concurso, sliderImages: concurso.sliderImages.filter((_, index) => index !== imageIndex) } : concurso
    )));
  };

  const updateConcursoImage = (concursoId: string, imageIndex: number, newImageUrl: string) => {
    setConcursos(prev => prev.map(concurso => (
      concurso.id === concursoId ? { ...concurso, sliderImages: concurso.sliderImages.map((url, index) => index === imageIndex ? newImageUrl : url) } : concurso
    )));
  };

  return (
    <AppContext.Provider value={{
      user,
      updateUser,
      updateAvatar,
      addCoins,
      spendCoins,
      unlockConcurso,
      concursos,
      currentConcurso,
      setCurrentConcurso,
      currentMateria,
      setCurrentMateria,
      questoes: mockQuestoes,
      banners,
      addBanner,
      updateBanner,
      deleteBanner,
      addConcursoImage,
      removeConcursoImage,
      updateConcursoImage
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}