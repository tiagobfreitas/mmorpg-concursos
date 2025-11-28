import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Globe, 
  Mail,
  Phone,
  ExternalLink,
  Star,
  Award,
  CheckCircle,
  Sparkles,
  Target,
  Rocket,
  Heart,
  Eye
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface Patrocinador {
  id: string;
  empresa: string;
  logo: string;
  slogan: string;
  descricao: string;
  setor: string;
  website: string;
  email: string;
  telefone: string;
  valorInvestido: number;
  nivel: 'bronze' | 'prata' | 'ouro' | 'diamante' | 'platina';
  areasInteresse: string[];
  ideiasFinanciadas: number;
  totalInvestido: number;
  destaque: boolean;
  instagram?: string;
  linkedin?: string;
  verificado: boolean;
  dataEntrada: Date;
}

const niveisPatrocinador = {
  bronze: {
    color: 'from-orange-700 to-orange-900',
    textColor: 'text-orange-400',
    borderColor: 'border-orange-500/50',
    icon: '🥉',
    minInvestimento: 5000
  },
  prata: {
    color: 'from-gray-400 to-gray-600',
    textColor: 'text-gray-300',
    borderColor: 'border-gray-400/50',
    icon: '🥈',
    minInvestimento: 15000
  },
  ouro: {
    color: 'from-yellow-400 to-yellow-600',
    textColor: 'text-yellow-300',
    borderColor: 'border-yellow-500/50',
    icon: '🥇',
    minInvestimento: 50000
  },
  diamante: {
    color: 'from-cyan-400 to-blue-600',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/50',
    icon: '💎',
    minInvestimento: 100000
  },
  platina: {
    color: 'from-purple-400 to-pink-600',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/50',
    icon: '👑',
    minInvestimento: 250000
  }
};

const setores = [
  { value: 'tecnologia', label: '💻 Tecnologia', color: 'bg-blue-500' },
  { value: 'financeiro', label: '💰 Financeiro', color: 'bg-green-500' },
  { value: 'educacao', label: '📚 Educação', color: 'bg-purple-500' },
  { value: 'saude', label: '🏥 Saúde', color: 'bg-red-500' },
  { value: 'varejo', label: '🛍️ Varejo', color: 'bg-pink-500' },
  { value: 'servicos', label: '🛠️ Serviços', color: 'bg-orange-500' }
];

