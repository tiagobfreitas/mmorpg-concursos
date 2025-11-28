/**
 * 🆘 SISTEMA DE AJUDA INTERATIVO
 * 
 * Botão (?) que ativa modo tutorial
 * Clique em qualquer elemento para ver explicação
 */

import { useState, useEffect } from 'react';
import { HelpCircle, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExplicacaoItem {
  id: string;
  titulo: string;
  descricao: string;
  dicas?: string[];
  emoji: string;
}

// Base de conhecimento completa
const explicacoes: Record<string, ExplicacaoItem> = {
  // HOME
  'btn-grade': {
    id: 'btn-grade',
    titulo: '📚 Grade de Estudos',
    descricao: 'Aqui você acessa todas as matérias disponíveis para estudar. Escolha uma matéria e comece a responder questões!',
    dicas: [
      '✅ Cada matéria tem níveis de dificuldade',
      '✅ Ganhe XP e moedas respondendo questões',
      '✅ Desbloqueie conquistas ao dominar temas'
    ],
    emoji: '📚'
  },
  'btn-loja': {
    id: 'btn-loja',
    titulo: '🛍️ Loja de Avatar',
    descricao: 'Customize seu personagem! Use moedas para comprar roupas, acessórios e itens especiais.',
    dicas: [
      '💰 Ganhe moedas respondendo questões',
      '🎨 Milhares de combinações possíveis',
      '⭐ Itens raros desbloqueados por conquistas'
    ],
    emoji: '🛍️'
  },
  'btn-ranking': {
    id: 'btn-ranking',
    titulo: '🏆 Ranking & Conquistas',
    descricao: 'Veja sua posição entre os alunos e todas as suas conquistas. Compete com outros ninjas!',
    dicas: [
      '📊 Ranking atualizado em tempo real',
      '🏅 Conquistas por marcos alcançados',
      '👑 Seja o melhor da sua turma'
    ],
    emoji: '🏆'
  },
  'btn-hub': {
    id: 'btn-hub',
    titulo: '🎯 Hub de Estudos',
    descricao: 'Central de aprendizado com videoaulas, mapas mentais, flashcards e muito mais!',
    dicas: [
      '🎥 Videoaulas de professores',
      '🗺️ Mapas mentais organizados',
      '📇 Flashcards para memorização'
    ],
    emoji: '🎯'
  },
  'btn-mapa': {
    id: 'btn-mapa',
    titulo: '🗺️ Mapa Metaverso',
    descricao: 'Explore a cidade virtual! Visite locais, conheça outros alunos e participe de eventos.',
    dicas: [
      '🏛️ Visite prédios educacionais',
      '👥 Interaja com outros alunos',
      '🎮 Missões e eventos especiais'
    ],
    emoji: '🗺️'
  },
  'perfil': {
    id: 'perfil',
    titulo: '👤 Seu Perfil',
    descricao: 'Suas informações, estatísticas e progresso geral. Acompanhe sua evolução!',
    dicas: [
      '📈 Veja seu progresso em cada matéria',
      '⚡ XP total e nível atual',
      '💰 Moedas disponíveis'
    ],
    emoji: '👤'
  },

  // GRADE DE ESTUDOS
  'materia-card': {
    id: 'materia-card',
    titulo: '📖 Card de Matéria',
    descricao: 'Clique para acessar essa matéria. Cada matéria tem questões de diferentes níveis.',
    dicas: [
      '🎯 Escolha o nível de dificuldade',
      '📊 Veja seu progresso na matéria',
      '🏆 Complete todas para ganhar bônus'
    ],
    emoji: '📖'
  },

  // QUESTÕES
  'questao': {
    id: 'questao',
    titulo: '❓ Questão',
    descricao: 'Leia com atenção e escolha a alternativa correta. Você ganha XP e moedas por acertos!',
    dicas: [
      '✅ Acertou: +XP +Moedas +Progresso',
      '❌ Errou: Veja a explicação e aprenda',
      '📚 Lousa do professor disponível'
    ],
    emoji: '❓'
  },
  'alternativas': {
    id: 'alternativas',
    titulo: '🔤 Alternativas',
    descricao: 'Clique na alternativa que você acha correta. Pense bem antes de responder!',
    dicas: [
      '🤔 Leia todas as opções',
      '⏱️ Sem limite de tempo',
      '✨ Primeira tentativa vale mais XP'
    ],
    emoji: '🔤'
  },
  'lousa': {
    id: 'lousa',
    titulo: '🎓 Lousa Explicativa',
    descricao: 'O professor explica o tema! Assista a aula animada antes de responder.',
    dicas: [
      '👨‍🏫 Explicação didática',
      '🎬 Animação interativa',
      '📝 Aprenda o conceito'
    ],
    emoji: '🎓'
  },

  // LOJA
  'item-avatar': {
    id: 'item-avatar',
    titulo: '👕 Item de Avatar',
    descricao: 'Clique para comprar e equipar no seu personagem. Customize do seu jeito!',
    dicas: [
      '💰 Preço em moedas',
      '🎨 Equipe imediatamente',
      '🔓 Alguns itens precisam de conquistas'
    ],
    emoji: '👕'
  },
  'preview-avatar': {
    id: 'preview-avatar',
    titulo: '👤 Preview do Avatar',
    descricao: 'Veja como ficará seu personagem com o item equipado.',
    dicas: [
      '👀 Visualização em tempo real',
      '🔄 Combine diferentes itens',
      '✨ Crie seu estilo único'
    ],
    emoji: '👤'
  },

  // RANKING
  'ranking-list': {
    id: 'ranking-list',
    titulo: '📊 Lista de Ranking',
    descricao: 'Veja os melhores alunos da plataforma. Estude mais para subir!',
    dicas: [
      '🥇 Top 3 tem destaque especial',
      '📈 Atualizado em tempo real',
      '💪 Quanto mais XP, melhor posição'
    ],
    emoji: '📊'
  },
  'conquistas': {
    id: 'conquistas',
    titulo: '🏅 Conquistas',
    descricao: 'Medalhas e troféus que você ganhou. Desbloqueie todas!',
    dicas: [
      '✅ Verde = Conquistado',
      '⚪ Cinza = Bloqueado',
      '🎯 Veja requisitos para desbloquear'
    ],
    emoji: '🏅'
  },

  // HUB DE ESTUDOS
  'videoaulas': {
    id: 'videoaulas',
    titulo: '🎥 Videoaulas',
    descricao: 'Assista aulas gravadas pelos professores. Aprenda no seu ritmo!',
    dicas: [
      '▶️ Play/Pause/Velocidade',
      '📝 Faça anotações',
      '🔖 Marque favoritos'
    ],
    emoji: '🎥'
  },
  'mapas-mentais': {
    id: 'mapas-mentais',
    titulo: '🗺️ Mapas Mentais',
    descricao: 'Visualize conceitos organizados em diagramas. Perfeito para revisar!',
    dicas: [
      '🧠 Conexões visuais',
      '📥 Baixe em PDF',
      '🎨 Cores por tema'
    ],
    emoji: '🗺️'
  },
  'flashcards': {
    id: 'flashcards',
    titulo: '📇 Flashcards',
    descricao: 'Estude com cartões de memorização. Método comprovado!',
    dicas: [
      '🔄 Frente: Pergunta | Verso: Resposta',
      '✅ Marque os que sabe',
      '🔁 Repetição espaçada'
    ],
    emoji: '📇'
  },

  // MAPA METAVERSO
  'metaverso': {
    id: 'metaverso',
    titulo: '🏛️ Cidade Virtual',
    descricao: 'Explore a cidade educacional! Cada prédio tem uma função especial.',
    dicas: [
      '🚶 WASD ou Setas para andar',
      '🖱️ Clique para interagir',
      '👥 Veja outros alunos online'
    ],
    emoji: '🏛️'
  },
  'predio-historia': {
    id: 'predio-historia',
    titulo: '⛵ Porto da História',
    descricao: 'Museu interativo com missões sobre História do Brasil. Viva a história!',
    dicas: [
      '🎭 Vista a camisa de personagens históricos',
      '📜 21 missões cronológicas',
      '🏆 Ganhe XP completando'
    ],
    emoji: '⛵'
  },
  'predio-portugues': {
    id: 'predio-portugues',
    titulo: '🦜 Amazônia da Alfabetização',
    descricao: 'Floresta de português com 26 animais representando cada letra!',
    dicas: [
      '🔤 A-Z com animais',
      '🦜 Interaja com cada animal',
      '📚 Aprenda gramática de forma lúdica'
    ],
    emoji: '🦜'
  },
  'predio-matematica': {
    id: 'predio-matematica',
    titulo: '🔢 Academia de Cálculos',
    descricao: 'Ginásio matemático com desafios e jogos numéricos!',
    dicas: [
      '➕➖✖️➗ Operações básicas',
      '📐 Geometria interativa',
      '🎮 Mini-games matemáticos'
    ],
    emoji: '🔢'
  },

  // NAVEGAÇÃO
  'btn-voltar': {
    id: 'btn-voltar',
    titulo: '⬅️ Voltar',
    descricao: 'Retorna para a tela anterior. Sempre disponível!',
    dicas: [
      '⬅️ Navegação fácil',
      '🔙 Sem perder progresso',
      '⌨️ Também funciona com ESC'
    ],
    emoji: '⬅️'
  },
  'btn-config': {
    id: 'btn-config',
    titulo: '⚙️ Configurações',
    descricao: 'Ajustes de som, notificações e preferências.',
    dicas: [
      '🔊 Volume de sons',
      '🔔 Notificações',
      '🎨 Tema e aparência'
    ],
    emoji: '⚙️'
  },

  // SOCIAL
  'amigos': {
    id: 'amigos',
    titulo: '👥 Sistema Social',
    descricao: 'Veja amigos online, envie mensagens e forme grupos de estudo!',
    dicas: [
      '💬 Chat em tempo real',
      '📚 Grupos de estudo',
      '🏆 Compare progresso'
    ],
    emoji: '👥'
  },

  // TRANSPORTE
  'transporte': {
    id: 'transporte',
    titulo: '🚇 Sistema de Transporte',
    descricao: 'Teleporte rápido entre locais! Economize tempo.',
    dicas: [
      '⚡ Viagem instantânea',
      '🗺️ Desbloqueie novos locais',
      '💰 Custa moedas'
    ],
    emoji: '🚇'
  }
};

interface SistemaAjudaProps {
  telaAtual?: string;
}

export default function SistemaAjuda({ telaAtual = 'home' }: SistemaAjudaProps) {
  const [modoAjuda, setModoAjuda] = useState(false);
  const [explicacaoAtual, setExplicacaoAtual] = useState<ExplicacaoItem | null>(null);
  const [highlightAtivo, setHighlightAtivo] = useState(false);

  useEffect(() => {
    if (!modoAjuda) {
      setExplicacaoAtual(null);
      setHighlightAtivo(false);
      return;
    }

    // Quando modo ajuda ativado, adicionar listeners
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Verificar se clicou em elemento com data-help
      const helpElement = target.closest('[data-help]');
      if (helpElement) {
        e.preventDefault();
        e.stopPropagation();
        
        const helpId = helpElement.getAttribute('data-help');
        if (helpId && explicacoes[helpId]) {
          setExplicacaoAtual(explicacoes[helpId]);
          setHighlightAtivo(true);
        }
      }
    };

    // Adicionar estilo de cursor de ajuda
    document.body.style.cursor = 'help';
    document.addEventListener('click', handleClick, true);

    return () => {
      document.body.style.cursor = '';
      document.removeEventListener('click', handleClick, true);
    };
  }, [modoAjuda]);

  const toggleModoAjuda = () => {
    setModoAjuda(!modoAjuda);
    if (modoAjuda) {
      setExplicacaoAtual(null);
      setHighlightAtivo(false);
    }
  };

  return (
    <>
      {/* Botão de Ajuda - Canto Superior Esquerdo */}
      <motion.button
        onClick={toggleModoAjuda}
        className={`fixed top-4 left-4 z-[9999] w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all ${
          modoAjuda
            ? 'bg-yellow-500 text-white scale-110'
            : 'bg-white text-navy hover:bg-yellow-50'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title={modoAjuda ? 'Fechar modo ajuda' : 'Ativar modo ajuda'}
      >
        {modoAjuda ? (
          <X className="w-7 h-7" />
        ) : (
          <HelpCircle className="w-7 h-7" />
        )}
      </motion.button>

      {/* Overlay quando modo ajuda ativo */}
      <AnimatePresence>
        {modoAjuda && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy/20 backdrop-blur-sm z-[9998] pointer-events-none"
          >
            {/* Instrução flutuante */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="absolute top-20 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 pointer-events-auto"
            >
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="font-semibold">
                Clique em qualquer elemento para ver a explicação!
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Explicação */}
      <AnimatePresence>
        {explicacaoAtual && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[10000] flex items-center justify-center p-4"
            onClick={() => setExplicacaoAtual(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-6xl">{explicacaoAtual.emoji}</div>
                  <button
                    onClick={() => setExplicacaoAtual(null)}
                    className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <h2 className="text-2xl font-bold">{explicacaoAtual.titulo}</h2>
              </div>

              {/* Conteúdo */}
              <div className="p-6 space-y-4">
                <p className="text-lg text-gray-700">
                  {explicacaoAtual.descricao}
                </p>

                {explicacaoAtual.dicas && explicacaoAtual.dicas.length > 0 && (
                  <div className="bg-blue-50 rounded-xl p-4 space-y-2">
                    <h3 className="font-bold text-navy mb-3 flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Dicas:
                    </h3>
                    {explicacaoAtual.dicas.map((dica, idx) => (
                      <p key={idx} className="text-sm text-gray-700 pl-4">
                        {dica}
                      </p>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => setExplicacaoAtual(null)}
                  className="w-full bg-navy hover:bg-navy/90 text-white py-3 rounded-xl transition-colors font-semibold"
                >
                  Entendi! 👍
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Hook para adicionar atributo data-help facilmente
export function useHelp(helpId: string) {
  return {
    'data-help': helpId
  };
}
