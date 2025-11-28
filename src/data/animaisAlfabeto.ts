/**
 * 🦜 ANIMAIS DO ALFABETO - AMAZÔNIA DA ALFABETIZAÇÃO
 * 
 * Cada animal representa uma letra (vogais e consoantes)
 */

export interface AnimalAlfabeto {
  letra: string;
  nome: string;
  emoji: string;
  cor: string;
  som: string;
  habitat: 'terra' | 'água' | 'ar' | 'árvore';
  tamanho: 'pequeno' | 'médio' | 'grande';
  coordenadas: { x: number; y: number };
  curiosidade: string;
  encontrado: boolean;
  questoes: QuestaoAnimal[];
}

export interface QuestaoAnimal {
  id: string;
  pergunta: string;
  imagemAnimal: string;
  opcoes: string[];
  respostaCorreta: number;
  dica: string;
}

// ========================================
// VOGAIS
// ========================================

export const vogais: AnimalAlfabeto[] = [
  {
    letra: 'A',
    nome: 'Arara',
    emoji: '🦜',
    cor: '#ef4444',
    som: 'Á... Á... ARARA!',
    habitat: 'árvore',
    tamanho: 'médio',
    coordenadas: { x: 300, y: 200 },
    curiosidade: 'A Arara é uma ave colorida que vive na Amazônia!',
    encontrado: false,
    questoes: [
      {
        id: 'a1',
        pergunta: 'Qual letra começa o nome ARARA?',
        imagemAnimal: '🦜',
        opcoes: ['A', 'E', 'I', 'O'],
        respostaCorreta: 0,
        dica: 'É a primeira letra do alfabeto!'
      },
      {
        id: 'a2',
        pergunta: 'Quantas vezes a letra A aparece em ARARA?',
        imagemAnimal: '🦜',
        opcoes: ['1', '2', '3', '4'],
        respostaCorreta: 2,
        dica: 'Conte todas as letras A!'
      },
      {
        id: 'a3',
        pergunta: 'Qual palavra começa com A?',
        imagemAnimal: '🦜',
        opcoes: ['ELEFANTE', 'ARARA', 'IGUANA', 'URUBU'],
        respostaCorreta: 1,
        dica: 'É o nome do pássaro colorido!'
      }
    ]
  },
  {
    letra: 'E',
    nome: 'Elefante',
    emoji: '🐘',
    cor: '#6b7280',
    som: 'É... É... ELEFANTE!',
    habitat: 'terra',
    tamanho: 'grande',
    coordenadas: { x: 800, y: 600 },
    curiosidade: 'O Elefante tem uma tromba muito grande e forte!',
    encontrado: false,
    questoes: [
      {
        id: 'e1',
        pergunta: 'Qual letra começa o nome ELEFANTE?',
        imagemAnimal: '🐘',
        opcoes: ['A', 'E', 'I', 'O'],
        respostaCorreta: 1,
        dica: 'É a segunda vogal!'
      },
      {
        id: 'e2',
        pergunta: 'Qual parte do corpo do elefante é bem grande?',
        imagemAnimal: '🐘',
        opcoes: ['TROMBA', 'RABO', 'PATA', 'ORELHA'],
        respostaCorreta: 0,
        dica: 'Ele usa para pegar coisas!'
      },
      {
        id: 'e3',
        pergunta: 'Quantas letras E tem em ELEFANTE?',
        imagemAnimal: '🐘',
        opcoes: ['1', '2', '3', '4'],
        respostaCorreta: 2,
        dica: 'Tem E no início e no meio!'
      }
    ]
  },
  {
    letra: 'I',
    nome: 'Iguana',
    emoji: '🦎',
    cor: '#22c55e',
    som: 'I... I... IGUANA!',
    habitat: 'árvore',
    tamanho: 'médio',
    coordenadas: { x: 500, y: 300 },
    curiosidade: 'A Iguana é um lagarto que gosta de tomar sol!',
    encontrado: false,
    questoes: [
      {
        id: 'i1',
        pergunta: 'Qual letra começa o nome IGUANA?',
        imagemAnimal: '🦎',
        opcoes: ['A', 'E', 'I', 'U'],
        respostaCorreta: 2,
        dica: 'É a terceira vogal!'
      },
      {
        id: 'i2',
        pergunta: 'A iguana é um tipo de:',
        imagemAnimal: '🦎',
        opcoes: ['PÁSSARO', 'PEIXE', 'LAGARTO', 'MAMÍFERO'],
        respostaCorreta: 2,
        dica: 'Tem escamas e anda devagar!'
      },
      {
        id: 'i3',
        pergunta: 'Qual palavra começa com I?',
        imagemAnimal: '🦎',
        opcoes: ['ARARA', 'ELEFANTE', 'IGUANA', 'ONÇA'],
        respostaCorreta: 2,
        dica: 'É o nome do lagarto verde!'
      }
    ]
  },
  {
    letra: 'O',
    nome: 'Onça',
    emoji: '🐆',
    cor: '#f59e0b',
    som: 'Ó... Ó... ONÇA!',
    habitat: 'terra',
    tamanho: 'grande',
    coordenadas: { x: 1200, y: 400 },
    curiosidade: 'A Onça-pintada é o maior felino das Américas!',
    encontrado: false,
    questoes: [
      {
        id: 'o1',
        pergunta: 'Qual letra começa o nome ONÇA?',
        imagemAnimal: '🐆',
        opcoes: ['A', 'E', 'I', 'O'],
        respostaCorreta: 3,
        dica: 'É a quarta vogal!'
      },
      {
        id: 'o2',
        pergunta: 'A onça tem pintinhas ou listras?',
        imagemAnimal: '🐆',
        opcoes: ['PINTINHAS', 'LISTRAS', 'NENHUM', 'OS DOIS'],
        respostaCorreta: 0,
        dica: 'Ela é PINTADA!'
      },
      {
        id: 'o3',
        pergunta: 'Qual palavra começa com O?',
        imagemAnimal: '🐆',
        opcoes: ['ARARA', 'ELEFANTE', 'IGUANA', 'ONÇA'],
        respostaCorreta: 3,
        dica: 'É o felino pintado!'
      }
    ]
  },
  {
    letra: 'U',
    nome: 'Urubu',
    emoji: '🦅',
    cor: '#000000',
    som: 'Ú... Ú... URUBU!',
    habitat: 'ar',
    tamanho: 'médio',
    coordenadas: { x: 600, y: 150 },
    curiosidade: 'O Urubu é uma ave que limpa a natureza!',
    encontrado: false,
    questoes: [
      {
        id: 'u1',
        pergunta: 'Qual letra começa o nome URUBU?',
        imagemAnimal: '🦅',
        opcoes: ['A', 'E', 'I', 'U'],
        respostaCorreta: 3,
        dica: 'É a última vogal!'
      },
      {
        id: 'u2',
        pergunta: 'Quantas letras U tem em URUBU?',
        imagemAnimal: '🦅',
        opcoes: ['1', '2', '3', '4'],
        respostaCorreta: 1,
        dica: 'Tem U no início e no fim!'
      },
      {
        id: 'u3',
        pergunta: 'O urubu voa no:',
        imagemAnimal: '🦅',
        opcoes: ['MAR', 'CÉU', 'RIO', 'CHÃO'],
        respostaCorreta: 1,
        dica: 'É uma ave que voa alto!'
      }
    ]
  }
];

