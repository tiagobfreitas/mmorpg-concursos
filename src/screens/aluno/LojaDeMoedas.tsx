import { useState } from 'react';
import { ChevronLeft, ShoppingCart, Coins, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import CoinDisplay from '../../components/CoinDisplay';
import { avatarItems, getCategoryItems, getRarityColor, getRarityLabel } from '../../data/avatarItems';
import { motion } from 'motion/react';
import { useModo } from '../../context/ModoContext';

export default function LojaDeMoedas({ navigate }: any) {
  const { user, spendCoins } = useApp();
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [purchasedItems, setPurchasedItems] = useState<string[]>([]);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const categories = [
    { id: 'all', label: 'Todos', emoji: '🛍️' },
    { id: 'hair', label: 'Cabelos', emoji: '💇' },
    { id: 'eyes', label: 'Olhos', emoji: '👁️' },
    { id: 'clothes', label: 'Roupas', emoji: '👕' },
    { id: 'accessories', label: 'Acessórios', emoji: '👓' },
    { id: 'pose', label: 'Poses', emoji: '🤸' },
    { id: 'special', label: 'Especiais', emoji: '✨' }
  ];

  // Filtrar itens pagos (não gratuitos)
  const paidItems = avatarItems.filter(item => item.price > 0);
  const filteredItems = selectedCategory === 'all' 
    ? paidItems 
    : paidItems.filter(item => item.category === selectedCategory);

  const handlePurchaseClick = (item: any) => {
    if (item.unlocked || purchasedItems.includes(item.id)) {
      alert('✅ Você já possui este item!');
      return;
    }

    setSelectedItem(item);
    setShowPurchaseModal(true);
  };

  const confirmPurchase = () => {
    if (!selectedItem) return;

    if (spendCoins(selectedItem.price)) {
      setPurchasedItems([...purchasedItems, selectedItem.id]);
      setShowPurchaseModal(false);
      
      // Animação de sucesso
      setTimeout(() => {
        alert(`🎉 ${selectedItem.name} comprado com sucesso!\n\nAgora você pode equipá-lo no seu avatar!`);
      }, 100);
    } else {
      setShowPurchaseModal(false);
      alert('❌ Moedas insuficientes!\n\nResponda mais questões para ganhar moedas! 💰');
    }
  };

  const isOwned = (item: any) => {
    return item.unlocked || purchasedItems.includes(item.id);
  };

  const ownedCount = paidItems.filter(item => isOwned(item)).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-4 md:px-6 pt-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button onClick={voltarParaHome} className="text-white hover:opacity-80">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <CoinDisplay amount={user.coins} size="lg" />
          </div>

          <div className="text-center text-white">
            <div className="text-5xl mb-3">🛍️</div>
            <h1 className="text-white mb-2">Loja de Roupas</h1>
            <p className="text-white/90">Compre itens exclusivos com suas moedas!</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-6 -mt-4 max-w-6xl mx-auto space-y-6">
        {/* Info Banner */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-4">
            <div className="text-4xl">💰</div>
            <div className="flex-1">
              <h3 className="text-white mb-1">Como funciona?</h3>
              <p className="text-white/90 text-sm">
                Responda questões corretamente para ganhar moedas e compre roupas exclusivas! 
                Cada acerto = <strong>+10 moedas</strong> 🎯
              </p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl border-2 transition-all ${
                  selectedCategory === cat.id
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-border hover:border-orange-300'
                }`}
              >
                <span className="mr-2">{cat.emoji}</span>
                <span className="text-sm font-semibold">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, index) => {
            const owned = isOwned(item);
            const rarityColor = getRarityColor(item.rarity);
            const rarityLabel = getRarityLabel(item.rarity);
            const canAfford = user.coins >= item.price;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition-all ${
                  owned ? 'border-green-400' : canAfford ? 'border-border hover:border-orange-400' : 'border-red-200'
                }`}
              >
                {/* Image/Emoji */}
                <div className={`h-32 bg-gradient-to-br ${rarityColor} flex items-center justify-center relative ${
                  !owned && !canAfford && 'opacity-60'
                }`}>
                  <div className="text-6xl">{item.emoji}</div>
                  
                  {/* Rarity Badge */}
                  <div className="absolute top-2 right-2">
                    <Badge className={`bg-gradient-to-r ${rarityColor} text-white border-none text-xs`}>
                      {rarityLabel}
                    </Badge>
                  </div>

                  {/* Status Badge */}
                  {owned && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-green-500 text-white border-none">
                        ✓ Comprado
                      </Badge>
                    </div>
                  )}

                  {/* Sparkle Effect for Legendary */}
                  {item.rarity === 'lendario' && !owned && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-yellow-400/20"
                    />
                  )}
                </div>

                {/* Info */}
                <div className="p-3">
                  <h4 className="text-sm mb-1 truncate">{item.name}</h4>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Price/Button */}
                  {owned ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full border-green-500 text-green-600"
                      onClick={() => navigate('personalizar-avatar')}
                    >
                      ✓ Equipar
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handlePurchaseClick(item)}
                      size="sm"
                      disabled={!canAfford}
                      className={`w-full ${
                        canAfford 
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:opacity-90' 
                          : 'bg-gray-300 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? (
                        <>
                          <Coins className="w-3 h-3 mr-1" />
                          {item.price} moedas
                        </>
                      ) : (
                        <>
                          🔒 {item.price} moedas
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="mb-4">Minha Coleção</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-semibold text-green-600">
                {ownedCount}
              </p>
              <p className="text-xs text-muted-foreground">Itens Comprados</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-orange-600">
                {user.coins}
              </p>
              <p className="text-xs text-muted-foreground">Moedas Disponíveis</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-purple-600">
                {paidItems.filter(i => user.coins >= i.price && !isOwned(i)).length}
              </p>
              <p className="text-xs text-muted-foreground">Pode Comprar</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-blue-600">
                {Math.round((ownedCount / paidItems.length) * 100)}%
              </p>
              <p className="text-xs text-muted-foreground">Completado</p>
            </div>
          </div>
        </div>

        {/* Como ganhar moedas */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-2xl p-6">
          <h3 className="mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-green-600" />
            Como Ganhar Moedas
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-semibold">
                +10
              </div>
              <p>Acertar uma questão</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-semibold">
                +50
              </div>
              <p>Completar uma matéria (todas as questões)</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs font-semibold">
                +100
              </div>
              <p>Sequência de 10 acertos seguidos</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => navigate('personalizar-avatar')}
            size="lg"
            variant="outline"
            className="border-2"
          >
            🥷 Meu Avatar
          </Button>
          <Button
            onClick={() => navigate('loja')}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-pink-600"
          >
            🏆 Itens por Acertos
          </Button>
        </div>
      </div>

      {/* Purchase Modal */}
      {showPurchaseModal && selectedItem && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl"
          >
            <div className="text-center">
              <div className="text-8xl mb-4">{selectedItem.emoji}</div>
              <h2 className="mb-2">{selectedItem.name}</h2>
              <p className="text-muted-foreground mb-6">
                {selectedItem.description}
              </p>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-4 mb-6">
                <p className="text-sm text-muted-foreground mb-2">Preço:</p>
                <div className="flex items-center justify-center gap-2">
                  <Coins className="w-6 h-6 text-orange-500" />
                  <span className="text-3xl font-semibold">{selectedItem.price}</span>
                  <span className="text-xl">moedas</span>
                </div>
                <div className="mt-3 text-sm">
                  <p className="text-muted-foreground">
                    Você tem: <strong>{user.coins} moedas</strong>
                  </p>
                  <p className="text-muted-foreground">
                    Restará: <strong>{user.coins - selectedItem.price} moedas</strong>
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setShowPurchaseModal(false)}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={confirmPurchase}
                  className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500"
                  size="lg"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Comprar
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-40">
        <div className="flex items-center justify-around py-3 px-6 max-w-md mx-auto">
          <button
            onClick={voltarParaHome}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-navy transition-colors"
          >
            <div className="text-2xl">🏠</div>
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => navigate('conquistas')}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-navy transition-colors"
          >
            <div className="text-2xl">🏆</div>
            <span className="text-xs">Conquistas</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-orange-600">
            <div className="text-2xl">🛍️</div>
            <span className="text-xs">Loja</span>
          </button>
          <button
            onClick={() => navigate('perfil')}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-navy transition-colors"
          >
            <div className="text-2xl">👤</div>
            <span className="text-xs">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
}
