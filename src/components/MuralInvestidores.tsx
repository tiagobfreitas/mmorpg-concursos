import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Eye, 
  Heart, 
  DollarSign, 
  Building2, 
  Calendar,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Sparkles,
  Users,
  Target,
  Star,
  ExternalLink
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { useApp } from '../context/AppContext';

interface BusinessIdea {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  titulo: string;
  descricao: string;
  categoria: string;
  investimentoNecessario: number;
  retornoEstimado: string;
  publicoAlvo: string;
  diferenciais: string;
  status: 'pending' | 'funded' | 'rejected';
  investidor?: {
    nome: string;
    empresa: string;
    valor: number;
    logo: string;
  };
  likes: number;
  views: number;
  createdAt: Date;
}

const categoriaIcons: Record<string, string> = {
  tecnologia: '💻',
  alimentacao: '🍔',
  educacao: '📚',
  saude: '🏥',
  moda: '👗',
  servicos: '🛠️',
  sustentabilidade: '🌱',
  entretenimento: '🎮'
};

const statusColors = {
  pending: 'from-yellow-500 to-orange-500',
  funded: 'from-green-500 to-emerald-500',
  rejected: 'from-red-500 to-pink-500'
};

const statusLabels = {
  pending: 'Aguardando',
  funded: 'Financiado',
  rejected: 'Em Análise'
};

const statusIcons = {
  pending: Clock,
  funded: CheckCircle,
  rejected: XCircle
};

// Mock de investidores
const mockInvestidores = [
  {
    nome: 'João Silva',
    empresa: 'Venture Capital BR',
    valor: 50000,
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100'
  },
  {
    nome: 'Maria Santos',
    empresa: 'Inovação Investimentos',
    valor: 100000,
    logo: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=100'
  },
  {
    nome: 'Pedro Costa',
    empresa: 'StartUp Angels',
    valor: 75000,
    logo: 'https://images.unsplash.com/photo-1556157382-97eda2f9e2bf?w=100'
  }
];