// ========================================
// CONSOANTES
// ========================================

export const consoantes: AnimalAlfabeto[] = [
  {
    letra: 'B',
    nome: 'Borboleta',
    emoji: '🦋',
    cor: '#ec4899',
    som: 'Bê... Bê... BORBOLETA!',
    habitat: 'ar',
    tamanho: 'pequeno',
    coordenadas: { x: 400, y: 250 },
    curiosidade: 'A Borboleta tem asas coloridas e lindas!',
    encontrado: false,
    questoes: [
      {
        id: 'b1',
        pergunta: 'Qual letra começa BORBOLETA?',
        imagemAnimal: '🦋',
        opcoes: ['A', 'B', 'C', 'D'],
        respostaCorreta: 1,
        dica: 'É a segunda letra do alfabeto!'
      }
    ]
  },
  {
    letra: 'C',
    nome: 'Cobra',
    emoji: '🐍',
    cor: '#10b981',
    som: 'Cê... Cê... COBRA!',
    habitat: 'terra',
    tamanho: 'médio',
    coordenadas: { x: 700, y: 500 },
    curiosidade: 'A Cobra não tem pernas e rasteja pelo chão!',
    encontrado: false,
    questoes: [
      {
        id: 'c1',
        pergunta: 'Qual letra começa COBRA?',
        imagemAnimal: '🐍',
        opcoes: ['A', 'B', 'C', 'D'],
        respostaCorreta: 2,
        dica: 'É a terceira letra do alfabeto!'
      }
    ]
  },
  {
    letra: 'D',
    nome: 'Dinoassauro',
    emoji: '🦕',
    cor: '#84cc16',
    som: 'Dê... Dê... DINOSSAURO!',
    habitat: 'terra',
    tamanho: 'grande',
    coordenadas: { x: 900, y: 550 },
    curiosidade: 'Os Dinossauros viveram há milhões de anos!',
    encontrado: false,
    questoes: [
      {
        id: 'd1',
        pergunta: 'Qual letra começa DINOSSAURO?',
        imagemAnimal: '🦕',
        opcoes: ['B', 'C', 'D', 'E'],
        respostaCorreta: 2,
        dica: 'É a quarta letra do alfabeto!'
      }
    ]
  },
  {
    letra: 'F',
    nome: 'Formiga',
    emoji: '🐜',
    cor: '#000000',
    som: 'Éfe... Éfe... FORMIGA!',
    habitat: 'terra',
    tamanho: 'pequeno',
    coordenadas: { x: 350, y: 650 },
    curiosidade: 'A Formiga é muito forte para seu tamanho!',
    encontrado: false,
    questoes: [
      {
        id: 'f1',
        pergunta: 'Qual letra começa FORMIGA?',
        imagemAnimal: '🐜',
        opcoes: ['D', 'E', 'F', 'G'],
        respostaCorreta: 2,
        dica: 'Vem depois do E!'
      }
    ]
  },
  {
    letra: 'G',
    nome: 'Gato',
    emoji: '🐱',
    cor: '#f59e0b',
    som: 'Guê... Guê... GATO!',
    habitat: 'terra',
    tamanho: 'médio',
    coordenadas: { x: 550, y: 450 },
    curiosidade: 'O Gato é um animal doméstico muito carinhoso!',
    encontrado: false,
    questoes: [
      {
        id: 'g1',
        pergunta: 'Qual letra começa GATO?',
        imagemAnimal: '🐱',
        opcoes: ['E', 'F', 'G', 'H'],
        respostaCorreta: 2,
        dica: 'Vem depois do F!'
      }
    ]
  },
  {
    letra: 'J',
    nome: 'Jacaré',
    emoji: '🐊',
    cor: '#22c55e',
    som: 'Jota... Jota... JACARÉ!',
    habitat: 'água',
    tamanho: 'grande',
    coordenadas: { x: 200, y: 600 },
    curiosidade: 'O Jacaré vive nos rios da Amazônia!',
    encontrado: false,
    questoes: [
      {
        id: 'j1',
        pergunta: 'Qual letra começa JACARÉ?',
        imagemAnimal: '🐊',
        opcoes: ['G', 'H', 'I', 'J'],
        respostaCorreta: 3,
        dica: 'Vem depois do I!'
      }
    ]
  },
  {
    letra: 'L',
    nome: 'Leão',
    emoji: '🦁',
    cor: '#f59e0b',
    som: 'Éle... Éle... LEÃO!',
    habitat: 'terra',
    tamanho: 'grande',
    coordenadas: { x: 1000, y: 350 },
    curiosidade: 'O Leão é o rei da selva!',
    encontrado: false,
    questoes: [
      {
        id: 'l1',
        pergunta: 'Qual letra começa LEÃO?',
        imagemAnimal: '🦁',
        opcoes: ['J', 'K', 'L', 'M'],
        respostaCorreta: 2,
        dica: 'Vem depois do K!'
      }
    ]
  },
  {
    letra: 'M',
    nome: 'Macaco',
    emoji: '🐒',
    cor: '#92400e',
    som: 'Ême... Ême... MACACO!',
    habitat: 'árvore',
    tamanho: 'médio',
    coordenadas: { x: 450, y: 200 },
    curiosidade: 'O Macaco adora pular de árvore em árvore!',
    encontrado: false,
    questoes: [
      {
        id: 'm1',
        pergunta: 'Qual letra começa MACACO?',
        imagemAnimal: '🐒',
        opcoes: ['K', 'L', 'M', 'N'],
        respostaCorreta: 2,
        dica: 'Vem depois do L!'
      }
    ]
  },
  {
    letra: 'N',
    nome: 'Naja',
    emoji: '🐍',
    cor: '#fbbf24',
    som: 'Ene... Ene... NAJA!',
    habitat: 'terra',
    tamanho: 'médio',
    coordenadas: { x: 650, y: 550 },
    curiosidade: 'A Naja é uma cobra venenosa muito perigosa!',
    encontrado: false,
    questoes: [
      {
        id: 'n1',
        pergunta: 'Qual letra começa NAJA?',
        imagemAnimal: '🐍',
        opcoes: ['L', 'M', 'N', 'O'],
        respostaCorreta: 2,
        dica: 'Vem depois do M!'
      }
    ]
  },
  {
    letra: 'P',
    nome: 'Peixe',
    emoji: '🐟',
    cor: '#3b82f6',
    som: 'Pê... Pê... PEIXE!',
    habitat: 'água',
    tamanho: 'pequeno',
    coordenadas: { x: 250, y: 700 },
    curiosidade: 'O Peixe vive na água e tem escamas!',
    encontrado: false,
    questoes: [
      {
        id: 'p1',
        pergunta: 'Qual letra começa PEIXE?',
        imagemAnimal: '🐟',
        opcoes: ['N', 'O', 'P', 'Q'],
        respostaCorreta: 2,
        dica: 'Vem depois do O!'
      }
    ]
  },
  {
    letra: 'Q',
    nome: 'Quati',
    emoji: '🦝',
    cor: '#6b7280',
    som: 'Quê... Quê... QUATI!',
    habitat: 'terra',
    tamanho: 'médio',
    coordenadas: { x: 750, y: 400 },
    curiosidade: 'O Quati tem um focinho comprido e curioso!',
    encontrado: false,
    questoes: [
      {
        id: 'q1',
        pergunta: 'Qual letra começa QUATI?',
        imagemAnimal: '🦝',
        opcoes: ['O', 'P', 'Q', 'R'],
        respostaCorreta: 2,
        dica: 'Vem depois do P!'
      }
    ]
  },
  {
    letra: 'R',
    nome: 'Rato',
    emoji: '🐭',
    cor: '#6b7280',
    som: 'Érre... Érre... RATO!',
    habitat: 'terra',
    tamanho: 'pequeno',
    coordenadas: { x: 500, y: 600 },
    curiosidade: 'O Rato é pequeno e muito rápido!',
    encontrado: false,
    questoes: [
      {
        id: 'r1',
        pergunta: 'Qual letra começa RATO?',
        imagemAnimal: '🐭',
        opcoes: ['P', 'Q', 'R', 'S'],
        respostaCorreta: 2,
        dica: 'Vem depois do Q!'
      }
    ]
  },
  {
    letra: 'S',
    nome: 'Sapo',
    emoji: '🐸',
    cor: '#22c55e',
    som: 'Ésse... Ésse... SAPO!',
    habitat: 'água',
    tamanho: 'pequeno',
    coordenadas: { x: 300, y: 750 },
    curiosidade: 'O Sapo pula e faz coaxar (coá, coá)!',
    encontrado: false,
    questoes: [
      {
        id: 's1',
        pergunta: 'Qual letra começa SAPO?',
        imagemAnimal: '🐸',
        opcoes: ['Q', 'R', 'S', 'T'],
        respostaCorreta: 2,
        dica: 'Vem depois do R!'
      }
    ]
  },
  {
    letra: 'T',
    nome: 'Tartaruga',
    emoji: '🐢',
    cor: '#22c55e',
    som: 'Tê... Tê... TARTARUGA!',
    habitat: 'água',
    tamanho: 'médio',
    coordenadas: { x: 150, y: 500 },
    curiosidade: 'A Tartaruga anda devagar e tem casco!',
    encontrado: false,
    questoes: [
      {
        id: 't1',
        pergunta: 'Qual letra começa TARTARUGA?',
        imagemAnimal: '🐢',
        opcoes: ['R', 'S', 'T', 'U'],
        respostaCorreta: 2,
        dica: 'Vem depois do S!'
      }
    ]
  },
  {
    letra: 'V',
    nome: 'Vaca',
    emoji: '🐄',
    cor: '#ffffff',
    som: 'Vê... Vê... VACA!',
    habitat: 'terra',
    tamanho: 'grande',
    coordenadas: { x: 850, y: 450 },
    curiosidade: 'A Vaca nos dá leite fresquinho!',
    encontrado: false,
    questoes: [
      {
        id: 'v1',
        pergunta: 'Qual letra começa VACA?',
        imagemAnimal: '🐄',
        opcoes: ['T', 'U', 'V', 'X'],
        respostaCorreta: 2,
        dica: 'Vem depois do U!'
      }
    ]
  },
  {
    letra: 'X',
    nome: 'Xexéu',
    emoji: '🐦',
    cor: '#fbbf24',
    som: 'Xis... Xis... XEXÉU!',
    habitat: 'árvore',
    tamanho: 'pequeno',
    coordenadas: { x: 400, y: 180 },
    curiosidade: 'O Xexéu é um pássaro que faz ninhos pendurados!',
    encontrado: false,
    questoes: [
      {
        id: 'x1',
        pergunta: 'Qual letra começa XEXÉU?',
        imagemAnimal: '🐦',
        opcoes: ['U', 'V', 'X', 'Z'],
        respostaCorreta: 2,
        dica: 'É a letra do xadrez!'
      }
    ]
  },
  {
    letra: 'Z',
    nome: 'Zebra',
    emoji: '🦓',
    cor: '#000000',
    som: 'Zê... Zê... ZEBRA!',
    habitat: 'terra',
    tamanho: 'grande',
    coordenadas: { x: 1100, y: 500 },
    curiosidade: 'A Zebra tem listras pretas e brancas!',
    encontrado: false,
    questoes: [
      {
        id: 'z1',
        pergunta: 'Qual letra começa ZEBRA?',
        imagemAnimal: '🦓',
        opcoes: ['V', 'X', 'Y', 'Z'],
        respostaCorreta: 3,
        dica: 'É a última letra do alfabeto!'
      }
    ]
  }
];

// Todos os animais juntos
export const todosAnimais: AnimalAlfabeto[] = [...vogais, ...consoantes];

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

export function obterAnimalPorLetra(letra: string): AnimalAlfabeto | undefined {
  return todosAnimais.find(a => a.letra.toUpperCase() === letra.toUpperCase());
}

export function obterAnimaisEncontrados(): AnimalAlfabeto[] {
  return todosAnimais.filter(a => a.encontrado);
}

export function obterProgressoAlfabeto(): { total: number; encontrados: number; porcentagem: number } {
  const total = todosAnimais.length;
  const encontrados = obterAnimaisEncontrados().length;
  const porcentagem = (encontrados / total) * 100;
  
  return { total, encontrados, porcentagem };
}

export function marcarAnimalEncontrado(letra: string) {
  const animal = obterAnimalPorLetra(letra);
  if (animal) {
    animal.encontrado = true;
  }
}

export function resetarProgresso() {
  todosAnimais.forEach(animal => {
    animal.encontrado = false;
  });
}
