// Mock data para o sistema de comunidade

interface Avatar {
  skin: string;
  hair: string;
  eyes: string;
  clothes: string;
  accessories: string[];
  pose: string;
}

export interface MockUser {
  id: string;
  name: string;
  vulgo: string;
  avatar: Avatar;
  coins: number;
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  concursoFoco?: string;
  bio?: string;
  online?: boolean;
  // Campos expandidos de perfil
  temBebe?: boolean;
  temFilhos?: boolean;
  estadoCivil?: 'solteiro' | 'solteira' | 'casado' | 'casada' | 'divorciado' | 'divorciada' | 'viuvo' | 'viuva';
  idade?: number;
  dataAniversario?: string; // formato: DD/MM
  hobby?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

// Função para gerar avatar aleatório e único
const generateRandomAvatar = (index: number): Avatar => {
  const skins = ['light', 'medium', 'tan', 'dark', 'pale'];
  const hairs = ['short-black', 'short-brown', 'short-blonde', 'long-black', 'long-red', 'spiky-blue', 'spiky-black', 'bald'];
  const eyes = ['normal', 'blue', 'normal'];
  const clothes = ['ninja-basic', 'ninja-basic', 'casual'];
  const accessoriesList = [
    [],
    ['headband'],
    ['glasses'],
    ['sword'],
    ['headband', 'sword'],
    ['glasses', 'headband']
  ];
  const poses = ['default', 'fighting', 'default'];

  return {
    skin: skins[index % skins.length],
    hair: hairs[index % hairs.length],
    eyes: eyes[index % eyes.length],
    clothes: clothes[index % clothes.length],
    accessories: accessoriesList[index % accessoriesList.length],
    pose: poses[index % poses.length]
  };
};

// Base de dados mockada com 120 usuários - cada um com avatar único
const usersData = [
  { id: '1', name: 'Ninja Estudante', vulgo: '#NinjaEstudante', coins: 2850, totalQuestions: 450, correctAnswers: 428, accuracy: 95.1, concursoFoco: 'PM-ERJ', bio: 'Foco total na PM-ERJ! 🚔', online: true },
  { id: '2', name: 'Carlos Silva', vulgo: '#GuardianDoRio', coins: 3200, totalQuestions: 520, correctAnswers: 502, accuracy: 96.5, concursoFoco: 'PM-ERJ', bio: 'Sonho de ser policial militar', online: true },
  { id: '3', name: 'Ana Paula', vulgo: '#FireFighter2025', coins: 2900, totalQuestions: 480, correctAnswers: 456, accuracy: 95.0, concursoFoco: 'CBM-ERJ', bio: 'Bombeiro é minha vocação 🔥' },
  { id: '4', name: 'Ricardo Mendes', vulgo: '#AproveINSS', coins: 3100, totalQuestions: 510, correctAnswers: 489, accuracy: 95.9, concursoFoco: 'INSS', bio: 'Vou passar no INSS!' },
  { id: '5', name: 'Juliana Costa', vulgo: '#NinjaGuerreiro', coins: 2750, totalQuestions: 440, correctAnswers: 418, accuracy: 95.0, concursoFoco: 'PM-ERJ', online: true },
  { id: '6', name: 'Felipe Santos', vulgo: '#BravoBombeiro', coins: 2950, totalQuestions: 490, correctAnswers: 465, accuracy: 94.9, concursoFoco: 'CBM-ERJ' },
  { id: '7', name: 'Mariana Oliveira', vulgo: '#EstudanteTop', coins: 2800, totalQuestions: 460, correctAnswers: 437, accuracy: 95.0, concursoFoco: 'INSS', online: true },
  { id: '8', name: 'Bruno Lima', vulgo: '#ForçaFoco', coins: 2650, totalQuestions: 430, correctAnswers: 408, accuracy: 94.9, concursoFoco: 'PM-ERJ' },
  { id: '9', name: 'Camila Rodrigues', vulgo: '#ChegaDeEstudar', coins: 3050, totalQuestions: 500, correctAnswers: 480, accuracy: 96.0, concursoFoco: 'CBM-ERJ' },
  { id: '10', name: 'Rafael Alves', vulgo: '#VouPassar2025', coins: 2700, totalQuestions: 445, correctAnswers: 423, accuracy: 95.1, concursoFoco: 'INSS' },
  { id: '11', name: 'Patricia Ferreira', vulgo: '#Determinada', coins: 2900, totalQuestions: 485, correctAnswers: 460, accuracy: 94.8, concursoFoco: 'PM-ERJ' },
  { id: '12', name: 'Thiago Martins', vulgo: '#GuerreiroUrbanO', coins: 2850, totalQuestions: 470, correctAnswers: 446, accuracy: 94.9, concursoFoco: 'PM-ERJ', online: true },
  { id: '13', name: 'Fernanda Souza', vulgo: '#BombeiraDoFuturo', coins: 2950, totalQuestions: 492, correctAnswers: 467, accuracy: 94.9, concursoFoco: 'CBM-ERJ' },
  { id: '14', name: 'Leonardo Dias', vulgo: '#PrevidenciaNinja', coins: 2800, totalQuestions: 465, correctAnswers: 442, accuracy: 95.1, concursoFoco: 'INSS' },
  { id: '15', name: 'Gabriela Rocha', vulgo: '#FocoTotal', coins: 2750, totalQuestions: 452, correctAnswers: 429, accuracy: 94.9, concursoFoco: 'PM-ERJ' },
  { id: '16', name: 'Mateus Cardoso', vulgo: '#HeroeDoRJ', coins: 2900, totalQuestions: 487, correctAnswers: 462, accuracy: 94.9, concursoFoco: 'CBM-ERJ' },
  { id: '17', name: 'Larissa Campos', vulgo: '#EstudoHardcore', coins: 2820, totalQuestions: 468, correctAnswers: 444, accuracy: 94.9, concursoFoco: 'INSS', online: true },
  { id: '18', name: 'Diego Pereira', vulgo: '#PolicialEmBreve', coins: 2880, totalQuestions: 478, correctAnswers: 454, accuracy: 95.0, concursoFoco: 'PM-ERJ' },
  { id: '19', name: 'Amanda Ribeiro', vulgo: '#ChamaNoEstudo', coins: 2750, totalQuestions: 455, correctAnswers: 432, accuracy: 94.9, concursoFoco: 'CBM-ERJ' },
  { id: '20', name: 'Rodrigo Cunha', vulgo: '#INSSMeuFuturo', coins: 2840, totalQuestions: 472, correctAnswers: 448, accuracy: 94.9, concursoFoco: 'INSS' },
];

// Gerar usuários 21-120 programaticamente
for (let i = 21; i <= 120; i++) {
  const concursos = ['PM-ERJ', 'CBM-ERJ', 'INSS'];
  const nomes = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Lima', 'Costa', 'Pereira', 'Rodrigues'];
  const prenomes = ['João', 'Maria', 'Pedro', 'Ana', 'Lucas', 'Julia', 'Carlos', 'Fernanda'];
  
  const nome = `${prenomes[i % prenomes.length]} ${nomes[i % nomes.length]} ${i}`;
  const vulgo = `#Estudante${i}`;
  const concurso = concursos[i % 3];
  const accuracy = 93.5 + (Math.random() * 1.5);
  const totalQuestions = 350 + Math.floor(Math.random() * 100);
  const correctAnswers = Math.floor((totalQuestions * accuracy) / 100);
  const coins = 2200 + Math.floor(Math.random() * 300);
  const online = Math.random() > 0.8;
  
  usersData.push({
    id: i.toString(),
    name: nome,
    vulgo,
    coins,
    totalQuestions,
    correctAnswers,
    accuracy: parseFloat(accuracy.toFixed(1)),
    concursoFoco: concurso,
    online
  });
}

// Export final com avatares gerados
export const mockUsers: MockUser[] = usersData.map((user, index) => ({
  ...user,
  avatar: generateRandomAvatar(index)
}));

// Mensagens mockadas
export const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '2',
    receiverId: '1',
    content: 'Opa! Também tô focado na PM-ERJ. Bora trocar umas dicas de estudo?',
    timestamp: new Date(Date.now() - 3600000),
    read: false
  },
  {
    id: '2',
    senderId: '1',
    receiverId: '2',
    content: 'Bora sim! Tô fazendo muito treino de questões de Português.',
    timestamp: new Date(Date.now() - 3000000),
    read: true
  },
  {
    id: '3',
    senderId: '3',
    receiverId: '1',
    content: 'Vi que você está no TOP 5! Parabéns! Alguma dica?',
    timestamp: new Date(Date.now() - 7200000),
    read: false
  },
  {
    id: '4',
    senderId: '12',
    receiverId: '1',
    content: 'Fala Ninja! Você usa algum cronograma de estudos específico?',
    timestamp: new Date(Date.now() - 86400000),
    read: true
  },
  {
    id: '5',
    senderId: '7',
    receiverId: '1',
    content: 'Olá! Vamos criar um grupo de estudos pro INSS?',
    timestamp: new Date(Date.now() - 172800000),
    read: true
  }
];

