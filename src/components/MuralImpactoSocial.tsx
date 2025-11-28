import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Heart, 
  Gift, 
  Users, 
  Calendar,
  MapPin,
  Star,
  TrendingUp,
  Eye,
  Download,
  Share2
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface Entrega {
  id: string;
  data: Date;
  local: string;
  familiasAtendidas: number;
  presentesEntregues: number;
  valorInvestido: number;
  categoria: 'alimentos' | 'roupas' | 'brinquedos' | 'higiene' | 'educacao';
  imagem: string;
  descricao: string;
  depoimento?: string;
  visualizacoes: number;
}

const categorias = {
  alimentos: { icon: '🍞', label: 'Cestas Básicas', color: 'bg-green-500' },
  roupas: { icon: '👕', label: 'Roupas', color: 'bg-blue-500' },
  brinquedos: { icon: '🎮', label: 'Brinquedos', color: 'bg-purple-500' },
  higiene: { icon: '🧼', label: 'Higiene', color: 'bg-pink-500' },
  educacao: { icon: '📚', label: 'Material Escolar', color: 'bg-orange-500' }
};

const mockEntregas: Entrega[] = [
  {
    id: '1',
    data: new Date('2024-11-20'),
    local: 'Comunidade da Rocinha - Rio de Janeiro',
    familiasAtendidas: 45,
    presentesEntregues: 120,
    valorInvestido: 8500,
    categoria: 'alimentos',
    imagem: 'https://images.unsplash.com/photo-1580427170001-26757083fd50?w=800',
    descricao: 'Entrega de 45 cestas básicas completas com arroz, feijão, óleo, açúcar e produtos de higiene.',
    depoimento: 'Muito obrigada! Estava sem ter o que comer para as crianças. Deus abençoe vocês! - Maria, mãe de 3 filhos',
    visualizacoes: 342
  },
  {
    id: '2',
    data: new Date('2024-11-15'),
    local: 'Orfanato Lar Feliz - São Paulo',
    familiasAtendidas: 60,
    presentesEntregues: 180,
    valorInvestido: 12000,
    categoria: 'brinquedos',
    imagem: 'https://images.unsplash.com/photo-1758598737828-d03daa7a5f69?w=800',
    descricao: 'Dia especial com entrega de brinquedos, jogos educativos e materiais esportivos para 60 crianças.',
    depoimento: 'Ver a alegria no rosto das crianças não tem preço! - Diretora Ana',
    visualizacoes: 521
  },
  {
    id: '3',
    data: new Date('2024-11-10'),
    local: 'Comunidade do Complexo do Alemão - RJ',
    familiasAtendidas: 30,
    presentesEntregues: 90,
    valorInvestido: 6500,
    categoria: 'roupas',
    imagem: 'https://images.unsplash.com/photo-1599187469372-3f7b1becc340?w=800',
    descricao: 'Distribuição de roupas novas e cobertores para famílias em situação de vulnerabilidade.',
    depoimento: 'Minhas crianças vão ter roupas novas para o Natal! Muito feliz! - João, pai de 2',
    visualizacoes: 289
  },
  {
    id: '4',
    data: new Date('2024-11-05'),
    local: 'Escola Municipal Vila Nova - Recife',
    familiasAtendidas: 80,
    presentesEntregues: 240,
    valorInvestido: 9500,
    categoria: 'educacao',
    imagem: 'https://images.unsplash.com/photo-1760992003987-efc5259bcfbf?w=800',
    descricao: 'Entrega de kits escolares completos com mochilas, cadernos, lápis e livros para crianças carentes.',
    visualizacoes: 445
  },
  {
    id: '5',
    data: new Date('2024-10-28'),
    local: 'Abrigo Esperança - Salvador',
    familiasAtendidas: 25,
    presentesEntregues: 75,
    valorInvestido: 5500,
    categoria: 'higiene',
    imagem: 'https://images.unsplash.com/photo-1734570983963-bcd387d45621?w=800',
    descricao: 'Kits de higiene pessoal com sabonete, shampoo, pasta de dente e fraldas para famílias acolhidas.',
    visualizacoes: 198
  }
];