// Mock de patrocinadores
const mockPatrocinadores: Patrocinador[] = [
  {
    id: '1',
    empresa: 'Venture Capital BR',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200',
    slogan: 'Investindo no futuro do Brasil',
    descricao: 'Fundo de investimento focado em startups de tecnologia e inovação. Já investimos em mais de 50 empresas brasileiras.',
    setor: 'financeiro',
    website: 'www.venturecapitalbr.com.br',
    email: 'contato@venturecapitalbr.com.br',
    telefone: '(21) 3333-4444',
    valorInvestido: 250000,
    nivel: 'platina',
    areasInteresse: ['Tecnologia', 'Educação', 'SaaS'],
    ideiasFinanciadas: 8,
    totalInvestido: 850000,
    destaque: true,
    instagram: '@venturecapitalbr',
    linkedin: 'venture-capital-br',
    verificado: true,
    dataEntrada: new Date('2024-01-15')
  },
  {
    id: '2',
    empresa: 'Inovação Investimentos',
    logo: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=200',
    slogan: 'Transformando ideias em realidade',
    descricao: 'Aceleradora de negócios com foco em sustentabilidade e impacto social.',
    setor: 'financeiro',
    website: 'www.inovacaoinvest.com',
    email: 'contato@inovacaoinvest.com',
    telefone: '(21) 2222-3333',
    valorInvestido: 150000,
    nivel: 'diamante',
    areasInteresse: ['Sustentabilidade', 'Impacto Social', 'EdTech'],
    ideiasFinanciadas: 5,
    totalInvestido: 450000,
    destaque: true,
    instagram: '@inovacaoinvest',
    linkedin: 'inovacao-investimentos',
    verificado: true,
    dataEntrada: new Date('2024-02-01')
  },
  {
    id: '3',
    empresa: 'StartUp Angels',
    logo: 'https://images.unsplash.com/photo-1556157382-97eda2f9e2bf?w=200',
    slogan: 'Anjos que acreditam em sonhos',
    descricao: 'Rede de investidores anjo conectando empreendedores a capital e mentoria.',
    setor: 'financeiro',
    website: 'www.startupangels.com.br',
    email: 'hello@startupangels.com.br',
    telefone: '(21) 4444-5555',
    valorInvestido: 75000,
    nivel: 'ouro',
    areasInteresse: ['Todos os setores'],
    ideiasFinanciadas: 3,
    totalInvestido: 225000,
    destaque: false,
    instagram: '@startupangels',
    linkedin: 'startup-angels-br',
    verificado: true,
    dataEntrada: new Date('2024-03-10')
  },
  {
    id: '4',
    empresa: 'Tech Ventures',
    logo: 'https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=200',
    slogan: 'Acelerando a inovação tecnológica',
    descricao: 'Investimos exclusivamente em startups de tecnologia com alto potencial de crescimento.',
    setor: 'tecnologia',
    website: 'www.techventures.com.br',
    email: 'invest@techventures.com.br',
    telefone: '(11) 9999-8888',
    valorInvestido: 120000,
    nivel: 'diamante',
    areasInteresse: ['AI', 'Blockchain', 'IoT'],
    ideiasFinanciadas: 4,
    totalInvestido: 380000,
    destaque: true,
    instagram: '@techventures',
    linkedin: 'tech-ventures-br',
    verificado: true,
    dataEntrada: new Date('2024-02-20')
  },
  {
    id: '5',
    empresa: 'Educação Para Todos',
    logo: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=200',
    slogan: 'Investindo em educação de qualidade',
    descricao: 'Fundação focada em projetos educacionais e inclusão digital.',
    setor: 'educacao',
    website: 'www.educacaoparatodos.org',
    email: 'contato@educacaoparatodos.org',
    telefone: '(21) 7777-6666',
    valorInvestido: 50000,
    nivel: 'ouro',
    areasInteresse: ['EdTech', 'Alfabetização', 'Cursos Online'],
    ideiasFinanciadas: 2,
    totalInvestido: 150000,
    destaque: false,
    verificado: true,
    dataEntrada: new Date('2024-04-05')
  },
  {
    id: '6',
    empresa: 'Banco Digital Futuro',
    logo: 'https://images.unsplash.com/photo-1559526324-593bc073d938?w=200',
    slogan: 'Democratizando o acesso ao crédito',
    descricao: 'Fintech que oferece microcrédito e consultoria para pequenos empreendedores.',
    setor: 'financeiro',
    website: 'www.bancodigitalfuturo.com',
    email: 'empresas@bancodigitalfuturo.com',
    telefone: '(11) 5555-4444',
    valorInvestido: 30000,
    nivel: 'prata',
    areasInteresse: ['Fintech', 'Microcrédito', 'E-commerce'],
    ideiasFinanciadas: 2,
    totalInvestido: 90000,
    destaque: false,
    verificado: true,
    dataEntrada: new Date('2024-04-20')
  }
];

