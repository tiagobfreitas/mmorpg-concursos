import { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronRight, BookOpen, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';

interface MapaMentalPortuguesProps {
  navigate: (screen: string) => void;
}

interface TopicNode {
  id: string;
  titulo: string;
  icon: string;
  cor: string;
  subtopicos?: TopicNode[];
  conteudo?: string[];
  macetes?: string[];
  exemplos?: string[];
}

export default function MapaMentalPortugues({ navigate }: MapaMentalPortuguesProps) {
  const [topicoExpandido, setTopicoExpandido] = useState<string | null>(null);
  const [subtopicoExpandido, setSubtopicoExpandido] = useState<string | null>(null);

  const mapaPortugues: TopicNode[] = [
    {
      id: 'acentuacao',
      titulo: 'Acentuação',
      icon: '´',
      cor: 'from-blue-500 to-blue-600',
      subtopicos: [
        {
          id: 'monossílabos',
          titulo: 'Monossílabos Tônicos',
          icon: '📏',
          cor: 'bg-blue-100',
          conteudo: [
            'Terminados em A(s), E(s), O(s)',
            'Ditongo aberto: éu, éi, ói'
          ],
          exemplos: ['pá, três, pós', 'céu, réis, dói'],
          macetes: ['Se termina em AEO e é curta, acentua!']
        },
        {
          id: 'oxitonas',
          titulo: 'Oxítonas',
          icon: '📊',
          cor: 'bg-blue-100',
          conteudo: [
            'Terminadas em A(s), E(s), O(s), Em(s)',
            'Ditongo aberto: éu, éi, ói'
          ],
          exemplos: ['sofá, café, cipó, parabéns', 'chapéu, anéis, herói'],
          macetes: ['Última sílaba forte com AEO(EM) = acento!']
        },
        {
          id: 'paroxitonas',
          titulo: 'Paroxítonas',
          icon: '📈',
          cor: 'bg-blue-100',
          conteudo: [
            'EXCETO A(s), E(s), O(s), Em(s)',
            'Terminadas em ditongo',
            'Ditongo aberto NÃO acentua mais!'
          ],
          exemplos: [
            'fácil, hífen, álbum, cadáver',
            'série, história, imóveis, água',
            'boia, jiboia, heroico (sem acento)'
          ],
          macetes: ['Paroxítona é ao contrário da oxítona!', 'Ditongo no final sempre acentua']
        },
        {
          id: 'proparoxitonas',
          titulo: 'Proparoxítonas',
          icon: '🎯',
          cor: 'bg-blue-100',
          conteudo: ['TODAS são acentuadas. SEMPRE!'],
          exemplos: ['líquida, pública, episódica, período'],
          macetes: ['Proparoxítona? SEMPRE acentua!']
        },
        {
          id: 'hiato',
          titulo: 'Regra do Hiato',
          icon: '🌊',
          cor: 'bg-blue-100',
          conteudo: [
            'I e U tônicos sozinhos (ou com S)',
            'NÃO acentua vogais repetidas',
            'Exceção: I + NH não acentua',
            'Exceção: I/U após ditongo em paroxítona'
          ],
          exemplos: [
            'baú, país, saúde, egoísmo',
            'voo, enjoo, creem, leem (sem acento)',
            'rainha, bainha (sem acento)',
            'feiura, bocaiuva (sem acento)'
          ],
          macetes: ['I e U sozinhos gritam por acento!', 'Mas com NH ficam quietos']
        }
      ]
    },
    {
      id: 'concordancia',
      titulo: 'Concordância',
      icon: '🤝',
      cor: 'from-green-500 to-green-600',
      subtopicos: [
        {
          id: 'sujeito-simples',
          titulo: 'Sujeito Simples',
          icon: '👤',
          cor: 'bg-green-100',
          conteudo: ['Verbo concorda com o núcleo do sujeito'],
          exemplos: ['Os alunos dedicados estudam muito'],
          macetes: ['Ache o verbo, trace seta até o sujeito!']
        },
        {
          id: 'coletivos',
          titulo: 'Coletivos/Partitivos',
          icon: '👥',
          cor: 'bg-green-100',
          conteudo: [
            'Maioria de, minoria de, porção de...',
            'Concorda com o núcleo OU determinante'
          ],
          exemplos: [
            'A maioria dos alunos passou/passaram',
            'A matilha de lobos atravessou/atravessaram'
          ],
          macetes: ['É FACULTATIVO! Tanto faz!']
        },
        {
          id: 'porcentagens',
          titulo: 'Porcentagens',
          icon: '%',
          cor: 'bg-green-100',
          conteudo: [
            'Concorda com número OU determinante',
            'Se determinado, obrigatório plural'
          ],
          exemplos: [
            '20% ficou/ficaram',
            'Os 20% ficaram (obrigatório)'
          ],
          macetes: ['Com artigo = plural obrigatório!']
        },
        {
          id: 'mais-de-um',
          titulo: 'Mais de um/dois',
          icon: '🔢',
          cor: 'bg-green-100',
          conteudo: ['Segue o numeral'],
          exemplos: [
            'Mais de um passou (singular)',
            'Mais de dois passaram (plural)'
          ],
          macetes: ['Olhe só para o número!']
        },
        {
          id: 'composto',
          titulo: 'Sujeito Composto',
          icon: '👥👥',
          cor: 'bg-green-100',
          conteudo: [
            'Anteposto: plural obrigatório',
            'Posposto: plural OU mais próximo'
          ],
          exemplos: [
            'João e Maria viajaram',
            'Viajou João e Maria OU Viajaram'
          ],
          macetes: ['Antes do verbo = sempre plural', 'Depois = liberdade!']
        },
        {
          id: 'haver',
          titulo: 'Verbo Haver',
          icon: '⏰',
          cor: 'bg-green-100',
          conteudo: [
            'Sentido de existir: SINGULAR',
            'Contamina auxiliar'
          ],
          exemplos: [
            'Há muitos problemas',
            'Deve haver problemas (singular)'
          ],
          macetes: ['Haver = sempre singular!', 'Existir = concorda normal']
        },
        {
          id: 'que-quem',
          titulo: 'QUE x QUEM',
          icon: '❓',
          cor: 'bg-green-100',
          conteudo: [
            'QUE: verbo concorda com antecedente',
            'QUEM: verbo fica na 3ª pessoa'
          ],
          exemplos: [
            'Fui eu que convidei',
            'Fui eu quem convidou'
          ],
          macetes: ['QUE segue o antecedente', 'QUEM fica na terceira!']
        }
      ]
    },
    {
      id: 'regencia',
      titulo: 'Regência',
      icon: '🔗',
      cor: 'from-purple-500 to-purple-600',
      subtopicos: [
        {
          id: 'visar',
          titulo: 'VISAR',
          icon: '🎯',
          cor: 'bg-purple-100',
          conteudo: [
            'Rubricar: VTD',
            'Almejar: VTI (a)'
          ],
          exemplos: [
            'Visei o documento (rubricar)',
            'Viso ao cargo (almejar)'
          ],
          macetes: ['Rubrica é direto, objetivo é indireto!']
        },
        {
          id: 'assistir',
          titulo: 'ASSISTIR',
          icon: '👁️',
          cor: 'bg-purple-100',
          conteudo: [
            'Ajudar: VTD',
            'Presenciar: VTI (a)',
            'Caber: VTDI (a)'
          ],
          exemplos: [
            'Assisti o paciente (ajudei)',
            'Assisti ao jogo (presenciei)',
            'Assiste ao juiz julgar (cabe)'
          ],
          macetes: ['Ver filme/jogo = A', 'Ajudar pessoa = direto']
        },
        {
          id: 'aspirar',
          titulo: 'ASPIRAR',
          icon: '💨',
          cor: 'bg-purple-100',
          conteudo: [
            'Sorver ar: VTD',
            'Almejar: VTI (a)'
          ],
          exemplos: [
            'Aspirei o ar puro (respirei)',
            'Aspiro ao cargo (almejo)'
          ],
          macetes: ['Ar é direto, sonho é indireto!']
        },
        {
          id: 'esquecer-lembrar',
          titulo: 'ESQUECER/LEMBRAR',
          icon: '🧠',
          cor: 'bg-purple-100',
          conteudo: [
            'SEM pronome: VTD',
            'COM pronome: VTI (de)'
          ],
          exemplos: [
            'Esqueci o livro (VTD)',
            'Esqueci-me DO livro (VTI)'
          ],
          macetes: ['Com SE tem DE!', 'Sem SE sem DE!']
        },
        {
          id: 'preferir',
          titulo: 'PREFERIR',
          icon: '⚖️',
          cor: 'bg-purple-100',
          conteudo: [
            'Uma coisa A outra',
            'NÃO admite mais/menos'
          ],
          exemplos: [
            'Prefiro café A chá ✓',
            'Prefiro mais café ✗'
          ],
          macetes: ['Só A! Nunca mais/menos!']
        },
        {
          id: 'chamar',
          titulo: 'CHAMAR',
          icon: '📢',
          cor: 'bg-purple-100',
          conteudo: [
            'Nomear: VTD ou VTI',
            'Com predicativo: DE'
          ],
          exemplos: [
            'Chamou o/ao menino',
            'Chamou o menino DE ladrão'
          ],
          macetes: ['Com DE quando há xingamento/elogio!']
        },
        {
          id: 'ir-chegar',
          titulo: 'IR/CHEGAR/VOLTAR',
          icon: '🚶',
          cor: 'bg-purple-100',
          conteudo: [
            'VI + Adj. Adv. Lugar',
            'Preposição A (não EM!)'
          ],
          exemplos: [
            'Vou À escola ✓',
            'Vou NA escola ✗'
          ],
          macetes: ['Lugar com A, nunca EM!']
        }
      ]
    },
    {
      id: 'crase',
      titulo: 'Crase',
      icon: 'à',
      cor: 'from-red-500 to-red-600',
      subtopicos: [
        {
          id: 'obrigatoria',
          titulo: 'Crase OBRIGATÓRIA',
          icon: '✅',
          cor: 'bg-red-100',
          conteudo: [
            'Locuções femininas',
            'Prep. A + artigo A',
            'A + aquele/aquela/aquilo'
          ],
          exemplos: [
            'à noite, à tarde, às vezes',
            'Fui à escola',
            'Refiro-me àquele caso'
          ],
          macetes: ['Troque por AO: se funcionar, tem crase!', 'Ex: Vou AO colégio = Vou À escola']
        },
        {
          id: 'proibida',
          titulo: 'Crase PROIBIDA',
          icon: '❌',
          cor: 'bg-red-100',
          conteudo: [
            'Antes de masculino',
            'Antes de verbo',
            'Antes de UMA',
            'Pronomes de tratamento',
            'Entre palavras repetidas',
            'Após preposição'
          ],
          exemplos: [
            'Andei a cavalo',
            'Começou a chover',
            'Fui a uma festa',
            'Entreguei a Vossa Senhoria',
            'cara a cara',
            'Perante a lei'
          ],
          macetes: ['Masculino repele crase!', 'Verbo não aceita artigo!']
        },
        {
          id: 'facultativa',
          titulo: 'Crase FACULTATIVA',
          icon: '🤷',
          cor: 'bg-red-100',
          conteudo: [
            'Antes de nome próprio feminino',
            'Antes de possessivos',
            'Até A'
          ],
          exemplos: [
            'Dei o livro a/à Maria',
            'Fui a/à minha casa',
            'Andei até a/à praça'
          ],
          macetes: ['Com intimidade, use crase!', 'Com possessivo, você decide!']
        }
      ]
    },
    {
      id: 'pronomes',
      titulo: 'Pronomes',
      icon: '👉',
      cor: 'from-yellow-500 to-yellow-600',
      subtopicos: [
        {
          id: 'obliquos',
          titulo: 'Oblíquos Átonos',
          icon: '🔄',
          cor: 'bg-yellow-100',
          conteudo: [
            'O, A, OS, AS: só OD',
            'LHE(S): só OI',
            'ME, TE, SE, NOS, VOS: OD ou OI'
          ],
          exemplos: [
            'Vi-o ontem (OD)',
            'Disse-lhe tudo (OI)',
            'Você me agradou (OD)'
          ],
          macetes: ['LHE é sempre indireto!', 'O/A é sempre direto!']
        },
        {
          id: 'demonstrativos',
          titulo: 'Demonstrativos',
          icon: '👆',
          cor: 'bg-yellow-100',
          conteudo: [
            'ESTE: perto/presente/vai citar',
            'ESSE: aí/passado recente/citado',
            'AQUELE: longe/distante/mais distante'
          ],
          exemplos: [
            'Este livro aqui (perto)',
            'Isso que disse (citado)',
            'Aquele dia lá (longe)'
          ],
          macetes: ['ESTE tá comigo', 'ESSE está aí', 'AQUELE tá lá longe']
        },
        {
          id: 'relativos',
          titulo: 'Relativos',
          icon: '🔗',
          cor: 'bg-yellow-100',
          conteudo: [
            'QUE: universal',
            'CUJO: posse (nunca com artigo)',
            'ONDE: só lugar físico',
            'QUEM: pessoas (com preposição)'
          ],
          exemplos: [
            'O livro que li',
            'O autor cujo livro li',
            'A casa onde moro',
            'A pessoa a quem me referi'
          ],
          macetes: ['CUJO: NUNCA "cujo o"!', 'ONDE só para lugar!']
        },
        {
          id: 'tratamento',
          titulo: 'Tratamento',
          icon: '🎩',
          cor: 'bg-yellow-100',
          conteudo: [
            'Concordam na 3ª pessoa (VOCÊ)',
            'Adjetivos seguem o sexo da pessoa'
          ],
          exemplos: [
            'Vossa Excelência perdeu SUA carteira',
            'Vossa Senhoria está cansado (homem)'
          ],
          macetes: ['Pense em VOCÊ para concordar!']
        }
      ]
    },
    {
      id: 'verbos',
      titulo: 'Verbos',
      icon: '🏃',
      cor: 'from-orange-500 to-orange-600',
      subtopicos: [
        {
          id: 'correlacao',
          titulo: 'Correlação Verbal',
          icon: '⏱️',
          cor: 'bg-orange-100',
          conteudo: [
            'SE + SSE → RIA',
            'SE + R → REI/RÁ'
          ],
          exemplos: [
            'Se eu pudesse, faria',
            'Se eu puder, farei',
            'Quando vier, direi'
          ],
          macetes: ['PUDESSE-FARIA', 'PUDER-FAREI']
        },
        {
          id: 'ear-iar',
          titulo: 'Verbos EAR/IAR',
          icon: '🅸',
          cor: 'bg-orange-100',
          conteudo: [
            'IAR: regulares (criar)',
            'EAR: irregulares (passear → passeio)',
            'Exceções MARIO: mediar, ansiar, remediar, incendiar, odiar'
          ],
          exemplos: [
            'Eu passeio (irregular)',
            'Eu creio (regular)',
            'Eu odeio (exceção MARIO)'
          ],
          macetes: ['MARIO é exceção!', 'EAR vira EIO']
        },
        {
          id: 'ter-ver',
          titulo: 'TER/VER e derivados',
          icon: '👁️',
          cor: 'bg-orange-100',
          conteudo: [
            'Ele tem/vem (sem acento)',
            'Eles têm/vêm (com acento)',
            'Quando TIVER/VIER',
            'Se TIVESSE/VIESSE'
          ],
          exemplos: [
            'Ele tem/vem (singular)',
            'Eles têm/vêm (plural)',
            'Quando eu tiver tempo',
            'Se ele viesse aqui'
          ],
          macetes: ['Plural tem dois risquinhos!', 'TIVE+SSE', 'VIE+SSE']
        },
        {
          id: 'por-derivados',
          titulo: 'PÔR e derivados',
          icon: '📍',
          cor: 'bg-orange-100',
          conteudo: [
            'PÔR tem acento',
            'Derivados: compor, dispor, supor...',
            'PUSE na base: se pusesse'
          ],
          exemplos: [
            'Vou pôr o livro',
            'Se eu pusesse',
            'Quando eu dispuser'
          ],
          macetes: ['PÔR é acentuado!', 'Base PUSE']
        },
        {
          id: 'requerer',
          titulo: 'REQUERER',
          icon: '📝',
          cor: 'bg-orange-100',
          conteudo: [
            'Presente: requeiro, requer',
            'Pretérito: requereu',
            'Subjuntivo: requeira',
            'Base: REQUERE'
          ],
          exemplos: [
            'Eu requeiro',
            'Se eu requeresse',
            'Que eu requeira'
          ],
          macetes: ['NÃO é igual a querer!', 'Base REQUERE']
        }
      ]
    },
    {
      id: 'sintaxe',
      titulo: 'Sintaxe',
      icon: '🏗️',
      cor: 'from-pink-500 to-pink-600',
      subtopicos: [
        {
          id: 'sujeito',
          titulo: 'Sujeito',
          icon: '👤',
          cor: 'bg-pink-100',
          conteudo: [
            'Simples: 1 núcleo',
            'Composto: +1 núcleo',
            'Indeterminado: 3ª plural ou VI/VTI+SE',
            'Oração: QUE... (isto)'
          ],
          exemplos: [
            'João estuda (simples)',
            'João e Maria estudam (composto)',
            'Dizem que... (indeterminado)',
            'É necessário que estude (oracional)'
          ],
          macetes: ['Ache o verbo primeiro!', 'Quem faz a ação?']
        },
        {
          id: 'od-oi',
          titulo: 'OD x OI',
          icon: '🎯',
          cor: 'bg-pink-100',
          conteudo: [
            'OD: sem preposição',
            'OI: com preposição (a, de, em, para, com)'
          ],
          exemplos: [
            'Comprei livros (OD)',
            'Gosto de livros (OI)',
            'Assisti ao filme (OI)'
          ],
          macetes: ['OD é direto!', 'OI tem preposição!']
        },
        {
          id: 'adj-cn',
          titulo: 'Adjunto x Complemento Nominal',
          icon: '🔍',
          cor: 'bg-pink-100',
          conteudo: [
            'Adjunto: modifica, agente, concreto',
            'CN: completa, paciente, abstrato'
          ],
          exemplos: [
            'O livro de Pedro (adjunto)',
            'A destruição da cidade (CN)',
            'O amor de mãe (adjunto)',
            'O amor à pátria (CN)'
          ],
          macetes: ['CN é paciente!', 'Adjunto é agente!']
        },
        {
          id: 'se',
          titulo: 'Classificação do SE',
          icon: '❓',
          cor: 'bg-pink-100',
          conteudo: [
            'PA (Apassivador): VTD+SE',
            'PIS (Indet. Sujeito): VI/VTI+SE',
            'Reflexivo: ação em si mesmo',
            'PIV: verbo pronominal'
          ],
          exemplos: [
            'Vendem-se casas (PA)',
            'Vive-se bem aqui (PIS)',
            'Ele se machucou (reflexivo)',
            'Arrependi-me (PIV)'
          ],
          macetes: ['VTD+SE = passiva!', 'VTI+SE = indeterminado!']
        }
      ]
    },
    {
      id: 'pontuacao',
      titulo: 'Pontuação',
      icon: '.,;:',
      cor: 'from-indigo-500 to-indigo-600',
      subtopicos: [
        {
          id: 'virgula-obrig',
          titulo: 'Vírgula OBRIGATÓRIA',
          icon: ',',
          cor: 'bg-indigo-100',
          conteudo: [
            'Separar itens enumeração',
            'Isolar aposto/vocativo',
            'Oração adverbial anteposta',
            'Adjunto adverbial deslocado'
          ],
          exemplos: [
            'Comprei pão, leite, café',
            'João, meu amigo, chegou',
            'Maria, venha aqui!',
            'Quando chover, não sairei'
          ],
          macetes: ['Ordem direta: SuVeCA!', 'Deslocou? Vírgula!']
        },
        {
          id: 'virgula-proib',
          titulo: 'Vírgula PROIBIDA',
          icon: '⛔',
          cor: 'bg-indigo-100',
          conteudo: [
            'Entre sujeito e verbo',
            'Entre verbo e complemento',
            'Entre nome e complemento',
            'Após conjunção subordinativa'
          ],
          exemplos: [
            'Os alunos, estudam ✗',
            'Comprei, livros ✗',
            'A casa, de João ✗',
            'Quando, chover ✗'
          ],
          macetes: ['Não separe o casal!', 'SuVeCA é família unida!']
        },
        {
          id: 'ponto-virgula',
          titulo: 'Ponto e Vírgula',
          icon: ';',
          cor: 'bg-indigo-100',
          conteudo: [
            'Separa coordenadas longas',
            'Cria grupos em enumerações'
          ],
          exemplos: [
            'Estudei muito; não passei',
            'Carnes: boi, porco; frutas: maçã, pera'
          ],
          macetes: ['Meio termo entre vírgula e ponto!']
        },
        {
          id: 'dois-pontos',
          titulo: 'Dois-pontos',
          icon: ':',
          cor: 'bg-indigo-100',
          conteudo: [
            'Anuncia explicação/enumeração',
            'Introduz citação',
            'Introduz aposto'
          ],
          exemplos: [
            'Comprei: pão, leite, café',
            'Ele disse: "vou embora"',
            'Um desejo: passar!'
          ],
          macetes: ['Anúncio de explicação!']
        }
      ]
    },
    {
      id: 'conjuncoes',
      titulo: 'Conjunções',
      icon: '🔗',
      cor: 'from-teal-500 to-teal-600',
      subtopicos: [
        {
          id: 'coordenativas',
          titulo: 'Coordenativas',
          icon: '⚖️',
          cor: 'bg-teal-100',
          conteudo: [
            'Aditivas: e, nem, não só...mas',
            'Adversativas: mas, porém, contudo',
            'Alternativas: ou, ora...ora',
            'Conclusivas: logo, portanto',
            'Explicativas: pois, que, porque'
          ],
          exemplos: [
            'Estudo e trabalho',
            'Estudo, mas não passo',
            'Ou estuda ou reprova',
            'Estudou, logo passou',
            'Estude, que a prova vem!'
          ],
          macetes: ['C&A: Conclusão, Explicação, Alternativa, Adversativa, Aditiva']
        },
        {
          id: 'subordinativas',
          titulo: 'Subordinativas',
          icon: '📎',
          cor: 'bg-teal-100',
          conteudo: [
            'Causais: porque, pois, como, já que',
            'Concessivas: embora, ainda que',
            'Condicionais: se, caso, desde que',
            'Finais: para que, a fim de',
            'Temporais: quando, enquanto, logo que',
            'Consecutivas: tão...que, tanto...que',
            'Comparativas: como, que, do que',
            'Conformativas: conforme, segundo'
          ],
          exemplos: [
            'Passei porque estudei',
            'Embora canse, estudo',
            'Se estudar, passarei',
            'Estudo para passar',
            'Quando puder, estudarei'
          ],
          macetes: ['Causa/Consequência diferem!', 'Concessão contraria expectativa']
        },
        {
          id: 'integrantes',
          titulo: 'Integrantes',
          icon: '🎯',
          cor: 'bg-teal-100',
          conteudo: [
            'QUE e SE',
            'Introduzem oração substantiva',
            'Substituível por ISTO'
          ],
          exemplos: [
            'Quero QUE estude = ISTO',
            'Não sei SE virá = ISTO'
          ],
          macetes: ['Troca por ISTO e funciona!']
        }
      ]
    }
  ];

  const toggleTopico = (id: string) => {
    setTopicoExpandido(topicoExpandido === id ? null : id);
    setSubtopicoExpandido(null);
  };

  const toggleSubtopico = (id: string) => {
    setSubtopicoExpandido(subtopicoExpandido === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Button
              onClick={() => navigate('home')}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </div>

          <div className="text-center text-white">
            <div className="text-5xl mb-3">🗺️</div>
            <h1 className="text-3xl font-bold mb-2">Mapa Mental - Português</h1>
            <p className="text-white/90">
              Todas as regras, macetes e exemplos organizados
            </p>
          </div>
        </div>
      </div>

      {/* Mapa Mental */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Info Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl">💡</div>
            <div>
              <h3 className="font-bold text-slate-800 mb-2">Como usar este mapa:</h3>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>✓ Clique nos <strong>tópicos principais</strong> para expandir</li>
                <li>✓ Clique nos <strong>subtópicos</strong> para ver detalhes</li>
                <li>✓ Cada tópico tem <strong>regras, macetes e exemplos</strong></li>
                <li>✓ Use os <strong>macetes</strong> para memorizar rápido!</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tópicos Principais */}
        <div className="space-y-4">
          {mapaPortugues.map((topico) => (
            <div key={topico.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Header do Tópico */}
              <button
                onClick={() => toggleTopico(topico.id)}
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${topico.cor} flex items-center justify-center text-3xl shadow-md`}>
                    {topico.icon}
                  </div>
                  <div className="text-left">
                    <h2 className="text-xl font-bold text-slate-800">{topico.titulo}</h2>
                    <p className="text-sm text-slate-600">
                      {topico.subtopicos?.length || 0} subtópicos
                    </p>
                  </div>
                </div>
                {topicoExpandido === topico.id ? (
                  <ChevronDown className="w-6 h-6 text-slate-600" />
                ) : (
                  <ChevronRight className="w-6 h-6 text-slate-600" />
                )}
              </button>

              {/* Subtópicos */}
              {topicoExpandido === topico.id && topico.subtopicos && (
                <div className="px-6 pb-6 space-y-3">
                  {topico.subtopicos.map((sub) => (
                    <div key={sub.id} className={`${sub.cor} rounded-xl overflow-hidden border-2 border-slate-200`}>
                      {/* Header do Subtópico */}
                      <button
                        onClick={() => toggleSubtopico(sub.id)}
                        className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{sub.icon}</span>
                          <span className="font-semibold text-slate-800">{sub.titulo}</span>
                        </div>
                        {subtopicoExpandido === sub.id ? (
                          <ChevronDown className="w-5 h-5 text-slate-600" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-slate-600" />
                        )}
                      </button>

                      {/* Conteúdo do Subtópico */}
                      {subtopicoExpandido === sub.id && (
                        <div className="px-4 pb-4 space-y-4 bg-white">
                          {/* Regras */}
                          {sub.conteudo && sub.conteudo.length > 0 && (
                            <div>
                              <div className="flex items-center gap-2 mb-2">
                                <BookOpen className="w-4 h-4 text-blue-600" />
                                <h4 className="font-bold text-slate-800">Regras:</h4>
                              </div>
                              <ul className="space-y-1">
                                {sub.conteudo.map((regra, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span>{regra}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Macetes */}
                          {sub.macetes && sub.macetes.length > 0 && (
                            <div className="bg-yellow-50 rounded-lg p-3 border-2 border-yellow-200">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-xl">💡</span>
                                <h4 className="font-bold text-yellow-800">Macetes:</h4>
                              </div>
                              <ul className="space-y-1">
                                {sub.macetes.map((macete, idx) => (
                                  <li key={idx} className="text-sm text-yellow-900 font-medium">
                                    • {macete}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Exemplos */}
                          {sub.exemplos && sub.exemplos.length > 0 && (
                            <div className="bg-blue-50 rounded-lg p-3 border-2 border-blue-200">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-xl">📝</span>
                                <h4 className="font-bold text-blue-800">Exemplos:</h4>
                              </div>
                              <ul className="space-y-1">
                                {sub.exemplos.map((exemplo, idx) => (
                                  <li key={idx} className="text-sm text-blue-900 font-mono">
                                    → {exemplo}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border-2 border-green-200">
          <div className="flex items-start gap-4">
            <div className="text-4xl">🎯</div>
            <div>
              <h3 className="font-bold text-slate-800 mb-2">Dica de Estudo:</h3>
              <p className="text-sm text-slate-700 mb-3">
                Use este mapa como guia de revisão! Foque nos <strong>macetes</strong> para memorizar rápido e sempre volte aos <strong>exemplos</strong> quando tiver dúvida.
              </p>
              <div className="bg-white rounded-lg p-3 border-2 border-blue-200">
                <p className="text-sm text-blue-900 font-semibold">
                  💪 Próximos mapas: Matemática, História, Direito Constitucional...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
