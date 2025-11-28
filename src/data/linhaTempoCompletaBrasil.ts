/**
 * 📜 LINHA DO TEMPO COMPLETA DO BRASIL (1500-2000)
 * 
 * TODOS os eventos importantes organizados por período
 */

export interface PeriodoHistorico {
  id: string;
  nome: string;
  anos: string;
  cor: string;
  icone: string;
  resumo: string;
  eventos: EventoDetalhado[];
}

export interface EventoDetalhado {
  ano: string;
  titulo: string;
  descricao: string;
  importancia: 'alta' | 'média' | 'baixa';
  categoria: string;
  personagens: string[];
  consequencias: string[];
  jaTemMissao: boolean;
}

// ========================================
// 1. PERÍODO PRÉ-COLONIAL (1500-1530)
// ========================================

export const preColonial: PeriodoHistorico = {
  id: 'pre-colonial',
  nome: '🌴 Período Pré-Colonial',
  anos: '1500-1530',
  cor: '#10b981',
  icone: '⛵',
  resumo: 'Descobrimento e exploração inicial. Portugal não colonizou, apenas extraiu pau-brasil.',
  eventos: [
    {
      ano: '1494',
      titulo: 'Tratado de Tordesilhas',
      descricao: 'Portugal e Espanha dividem o mundo. Brasil fica do lado português antes mesmo de ser descoberto.',
      importancia: 'alta',
      categoria: 'Tratados',
      personagens: ['D. João II', 'Reis Católicos', 'Papa Alexandre VI'],
      consequencias: ['Brasil português', 'Fronteiras definidas'],
      jaTemMissao: true
    },
    {
      ano: '1500',
      titulo: 'Descobrimento do Brasil',
      descricao: 'Cabral chega em 22 de abril. Primeira missa. Carta de Caminha.',
      importancia: 'alta',
      categoria: 'Descobrimento',
      personagens: ['Pedro Álvares Cabral', 'Pero Vaz de Caminha', 'Frei Henrique'],
      consequencias: ['Brasil descoberto', 'Posse portuguesa'],
      jaTemMissao: true
    },
    {
      ano: '1501-1502',
      titulo: 'Expedições Exploratórias',
      descricao: 'Américo Vespúcio explora costa brasileira. Confirma que é um novo continente.',
      importancia: 'média',
      categoria: 'Exploração',
      personagens: ['Américo Vespúcio', 'Gonçalo Coelho'],
      consequencias: ['Mapeamento da costa', 'Nome "América"'],
      jaTemMissao: false
    },
    {
      ano: '1502-1530',
      titulo: 'Exploração do Pau-Brasil',
      descricao: 'Período de exploração predatória. Sistema de feitorias. Escambo com indígenas.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Comerciantes portugueses', 'Índios Tupinambás'],
      consequencias: ['Devastação das florestas', 'Comércio com índios'],
      jaTemMissao: false
    },
    {
      ano: '1516',
      titulo: 'Primeira Feitoria',
      descricao: 'Cristóvão Jacques estabelece feitorias para proteger de invasores franceses.',
      importancia: 'média',
      categoria: 'Defesa',
      personagens: ['Cristóvão Jacques'],
      consequencias: ['Defesa inicial', 'Presença portuguesa'],
      jaTemMissao: false
    },
    {
      ano: '1530',
      titulo: 'Expedição de Martim Afonso',
      descricao: 'Início da colonização efetiva. Combate a franceses e piratas.',
      importancia: 'alta',
      categoria: 'Colonização',
      personagens: ['Martim Afonso de Souza'],
      consequencias: ['Fim do período pré-colonial', 'Início da colonização'],
      jaTemMissao: true
    }
  ]
};

// ========================================
// 2. PERÍODO COLONIAL (1530-1815)
// ========================================

