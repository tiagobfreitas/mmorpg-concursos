/**
 * 🎭 MISSÕES IMERSIVAS - VISTA A CAMISA DOS HERÓIS!
 * 
 * O aluno SE TORNA o personagem e VIVE a história
 */

export interface TarefaMissao {
  id: string;
  ordem: number;
  descricao: string;
  tipo: 'navegar' | 'negociar' | 'construir' | 'lutar' | 'explorar' | 'coletar' | 'conversar' | 'plantar' | 'minerar' | 'escrever';
  objetivo: string;
  local: string;
  npcsEnvolvidos: string[];
  itensNecessarios: string[];
  itensRecebidos: string[];
  minigame?: string;
  dialogos: {
    personagem: string;
    fala: string;
  }[];
  concluida: boolean;
}

export interface MissaoImersiva {
  id: string;
  numero: number;
  titulo: string;
  epocaHistorica: string;
  personagemPrincipal: string;
  avatarTransformacao: {
    nome: string;
    emoji: string;
    descricao: string;
    roupa: string;
    acessorios: string[];
  };
  introducao: string;
  contextoHistorico: string;
  npcQueOrdena: string;
  tarefas: TarefaMissao[];
  conclusao: string;
  aprendizado: string[];
  recompensaXP: number;
  recompensaMoedas: number;
  conquistaEspecial?: string;
  concluida: boolean;
  desbloqueada: boolean;
}

// ========================================
// MISSÃO 1: VISTA A CAMISA DE CABRAL
// ========================================

