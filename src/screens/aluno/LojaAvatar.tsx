import { useState } from 'react';
import { ChevronLeft, Lock, ShoppingCart, Trophy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import CoinDisplay from '../../components/CoinDisplay';
import { avatarItems, getCategoryItems, getRarityColor, getRarityLabel } from '../../data/avatarItems';
import { isItemUnlocked, getItemRequirement, getUnlockProgress } from '../../data/avatarUnlockSystem';
import { motion } from 'motion/react';
import { useModo } from '../../context/ModoContext';

export default function LojaAvatar({ navigate }: any) {
  const { user } = useApp();
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todos', emoji: '🛍️' },
    { id: 'hair', label: 'Cabelos', emoji: '💇' },
    { id: 'eyes', label: 'Olhos', emoji: '👁️' },
    { id: 'clothes', label: 'Roupas', emoji: '👕' },
    { id: 'accessories', label: 'Acessórios', emoji: '👓' },
    { id: 'pose', label: 'Poses', emoji: '🤸' },
    { id: 'special', label: 'Especiais', emoji: '✨' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? avatarItems 
    : getCategoryItems(selectedCategory);

  const isOwned = (itemId: string) => {
    return isItemUnlocked(itemId, user.correctAnswers, user.role);
  };

  const unlockedCount = avatarItems.filter(item => isOwned(item.id)).length;
  const progress = getUnlockProgress(user.correctAnswers);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 md:px-6 pt-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button onClick={voltarParaHome} className="text-white hover:opacity-80">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-white flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                <span className="font-semibold">{user.correctAnswers} acertos</span>
              </div>
            </div>
          </div>

          <div className="text-center text-white">
            <div className="text-5xl mb-3">🛍️</div>
            <h1 className="mb-2">Coleção de Avatar</h1>
            <p className="text-white/90">
              {user.role === 'professor' || user.role === 'admin' 
                ? '✨ Você tem acesso a todos os itens!' 
                : 'Desbloqueie itens com acertos!'}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-6 -mt-4 max-w-6xl mx-auto space-y-6">
        {/* Progresso de Desbloqueio - Apenas para Alunos */}
        {user.role === 'aluno' && progress.next && (
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 shadow-lg text-white">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-white mb-1">Próximo Desbloqueio</h3>
                <p className="text-white/90 text-sm">{progress.next.rewards}</p>
              </div>
              <div className="text-3xl">🎯</div>
            </div>
            <div className="mb-2">
              <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full transition-all duration-500"
                  style={{ width: `${(user.correctAnswers / progress.next.acertos) * 100}%` }}
                />
              </div>
            </div>
            <p className="text-sm text-white/90">
              {user.correctAnswers} / {progress.next.acertos} acertos
            </p>
          </div>
        )}

        {/* Categories */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl border-2 transition-all ${
                  selectedCategory === cat.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-border hover:border-purple-300'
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
            const owned = isOwned(item.id);
            const requirement = getItemRequirement(item.id);
            const rarityColor = getRarityColor(item.rarity);
            const rarityLabel = getRarityLabel(item.rarity);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition-all ${
                  owned ? 'border-green-400' : 'border-border'
                }`}
              >
                {/* Image/Emoji */}
                <div className={`h-32 bg-gradient-to-br ${rarityColor} flex items-center justify-center relative ${
                  !owned && 'grayscale opacity-60'
                }`}>
                  <div className="text-6xl">{item.emoji}</div>
                  
                  {/* Rarity Badge */}
                  <div className="absolute top-2 right-2">
                    <Badge className={`bg-gradient-to-r ${rarityColor} text-white border-none text-xs`}>
                      {rarityLabel}
                    </Badge>
                  </div>

                  {/* Status Badge */}
                  {owned ? (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-green-500 text-white border-none">
                        ✓ Desbloqueado
                      </Badge>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                      <Lock className="w-8 h-8 text-white" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3">
                  <h4 className="text-sm mb-1 truncate">{item.name}</h4>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Requirement/Status */}
                  {owned ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full border-green-500 text-green-600"
                      onClick={() => navigate('personalizar-avatar')}
                    >
                      ✓ Equipar
                    </Button>
                  ) : requirement ? (
                    <div className="bg-gray-100 rounded-lg p-2 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Requer:</p>
                      <div className="flex items-center justify-center gap-1">
                        <Trophy className="w-3 h-3 text-orange-500" />
                        <span className="text-xs font-semibold">{requirement.message}</span>
                      </div>
                    </div>
                  ) : (
                    <Badge variant="secondary" className="w-full justify-center">
                      Gratuito
                    </Badge>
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
              <p className="text-2xl font-semibold text-purple-600">
                {unlockedCount}
              </p>
              <p className="text-xs text-muted-foreground">Itens Desbloqueados</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-blue-600">
                {avatarItems.length - unlockedCount}
              </p>
              <p className="text-xs text-muted-foreground">Itens Bloqueados</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-orange-600">
                {avatarItems.filter(i => i.rarity === 'lendario' && isOwned(i.id)).length}
              </p>
              <p className="text-xs text-muted-foreground">Lendários</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-green-600">
                {Math.round((unlockedCount / avatarItems.length) * 100)}%
              </p>
              <p className="text-xs text-muted-foreground">Completado</p>
            </div>
          </div>
        </div>

        {/* Info Box */}
        {user.role === 'aluno' && (
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-purple-200 rounded-2xl p-4 md:p-6 text-center">
            <p className="text-sm md:text-base">
              💡 <strong>Dica:</strong> Responda questões corretamente para desbloquear novos itens! Cada acerto te aproxima de trajes mais raros! 🥷✨
            </p>
          </div>
        )}

        {/* CTA */}
        <Button
          onClick={() => navigate('personalizar-avatar')}
          size="lg"
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
        >
          ✨ Personalizar Meu Avatar
        </Button>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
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
          <button className="flex flex-col items-center gap-1 text-purple-600">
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