export function MuralInvestidores() {
  const { user } = useApp();
  const [ideas, setIdeas] = useState<BusinessIdea[]>([]);
  const [filteredIdeas, setFilteredIdeas] = useState<BusinessIdea[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [likedIdeas, setLikedIdeas] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadIdeas();
  }, []);

  useEffect(() => {
    filterIdeas();
  }, [ideas, searchTerm, selectedCategory, selectedStatus]);

  const loadIdeas = () => {
    const savedIdeas = localStorage.getItem('businessIdeas');
    if (savedIdeas) {
      const parsedIdeas = JSON.parse(savedIdeas);
      
      // Adicionar alguns financiamentos simulados
      const ideasWithFunding = parsedIdeas.map((idea: BusinessIdea, index: number) => {
        // 30% de chance de estar financiado
        if (Math.random() > 0.7 && !idea.investidor) {
          const randomInvestor = mockInvestidores[Math.floor(Math.random() * mockInvestidores.length)];
          return {
            ...idea,
            status: 'funded',
            investidor: randomInvestor,
            likes: Math.floor(Math.random() * 50) + 10,
            views: Math.floor(Math.random() * 200) + 50
          };
        }
        return {
          ...idea,
          likes: idea.likes || Math.floor(Math.random() * 30),
          views: idea.views || Math.floor(Math.random() * 100) + 20
        };
      });

      setIdeas(ideasWithFunding);
    }
  };

  const filterIdeas = () => {
    let filtered = [...ideas];

    // Filtro de busca
    if (searchTerm) {
      filtered = filtered.filter(idea =>
        idea.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        idea.descricao.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro de categoria
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(idea => idea.categoria === selectedCategory);
    }

    // Filtro de status
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(idea => idea.status === selectedStatus);
    }

    // Ordenar por data (mais recentes primeiro)
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    setFilteredIdeas(filtered);
  };

  const handleLike = (ideaId: string) => {
    if (likedIdeas.has(ideaId)) {
      // Unlike
      setLikedIdeas(prev => {
        const newSet = new Set(prev);
        newSet.delete(ideaId);
        return newSet;
      });
      setIdeas(prev => prev.map(idea =>
        idea.id === ideaId ? { ...idea, likes: idea.likes - 1 } : idea
      ));
    } else {
      // Like
      setLikedIdeas(prev => new Set(prev).add(ideaId));
      setIdeas(prev => prev.map(idea =>
        idea.id === ideaId ? { ...idea, likes: idea.likes + 1 } : idea
      ));
    }
  };

  const handleView = (ideaId: string) => {
    setIdeas(prev => prev.map(idea =>
      idea.id === ideaId ? { ...idea, views: idea.views + 1 } : idea
    ));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto mb-8"
      >
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1758691736545-5c33b6255dca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGludmVzdG9yJTIwcHJlc2VudGF0aW9uJTIwcGl0Y2h8ZW58MXx8fHwxNzYzOTYxNTg3fDA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-10" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-2xl">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-white">🚀 Mural de Investidores</h1>
                <p className="text-white/80">
                  Ideias de negócio em busca de investimento
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <Target className="w-6 h-6 text-yellow-400 mb-2" />
                <div className="text-2xl text-white">{ideas.length}</div>
                <div className="text-white/70 text-sm">Ideias Cadastradas</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <CheckCircle className="w-6 h-6 text-green-400 mb-2" />
                <div className="text-2xl text-white">
                  {ideas.filter(i => i.status === 'funded').length}
                </div>
                <div className="text-white/70 text-sm">Financiadas</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <DollarSign className="w-6 h-6 text-blue-400 mb-2" />
                <div className="text-2xl text-white">
                  {formatCurrency(
                    ideas
                      .filter(i => i.status === 'funded')
                      .reduce((sum, i) => sum + (i.investidor?.valor || 0), 0)
                  )}
                </div>
                <div className="text-white/70 text-sm">Total Investido</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-7xl mx-auto mb-6"
      >
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <div className="flex items-center gap-2 mb-4 text-white">
            <Filter className="w-5 h-5" />
            <h3>Filtros</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar ideias..."
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
            >
              <option value="all" className="bg-slate-900">Todas as categorias</option>
              {Object.entries(categoriaIcons).map(([key, icon]) => (
                <option key={key} value={key} className="bg-slate-900">
                  {icon} {key.charAt(0).toUpperCase() + key.slice(1)}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
            >
              <option value="all" className="bg-slate-900">Todos os status</option>
              <option value="pending" className="bg-slate-900">⏰ Aguardando</option>
              <option value="funded" className="bg-slate-900">✅ Financiadas</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Ideas Grid */}
      <div className="max-w-7xl mx-auto">
        {filteredIdeas.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-white/10 text-center"
          >
            <Sparkles className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h3 className="text-white mb-2">Nenhuma ideia encontrada</h3>
            <p className="text-white/60">
              Seja o primeiro a compartilhar uma ideia de negócio!
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIdeas.map((idea, index) => {
              const StatusIcon = statusIcons[idea.status];
              const isLiked = likedIdeas.has(idea.id);

              return (
                <motion.div
                  key={idea.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all group"
                  onClick={() => handleView(idea.id)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{categoriaIcons[idea.categoria]}</span>
                        <Badge className={`bg-gradient-to-r ${statusColors[idea.status]} text-white border-0`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusLabels[idea.status]}
                        </Badge>
                      </div>
                      <h4 className="text-white group-hover:text-purple-400 transition-colors">
                        {idea.titulo}
                      </h4>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-white/70 text-sm mb-4 line-clamp-3">
                    {idea.descricao}
                  </p>

                  {/* Investment */}
                  <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-3 mb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className="w-4 h-4 text-blue-400" />
                      <span className="text-white/70 text-sm">Investimento Necessário</span>
                    </div>
                    <div className="text-white">
                      {formatCurrency(idea.investimentoNecessario)}
                    </div>
                  </div>

                  {/* Investidor (se financiado) */}
                  {idea.status === 'funded' && idea.investidor && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-2 border-green-500/50 rounded-xl p-4 mb-4 relative overflow-hidden"
                    >
                      {/* Badge "Patrocinado por" */}
                      <div className="absolute top-2 right-2">
                        <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          Patrocinado
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                          <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-white font-bold flex items-center gap-2">
                            {idea.investidor.empresa}
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          </div>
                          <div className="text-green-300 text-xs">
                            por {idea.investidor.nome}
                          </div>
                        </div>
                      </div>

                      {/* Valor investido com destaque */}
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                        <div className="text-white/70 text-xs mb-1">💰 Investimento Realizado:</div>
                        <div className="text-white text-xl font-bold">
                          {formatCurrency(idea.investidor.valor)}
                        </div>
                        <div className="text-green-400 text-xs mt-1 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Negócio em andamento
                        </div>
                      </div>

                      {/* Link para ver mais sobre o investidor */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // TODO: Navegar para perfil do investidor
                        }}
                        className="mt-3 w-full text-center text-white/70 hover:text-white text-xs py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all flex items-center justify-center gap-1"
                      >
                        <Building2 className="w-3 h-3" />
                        Ver perfil do patrocinador
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </motion.div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-4 text-white/60 text-sm">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {idea.views}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLike(idea.id);
                        }}
                        className={`flex items-center gap-1 transition-colors ${
                          isLiked ? 'text-red-400' : 'hover:text-red-400'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-400' : ''}`} />
                        {idea.likes}
                      </button>
                    </div>
                    <div className="flex items-center gap-1 text-white/40 text-xs">
                      <Calendar className="w-3 h-3" />
                      {formatDate(idea.createdAt)}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}