export const colonial: PeriodoHistorico = {
  id: 'colonial',
  nome: '🏛️ Período Colonial',
  anos: '1530-1815',
  cor: '#f59e0b',
  icone: '🏰',
  resumo: 'Colonização efetiva. Capitanias, Governo-Geral, ciclos econômicos, invasões.',
  eventos: [
    {
      ano: '1532',
      titulo: 'Fundação de São Vicente',
      descricao: 'Primeira vila do Brasil. Marco da colonização.',
      importancia: 'alta',
      categoria: 'Colonização',
      personagens: ['Martim Afonso de Souza'],
      consequencias: ['Primeira vila', 'Início do povoamento'],
      jaTemMissao: true
    },
    {
      ano: '1534',
      titulo: 'Capitanias Hereditárias',
      descricao: 'Divisão do Brasil em 15 capitanias. Sistema feudal.',
      importancia: 'alta',
      categoria: 'Administração',
      personagens: ['D. João III', 'Donatários'],
      consequencias: ['Organização territorial', 'Fracasso da maioria'],
      jaTemMissao: true
    },
    {
      ano: '1535',
      titulo: 'Fundação de Olinda',
      descricao: 'Duarte Coelho funda Olinda na Capitania de Pernambuco.',
      importancia: 'média',
      categoria: 'Colonização',
      personagens: ['Duarte Coelho'],
      consequencias: ['Pernambuco prospera', 'Centro açucareiro'],
      jaTemMissao: false
    },
    {
      ano: '1548',
      titulo: 'Criação do Governo-Geral',
      descricao: 'Centralização administrativa. Tomé de Souza primeiro governador.',
      importancia: 'alta',
      categoria: 'Administração',
      personagens: ['Tomé de Souza', 'D. João III'],
      consequencias: ['Centralização', 'Mais controle português'],
      jaTemMissao: true
    },
    {
      ano: '1549',
      titulo: 'Fundação de Salvador',
      descricao: 'Primeira capital do Brasil. Centro administrativo.',
      importancia: 'alta',
      categoria: 'Cidades',
      personagens: ['Tomé de Souza', 'Padre Manuel da Nóbrega'],
      consequencias: ['Capital por 214 anos', 'Centro do poder'],
      jaTemMissao: true
    },
    {
      ano: '1550-1570',
      titulo: 'Catequização Jesuíta',
      descricao: 'Jesuítas catequizam índios. Criação de aldeamentos e colégios.',
      importancia: 'alta',
      categoria: 'Religião',
      personagens: ['José de Anchieta', 'Manuel da Nóbrega'],
      consequencias: ['Conversão indígena', 'Educação colonial'],
      jaTemMissao: false
    },
    {
      ano: '1554',
      titulo: 'Fundação de São Paulo',
      descricao: 'Colégio dos Jesuítas em Piratininga dá origem a São Paulo.',
      importancia: 'alta',
      categoria: 'Cidades',
      personagens: ['José de Anchieta', 'Manuel da Nóbrega'],
      consequencias: ['Origem de SP', 'Base para bandeiras'],
      jaTemMissao: true
    },
    {
      ano: '1565',
      titulo: 'Fundação do Rio de Janeiro',
      descricao: 'Estácio de Sá expulsa franceses e funda Rio de Janeiro.',
      importancia: 'alta',
      categoria: 'Cidades',
      personagens: ['Estácio de Sá', 'Mem de Sá'],
      consequencias: ['Expulsão francesa', 'Cidade estratégica'],
      jaTemMissao: false
    },
    {
      ano: '1580-1640',
      titulo: 'União Ibérica',
      descricao: 'Portugal e Espanha unidos. Brasil fica vulnerável a ataques holandeses e ingleses.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Filipe II da Espanha'],
      consequencias: ['Enfraquecimento português', 'Invasões estrangeiras'],
      jaTemMissao: false
    },
    {
      ano: '1594-1654',
      titulo: 'Invasões Francesas',
      descricao: 'França Antártica (RJ - 1555-1567) e França Equinocial (MA - 1612-1615).',
      importancia: 'média',
      categoria: 'Guerras',
      personagens: ['Nicolas Durand de Villegagnon', 'Daniel de la Touche'],
      consequencias: ['Ameaça ao domínio português', 'Expulsão francesa'],
      jaTemMissao: false
    },
    {
      ano: '1624-1625',
      titulo: 'Primeira Invasão Holandesa (Bahia)',
      descricao: 'Holandeses invadem Salvador mas são expulsos em 1 ano.',
      importancia: 'média',
      categoria: 'Guerras',
      personagens: ['Jacob Willekens', 'Jornada dos Vassalos'],
      consequencias: ['Demonstração de fraqueza', 'Prepara segunda invasão'],
      jaTemMissao: false
    },
    {
      ano: '1630-1654',
      titulo: 'Invasão Holandesa de Pernambuco',
      descricao: 'Brasil Holandês. Maurício de Nassau governa 1637-1644.',
      importancia: 'alta',
      categoria: 'Guerras',
      personagens: ['Maurício de Nassau', 'João Fernandes Vieira'],
      consequencias: ['24 anos de domínio', 'Expulsão em 1654'],
      jaTemMissao: true
    },
    {
      ano: '1640',
      titulo: 'Restauração Portuguesa',
      descricao: 'Portugal se separa da Espanha. D. João IV rei.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. João IV'],
      consequencias: ['Fim da União Ibérica', 'Portugal independente'],
      jaTemMissao: false
    },
    {
      ano: '1648-1649',
      titulo: 'Batalhas dos Guararapes',
      descricao: 'Vitórias luso-brasileiras contra holandeses. Início da expulsão.',
      importancia: 'alta',
      categoria: 'Guerras',
      personagens: ['André Vidal de Negreiros', 'Henrique Dias', 'Felipe Camarão'],
      consequencias: ['Vitória brasileira', 'Nacionalismo nascente'],
      jaTemMissao: false
    },
    {
      ano: '1654',
      titulo: 'Expulsão Definitiva dos Holandeses',
      descricao: 'Insurreição Pernambucana vence. Holandeses vão para Caribe.',
      importancia: 'alta',
      categoria: 'Guerras',
      personagens: ['João Fernandes Vieira'],
      consequencias: ['Brasil livre', 'Holandeses levam conhecimento do açúcar'],
      jaTemMissao: false
    },
    {
      ano: '1695-1709',
      titulo: 'Guerra dos Emboabas',
      descricao: 'Conflito entre paulistas e portugueses pelo ouro em MG.',
      importancia: 'média',
      categoria: 'Guerras',
      personagens: ['Manuel Nunes Viana', 'Borba Gato'],
      consequencias: ['Controle régio sobre mineração', 'Criação de Vila Rica'],
      jaTemMissao: false
    },
    {
      ano: '1693-1750',
      titulo: 'Ciclo do Ouro',
      descricao: 'Descoberta de ouro em MG. Economia e população deslocam-se para Sudeste.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Bandeirantes', 'Conde de Assumar'],
      consequencias: ['Riqueza', 'Deslocamento do eixo econômico', 'Exploração'],
      jaTemMissao: true
    },
    {
      ano: '1710-1711',
      titulo: 'Guerra dos Mascates',
      descricao: 'Conflito entre Recife (comerciantes) e Olinda (aristocracia rural).',
      importancia: 'média',
      categoria: 'Revoltas',
      personagens: ['Bernardo Vieira de Melo'],
      consequencias: ['Recife vira vila', 'Depois capital'],
      jaTemMissao: true
    },
    {
      ano: '1720',
      titulo: 'Revolta de Vila Rica',
      descricao: 'Felipe dos Santos lidera revolta contra casas de fundição.',
      importancia: 'média',
      categoria: 'Revoltas',
      personagens: ['Felipe dos Santos'],
      consequencias: ['Reprimida violentamente', 'Líder executado'],
      jaTemMissao: false
    },
    {
      ano: '1750',
      titulo: 'Tratado de Madrid',
      descricao: 'Anula Tordesilhas. Uti possidetis (quem ocupa, possui). Brasil ganha território.',
      importancia: 'alta',
      categoria: 'Tratados',
      personagens: ['Alexandre de Gusmão', 'Marquês de Pombal'],
      consequencias: ['Fronteiras atuais do Brasil', 'Amazônia portuguesa'],
      jaTemMissao: false
    },
    {
      ano: '1759',
      titulo: 'Expulsão dos Jesuítas',
      descricao: 'Marquês de Pombal expulsa jesuítas do Brasil. Fim da catequese.',
      importancia: 'alta',
      categoria: 'Religião',
      personagens: ['Marquês de Pombal'],
      consequencias: ['Fim da educação jesuíta', 'Índios desprotegidos'],
      jaTemMissao: false
    },
    {
      ano: '1763',
      titulo: 'Rio de Janeiro Vira Capital',
      descricao: 'Capital muda de Salvador para Rio (mais próximo do ouro).',
      importancia: 'alta',
      categoria: 'Administração',
      personagens: ['Conde da Cunha'],
      consequencias: ['RJ capital até 1960', 'Centralização no Sudeste'],
      jaTemMissao: false
    },
    {
      ano: '1789',
      titulo: 'Inconfidência Mineira',
      descricao: 'Tentativa de independência em MG. Tiradentes executado em 1792.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Tiradentes', 'Tomás Antônio Gonzaga', 'Cláudio Manuel'],
      consequencias: ['Martírio de Tiradentes', 'Símbolo da liberdade'],
      jaTemMissao: true
    },
    {
      ano: '1798',
      titulo: 'Conjuração Baiana (Revolta dos Alfaiates)',
      descricao: 'Revolta popular em Salvador. Caráter social e racial.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['João de Deus', 'Lucas Dantas', 'Luís Gonzaga'],
      consequencias: ['Reprimida', 'Primeira revolta popular'],
      jaTemMissao: true
    },
    {
      ano: '1808',
      titulo: 'Chegada da Família Real',
      descricao: 'Fuga de Napoleão. 15 mil pessoas vêm ao Brasil. Abertura dos Portos.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. João VI', 'Dona Maria I', 'Dona Carlota Joaquina'],
      consequencias: ['Brasil vira centro do império', 'Modernização'],
      jaTemMissao: true
    }
  ]
};

