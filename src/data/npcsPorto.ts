/**
 * 👤 NPCs DO PORTO DA HISTÓRIA
 * 
 * Personagens históricos que dão as missões
 */

export interface NPC {
  id: string;
  nome: string;
  titulo: string;
  emoji: string;
  epoca: string;
  descricao: string;
  missoes: string[]; // IDs das missões que ele oferece
  coordenadas: { x: number; y: number };
  dialogo: string;
  cor: string;
}

export const npcsPorto: NPC[] = [
  {
    id: 'cabral',
    nome: 'Pedro Álvares Cabral',
    titulo: 'Navegador Português',
    emoji: '⛵',
    epoca: '1500',
    descricao: 'Comandante da frota que descobriu o Brasil. Chegou em Porto Seguro em 22 de abril de 1500.',
    missoes: ['missao-descobrimento'],
    coordenadas: { x: 200, y: 300 },
    dialogo: 'Olá, viajante! Sou Pedro Álvares Cabral. Em 1500, comandei 13 caravelas e desembarcamos nessas terras maravilhosas. Quer aprender sobre o descobrimento?',
    cor: '#3b82f6'
  },
  {
    id: 'vespucio',
    nome: 'Américo Vespúcio',
    titulo: 'Navegador e Cartógrafo',
    emoji: '🗺️',
    epoca: '1501-1503',
    descricao: 'Explorador que deu nome ao continente americano e batizou o Brasil.',
    missoes: ['missao-nomes'],
    coordenadas: { x: 300, y: 300 },
    dialogo: 'Saudações! Sou Américo Vespúcio. Ajudei a nomear estas terras. Sabia que o Brasil teve vários nomes?',
    cor: '#dc2626'
  },
  {
    id: 'martim-afonso',
    nome: 'Martim Afonso de Souza',
    titulo: 'Fundador de São Vicente',
    emoji: '🏘️',
    epoca: '1532',
    descricao: 'Fundou a primeira vila do Brasil, São Vicente, em 1532, iniciando a colonização.',
    missoes: ['missao-sao-vicente'],
    coordenadas: { x: 400, y: 300 },
    dialogo: 'Bem-vindo! Sou Martim Afonso. Fundei a primeira vila brasileira e trouxe a cana-de-açúcar. Vamos estudar?',
    cor: '#f59e0b'
  },
  {
    id: 'd-joao-iii',
    nome: 'D. João III',
    titulo: 'Rei de Portugal',
    emoji: '👑',
    epoca: '1534',
    descricao: 'Criou o sistema de Capitanias Hereditárias para colonizar o Brasil.',
    missoes: ['missao-capitanias'],
    coordenadas: { x: 500, y: 300 },
    dialogo: 'Saúdo-vos! Sou o rei D. João III. Criei as Capitanias Hereditárias para colonizar estas vastas terras.',
    cor: '#8b5cf6'
  },
  {
    id: 'tome-souza',
    nome: 'Tomé de Souza',
    titulo: '1º Governador-Geral',
    emoji: '🏛️',
    epoca: '1548-1549',
    descricao: 'Primeiro Governador-Geral do Brasil e fundador de Salvador.',
    missoes: ['missao-governo-geral', 'missao-salvador'],
    coordenadas: { x: 600, y: 300 },
    dialogo: 'Olá! Sou Tomé de Souza, o primeiro Governador-Geral. Fundei Salvador em 1549. Quer saber mais?',
    cor: '#eab308'
  },
  {
    id: 'anchieta',
    nome: 'José de Anchieta',
    titulo: 'Padre Jesuíta',
    emoji: '⛪',
    epoca: '1554',
    descricao: 'Fundou o Colégio dos Jesuítas que deu origem à cidade de São Paulo.',
    missoes: ['missao-sao-paulo'],
    coordenadas: { x: 700, y: 300 },
    dialogo: 'Paz e bem! Sou Padre Anchieta. Fundei São Paulo com meu companheiro Manuel da Nóbrega em 1554.',
    cor: '#6366f1'
  },
  {
    id: 'nassau',
    nome: 'Maurício de Nassau',
    titulo: 'Governador do Brasil-Holandês',
    emoji: '⚔️',
    epoca: '1630-1654',
    descricao: 'Governou o Brasil-Holandês durante a invasão.',
    missoes: ['missao-holanda'],
    coordenadas: { x: 200, y: 400 },
    dialogo: 'Guten Tag! Sou Maurício de Nassau. Governei Pernambuco por 7 anos. Uma época interessante da história!',
    cor: '#ef4444'
  },
  {
    id: 'bandeirante',
    nome: 'Bandeirante Paulista',
    titulo: 'Explorador do Interior',
    emoji: '💰',
    epoca: '1693-1695',
    descricao: 'Descobriu ouro em Minas Gerais, iniciando o Ciclo do Ouro.',
    missoes: ['missao-ouro'],
    coordenadas: { x: 300, y: 400 },
    dialogo: 'Opa, amigão! Sou bandeirante! Descobrimos ouro em Minas Gerais. Transformou tudo!',
    cor: '#fbbf24'
  },
  {
    id: 'tiradentes',
    nome: 'Tiradentes',
    titulo: 'Mártir da Inconfidência',
    emoji: '⚖️',
    epoca: '1789-1792',
    descricao: 'Líder da Inconfidência Mineira, lutou pela independência.',
    missoes: ['missao-revoltas-1789-1808'],
    coordenadas: { x: 400, y: 400 },
    dialogo: 'Liberdade! Sou Joaquim José, o Tiradentes. Lutei pela independência de Minas Gerais!',
    cor: '#10b981'
  },
  {
    id: 'd-joao-vi',
    nome: 'D. João VI',
    titulo: 'Rei de Portugal',
    emoji: '👑',
    epoca: '1808-1815',
    descricao: 'Trouxe a corte portuguesa para o Brasil fugindo de Napoleão.',
    missoes: ['missao-reino-unido'],
    coordenadas: { x: 500, y: 400 },
    dialogo: 'Bom dia! Sou D. João VI. Vim para o Brasil em 1808 e elevei-o a Reino Unido em 1815.',
    cor: '#8b5cf6'
  },
  {
    id: 'd-pedro-i',
    nome: 'D. Pedro I',
    titulo: 'Imperador do Brasil',
    emoji: '🇧🇷',
    epoca: '1822-1831',
    descricao: 'Proclamou a Independência do Brasil e foi o primeiro imperador.',
    missoes: ['missao-independencia', 'missao-constituicao-1824'],
    coordenadas: { x: 600, y: 400 },
    dialogo: 'Independência ou Morte! Sou D. Pedro I. Em 1822, proclamei nossa independência!',
    cor: '#10b981'
  },
  {
    id: 'd-pedro-ii',
    nome: 'D. Pedro II',
    titulo: '2º Imperador do Brasil',
    emoji: '👑',
    epoca: '1831-1889',
    descricao: 'Assumiu com 14 anos após o Golpe da Maioridade. Governou por 49 anos.',
    missoes: ['missao-abdicacao', 'missao-golpe-maioridade'],
    coordenadas: { x: 700, y: 400 },
    dialogo: 'Olá! Sou D. Pedro II. Assumi o trono com 14 anos e governei o Brasil por quase 50 anos.',
    cor: '#6366f1'
  },
  {
    id: 'bento-goncalves',
    nome: 'Bento Gonçalves',
    titulo: 'Líder Farroupilha',
    emoji: '🐎',
    epoca: '1835-1845',
    descricao: 'Liderou a Revolução Farroupilha no Rio Grande do Sul.',
    missoes: ['missao-farroupilha'],
    coordenadas: { x: 200, y: 500 },
    dialogo: 'Tchê! Sou Bento Gonçalves. Lutei 10 anos pela liberdade do Rio Grande!',
    cor: '#ef4444'
  },
  {
    id: 'eusebio',
    nome: 'Eusébio de Queiroz',
    titulo: 'Ministro da Justiça',
    emoji: '⛓️',
    epoca: '1850',
    descricao: 'Autor da lei que proibiu o tráfico de escravos africanos.',
    missoes: ['missao-lei-eusebio'],
    coordenadas: { x: 300, y: 500 },
    dialogo: 'Bom dia! Sou Eusébio de Queiroz. Criei a lei que acabou com o tráfico negreiro em 1850.',
    cor: '#6b7280'
  },
  {
    id: 'mascate',
    nome: 'Comerciante de Recife',
    titulo: 'Mascate',
    emoji: '🏪',
    epoca: '1710-1711',
    descricao: 'Comerciante que participou da Guerra dos Mascates.',
    missoes: ['missao-mascates'],
    coordenadas: { x: 400, y: 500 },
    dialogo: 'Oi! Sou mascate de Recife. Lutamos contra Olinda por autonomia!',
    cor: '#f97316'
  },
  {
    id: 'barbacena',
    nome: 'Marquês de Barbacena',
    titulo: 'General Imperial',
    emoji: '⚔️',
    epoca: '1825-1828',
    descricao: 'Comandou tropas brasileiras na Guerra da Cisplatina.',
    missoes: ['missao-cisplatina'],
    coordenadas: { x: 500, y: 500 },
    dialogo: 'General Barbacena! Lutei na Guerra da Cisplatina. Uma guerra difícil...',
    cor: '#dc2626'
  },
  {
    id: 'balaio',
    nome: 'Manuel Francisco (Balaio)',
    titulo: 'Líder da Balaiada',
    emoji: '🧺',
    epoca: '1838-1841',
    descricao: 'Liderou a revolta popular no Maranhão.',
    missoes: ['missao-balaiada'],
    coordenadas: { x: 600, y: 500 },
    dialogo: 'Salve! Sou o Balaio, fazedor de cestos. Lutamos pelo povo pobre do Maranhão!',
    cor: '#92400e'
  }
];

export function obterNPCPorId(id: string): NPC | undefined {
  return npcsPorto.find(npc => npc.id === id);
}

export function obterNPCsPorMissao(missaoId: string): NPC[] {
  return npcsPorto.filter(npc => npc.missoes.includes(missaoId));
}
