export interface AvatarItem {
  id: string;
  name: string;
  category: 'skin' | 'hair' | 'eyes' | 'clothes' | 'accessories' | 'pose' | 'special';
  price: number;
  rarity: 'comum' | 'raro' | 'epico' | 'lendario';
  emoji: string;
  unlocked?: boolean;
  description: string;
}

export const avatarItems: AvatarItem[] = [
  // PELE
  { id: 'skin-light', name: 'Pele Clara', category: 'skin', price: 0, rarity: 'comum', emoji: '🤍', unlocked: true, description: 'Tom de pele claro' },
  { id: 'skin-medium', name: 'Pele Média', category: 'skin', price: 0, rarity: 'comum', emoji: '🤎', unlocked: true, description: 'Tom de pele médio' },
  { id: 'skin-dark', name: 'Pele Escura', category: 'skin', price: 0, rarity: 'comum', emoji: '🖤', unlocked: true, description: 'Tom de pele escuro' },

  // CABELOS
  { id: 'hair-short-black', name: 'Cabelo Curto Preto', category: 'hair', price: 0, rarity: 'comum', emoji: '🖤', unlocked: true, description: 'Cabelo curto e preto' },
  { id: 'hair-short-brown', name: 'Cabelo Curto Castanho', category: 'hair', price: 50, rarity: 'comum', emoji: '🤎', unlocked: false, description: 'Cabelo curto e castanho' },
  { id: 'hair-short-blonde', name: 'Cabelo Curto Loiro', category: 'hair', price: 80, rarity: 'raro', emoji: '💛', unlocked: false, description: 'Cabelo curto e loiro' },
  { id: 'hair-long-black', name: 'Cabelo Longo Preto', category: 'hair', price: 100, rarity: 'raro', emoji: '🖤', unlocked: false, description: 'Cabelo longo e preto' },
  { id: 'hair-long-red', name: 'Cabelo Longo Vermelho', category: 'hair', price: 150, rarity: 'epico', emoji: '❤️', unlocked: false, description: 'Cabelo longo e vermelho' },
  { id: 'hair-spiky-blue', name: 'Cabelo Espetado Azul', category: 'hair', price: 200, rarity: 'epico', emoji: '💙', unlocked: false, description: 'Estilo anime com cabelo azul' },
  { id: 'hair-mohawk', name: 'Moicano', category: 'hair', price: 180, rarity: 'epico', emoji: '🔥', unlocked: false, description: 'Estilo moicano radical' },
  { id: 'hair-bald', name: 'Careca', category: 'hair', price: 50, rarity: 'comum', emoji: '✨', unlocked: false, description: 'Sem cabelo' },
  { id: 'hair-afro', name: 'Black Power', category: 'hair', price: 120, rarity: 'raro', emoji: '☁️', unlocked: false, description: 'Cabelo estilo black power' },
  { id: 'hair-ponytail', name: 'Rabo de Cavalo', category: 'hair', price: 90, rarity: 'raro', emoji: '🎀', unlocked: false, description: 'Cabelo preso em rabo de cavalo' },

  // OLHOS
  { id: 'eyes-normal', name: 'Olhos Normais', category: 'eyes', price: 0, rarity: 'comum', emoji: '👀', unlocked: true, description: 'Olhos padrão' },
  { id: 'eyes-blue', name: 'Olhos Azuis', category: 'eyes', price: 60, rarity: 'raro', emoji: '💙', unlocked: false, description: 'Olhos azuis brilhantes' },
  { id: 'eyes-green', name: 'Olhos Verdes', category: 'eyes', price: 60, rarity: 'raro', emoji: '💚', unlocked: false, description: 'Olhos verdes intensos' },
  { id: 'eyes-red', name: 'Olhos Vermelhos', category: 'eyes', price: 150, rarity: 'epico', emoji: '❤️', unlocked: false, description: 'Olhos vermelhos místicos' },
  { id: 'eyes-ninja', name: 'Olhos de Ninja', category: 'eyes', price: 200, rarity: 'lendario', emoji: '🥷', unlocked: false, description: 'Olhos com poder ninja' },

  // ROUPAS BÁSICAS
  { id: 'clothes-basic', name: 'Camiseta Básica', category: 'clothes', price: 0, rarity: 'comum', emoji: '👕', unlocked: true, description: 'Camiseta simples' },
  { id: 'clothes-polo', name: 'Camisa Polo', category: 'clothes', price: 80, rarity: 'comum', emoji: '👔', unlocked: false, description: 'Camisa polo elegante' },
  { id: 'clothes-hoodie-black', name: 'Moletom Preto', category: 'clothes', price: 120, rarity: 'raro', emoji: '🖤', unlocked: false, description: 'Moletom com capuz preto' },
  { id: 'clothes-hoodie-blue', name: 'Moletom Azul', category: 'clothes', price: 120, rarity: 'raro', emoji: '💙', unlocked: false, description: 'Moletom com capuz azul' },
  { id: 'clothes-hoodie-red', name: 'Moletom Vermelho', category: 'clothes', price: 120, rarity: 'raro', emoji: '❤️', unlocked: false, description: 'Moletom com capuz vermelho' },

  // UNIFORMES DE CONCURSOS
  { id: 'clothes-pmerj', name: 'Uniforme PM-ERJ', category: 'clothes', price: 300, rarity: 'epico', emoji: '👮', unlocked: false, description: 'Uniforme da Polícia Militar RJ' },
  { id: 'clothes-cbmerj', name: 'Uniforme CBM-ERJ', category: 'clothes', price: 300, rarity: 'epico', emoji: '🚒', unlocked: false, description: 'Uniforme do Corpo de Bombeiros RJ' },
  { id: 'clothes-inss', name: 'Uniforme INSS', category: 'clothes', price: 300, rarity: 'epico', emoji: '📋', unlocked: false, description: 'Traje social do INSS' },

  // ROUPAS NINJA
  { id: 'clothes-ninja-basic', name: 'Traje Ninja Básico', category: 'clothes', price: 200, rarity: 'raro', emoji: '🥷', unlocked: false, description: 'Traje ninja iniciante' },
  { id: 'clothes-ninja-black', name: 'Ninja das Sombras', category: 'clothes', price: 400, rarity: 'epico', emoji: '🖤', unlocked: false, description: 'Traje ninja preto completo' },
  { id: 'clothes-ninja-red', name: 'Ninja de Fogo', category: 'clothes', price: 500, rarity: 'lendario', emoji: '🔥', unlocked: false, description: 'Traje ninja vermelho lendário' },
  { id: 'clothes-ninja-ice', name: 'Ninja de Gelo', category: 'clothes', price: 500, rarity: 'lendario', emoji: '❄️', unlocked: false, description: 'Traje ninja azul gelo' },
  { id: 'clothes-ninja-lightning', name: 'Ninja do Relâmpago', category: 'clothes', price: 600, rarity: 'lendario', emoji: '⚡', unlocked: false, description: 'Traje ninja elétrico dourado' },

  // ROUPAS ESPECIAIS
  { id: 'clothes-terno', name: 'Terno Social', category: 'clothes', price: 250, rarity: 'epico', emoji: '🤵', unlocked: false, description: 'Terno elegante completo' },
  { id: 'clothes-kimono', name: 'Kimono Tradicional', category: 'clothes', price: 280, rarity: 'epico', emoji: '👘', unlocked: false, description: 'Kimono tradicional japonês' },
  { id: 'clothes-superhero', name: 'Traje de Super-Herói', category: 'clothes', price: 450, rarity: 'lendario', emoji: '🦸', unlocked: false, description: 'Capa de super-herói' },
  { id: 'clothes-samurai', name: 'Armadura de Samurai', category: 'clothes', price: 550, rarity: 'lendario', emoji: '⚔️', unlocked: false, description: 'Armadura de samurai completa' },

  // ACESSÓRIOS
  { id: 'acc-glasses', name: 'Óculos de Grau', category: 'accessories', price: 70, rarity: 'comum', emoji: '👓', unlocked: false, description: 'Óculos simples' },
  { id: 'acc-sunglasses', name: 'Óculos Escuros', category: 'accessories', price: 100, rarity: 'raro', emoji: '🕶️', unlocked: false, description: 'Óculos de sol estilosos' },
  { id: 'acc-headband-red', name: 'Faixa Vermelha', category: 'accessories', price: 90, rarity: 'raro', emoji: '🔴', unlocked: false, description: 'Faixa ninja vermelha' },
  { id: 'acc-headband-blue', name: 'Faixa Azul', category: 'accessories', price: 90, rarity: 'raro', emoji: '🔵', unlocked: false, description: 'Faixa ninja azul' },
  { id: 'acc-headband-black', name: 'Faixa Preta', category: 'accessories', price: 150, rarity: 'epico', emoji: '⚫', unlocked: false, description: 'Faixa preta de mestre' },
  { id: 'acc-cap', name: 'Boné', category: 'accessories', price: 80, rarity: 'comum', emoji: '🧢', unlocked: false, description: 'Boné casual' },
  { id: 'acc-crown', name: 'Coroa', category: 'accessories', price: 300, rarity: 'lendario', emoji: '👑', unlocked: false, description: 'Coroa dourada' },
  { id: 'acc-mask-ninja', name: 'Máscara Ninja', category: 'accessories', price: 120, rarity: 'raro', emoji: '😷', unlocked: false, description: 'Máscara estilo ninja' },
  { id: 'acc-earphones', name: 'Fones de Ouvido', category: 'accessories', price: 110, rarity: 'raro', emoji: '🎧', unlocked: false, description: 'Fones para estudar' },
  { id: 'acc-backpack', name: 'Mochila de Estudos', category: 'accessories', price: 130, rarity: 'raro', emoji: '🎒', unlocked: false, description: 'Mochila cheia de livros' },
  { id: 'acc-medal-gold', name: 'Medalha de Ouro', category: 'accessories', price: 200, rarity: 'epico', emoji: '🥇', unlocked: false, description: 'Medalha de campeão' },
  { id: 'acc-medal-silver', name: 'Medalha de Prata', category: 'accessories', price: 150, rarity: 'raro', emoji: '🥈', unlocked: false, description: 'Medalha de vice' },
  { id: 'acc-watch', name: 'Relógio', category: 'accessories', price: 180, rarity: 'epico', emoji: '⌚', unlocked: false, description: 'Relógio elegante' },

  // POSES
  { id: 'pose-default', name: 'Pose Padrão', category: 'pose', price: 0, rarity: 'comum', emoji: '🧍', unlocked: true, description: 'Pose em pé' },
  { id: 'pose-victory', name: 'Pose de Vitória', category: 'pose', price: 100, rarity: 'raro', emoji: '✌️', unlocked: false, description: 'Comemorando vitória' },
  { id: 'pose-thinking', name: 'Pose Pensativo', category: 'pose', price: 80, rarity: 'comum', emoji: '🤔', unlocked: false, description: 'Pensando profundamente' },
  { id: 'pose-strong', name: 'Pose Forte', category: 'pose', price: 120, rarity: 'raro', emoji: '💪', unlocked: false, description: 'Mostrando força' },
  { id: 'pose-meditation', name: 'Meditação', category: 'pose', price: 150, rarity: 'epico', emoji: '🧘', unlocked: false, description: 'Posição de meditação' },
  { id: 'pose-ninja-attack', name: 'Ataque Ninja', category: 'pose', price: 200, rarity: 'epico', emoji: '🥷', unlocked: false, description: 'Pose de ataque ninja' },
  { id: 'pose-flying-kick', name: 'Chute Voador', category: 'pose', price: 250, rarity: 'lendario', emoji: '🦵', unlocked: false, description: 'Chute voador épico' },
  { id: 'pose-reading', name: 'Lendo Livro', category: 'pose', price: 90, rarity: 'raro', emoji: '📖', unlocked: false, description: 'Estudando com livro' },

  // ITENS ESPECIAIS
  { id: 'special-aura-fire', name: 'Aura de Fogo', category: 'special', price: 400, rarity: 'lendario', emoji: '🔥', unlocked: false, description: 'Aura flamejante ao redor' },
  { id: 'special-aura-lightning', name: 'Aura Elétrica', category: 'special', price: 400, rarity: 'lendario', emoji: '⚡', unlocked: false, description: 'Raios ao redor do corpo' },
  { id: 'special-aura-stars', name: 'Aura de Estrelas', category: 'special', price: 350, rarity: 'epico', emoji: '✨', unlocked: false, description: 'Estrelas brilhantes' },
  { id: 'special-wings', name: 'Asas de Anjo', category: 'special', price: 500, rarity: 'lendario', emoji: '👼', unlocked: false, description: 'Asas angelicais' },
  { id: 'special-wings-dark', name: 'Asas Sombrias', category: 'special', price: 500, rarity: 'lendario', emoji: '🦇', unlocked: false, description: 'Asas de morcego' },
];

export const getCategoryItems = (category: string) => {
  return avatarItems.filter(item => item.category === category);
};

export const getRarityColor = (rarity: string) => {
  const colors = {
    comum: 'from-gray-400 to-gray-500',
    raro: 'from-blue-400 to-blue-600',
    epico: 'from-purple-400 to-purple-600',
    lendario: 'from-yellow-400 to-orange-500'
  };
  return colors[rarity as keyof typeof colors] || colors.comum;
};

export const getRarityLabel = (rarity: string) => {
  const labels = {
    comum: 'Comum',
    raro: 'Raro',
    epico: 'Épico',
    lendario: 'Lendário'
  };
  return labels[rarity as keyof typeof labels] || 'Comum';
};