// ========================================
// 3. PERÍODO JOANINO (1808-1821)
// ========================================

export const joanino: PeriodoHistorico = {
  id: 'joanino',
  nome: '👑 Período Joanino',
  anos: '1808-1821',
  cor: '#8b5cf6',
  icone: '🏛️',
  resumo: 'Família Real no Brasil. Modernização, urbanização, independência cultural.',
  eventos: [
    {
      ano: '1808',
      titulo: 'Abertura dos Portos às Nações Amigas',
      descricao: 'Fim do Pacto Colonial. Brasil pode comerciar com qualquer país.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['D. João VI', 'José da Silva Lisboa (Visconde de Cairu)'],
      consequencias: ['Liberdade comercial', 'Crescimento econômico'],
      jaTemMissao: false
    },
    {
      ano: '1808',
      titulo: 'Criação da Imprensa Régia',
      descricao: 'Primeiro jornal: Gazeta do Rio de Janeiro. Fim da censura.',
      importancia: 'média',
      categoria: 'Cultura',
      personagens: ['Hipólito José da Costa'],
      consequencias: ['Jornalismo nasce', 'Difusão de ideias'],
      jaTemMissao: false
    },
    {
      ano: '1808',
      titulo: 'Criação do Banco do Brasil',
      descricao: 'Primeiro banco do país. Emissão de moeda.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['D. João VI'],
      consequencias: ['Sistema financeiro', 'Moeda nacional'],
      jaTemMissao: false
    },
    {
      ano: '1808',
      titulo: 'Fundação da Escola de Medicina da Bahia',
      descricao: 'Primeiro curso superior no Brasil.',
      importancia: 'média',
      categoria: 'Educação',
      personagens: ['D. João VI'],
      consequencias: ['Ensino superior', 'Formação de médicos'],
      jaTemMissao: false
    },
    {
      ano: '1810',
      titulo: 'Tratados de 1810 com Inglaterra',
      descricao: 'Comércio e Aliança. Inglaterra tem vantagens comerciais.',
      importancia: 'alta',
      categoria: 'Tratados',
      personagens: ['Lord Strangford'],
      consequencias: ['Dependência inglesa', 'Tarifas baixas para UK'],
      jaTemMissao: false
    },
    {
      ano: '1816',
      titulo: 'Missão Artística Francesa',
      descricao: 'Artistas franceses trazem neoclassicismo. Criação da Academia de Belas Artes.',
      importancia: 'média',
      categoria: 'Cultura',
      personagens: ['Jean-Baptiste Debret', 'Nicolas-Antoine Taunay'],
      consequencias: ['Arte neoclássica', 'Urbanização do Rio'],
      jaTemMissao: false
    },
    {
      ano: '1817',
      titulo: 'Revolução Pernambucana',
      descricao: 'Revolta republicana em Pernambuco. República proclamada por 75 dias.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Frei Caneca', 'Domingos José Martins'],
      consequencias: ['Reprimida', 'Ideia republicana se espalha'],
      jaTemMissao: false
    },
    {
      ano: '1815',
      titulo: 'Brasil Elevado a Reino Unido',
      descricao: 'Reino Unido de Portugal, Brasil e Algarves. Brasil deixa de ser colônia.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. João VI'],
      consequencias: ['Fim do status colonial', 'Igualdade com Portugal'],
      jaTemMissao: true
    },
    {
      ano: '1820',
      titulo: 'Revolução Liberal do Porto',
      descricao: 'Revolução em Portugal exige volta de D. João VI e recolonização do Brasil.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Cortes de Lisboa'],
      consequencias: ['Pressão sobre D. João', 'Caminho para independência'],
      jaTemMissao: false
    },
    {
      ano: '1821',
      titulo: 'D. João VI Volta para Portugal',
      descricao: 'D. João obrigado a voltar. D. Pedro fica como príncipe regente.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. João VI', 'D. Pedro I'],
      consequencias: ['D. Pedro no Brasil', 'Tensão com Portugal'],
      jaTemMissao: false
    }
  ]
};

// Continua nos próximos arquivos...

export const todosOsPeriodos = [preColonial, colonial, joanino];
