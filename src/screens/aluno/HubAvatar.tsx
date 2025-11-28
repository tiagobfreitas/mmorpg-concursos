import { motion } from 'motion/react';
import { 
  Home, 
  Shirt, 
  ShoppingBag, 
  Coins,
  ArrowLeft,
  Sparkles,
  Palette,
  Crown,
  Trophy
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { useModo } from '../../context/ModoContext';

interface HubAvatarProps {
  navigate: (screen: string, data?: any) => void;
}

const opcoes = [
  {
    id: 'minha-casa',
    titulo: '🏠 Minha Casa',
    descricao: 'Construa e decore sua casa virtual',
    icon: Home,
    cor: 'from-green-500 to-emerald-700',
    destino: 'minha-casa',
    detalhes: 'Desbloqueie móveis estudando!'
  },
  {
    id: 'personalizar',
    titulo: '👤 Personalizar Avatar',
    descricao: 'Customize seu personagem 3D',
    icon: Palette,
    cor: 'from-purple-500 to-purple-700',
    destino: 'personalizar-avatar',
    detalhes: 'Avatar hiper-realista 3D'
  },
  {
    id: 'loja',
    titulo: '👕 Loja de Itens',
    descricao: 'Compre roupas e acessórios',
    icon: ShoppingBag,
    cor: 'from-pink-500 to-pink-700',
    destino: 'loja',
    detalhes: '500+ itens disponíveis'
  },
  {
    id: 'loja-moedas',
    titulo: '💰 Loja de Moedas',
    descricao: 'Adquira moedas para compras',
    icon: Coins,
    cor: 'from-yellow-500 to-yellow-700',
    destino: 'loja-moedas',
    detalhes: 'Pacotes especiais'
  }
];

export default function HubAvatar({ navigate }: HubAvatarProps) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Button
              onClick={voltarParaHome}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar à Vila
            </Button>
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
                <Crown className="w-8 h-8" />
                Castelo do Avatar
              </h1>
              <p className="text-purple-100 mt-1">
                Personalize sua experiência
              </p>
            </div>
            <div className="w-24" />
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Destaque */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-6 mb-8 shadow-lg relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 opacity-20">
            <Sparkles className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">
              ✨ Expresse sua Personalidade!
            </h2>
            <p className="text-purple-50">
              Crie seu avatar único em 3D hiper-realista, construa sua casa dos sonhos 
              e mostre seu estilo para toda a comunidade!
            </p>
          </div>
        </motion.div>

        {/* Grid de Opções */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {opcoes.map((opcao, index) => (
            <motion.div
              key={opcao.id}
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              onClick={() => navigate(opcao.destino)}
              className="cursor-pointer"
            >
              <Card className="h-full p-6 bg-white hover:shadow-2xl transition-all border-2 border-transparent hover:border-purple-300 relative overflow-hidden">
                {/* Efeito de fundo */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${opcao.cor} opacity-10 rounded-full -mr-16 -mt-16`} />
                
                <div className="relative z-10">
                  <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${opcao.cor} flex items-center justify-center shadow-lg transform rotate-6`}>
                    <opcao.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-slate-800 text-center mb-2">
                    {opcao.titulo}
                  </h3>
                  <p className="text-sm text-slate-600 text-center mb-3">
                    {opcao.descricao}
                  </p>
                  <div className="text-center">
                    <span className="inline-block bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full">
                      {opcao.detalhes}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Seção de Conquistas de Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-600" />
            Conquistas de Personalização
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="text-3xl mb-2">👕</div>
              <p className="font-bold text-slate-800">25</p>
              <p className="text-xs text-slate-600">Roupas Desbloqueadas</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <div className="text-3xl mb-2">🪑</div>
              <p className="font-bold text-slate-800">18</p>
              <p className="text-xs text-slate-600">Móveis Conquistados</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl">
              <div className="text-3xl mb-2">🎨</div>
              <p className="font-bold text-slate-800">10</p>
              <p className="text-xs text-slate-600">Cores Especiais</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl">
              <div className="text-3xl mb-2">⭐</div>
              <p className="font-bold text-slate-800">5.420</p>
              <p className="text-xs text-slate-600">Moedas Disponíveis</p>
            </div>
          </div>
        </motion.div>

        {/* Sistema de Casas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-start gap-4">
            <div className="text-4xl">🏡</div>
            <div>
              <h3 className="font-bold text-2xl mb-2">
                Sistema de Casas - Tipo The Sims!
              </h3>
              <p className="text-green-50 mb-3">
                Construa sua casa estudando! A cada hora de estudo, você desbloqueia novos móveis e decorações. 
                Outros alunos podem visitar sua casa e você pode visitar as deles.
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white/20 rounded-lg p-3">
                  <p className="font-bold">🕐 1 hora = 1 móvel</p>
                  <p className="text-xs text-green-100">Sistema de recompensas</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <p className="font-bold">👥 Visitas permitidas</p>
                  <p className="text-xs text-green-100">Modo social ativo</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Avatar Ready Player Me */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-start gap-4">
            <div className="text-4xl">🎭</div>
            <div>
              <h3 className="font-bold text-2xl mb-2">
                Avatar 3D Hiper-Realista - Ready Player Me
              </h3>
              <p className="text-indigo-50 mb-3">
                Crie um avatar 3D ultra-realista com tecnologia Ready Player Me. 
                Personalize cada detalhe: rosto, cabelo, roupas e muito mais!
              </p>
              <Button 
                className="bg-white text-purple-600 hover:bg-purple-50"
                onClick={() => navigate('personalizar-avatar')}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Criar Meu Avatar Agora
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}