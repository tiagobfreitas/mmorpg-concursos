import { useState } from 'react';
import { ChevronLeft, Save, Lock, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { avatarItems, getCategoryItems } from '../../data/avatarItems';
import { isItemUnlocked } from '../../data/avatarUnlockSystem';
import Avatar3DCreator from '../../components/Avatar3DCreator';
import Avatar3DViewer from '../../components/Avatar3DViewer';
import { motion } from 'motion/react';
import { useModo } from '../../context/ModoContext';

export default function PersonalizarAvatar({ navigate }: any) {
  const { user, updateAvatar } = useApp();
  const { getHomeScreen } = useModo();
  
  const [selectedCategory, setSelectedCategory] = useState<string>('skin');
  const [showAvatar3DCreator, setShowAvatar3DCreator] = useState(false);
  const [currentAvatar, setCurrentAvatar] = useState({
    skin: 'skin-light',
    hair: 'hair-short-black',
    eyes: 'eyes-normal',
    clothes: 'clothes-basic',
    accessories: [] as string[],
    pose: 'pose-default',
    special: null as string | null
  });

  const categories = [
    { id: 'skin', label: 'Pele', emoji: '🤍' },
    { id: 'hair', label: 'Cabelo', emoji: '💇' },
    { id: 'eyes', label: 'Olhos', emoji: '👁️' },
    { id: 'clothes', label: 'Roupa', emoji: '👕' },
    { id: 'accessories', label: 'Acessórios', emoji: '👓' },
    { id: 'pose', label: 'Pose', emoji: '🤸' },
    { id: 'special', label: 'Especial', emoji: '✨' }
  ];

  const handleItemSelect = (itemId: string, category: string) => {
    if (category === 'accessories') {
      // Múltiplos acessórios
      setCurrentAvatar(prev => ({
        ...prev,
        accessories: prev.accessories.includes(itemId)
          ? prev.accessories.filter(id => id !== itemId)
          : [...prev.accessories, itemId]
      }));
    } else if (category === 'special') {
      // Special pode ser null ou um item
      setCurrentAvatar(prev => ({
        ...prev,
        special: prev.special === itemId ? null : itemId
      }));
    } else {
      setCurrentAvatar(prev => ({
        ...prev,
        [category]: itemId
      }));
    }
  };

  const handleSave = () => {
    updateAvatar(currentAvatar);
    alert('✅ Avatar salvo com sucesso!');
    navigate(getHomeScreen());
  };

  const categoryItems = getCategoryItems(selectedCategory);
  
  // Filtrar apenas itens desbloqueados
  const ownedItems = categoryItems.filter(item => 
    isItemUnlocked(item.id, user.correctAnswers, user.role)
  );

  // Pegar itens selecionados para preview
  const selectedSkin = avatarItems.find(i => i.id === currentAvatar.skin);
  const selectedHair = avatarItems.find(i => i.id === currentAvatar.hair);
  const selectedEyes = avatarItems.find(i => i.id === currentAvatar.eyes);
  const selectedClothes = avatarItems.find(i => i.id === currentAvatar.clothes);
  const selectedPose = avatarItems.find(i => i.id === currentAvatar.pose);
  const selectedSpecial = currentAvatar.special ? avatarItems.find(i => i.id === currentAvatar.special) : null;
  const selectedAccessories = currentAvatar.accessories
    .map(id => avatarItems.find(i => i.id === id))
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-4 md:px-6 pt-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => navigate('loja')} className="text-white hover:opacity-80">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <Button
              onClick={handleSave}
              size="sm"
              className="bg-white text-indigo-600 hover:bg-white/90"
            >
              <Save className="w-4 h-4 mr-2" />
              Salvar
            </Button>
          </div>

          <div className="text-center text-white">
            <h1 className="mb-2">Personalize seu Avatar</h1>
            <p className="text-white/90">Monte seu ninja perfeito!</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-6 -mt-4 max-w-6xl mx-auto">
        {/* Banner Avatar 3D - DESTAQUE! */}
        <div className="mb-6">
          <button
            onClick={() => setShowAvatar3DCreator(true)}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                {user.avatar3D ? (
                  <Avatar3DViewer 
                    avatarUrl={user.avatar3D}
                    size="sm"
                    autoRotate={true}
                    showControls={false}
                  />
                ) : (
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                )}
                
                <div className="text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-2xl font-bold">
                      {user.avatar3D ? 'Seu Avatar 3D' : 'Crie seu Avatar 3D'}
                    </h3>
                    <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                      NOVO! ✨
                    </span>
                  </div>
                  <p className="text-white/90">
                    {user.avatar3D 
                      ? 'Clique para editar ou criar um novo avatar 3D hiper-realista'
                      : 'Tire uma selfie e crie um avatar 3D que parece com VOCÊ!'
                    }
                  </p>
                </div>
              </div>

              <div className="hidden md:flex flex-col items-center gap-2">
                <div className="text-5xl">{user.avatar3D ? '✏️' : '📸'}</div>
                <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
                  {user.avatar3D ? 'Editar' : 'Criar Agora'} →
                </span>
              </div>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Preview */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-6">
              <h3 className="mb-4 text-center">Preview</h3>
              
              {/* Avatar Display */}
              <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center overflow-hidden mb-6">
                {/* Special Effect Background */}
                {selectedSpecial && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 flex items-center justify-center text-9xl opacity-30"
                  >
                    {selectedSpecial.emoji}
                  </motion.div>
                )}

                {/* Avatar Body */}
                <div className="relative z-10 flex flex-col items-center">
                  {/* Pose & Clothes */}
                  <div className="relative">
                    <div className="text-8xl">{selectedClothes?.emoji}</div>
                    {/* Accessories Overlay */}
                    {selectedAccessories.map((acc, index) => (
                      <div
                        key={index}
                        className="absolute text-4xl"
                        style={{
                          top: index * 10,
                          right: -20 - (index * 10)
                        }}
                      >
                        {acc?.emoji}
                      </div>
                    ))}
                  </div>

                  {/* Head Stack */}
                  <div className="relative -mt-6">
                    <div className="text-6xl">{selectedHair?.emoji}</div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl">
                      {selectedEyes?.emoji}
                    </div>
                  </div>

                  {/* Pose Indicator */}
                  <div className="mt-2 text-4xl">{selectedPose?.emoji}</div>
                </div>
              </div>

              {/* Selected Items Info */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pele:</span>
                  <span className="font-semibold">{selectedSkin?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cabelo:</span>
                  <span className="font-semibold">{selectedHair?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Roupa:</span>
                  <span className="font-semibold">{selectedClothes?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Acessórios:</span>
                  <span className="font-semibold">{currentAvatar.accessories.length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customization Options */}
          <div className="lg:col-span-2 space-y-4">
            {/* Category Tabs */}
            <div className="bg-white rounded-2xl p-4 shadow-lg">
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex-shrink-0 px-4 py-2 rounded-xl border-2 transition-all ${
                      selectedCategory === cat.id
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-border hover:border-indigo-300'
                    }`}
                  >
                    <span className="mr-2">{cat.emoji}</span>
                    <span className="text-sm font-semibold">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Items Grid */}
            <div className="bg-white rounded-2xl p-4 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3>
                  {categories.find(c => c.id === selectedCategory)?.label}
                </h3>
                <span className="text-sm text-muted-foreground">
                  {ownedItems.length} disponíveis
                </span>
              </div>

              {ownedItems.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-3">🔒</div>
                  <p className="text-muted-foreground mb-4">
                    Você ainda não possui itens desta categoria
                  </p>
                  <Button
                    onClick={() => navigate('loja')}
                    variant="outline"
                    size="sm"
                  >
                    Ir para Loja
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  {ownedItems.map((item) => {
                    const isSelected = selectedCategory === 'accessories'
                      ? currentAvatar.accessories.includes(item.id)
                      : selectedCategory === 'special'
                      ? currentAvatar.special === item.id
                      : (currentAvatar as any)[selectedCategory] === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleItemSelect(item.id, selectedCategory)}
                        className={`aspect-square rounded-xl border-2 transition-all flex flex-col items-center justify-center p-3 ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-50 shadow-lg scale-105'
                            : 'border-border hover:border-indigo-300'
                        }`}
                      >
                        <div className="text-4xl mb-2">{item.emoji}</div>
                        <p className="text-xs text-center line-clamp-2">{item.name}</p>
                        {isSelected && (
                          <div className="mt-1">
                            <span className="text-xs text-indigo-600 font-semibold">✓</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-indigo-200 rounded-2xl p-4">
              <p className="text-sm text-center">
                💡 <strong>Dica:</strong> {
                  selectedCategory === 'accessories' 
                    ? 'Você pode selecionar múltiplos acessórios!' 
                    : 'Clique nos itens para equipá-los!'
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Avatar 3D Creator */}
      {showAvatar3DCreator && (
        <Avatar3DCreator
          onClose={() => setShowAvatar3DCreator(false)}
          onAvatarCreated={(url) => {
            console.log('Avatar 3D criado:', url);
            setShowAvatar3DCreator(false);
          }}
        />
      )}
    </div>
  );
}