// Função para gerar ranking
export function getRanking(): MockUser[] {
  return mockUsers
    .sort((a, b) => b.accuracy - a.accuracy || b.correctAnswers - a.correctAnswers)
    .slice(0, 100);
}

// Função para buscar usuários
export function searchUsers(query: string): MockUser[] {
  const normalizedQuery = query.toLowerCase().trim();
  
  return mockUsers.filter(user => 
    user.vulgo.toLowerCase().includes(normalizedQuery) ||
    user.name.toLowerCase().includes(normalizedQuery) ||
    user.id === normalizedQuery
  );
}

// Função para obter mensagens de uma conversa
export function getConversationMessages(userId: string, otherUserId: string): Message[] {
  return mockMessages.filter(msg => 
    (msg.senderId === userId && msg.receiverId === otherUserId) ||
    (msg.senderId === otherUserId && msg.receiverId === userId)
  ).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
}

// Função para obter conversas do usuário
export function getUserConversations(userId: string): { user: MockUser; lastMessage: Message }[] {
  const conversations: Map<string, { user: MockUser; lastMessage: Message }> = new Map();
  
  mockMessages
    .filter(msg => msg.senderId === userId || msg.receiverId === userId)
    .forEach(msg => {
      const otherUserId = msg.senderId === userId ? msg.receiverId : msg.senderId;
      const existing = conversations.get(otherUserId);
      
      if (!existing || msg.timestamp > existing.lastMessage.timestamp) {
        const otherUser = mockUsers.find(u => u.id === otherUserId);
        if (otherUser) {
          conversations.set(otherUserId, { user: otherUser, lastMessage: msg });
        }
      }
    });
    
  return Array.from(conversations.values())
    .sort((a, b) => b.lastMessage.timestamp.getTime() - a.lastMessage.timestamp.getTime());
}