export function MuralPatrocinadores() {
  const [patrocinadores, setPatrocinadores] = useState<Patrocinador[]>(mockPatrocinadores);
  const [selectedSetor, setSelectedSetor] = useState<string>('all');
  const [selectedNivel, setSelectedNivel] = useState<string>('all');

  const filteredPatrocinadores = patrocinadores.filter(p => {
    if (selectedSetor !== 'all' && p.setor !== selectedSetor) return false;
    if (selectedNivel !== 'all' && p.nivel !== selectedNivel) return false;
    return true;
  }).sort((a, b) => {
    // Destaque primeiro
    if (a.destaque && !b.destaque) return -1;
    if (!a.destaque && b.destaque) return 1;
    // Depois por valor investido
    return b.totalInvestido - a.totalInvestido;
  });

  const totalPatrocinadores = patrocinadores.length;
  const totalInvestido = patrocinadores.reduce((sum, p) => sum + p.totalInvestido, 0);
  const totalIdeiasFinanciadas = patrocinadores.reduce((sum, p) => sum + p.ideiasFinanciadas, 0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 p-6">
      {/* Header Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto mb-8"
      >
        <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1712903276360-20f76efac6f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBzcG9uc29ycyUyMGJ1c2luZXNzJTIwcGFydG5lcnNoaXB8ZW58MXx8fHwxNzYzOTYyMDA5fDA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-10" />
          
          {/* Animated particles */}
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: `hsl(${Math.random() * 360}, 70%, 60%)`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`
                }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: Math.random() * 2
                }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-2xl">
                <Building2 className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-white mb-2">
                  🏢 Mural de Patrocinadores
                </h1>
                <p className="text-white/80 text-lg">
                  Empresas que investem no futuro dos empreendedores
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <Building2 className="w-6 h-6 text-blue-400 mb-2" />
                <div className="text-3xl text-white">{totalPatrocinadores}</div>
                <div className="text-white/70 text-sm">Patrocinadores Ativos</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <DollarSign className="w-6 h-6 text-green-400 mb-2" />
                <div className="text-3xl text-white">{formatCurrency(totalInvestido)}</div>
                <div className="text-white/70 text-sm">Total Investido</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <Rocket className="w-6 h-6 text-purple-400 mb-2" />
                <div className="text-3xl text-white">{totalIdeiasFinanciadas}</div>
                <div className="text-white/70 text-sm">Ideias Financiadas</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <Star className="w-6 h-6 text-yellow-400 mb-2" />
                <div className="text-3xl text-white">
                  {formatCurrency(totalInvestido / totalIdeiasFinanciadas)}
                </div>
                <div className="text-white/70 text-sm">Ticket Médio</div>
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
        className="max-w-7xl mx-auto mb-8"
      >
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5" />
            Filtrar Patrocinadores
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Setor Filter */}
            <div>
              <label className="text-white/70 text-sm mb-2 block">Setor</label>
              <select
                value={selectedSetor}
                onChange={(e) => setSelectedSetor(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
              >
                <option value="all" className="bg-slate-900">Todos os setores</option>
                {setores.map((setor) => (
                  <option key={setor.value} value={setor.value} className="bg-slate-900">
                    {setor.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Nível Filter */}
            <div>
              <label className="text-white/70 text-sm mb-2 block">Nível</label>
              <select
                value={selectedNivel}
                onChange={(e) => setSelectedNivel(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
              >
                <option value="all" className="bg-slate-900">Todos os níveis</option>
                {Object.entries(niveisPatrocinador).map(([key, nivel]) => (
                  <option key={key} value={key} className="bg-slate-900">
                    {nivel.icon} {key.charAt(0).toUpperCase() + key.slice(1)} (a partir de {formatCurrency(nivel.minInvestimento)})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Patrocinadores Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPatrocinadores.map((patrocinador, index) => {
            const nivel = niveisPatrocinador[patrocinador.nivel];
            const setorInfo = setores.find(s => s.value === patrocinador.setor);

            return (
              <motion.div
                key={patrocinador.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white/5 backdrop-blur-lg rounded-2xl p-6 border-2 ${nivel.borderColor} hover:border-opacity-100 transition-all group relative overflow-hidden ${
                  patrocinador.destaque ? 'ring-2 ring-yellow-400 ring-offset-2 ring-offset-slate-900' : ''
                }`}
              >
                {/* Destaque Badge */}
                {patrocinador.destaque && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0">
                      <Star className="w-3 h-3 mr-1" />
                      Destaque
                    </Badge>
                  </div>
                )}

                {/* Nível Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <Badge className={`bg-gradient-to-r ${nivel.color} text-white border-0 text-lg px-3 py-1`}>
                    {nivel.icon}
                  </Badge>
                </div>

                {/* Logo & Info */}
                <div className="flex flex-col items-center mb-6 mt-8">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/20 mb-4 group-hover:scale-110 transition-transform">
                    <img 
                      src={patrocinador.logo} 
                      alt={patrocinador.empresa}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-white text-center">{patrocinador.empresa}</h3>
                    {patrocinador.verificado && (
                      <CheckCircle className="w-5 h-5 text-blue-400" />
                    )}
                  </div>
                  
                  <p className="text-white/60 text-sm text-center italic mb-2">
                    "{patrocinador.slogan}"
                  </p>

                  {setorInfo && (
                    <Badge className={`${setorInfo.color} text-white border-0`}>
                      {setorInfo.label}
                    </Badge>
                  )}
                </div>

                {/* Descrição */}
                <p className="text-white/70 text-sm mb-4 text-center line-clamp-3">
                  {patrocinador.descricao}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      <span className="text-white/70 text-xs">Investimento</span>
                    </div>
                    <div className="text-white font-bold text-sm">
                      {formatCurrency(patrocinador.valorInvestido)}
                    </div>
                  </div>

                  <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Rocket className="w-4 h-4 text-blue-400" />
                      <span className="text-white/70 text-xs">Financiadas</span>
                    </div>
                    <div className="text-white font-bold text-sm">
                      {patrocinador.ideiasFinanciadas} ideias
                    </div>
                  </div>
                </div>

                {/* Áreas de Interesse */}
                <div className="mb-4">
                  <div className="text-white/70 text-xs mb-2 flex items-center gap-1">
                    <Target className="w-3 h-3" />
                    Áreas de Interesse:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {patrocinador.areasInteresse.map((area, i) => (
                      <Badge key={i} variant="outline" className="text-xs border-white/20 text-white/70">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Contato */}
                <div className="space-y-2 mb-4">
                  <a 
                    href={`https://${patrocinador.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white/60 hover:text-blue-400 text-xs transition-colors"
                  >
                    <Globe className="w-3 h-3" />
                    {patrocinador.website}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <div className="flex items-center gap-2 text-white/60 text-xs">
                    <Mail className="w-3 h-3" />
                    {patrocinador.email}
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-xs">
                    <Phone className="w-3 h-3" />
                    {patrocinador.telefone}
                  </div>
                </div>

                {/* Social */}
                {(patrocinador.instagram || patrocinador.linkedin) && (
                  <div className="flex gap-2 pt-4 border-t border-white/10">
                    {patrocinador.instagram && (
                      <a
                        href={`https://instagram.com/${patrocinador.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-xs py-2 rounded-lg flex items-center justify-center gap-1 transition-all"
                      >
                        📷 Instagram
                      </a>
                    )}
                    {patrocinador.linkedin && (
                      <a
                        href={`https://linkedin.com/company/${patrocinador.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white text-xs py-2 rounded-lg flex items-center justify-center gap-1 transition-all"
                      >
                        💼 LinkedIn
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* CTA para empresas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-8 text-center"
        >
          <Sparkles className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-white mb-4">
            Sua empresa quer fazer parte?
          </h3>
          <p className="text-white/70 mb-6 max-w-2xl mx-auto">
            Torne-se um patrocinador do Concurseiro Ninja e conecte-se com milhares de 
            empreendedores talentosos. Invista em ideias inovadoras e ganhe visibilidade!
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white text-lg px-8 py-6"
          >
            <Building2 className="w-6 h-6 mr-2" />
            Tornar-se Patrocinador
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