export function MuralImpactoSocial() {
  const [entregas] = useState<Entrega[]>(mockEntregas);
  const [selectedCategoria, setSelectedCategoria] = useState<string>('all');

  const filteredEntregas = selectedCategoria === 'all'
    ? entregas
    : entregas.filter(e => e.categoria === selectedCategoria);

  const totalFamilias = entregas.reduce((sum, e) => sum + e.familiasAtendidas, 0);
  const totalPresentes = entregas.reduce((sum, e) => sum + e.presentesEntregues, 0);
  const totalInvestido = entregas.reduce((sum, e) => sum + e.valorInvestido, 0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-green-900 to-red-900 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto mb-8"
      >
        <div className="bg-gradient-to-r from-red-600 via-green-600 to-red-600 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599187469372-3f7b1becc340?w=1200')] bg-cover bg-center opacity-10" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-6xl">🎅</div>
              <div>
                <h1 className="text-white mb-2">
                  Galeria de Impacto Social
                </h1>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 inline-block mb-2">
                  <div className="text-white font-bold text-xl">
                    PROJETO AMAI
                  </div>
                  <div className="text-white/90 text-sm">
                    Diretora: Vinilce
                  </div>
                </div>
                <p className="text-white/80 text-lg">
                  Transparência total: Veja onde cada centavo foi investido ❤️
                </p>
              </div>
            </div>

            {/* Stats globais */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <Gift className="w-6 h-6 text-yellow-400 mb-2" />
                <div className="text-3xl text-white">{entregas.length}</div>
                <div className="text-white/70 text-sm">Entregas Realizadas</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <Users className="w-6 h-6 text-blue-400 mb-2" />
                <div className="text-3xl text-white">{totalFamilias}</div>
                <div className="text-white/70 text-sm">Famílias Ajudadas</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <Heart className="w-6 h-6 text-pink-400 mb-2" />
                <div className="text-3xl text-white">{totalPresentes}</div>
                <div className="text-white/70 text-sm">Presentes Entregues</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <TrendingUp className="w-6 h-6 text-green-400 mb-2" />
                <div className="text-3xl text-white">{formatCurrency(totalInvestido)}</div>
                <div className="text-white/70 text-sm">Valor Investido</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filtros */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-7xl mx-auto mb-8"
      >
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <h3 className="text-white mb-4">Filtrar por Categoria</h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategoria('all')}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedCategoria === 'all'
                  ? 'bg-white text-red-900 font-bold'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Todas
            </button>
            {Object.entries(categorias).map(([key, cat]) => (
              <button
                key={key}
                onClick={() => setSelectedCategoria(key)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  selectedCategoria === key
                    ? `${cat.color} text-white font-bold`
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Grid de Entregas */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntregas.map((entrega, index) => {
            const categoria = categorias[entrega.categoria];

            return (
              <motion.div
                key={entrega.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all group"
              >
                {/* Imagem */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={entrega.imagem}
                    alt={entrega.descricao}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className={`${categoria.color} text-white border-0`}>
                      {categoria.icon} {categoria.label}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1 flex items-center gap-1">
                    <Eye className="w-3 h-3 text-white" />
                    <span className="text-white text-xs">{entrega.visualizacoes}</span>
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="p-6">
                  {/* Data e Local */}
                  <div className="flex items-center gap-2 text-white/60 text-xs mb-3">
                    <Calendar className="w-3 h-3" />
                    {formatDate(entrega.data)}
                  </div>
                  <div className="flex items-start gap-2 text-white/60 text-xs mb-4">
                    <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                    <span>{entrega.local}</span>
                  </div>

                  {/* Descrição */}
                  <p className="text-white/80 text-sm mb-4 line-clamp-3">
                    {entrega.descricao}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-2 text-center">
                      <div className="text-white font-bold">{entrega.familiasAtendidas}</div>
                      <div className="text-white/60 text-xs">Famílias</div>
                    </div>
                    <div className="bg-purple-500/20 border border-purple-500/30 rounded-lg p-2 text-center">
                      <div className="text-white font-bold">{entrega.presentesEntregues}</div>
                      <div className="text-white/60 text-xs">Presentes</div>
                    </div>
                    <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-2 text-center">
                      <div className="text-white font-bold text-xs">{formatCurrency(entrega.valorInvestido)}</div>
                      <div className="text-white/60 text-xs">Investido</div>
                    </div>
                  </div>

                  {/* Depoimento */}
                  {entrega.depoimento && (
                    <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-3 mb-4">
                      <Star className="w-4 h-4 text-yellow-400 mb-2" />
                      <p className="text-white/80 text-xs italic">
                        "{entrega.depoimento}"
                      </p>
                    </div>
                  )}

                  {/* Ações */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10 text-xs"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Relatório
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10 text-xs"
                    >
                      <Share2 className="w-3 h-3 mr-1" />
                      Compartilhar
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-red-500/20 to-green-500/20 border border-white/20 rounded-2xl p-8 text-center"
        >
          <div className="text-6xl mb-4">🎁</div>
          <h3 className="text-white mb-4">
            Quer fazer parte dessa história?
          </h3>
          <p className="text-white/70 mb-6 max-w-2xl mx-auto">
            Cada doação transforma vidas. Juntos, podemos levar alegria e esperança 
            para milhares de famílias que mais precisam!
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white text-lg px-8 py-6"
          >
            <Heart className="w-6 h-6 mr-2" />
            Fazer uma Doação
          </Button>
        </motion.div>
      </div>
    </div>
  );
}