export const missao1VistaACamisaDeCabral: MissaoImersiva = {
  id: 'imersiva-01-cabral',
  numero: 1,
  titulo: '⛵ Vista a Camisa de Pedro Álvares Cabral!',
  epocaHistorica: '1500 - Descobrimento do Brasil',
  personagemPrincipal: 'Pedro Álvares Cabral',
  avatarTransformacao: {
    nome: 'Pedro Álvares Cabral',
    emoji: '⛵',
    descricao: 'Navegador português comandante de 13 caravelas',
    roupa: 'Uniforme de navegador português (1500)',
    acessorios: ['Mapa de navegação', 'Bússola', 'Espada portuguesa', 'Carta do Rei']
  },
  introducao: `
    🎭 D. PEDRO I CHAMA VOCÊ:
    
    "Aluno(a)! Preciso que você volte no tempo até 1500!
    
    Vista a camisa de Pedro Álvares Cabral e REVIVA o descobrimento do Brasil!
    
    Você comandará 13 caravelas, navegará pelo Atlântico, encontrará os índios 
    e fará o primeiro contato! 
    
    Prepare-se para uma grande aventura!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é PEDRO ÁLVARES CABRAL! ⛵
  `,
  contextoHistorico: `
    📖 CONTEXTO HISTÓRICO:
    
    Ano: 1500
    Local: Portugal → Oceano Atlântico → Brasil
    Objetivo: Chegar às Índias (mas vai descobrir o Brasil!)
    Frota: 13 caravelas, 1.500 homens
    Patrocinador: Rei D. Manuel I de Portugal
  `,
  npcQueOrdena: 'D. Pedro I',
  tarefas: [
    {
      id: 'tarefa-1-preparar-caravelas',
      ordem: 1,
      descricao: '🚢 Prepare as 13 Caravelas',
      tipo: 'coletar',
      objetivo: 'Reunir suprimentos para a longa viagem',
      local: 'Porto de Lisboa',
      npcsEnvolvidos: ['Marinheiros', 'Comerciantes'],
      itensNecessarios: [],
      itensRecebidos: ['Água (50 barris)', 'Comida (100 sacos)', 'Madeira (30 tábuas)', 'Velas (13 unidades)'],
      minigame: 'coletar-recursos',
      dialogos: [
        {
          personagem: 'Marinheiro João',
          fala: 'Capitão Cabral! Precisamos de 50 barris de água para a viagem!'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'Providenciem! Vamos para as Índias e não podemos faltar nada!'
        },
        {
          personagem: 'Comerciante',
          fala: 'Aqui está a comida, senhor. Bacalhau seco e biscoitos!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-navegar-atlantico',
      ordem: 2,
      descricao: '🌊 Navegue pelo Oceano Atlântico',
      tipo: 'navegar',
      objetivo: 'Atravessar o Atlântico sem se perder',
      local: 'Oceano Atlântico',
      npcsEnvolvidos: ['Pero Vaz de Caminha', 'Navegador'],
      itensNecessarios: ['Bússola', 'Mapa', 'Astrolábio'],
      itensRecebidos: [],
      minigame: 'navegar-caravela',
      dialogos: [
        {
          personagem: 'Pero Vaz de Caminha',
          fala: 'Capitão! Já faz 43 dias que saímos de Lisboa. Para onde vamos?'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'Seguimos para oeste! Tenho fé que encontraremos terra em breve!'
        },
        {
          personagem: 'Vigia da Torre',
          fala: 'TERRA À VISTAAAA! VEJO UM MONTE ALTO!'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'É o Monte Pascoal! Vamos desembarcar!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-desembarcar-porto-seguro',
      ordem: 3,
      descricao: '🏖️ Desembarque em Porto Seguro',
      tipo: 'explorar',
      objetivo: 'Chegar à praia e explorar a nova terra',
      local: 'Porto Seguro, Bahia',
      npcsEnvolvidos: ['Marinheiros'],
      itensNecessarios: [],
      itensRecebidos: ['Areia brasileira', 'Conchas', 'Folhas de palmeira'],
      minigame: 'explorar-praia',
      dialogos: [
        {
          personagem: 'Você (Cabral)',
          fala: 'Descei dos navios! Vamos pisar nesta terra pela primeira vez!'
        },
        {
          personagem: 'Marinheiro',
          fala: 'Que praia linda, capitão! E esse monte ali?'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'Vamos chamá-lo de Monte Pascoal, pois estamos na época da Páscoa!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-encontrar-indios',
      ordem: 4,
      descricao: '🏹 Encontre os Índios Tupiniquins',
      tipo: 'explorar',
      objetivo: 'Fazer o primeiro contato com os nativos',
      local: 'Floresta próxima à praia',
      npcsEnvolvidos: ['Cacique Tupiniquim', 'Índios'],
      itensNecessarios: [],
      itensRecebidos: [],
      minigame: 'primeiro-contato',
      dialogos: [
        {
          personagem: 'Índio 1',
          fala: '(surpreso) Aaah! Homens de pele clara!'
        },
        {
          personagem: 'Você (Cabral)',
          fala: '(acenando) Paz! Viemos em paz! Somos de Portugal!'
        },
        {
          personagem: 'Cacique Tupiniquim',
          fala: '(curioso) Portu... o quê? De onde vocês vêm?'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'De terras muito distantes, do outro lado do grande mar!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-escambo-indios',
      ordem: 5,
      descricao: '🔄 Faça Escambo com os Índios',
      tipo: 'negociar',
      objetivo: 'Trocar objetos portugueses por pau-brasil e alimentos',
      local: 'Aldeia Tupiniquim',
      npcsEnvolvidos: ['Cacique', 'Índios', 'Comerciante português'],
      itensNecessarios: ['Espelhos (5)', 'Facas (3)', 'Tecidos coloridos (10)'],
      itensRecebidos: ['Pau-brasil (20 toras)', 'Frutas tropicais (50)', 'Mandioca (30)', 'Penas de arara (15)'],
      minigame: 'escambo-negociacao',
      dialogos: [
        {
          personagem: 'Você (Cabral)',
          fala: 'Cacique, queremos trocar! Olhe estes espelhos brilhantes!'
        },
        {
          personagem: 'Cacique',
          fala: '(maravilhado) Oooh! Vejo meu rosto! Nunca vi isso!'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'Dou 5 espelhos por aquelas árvores vermelhas ali!'
        },
        {
          personagem: 'Índio',
          fala: 'Ibira-pitanga! (pau-brasil) Vocês querem?'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'Sim! E também queremos frutas e essa raiz (mandioca)!'
        },
        {
          personagem: 'Cacique',
          fala: 'Trato feito! Vocês dão espelhos, facas e tecidos. Nós damos pau-brasil e comida!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-primeira-missa',
      ordem: 6,
      descricao: '⛪ Participe da Primeira Missa',
      tipo: 'conversar',
      objetivo: 'Organizar a primeira missa católica no Brasil',
      local: 'Praia de Porto Seguro',
      npcsEnvolvidos: ['Frei Henrique de Coimbra', 'Índios curiosos'],
      itensNecessarios: ['Cruz de madeira', 'Bíblia'],
      itensRecebidos: ['Bênção divina'],
      minigame: 'cerimonia-religiosa',
      dialogos: [
        {
          personagem: 'Frei Henrique',
          fala: 'Capitão Cabral, vamos celebrar a primeira missa nesta terra!'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'Sim, padre! Que Deus abençoe esta nova terra!'
        },
        {
          personagem: 'Índios',
          fala: '(curiosos) O que eles estão fazendo?'
        },
        {
          personagem: 'Frei Henrique',
          fala: 'Estamos agradecendo a Deus por chegarmos aqui em segurança!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-7-carta-caminha',
      ordem: 7,
      descricao: '📜 Ajude Caminha a Escrever a Carta',
      tipo: 'escrever',
      objetivo: 'Relatar ao Rei D. Manuel sobre a descoberta',
      local: 'Caravela principal',
      npcsEnvolvidos: ['Pero Vaz de Caminha'],
      itensNecessarios: ['Pena de ganso', 'Tinta', 'Pergaminho'],
      itensRecebidos: ['Carta do Descobrimento'],
      minigame: 'escrever-carta',
      dialogos: [
        {
          personagem: 'Pero Vaz de Caminha',
          fala: 'Capitão! Preciso escrever ao rei contando tudo!'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'Sim, Caminha! Escreva: "A terra é muito formosa e fértil..."'
        },
        {
          personagem: 'Caminha',
          fala: '(escrevendo) "...os índios são pardos, nus, sem vergonha..."'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'Perfeito! Mande dizer que há muito pau-brasil aqui!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-8-plantar-cruz',
      ordem: 8,
      descricao: '✝️ Plante a Cruz de Posse',
      tipo: 'construir',
      objetivo: 'Plantar cruz afirmando posse portuguesa',
      local: 'Monte Pascoal',
      npcsEnvolvidos: ['Carpinteiros', 'Soldados'],
      itensNecessarios: ['Madeira (5 toras)', 'Corda', 'Martelo'],
      itensRecebidos: ['Cruz da Posse'],
      minigame: 'construir-cruz',
      dialogos: [
        {
          personagem: 'Você (Cabral)',
          fala: 'Ergam a cruz! Esta terra agora é de Portugal!'
        },
        {
          personagem: 'Soldados',
          fala: 'Viva Portugal! Viva o Rei D. Manuel!'
        },
        {
          personagem: 'Você (Cabral)',
          fala: 'Que esta cruz permaneça aqui para sempre!'
        }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🎉 PARABÉNS, PEDRO ÁLVARES CABRAL!
    
    Você completou a missão histórica!
    
    ✅ Navegou pelo Atlântico (43 dias)
    ✅ Descobriu o Brasil em 22/04/1500
    ✅ Fez contato com os índios
    ✅ Realizou o primeiro escambo
    ✅ Organizou a primeira missa
    ✅ Escreveu a Carta do Descobrimento
    ✅ Plantou a Cruz de Posse
    
    Agora o Brasil faz parte do Império Português!
    
    🔄 VOLTANDO AO PRESENTE...
    
    D. Pedro I: "Muito bem! Você viveu a história! Agora sabe EXATAMENTE como foi o descobrimento!"
  `,
  aprendizado: [
    'Como Cabral navegou até o Brasil',
    'O primeiro contato com indígenas',
    'Sistema de escambo (troca)',
    'Importância do pau-brasil',
    'A primeira missa no Brasil',
    'Como Portugal tomou posse da terra'
  ],
  recompensaXP: 1000,
  recompensaMoedas: 500,
  conquistaEspecial: '🏆 Descobridor do Brasil',
  concluida: false,
  desbloqueada: true
};

// ========================================
// MISSÃO 2: VISTA A CAMISA DE MARTIM AFONSO
// ========================================

export const missao2VistaACamisaDeMartimAfonso: MissaoImersiva = {
  id: 'imersiva-02-martim-afonso',
  numero: 2,
  titulo: '🏘️ Vista a Camisa de Martim Afonso de Souza!',
  epocaHistorica: '1530-1532 - Fundação de São Vicente',
  personagemPrincipal: 'Martim Afonso de Souza',
  avatarTransformacao: {
    nome: 'Martim Afonso de Souza',
    emoji: '🏘️',
    descricao: 'Colonizador português fundador da primeira vila',
    roupa: 'Traje de capitão-mor português',
    acessorios: ['Espada de capitão', 'Documento real', 'Mudas de cana-de-açúcar']
  },
  introducao: `
    🎭 PEDRO ÁLVARES CABRAL CHAMA VOCÊ:
    
    "Parabéns pelo descobrimento! Mas agora precisamos COLONIZAR!
    
    Vista a camisa de Martim Afonso de Souza e FUNDE a primeira vila!
    
    Você vai construir casas, plantar cana-de-açúcar e criar o primeiro engenho!
    
    Vamos transformar o Brasil em colônia produtiva!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é MARTIM AFONSO DE SOUZA! 🏘️
  `,
  contextoHistorico: `
    📖 CONTEXTO HISTÓRICO:
    
    Ano: 1530-1532
    Missão do Rei: Colonizar o Brasil
    Objetivo: Fundar vilas e iniciar agricultura
    Produto principal: Cana-de-açúcar
    Primeira vila: São Vicente (1532)
  `,
  npcQueOrdena: 'Pedro Álvares Cabral',
  tarefas: [
    {
      id: 'tarefa-1-escolher-local',
      ordem: 1,
      descricao: '🗺️ Escolha o Local da Vila',
      tipo: 'explorar',
      objetivo: 'Encontrar o melhor lugar para fundar São Vicente',
      local: 'Litoral de São Paulo',
      npcsEnvolvidos: ['Navegador', 'João Ramalho (português que vivia com índios)'],
      itensNecessarios: ['Mapa', 'Bússola'],
      itensRecebidos: ['Terreno de São Vicente'],
      minigame: 'escolher-terreno',
      dialogos: [
        {
          personagem: 'João Ramalho',
          fala: 'Martim Afonso! Eu vivo aqui há anos! Conheço um ótimo lugar!'
        },
        {
          personagem: 'Você (Martim)',
          fala: 'Mostre-me, Ramalho! Preciso de um porto seguro!'
        },
        {
          personagem: 'João Ramalho',
          fala: 'Ali! Aquela ilha! Tem água doce e é protegida!'
        },
        {
          personagem: 'Você (Martim)',
          fala: 'Perfeito! Será a Vila de São Vicente!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-construir-casas',
      ordem: 2,
      descricao: '🏠 Construa as Primeiras Casas',
      tipo: 'construir',
      objetivo: 'Erguer 10 casas de pau-a-pique',
      local: 'São Vicente',
      npcsEnvolvidos: ['Carpinteiros', 'Índios auxiliares'],
      itensNecessarios: ['Madeira (100)', 'Barro (50)', 'Palha (80)'],
      itensRecebidos: ['10 Casas', 'Igreja pequena', 'Câmara'],
      minigame: 'construir-vila',
      dialogos: [
        {
          personagem: 'Carpinteiro',
          fala: 'Senhor! Vamos fazer casas de pau-a-pique com barro!'
        },
        {
          personagem: 'Você (Martim)',
          fala: 'Sim! E construam uma igreja também!'
        },
        {
          personagem: 'Índio auxiliar',
          fala: 'Nós ajudamos! Conhecemos as madeiras boas!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-plantar-cana',
      ordem: 3,
      descricao: '🌱 Plante Cana-de-Açúcar',
      tipo: 'plantar',
      objetivo: 'Criar a primeira plantação de cana',
      local: 'Fazenda em São Vicente',
      npcsEnvolvidos: ['Agricultores', 'Escravos indígenas'],
      itensNecessarios: ['Mudas de cana (100)', 'Enxada (10)', 'Sementes'],
      itensRecebidos: ['Plantação de cana', 'Cana-de-açúcar (500kg)'],
      minigame: 'plantar-cana',
      dialogos: [
        {
          personagem: 'Você (Martim)',
          fala: 'Trouxe mudas da Ilha da Madeira! Vamos plantar!'
        },
        {
          personagem: 'Agricultor',
          fala: 'Essa terra é boa! A cana vai crescer bem!'
        },
        {
          personagem: 'Você (Martim)',
          fala: 'Plantem em fileiras! Vamos fazer muito açúcar!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-construir-engenho',
      ordem: 4,
      descricao: '⚙️ Construa o Primeiro Engenho',
      tipo: 'construir',
      objetivo: 'Montar engenho para produzir açúcar',
      local: 'Fazenda',
      npcsEnvolvidos: ['Engenheiro', 'Ferreiros'],
      itensNecessarios: ['Pedras de moer (2)', 'Madeira (200)', 'Ferro (50)'],
      itensRecebidos: ['Engenho de açúcar', 'Casa das caldeiras'],
      minigame: 'construir-engenho',
      dialogos: [
        {
          personagem: 'Engenheiro',
          fala: 'Vamos montar a moenda com bois para girar!'
        },
        {
          personagem: 'Você (Martim)',
          fala: 'E as caldeiras para ferver o caldo?'
        },
        {
          personagem: 'Ferreiro',
          fala: 'Já estão prontas, senhor! Tudo de ferro!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-produzir-acucar',
      ordem: 5,
      descricao: '🍬 Produza o Primeiro Açúcar',
      tipo: 'coletar',
      objetivo: 'Transformar cana em açúcar refinado',
      local: 'Engenho',
      npcsEnvolvidos: ['Mestre açucareiro', 'Trabalhadores'],
      itensNecessarios: ['Cana colhida (500kg)', 'Lenha (100)', 'Formas de barro (20)'],
      itensRecebidos: ['Açúcar branco (100kg)', 'Rapadura (50kg)', 'Melaço (30L)'],
      minigame: 'produzir-acucar',
      dialogos: [
        {
          personagem: 'Mestre açucareiro',
          fala: 'Moemos a cana, fervemos o caldo e cristalizamos!'
        },
        {
          personagem: 'Você (Martim)',
          fala: 'Perfeito! Esse açúcar vai para Portugal!'
        },
        {
          personagem: 'Trabalhador',
          fala: 'Olha que branco ficou! Vale ouro!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-enviar-portugal',
      ordem: 6,
      descricao: '🚢 Envie Açúcar para Portugal',
      tipo: 'negociar',
      objetivo: 'Exportar produção para o rei',
      local: 'Porto de São Vicente',
      npcsEnvolvidos: ['Capitão de navio', 'Comerciante'],
      itensNecessarios: ['Açúcar (100kg)', 'Barris (20)', 'Navio cargueiro'],
      itensRecebidos: ['Ouro português (1000)', 'Carta de elogio do rei'],
      minigame: 'embarcar-carga',
      dialogos: [
        {
          personagem: 'Capitão',
          fala: 'Martim Afonso! Vou levar o açúcar para Lisboa!'
        },
        {
          personagem: 'Você (Martim)',
          fala: 'Diga ao rei D. João III que a colônia está prosperando!'
        },
        {
          personagem: 'Comerciante',
          fala: 'Esse açúcar vai valer muito na Europa!'
        }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🎉 PARABÉNS, MARTIM AFONSO DE SOUZA!
    
    ✅ Fundou São Vicente (1ª vila brasileira)
    ✅ Construiu casas e igreja
    ✅ Plantou cana-de-açúcar
    ✅ Criou o primeiro engenho
    ✅ Produziu açúcar de qualidade
    ✅ Exportou para Portugal
    
    O Brasil agora é uma colônia PRODUTIVA!
    
    D. Pedro I: "Excelente! Você iniciou a economia colonial!"
  `,
  aprendizado: [
    'Como se fundava uma vila colonial',
    'Importância da cana-de-açúcar',
    'Funcionamento de um engenho',
    'Processo de produção do açúcar',
    'Início da economia colonial'
  ],
  recompensaXP: 1200,
  recompensaMoedas: 600,
  conquistaEspecial: '🏆 Fundador de Vilas',
  concluida: false,
  desbloqueada: false
};

// Array com todas as missões imersivas
export const todasMissoesImersivas: MissaoImersiva[] = [
  missao1VistaACamisaDeCabral,
  missao2VistaACamisaDeMartimAfonso
];

// Funções auxiliares
export function obterMissaoImersivaPorId(id: string): MissaoImersiva | undefined {
  return todasMissoesImersivas.find(m => m.id === id);
}

export function obterProximaMissaoImersiva(): MissaoImersiva | null {
  return todasMissoesImersivas.find(m => m.desbloqueada && !m.concluida) || null;
}

export function concluirTarefa(missaoId: string, tarefaId: string) {
  const missao = obterMissaoImersivaPorId(missaoId);
  if (missao) {
    const tarefa = missao.tarefas.find(t => t.id === tarefaId);
    if (tarefa) {
      tarefa.concluida = true;
      
      // Verificar se todas tarefas foram concluídas
      const todasConcluidas = missao.tarefas.every(t => t.concluida);
      if (todasConcluidas) {
        missao.concluida = true;
        // Desbloquear próxima missão
        const proximaMissao = todasMissoesImersivas[missao.numero];
        if (proximaMissao) {
          proximaMissao.desbloqueada = true;
        }
      }
    }
  }
}

export function obterProgressoMissao(missaoId: string): { total: number; concluidas: number; porcentagem: number } {
  const missao = obterMissaoImersivaPorId(missaoId);
  if (!missao) return { total: 0, concluidas: 0, porcentagem: 0 };
  
  const total = missao.tarefas.length;
  const concluidas = missao.tarefas.filter(t => t.concluida).length;
  const porcentagem = (concluidas / total) * 100;
  
  return { total, concluidas, porcentagem };
}
