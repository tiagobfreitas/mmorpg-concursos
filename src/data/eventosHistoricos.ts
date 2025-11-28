/**
 * ⚓ EVENTOS HISTÓRICOS DO BRASIL
 * 
 * Linha do tempo completa de 1500 até 1850+
 */

export interface EventoHistorico {
  id: string;
  ano: string;
  titulo: string;
  descricao: string;
  personagens: string[];
  locais: string[];
  importancia: string;
  categoria: 'descobrimento' | 'colonizacao' | 'invasoes' | 'independencia' | 'imperio' | 'revoltas';
  icone: string;
  cor: string;
}

export const eventosHistoricos: EventoHistorico[] = [
  // 1500 - 1550
  {
    id: 'descobrimento',
    ano: '1500',
    titulo: 'Descobrimento do Brasil',
    descricao: 'Pedro Álvares Cabral chega ao litoral baiano em Porto Seguro com 13 caravelas e cerca de 1.500 homens. Primeira missa celebrada por Frei Henrique de Coimbra.',
    personagens: ['Pedro Álvares Cabral', 'Frei Henrique de Coimbra', 'Pero Vaz de Caminha'],
    locais: ['Porto Seguro', 'Bahia', 'Monte Pascoal'],
    importancia: 'Marco inicial da história do Brasil como colônia portuguesa',
    categoria: 'descobrimento',
    icone: '⛵',
    cor: '#3b82f6'
  },
  {
    id: 'nomes-brasil',
    ano: '1500-1503',
    titulo: 'Os Nomes do Brasil',
    descricao: 'Inicialmente chamado de Ilha de Vera Cruz (1500), depois Terra de Santa Cruz (1501), e finalmente Brasil (1503) devido ao pau-brasil, madeira avermelhada muito valiosa.',
    personagens: ['Américo Vespúcio'],
    locais: ['Todo território brasileiro'],
    importancia: 'Definição da identidade do território',
    categoria: 'descobrimento',
    icone: '🌳',
    cor: '#dc2626'
  },
  {
    id: 'vila-sao-vicente',
    ano: '1530-1532',
    titulo: 'Primeira Vila do Brasil',
    descricao: 'Martim Afonso de Souza funda a Vila de São Vicente em 1532, primeira vila brasileira e início oficial da colonização. Trouxe mudas de cana-de-açúcar da Ilha da Madeira.',
    personagens: ['Martim Afonso de Souza'],
    locais: ['São Vicente', 'Litoral de São Paulo'],
    importancia: 'Início da colonização sistemática e economia açucareira',
    categoria: 'colonizacao',
    icone: '🏘️',
    cor: '#f59e0b'
  },
  {
    id: 'capitanias-hereditarias',
    ano: '1534',
    titulo: 'Capitanias Hereditárias',
    descricao: 'D. João III divide o Brasil em 15 faixas de terra (capitanias) doadas a nobres portugueses (donatários). Sistema visava colonizar sem gastar recursos da coroa. Poucas prosperaram.',
    personagens: ['D. João III', 'Duarte Coelho (Pernambuco)', 'Martim Afonso (São Vicente)'],
    locais: ['Todo litoral brasileiro'],
    importancia: 'Primeira tentativa de organizar administrativamente o Brasil',
    categoria: 'colonizacao',
    icone: '📜',
    cor: '#8b5cf6'
  },
  {
    id: 'governo-geral',
    ano: '1548',
    titulo: 'Criação do Governo-Geral',
    descricao: 'Devido ao fracasso das capitanias, Portugal cria o Governo-Geral para centralizar a administração. Tomé de Souza é nomeado o 1º Governador-Geral do Brasil.',
    personagens: ['Tomé de Souza', 'D. João III'],
    locais: ['Salvador', 'Bahia'],
    importancia: 'Centralização do poder colonial português no Brasil',
    categoria: 'colonizacao',
    icone: '👑',
    cor: '#eab308'
  },
  {
    id: 'salvador-capital',
    ano: '1549',
    titulo: 'Salvador - Primeira Capital',
    descricao: 'Tomé de Souza funda a cidade de Salvador (originalmente São Salvador da Bahia de Todos os Santos), que se torna a primeira capital do Brasil colonial.',
    personagens: ['Tomé de Souza', 'Padre Manuel da Nóbrega'],
    locais: ['Salvador', 'Bahia'],
    importancia: 'Centro político e econômico da colônia por 214 anos',
    categoria: 'colonizacao',
    icone: '🏛️',
    cor: '#f59e0b'
  },
  {
    id: 'fundacao-sao-paulo',
    ano: '1554',
    titulo: 'Fundação de São Paulo',
    descricao: 'Padres jesuítas José de Anchieta e Manuel da Nóbrega fundam o Colégio dos Jesuítas no planalto de Piratininga, dando origem à cidade de São Paulo.',
    personagens: ['José de Anchieta', 'Manuel da Nóbrega'],
    locais: ['São Paulo de Piratininga', 'Planalto Paulista'],
    importancia: 'Expansão territorial e catequização indígena',
    categoria: 'colonizacao',
    icone: '⛪',
    cor: '#6366f1'
  },
  {
    id: 'invasao-holandesa',
    ano: '1630-1654',
    titulo: 'Invasão Holandesa',
    descricao: 'Holanda invade o Nordeste (principalmente Pernambuco) buscando controlar a produção de açúcar. Maurício de Nassau governa a região. Brasil-Holandês durou 24 anos até expulsão.',
    personagens: ['Maurício de Nassau', 'João Fernandes Vieira', 'Felipe Camarão', 'Henrique Dias'],
    locais: ['Recife', 'Olinda', 'Pernambuco', 'Bahia'],
    importancia: 'Maior invasão estrangeira do período colonial',
    categoria: 'invasoes',
    icone: '⚔️',
    cor: '#ef4444'
  },
  {
    id: 'ciclo-ouro',
    ano: '1693-1695',
    titulo: 'Descoberta do Ouro',
    descricao: 'Bandeirantes descobrem ouro em Minas Gerais, iniciando o Ciclo do Ouro. Economia desloca-se do Nordeste para Sudeste. Vila Rica (Ouro Preto) prospera.',
    personagens: ['Bandeirantes paulistas', 'Fernão Dias Paes'],
    locais: ['Minas Gerais', 'Ouro Preto', 'Mariana', 'Sabará'],
    importancia: 'Transformação econômica e povoamento do interior',
    categoria: 'colonizacao',
    icone: '💰',
    cor: '#fbbf24'
  },
  {
    id: 'inconfidencia-mineira',
    ano: '1789',
    titulo: 'Inconfidência Mineira',
    descricao: 'Primeira tentativa significativa de independência. Revolta contra impostos abusivos (derrama) e domínio português. Tiradentes é enforcado em 1792 como mártir.',
    personagens: ['Tiradentes', 'Tomás Antônio Gonzaga', 'Cláudio Manuel da Costa', 'Alvarenga Peixoto'],
    locais: ['Ouro Preto', 'Vila Rica', 'Minas Gerais'],
    importancia: 'Símbolo da luta pela independência brasileira',
    categoria: 'revoltas',
    icone: '⚖️',
    cor: '#10b981'
  },
  {
    id: 'conjuracao-baiana',
    ano: '1798',
    titulo: 'Conjuração Baiana',
    descricao: 'Revolta dos Alfaiates em Salvador. Movimento popular com participação de negros, mulatos e pobres. Influenciada pela Revolução Francesa. Reprimida violentamente.',
    personagens: ['João de Deus', 'Manuel Faustino', 'Luís Gonzaga', 'Lucas Dantas'],
    locais: ['Salvador', 'Bahia'],
    importancia: 'Primeira revolta popular com caráter social',
    categoria: 'revoltas',
    icone: '✊',
    cor: '#dc2626'
  },
  {
    id: 'familia-real',
    ano: '1808',
    titulo: 'Chegada da Família Real',
    descricao: 'Fugindo de Napoleão, a família real portuguesa transfere-se para o Brasil. D. João VI abre os portos, cria instituições, e transforma Rio de Janeiro em capital do império.',
    personagens: ['D. João VI', 'Dona Maria I', 'D. Pedro (futuro D. Pedro I)'],
    locais: ['Rio de Janeiro', 'Salvador (primeira parada)'],
    importancia: 'Brasil torna-se sede do império português',
    categoria: 'independencia',
    icone: '👑',
    cor: '#8b5cf6'
  },
  {
    id: 'reino-unido',
    ano: '1815',
    titulo: 'Reino Unido',
    descricao: 'Brasil é elevado à categoria de Reino Unido de Portugal, Brasil e Algarves. Deixa de ser colônia e torna-se parte do reino em igualdade com Portugal.',
    personagens: ['D. João VI'],
    locais: ['Rio de Janeiro'],
    importancia: 'Fim do status colonial do Brasil',
    categoria: 'independencia',
    icone: '🏰',
    cor: '#6366f1'
  },
  {
    id: 'independencia',
    ano: '1822',
    titulo: 'Independência do Brasil',
    descricao: 'Em 7 de setembro, às margens do Rio Ipiranga, D. Pedro I proclama a independência do Brasil com o grito "Independência ou Morte!". Torna-se Imperador.',
    personagens: ['D. Pedro I', 'José Bonifácio', 'Maria Leopoldina'],
    locais: ['Rio Ipiranga', 'São Paulo', 'Rio de Janeiro'],
    importancia: 'Nascimento do Brasil como nação independente',
    categoria: 'independencia',
    icone: '🇧🇷',
    cor: '#10b981'
  },
  {
    id: 'constituicao-1824',
    ano: '1824',
    titulo: 'Primeira Constituição',
    descricao: 'D. Pedro I outorga (impõe) a primeira Constituição brasileira. Estabelece o Poder Moderador (exclusivo do imperador) e voto censitário (apenas ricos votavam).',
    personagens: ['D. Pedro I'],
    locais: ['Rio de Janeiro'],
    importancia: 'Primeira lei fundamental do Brasil independente',
    categoria: 'imperio',
    icone: '📖',
    cor: '#3b82f6'
  },
  {
    id: 'abdicacao',
    ano: '1831',
    titulo: 'Abdicação de D. Pedro I',
    descricao: 'Pressionado por crises políticas, D. Pedro I abdica do trono em favor de seu filho D. Pedro II (5 anos). Inicia-se o Período Regencial, com regentes governando.',
    personagens: ['D. Pedro I', 'D. Pedro II (criança)', 'Padre Diogo Feijó'],
    locais: ['Rio de Janeiro'],
    importancia: 'Início do Período Regencial e instabilidade política',
    categoria: 'imperio',
    icone: '👶',
    cor: '#f59e0b'
  },
  {
    id: 'revolucao-farroupilha',
    ano: '1835-1845',
    titulo: 'Revolução Farroupilha',
    descricao: 'Guerra civil mais longa do Brasil (10 anos). Rio Grande do Sul e Santa Catarina revoltam-se contra impostos e centralização. República Rio-Grandense declarada.',
    personagens: ['Bento Gonçalves', 'Giuseppe Garibaldi', 'Anita Garibaldi', 'Duque de Caxias'],
    locais: ['Rio Grande do Sul', 'Santa Catarina', 'Porto Alegre'],
    importancia: 'Maior conflito interno do Império',
    categoria: 'revoltas',
    icone: '🐎',
    cor: '#ef4444'
  },
  {
    id: 'golpe-maioridade',
    ano: '1840',
    titulo: 'Golpe da Maioridade',
    descricao: 'Parlamento antecipa a maioridade de D. Pedro II (14 anos) para assumir o trono e acabar com a instabilidade do Período Regencial. Início do Segundo Reinado.',
    personagens: ['D. Pedro II', 'Antônio Carlos de Andrada'],
    locais: ['Rio de Janeiro'],
    importancia: 'Fim do Período Regencial e início da estabilidade',
    categoria: 'imperio',
    icone: '👑',
    cor: '#8b5cf6'
  },
  {
    id: 'lei-eusebio',
    ano: '1850',
    titulo: 'Lei Eusébio de Queiroz',
    descricao: 'Proíbe o tráfico de escravos africanos para o Brasil. Pressão da Inglaterra (Bill Aberdeen) força o fim do comércio negreiro. Início do processo que levaria à abolição.',
    personagens: ['Eusébio de Queiroz', 'D. Pedro II'],
    locais: ['Rio de Janeiro', 'Todo território brasileiro'],
    importancia: 'Primeiro passo para o fim da escravidão no Brasil',
    categoria: 'imperio',
    icone: '⛓️',
    cor: '#6b7280'
  },
  // EVENTOS ADICIONAIS
  {
    id: 'tratado-tordesilhas',
    ano: '1494',
    titulo: 'Tratado de Tordesilhas',
    descricao: 'Acordo entre Portugal e Espanha dividindo as terras descobertas. Linha imaginária 370 léguas a oeste de Cabo Verde. Brasil ficou do lado português antes mesmo de ser descoberto.',
    personagens: ['D. João II (Portugal)', 'Reis Católicos (Espanha)', 'Papa Alexandre VI'],
    locais: ['Tordesilhas (Espanha)', 'Oceano Atlântico'],
    importancia: 'Definiu legalmente que o Brasil seria português',
    categoria: 'descobrimento',
    icone: '🗺️',
    cor: '#3b82f6'
  },
  {
    id: 'guerra-mascates',
    ano: '1710-1711',
    titulo: 'Guerra dos Mascates',
    descricao: 'Conflito entre comerciantes portugueses de Recife (mascates) e aristocracia rural de Olinda. Recife queria autonomia, Olinda resistia. Recife venceu e tornou-se capital.',
    personagens: ['Bernardo Vieira de Melo', 'Sebastião de Castro Caldas'],
    locais: ['Recife', 'Olinda', 'Pernambuco'],
    importancia: 'Disputa pelo poder político e econômico em Pernambuco',
    categoria: 'revoltas',
    icone: '🏪',
    cor: '#f97316'
  },
  {
    id: 'guerra-cisplatina',
    ano: '1825-1828',
    titulo: 'Guerra da Cisplatina',
    descricao: 'Conflito entre Brasil e Argentina pela Província Cisplatina (atual Uruguai). Brasil perde a guerra, e Uruguai torna-se independente. Desgaste para D. Pedro I.',
    personagens: ['D. Pedro I', 'Marquês de Barbacena', 'Juan Antonio Lavalleja'],
    locais: ['Província Cisplatina (Uruguai)', 'Buenos Aires', 'Montevidéu'],
    importancia: 'Perda territorial e enfraquecimento de D. Pedro I',
    categoria: 'imperio',
    icone: '⚔️',
    cor: '#dc2626'
  },
  {
    id: 'balaiada',
    ano: '1838-1841',
    titulo: 'Balaiada',
    descricao: 'Revolta popular no Maranhão durante o Período Regencial. Participação de sertanejos, escravos e vaqueiros contra elite local. Nome vem de Manuel Francisco dos Anjos Ferreira (Balaio).',
    personagens: ['Balaio', 'Negro Cosme', 'Raimundo Gomes Vieira'],
    locais: ['Maranhão', 'Caxias', 'São Luís'],
    importancia: 'Revolta popular com participação de escravos',
    categoria: 'revoltas',
    icone: '🧺',
    cor: '#92400e'
  },
  {
    id: 'cabanagem',
    ano: '1835-1840',
    titulo: 'Cabanagem',
    descricao: 'Revolta popular no Pará. População pobre (cabanos) toma o poder por 10 meses. Única revolta regencial onde o povo assumiu o governo. Repressão sangrenta: 30 mil mortos.',
    personagens: ['Eduardo Angelim', 'Félix Clemente Malcher', 'Francisco Pedro Vinagre'],
    locais: ['Belém', 'Pará', 'Amazônia'],
    importancia: 'Única revolta popular vitoriosa (temporariamente)',
    categoria: 'revoltas',
    icone: '🛖',
    cor: '#15803d'
  }
];

// Categorias organizadas
export const categorias = {
  descobrimento: eventosHistoricos.filter(e => e.categoria === 'descobrimento'),
  colonizacao: eventosHistoricos.filter(e => e.categoria === 'colonizacao'),
  invasoes: eventosHistoricos.filter(e => e.categoria === 'invasoes'),
  revoltas: eventosHistoricos.filter(e => e.categoria === 'revoltas'),
  independencia: eventosHistoricos.filter(e => e.categoria === 'independencia'),
  imperio: eventosHistoricos.filter(e => e.categoria === 'imperio')
};

export function obterEventoPorId(id: string): EventoHistorico | undefined {
  return eventosHistoricos.find(e => e.id === id);
}
