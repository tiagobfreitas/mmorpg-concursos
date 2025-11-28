import { useState } from 'react';
import { Plus, Edit, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { avatarItems, getRarityColor, getRarityLabel } from '../../data/avatarItems';

export default function GerenciarLojaAvatar({ navigate }: any) {
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'skin', label: 'Peles' },
    { id: 'hair', label: 'Cabelos' },
    { id: 'eyes', label: 'Olhos' },
    { id: 'clothes', label: 'Roupas' },
    { id: 'accessories', label: 'Acessórios' },
    { id: 'pose', label: 'Poses' },
    { id: 'special', label: 'Especiais' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? avatarItems 
    : avatarItems.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Gerenciar Loja de Avatar</h1>
          <p className="text-muted-foreground">Itens disponíveis para personalização</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-purple-600 to-pink-600">
          <Plus className="w-5 h-5 mr-2" />
          Novo Item
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Total de Itens</p>
          <p className="text-2xl font-semibold">{avatarItems.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Gratuitos</p>
          <p className="text-2xl font-semibold text-green-600">{avatarItems.filter(i => i.price === 0).length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Por Moedas</p>
          <p className="text-2xl font-semibold text-yellow-600">{avatarItems.filter(i => i.price > 0).length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Lendários</p>
          <p className="text-2xl font-semibold text-purple-600">{avatarItems.filter(i => i.rarity === 'lendario').length}</p>
        </Card>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl border-2 transition-all whitespace-nowrap ${
              selectedCategory === cat.id
                ? 'border-purple-500 bg-purple-50 text-purple-700'
                : 'border-border hover:border-purple-300'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredItems.map((item) => {
          const rarityColor = getRarityColor(item.rarity);
          const rarityLabel = getRarityLabel(item.rarity);

          return (
            <Card key={item.id} className="p-4 hover:shadow-lg transition-shadow">
              <div className={`aspect-square rounded-xl bg-gradient-to-br ${rarityColor} flex items-center justify-center mb-3`}>
                <div className="text-4xl">{item.emoji}</div>
              </div>
              
              <h5 className="text-sm mb-2 line-clamp-1">{item.name}</h5>
              
              <div className="space-y-2">
                <Badge className={`${rarityColor} text-white border-none text-xs w-full justify-center`}>
                  {rarityLabel}
                </Badge>
                
                <div className="text-center">
                  {item.price === 0 ? (
                    <span className="text-xs text-green-600 font-semibold">Gratuito</span>
                  ) : (
                    <span className="text-xs font-semibold">{item.price} 💰</span>
                  )}
                </div>

                {item.requiredCorrectAnswers > 0 && (
                  <div className="text-xs text-center text-muted-foreground">
                    {item.requiredCorrectAnswers} acertos
                  </div>
                )}
              </div>

              <div className="flex gap-1 mt-3">
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="w-3 h-3" />
                </Button>
                <Button variant="outline" size="sm" className="border-red-200 text-red-600">
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="mb-6">Novo Item de Avatar</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <Label>Nome do Item *</Label>
                <Input placeholder="Ex: Ninja Master" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Categoria</Label>
                  <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                    <option value="clothes">Roupas</option>
                    <option value="hair">Cabelos</option>
                    <option value="eyes">Olhos</option>
                    <option value="accessories">Acessórios</option>
                    <option value="pose">Poses</option>
                    <option value="special">Especiais</option>
                  </select>
                </div>
                <div>
                  <Label>Raridade</Label>
                  <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                    <option value="comum">Comum</option>
                    <option value="raro">Raro</option>
                    <option value="epico">Épico</option>
                    <option value="lendario">Lendário</option>
                  </select>
                </div>
              </div>

              <div>
                <Label>Emoji/Ícone *</Label>
                <Input placeholder="🥷" maxLength={2} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Preço em Moedas</Label>
                  <Input type="number" placeholder="100" />
                  <p className="text-xs text-muted-foreground mt-1">0 = Gratuito</p>
                </div>
                <div>
                  <Label>Acertos Necessários</Label>
                  <Input type="number" placeholder="50" />
                  <p className="text-xs text-muted-foreground mt-1">0 = Sempre disponível</p>
                </div>
              </div>

              <div>
                <Label>Descrição</Label>
                <Input placeholder="Descrição curta do item..." />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
                <p className="font-semibold text-blue-900 mb-1">ℹ️ Sistema de Desbloqueio:</p>
                <ul className="text-blue-700 space-y-1 ml-4 list-disc">
                  <li><strong>Moedas:</strong> Aluno pode comprar instantaneamente</li>
                  <li><strong>Acertos:</strong> Desbloqueio automático ao atingir meta</li>
                  <li><strong>Ambos:</strong> Pode comprar OU desbloquear por acertos</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setShowModal(false)} variant="outline" className="flex-1">
                Cancelar
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600">
                Criar Item
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
