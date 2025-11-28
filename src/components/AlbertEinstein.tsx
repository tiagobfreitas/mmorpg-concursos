import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lightbulb, TrendingUp, Rocket, DollarSign, Users, Target, Sparkles, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

interface AlbertEinsteinProps {
  onClose: () => void;
}

interface BusinessIdea {
  id: string;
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
  };
  likes: number;
  views: number;
  createdAt: Date;
}

const categorias = [
  { value: 'tecnologia', label: '💻 Tecnologia', icon: '💻' },
  { value: 'alimentacao', label: '🍔 Alimentação', icon: '🍔' },
  { value: 'educacao', label: '📚 Educação', icon: '📚' },
  { value: 'saude', label: '🏥 Saúde', icon: '🏥' },
  { value: 'moda', label: '👗 Moda', icon: '👗' },
  { value: 'servicos', label: '🛠️ Serviços', icon: '🛠️' },
  { value: 'sustentabilidade', label: '🌱 Sustentabilidade', icon: '🌱' },
  { value: 'entretenimento', label: '🎮 Entretenimento', icon: '🎮' }
];

const mensagensMotivacionais = [
  "A imaginação é mais importante que o conhecimento!",
  "No meio da dificuldade encontra-se a oportunidade!",
  "A mente que se abre a uma nova ideia jamais voltará ao seu tamanho original!",
  "Tente não se tornar um homem de sucesso, mas sim um homem de valor!",
  "A criatividade é a inteligência se divertindo!",
  "Grandes ideias surgem de mentes curiosas!",
  "O empreendedor vê oportunidades onde outros veem problemas!"
];

export function AlbertEinstein({ onClose }: AlbertEinsteinProps) {
  const { user } = useApp();
  const [step, setStep] = useState<'intro' | 'form' | 'submitting' | 'success'>('intro');
  const [mensagem, setMensagem] = useState('');
  const [mensagemIndex, setMensagemIndex] = useState(0);
  
  // Form data
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [investimentoNecessario, setInvestimentoNecessario] = useState('');
  const [retornoEstimado, setRetornoEstimado] = useState('');
  const [publicoAlvo, setPublicoAlvo] = useState('');
  const [diferenciais, setDiferenciais] = useState('');

  useEffect(() => {
    // Rotação de mensagens motivacionais
    const interval = setInterval(() => {
      setMensagemIndex((prev) => (prev + 1) % mensagensMotivacionais.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = () => {
    if (!titulo || !descricao || !categoria || !investimentoNecessario || !publicoAlvo) {
      toast.error('Por favor, preencha todos os campos obrigatórios!');
      return;
    }

    setStep('submitting');

    // Simular envio
    setTimeout(() => {
      // Salvar no localStorage (simulação de backend)
      const savedIdeas = localStorage.getItem('businessIdeas');
      const ideas: BusinessIdea[] = savedIdeas ? JSON.parse(savedIdeas) : [];
      
      const newIdea: BusinessIdea = {
        id: `${user.id}-${Date.now()}`,
        titulo,
        descricao,
        categoria,
        investimentoNecessario: parseFloat(investimentoNecessario),
        retornoEstimado,
        publicoAlvo,
        diferenciais,
        status: 'pending',
        likes: 0,
        views: 0,
        createdAt: new Date()
      };

      ideas.push(newIdea);
      localStorage.setItem('businessIdeas', JSON.stringify(ideas));

      setStep('success');
      toast.success('🎉 Ideia enviada para o Mural de Investidores!');
    }, 2000);
  };

  const formatCurrency = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    const formatted = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(parseFloat(numbers) / 100);
    return formatted;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative h-48 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1758685848783-90477ba42678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJlcnQlMjBlaW5zdGVpbiUyMHNjaWVudGlzdCUyMG1lbnRvcnxlbnwxfHx8fDE3NjM5NjE1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-20" />
          
          {/* Animated particles */}
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                initial={{ 
                  x: Math.random() * 100 + '%', 
                  y: Math.random() * 100 + '%',
                  scale: 0 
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

          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", damping: 10 }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mb-4 shadow-2xl border-4 border-white/30"
            >
              <Lightbulb className="w-12 h-12 text-white" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white text-center"
            >
              Albert Einstein
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/80 text-center mt-1"
            >
              Mentor de Negócios & Inovação
            </motion.p>
          </div>

          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20 z-20"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-12rem)]">
          <AnimatePresence mode="wait">
            {step === 'intro' && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {/* Mensagem motivacional rotativa */}
                <motion.div
                  key={mensagemIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-6 text-center"
                >
                  <Sparkles className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                  <p className="text-white text-lg italic">
                    "{mensagensMotivacionais[mensagemIndex]}"
                  </p>
                </motion.div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h3 className="text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    Transforme sua Ideia em Negócio
                  </h3>
                  <p className="text-white/70 mb-6">
                    Olá, {user.name}! 👋 Sou o Albert Einstein, seu mentor de negócios. 
                    Estou aqui para ajudar você a transformar suas ideias em realidade!
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-4">
                      <Rocket className="w-8 h-8 text-blue-400 mb-2" />
                      <h4 className="text-white mb-2">Apresente sua Ideia</h4>
                      <p className="text-white/60 text-sm">
                        Conte-nos sobre seu projeto de negócio
                      </p>
                    </div>

                    <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl p-4">
                      <Users className="w-8 h-8 text-purple-400 mb-2" />
                      <h4 className="text-white mb-2">Mural de Investidores</h4>
                      <p className="text-white/60 text-sm">
                        Sua ideia será vista por investidores reais
                      </p>
                    </div>

                    <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-4">
                      <DollarSign className="w-8 h-8 text-green-400 mb-2" />
                      <h4 className="text-white mb-2">Receba Investimento</h4>
                      <p className="text-white/60 text-sm">
                        Investidores podem financiar seu projeto
                      </p>
                    </div>

                    <div className="bg-orange-500/20 border border-orange-500/30 rounded-xl p-4">
                      <Target className="w-8 h-8 text-orange-400 mb-2" />
                      <h4 className="text-white mb-2">Realize seu Sonho</h4>
                      <p className="text-white/60 text-sm">
                        Transforme sua ideia em um negócio real
                      </p>
                    </div>
                  </div>

                  <Button
                    onClick={() => setStep('form')}
                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white"
                    size="lg"
                  >
                    <Lightbulb className="w-5 h-5 mr-2" />
                    Apresentar Minha Ideia
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 'form' && (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h3 className="text-white mb-4">📝 Formulário de Ideia de Negócio</h3>

                  {/* Título */}
                  <div className="mb-4">
                    <label className="text-white/80 text-sm mb-2 block">
                      Título do Negócio *
                    </label>
                    <Input
                      value={titulo}
                      onChange={(e) => setTitulo(e.target.value)}
                      placeholder="Ex: Aplicativo de Delivery Saudável"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    />
                  </div>

                  {/* Categoria */}
                  <div className="mb-4">
                    <label className="text-white/80 text-sm mb-2 block">
                      Categoria *
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {categorias.map((cat) => (
                        <button
                          key={cat.value}
                          onClick={() => setCategoria(cat.value)}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            categoria === cat.value
                              ? 'bg-purple-500/30 border-purple-500'
                              : 'bg-white/5 border-white/10 hover:border-white/30'
                          }`}
                        >
                          <div className="text-2xl mb-1">{cat.icon}</div>
                          <div className="text-white/80 text-xs">{cat.label.split(' ')[1]}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Descrição */}
                  <div className="mb-4">
                    <label className="text-white/80 text-sm mb-2 block">
                      Descrição da Ideia *
                    </label>
                    <Textarea
                      value={descricao}
                      onChange={(e) => setDescricao(e.target.value)}
                      placeholder="Descreva sua ideia de negócio em detalhes..."
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 min-h-32"
                    />
                  </div>

                  {/* Investimento Necessário */}
                  <div className="mb-4">
                    <label className="text-white/80 text-sm mb-2 block">
                      Investimento Necessário *
                    </label>
                    <Input
                      value={investimentoNecessario}
                      onChange={(e) => {
                        const numbers = e.target.value.replace(/\D/g, '');
                        setInvestimentoNecessario(numbers);
                      }}
                      placeholder="R$ 0,00"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    />
                    {investimentoNecessario && (
                      <p className="text-green-400 text-sm mt-1">
                        {formatCurrency(investimentoNecessario)}
                      </p>
                    )}
                  </div>

                  {/* Retorno Estimado */}
                  <div className="mb-4">
                    <label className="text-white/80 text-sm mb-2 block">
                      Retorno Estimado (opcional)
                    </label>
                    <Input
                      value={retornoEstimado}
                      onChange={(e) => setRetornoEstimado(e.target.value)}
                      placeholder="Ex: 3x em 2 anos"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    />
                  </div>

                  {/* Público Alvo */}
                  <div className="mb-4">
                    <label className="text-white/80 text-sm mb-2 block">
                      Público Alvo *
                    </label>
                    <Input
                      value={publicoAlvo}
                      onChange={(e) => setPublicoAlvo(e.target.value)}
                      placeholder="Ex: Jovens de 18-35 anos que buscam alimentação saudável"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    />
                  </div>

                  {/* Diferenciais */}
                  <div className="mb-6">
                    <label className="text-white/80 text-sm mb-2 block">
                      Diferenciais (opcional)
                    </label>
                    <Textarea
                      value={diferenciais}
                      onChange={(e) => setDiferenciais(e.target.value)}
                      placeholder="O que torna sua ideia única?"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 min-h-24"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => setStep('intro')}
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10"
                    >
                      Voltar
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Enviar para Investidores
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'submitting' && (
              <motion.div
                key="submitting"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-20 h-20 rounded-full border-4 border-purple-500 border-t-transparent mb-6"
                />
                <h3 className="text-white mb-2">Enviando sua ideia...</h3>
                <p className="text-white/60 text-center">
                  Estamos preparando sua apresentação para os investidores
                </p>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", damping: 10 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center mx-auto mb-6 shadow-2xl"
                >
                  <Rocket className="w-12 h-12 text-white" />
                </motion.div>

                <h3 className="text-white mb-4">🎉 Ideia Enviada com Sucesso!</h3>
                <p className="text-white/70 mb-6 max-w-md mx-auto">
                  Sua ideia de negócio "{titulo}" está agora no Mural de Investidores! 
                  Investidores poderão visualizar e entrar em contato.
                </p>

                <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-4 mb-6 max-w-md mx-auto">
                  <p className="text-white/80 text-sm">
                    💡 Dica: Visite o Mural de Investidores para ver sua ideia 
                    e acompanhar o interesse dos investidores!
                  </p>
                </div>

                <div className="flex gap-3 justify-center">
                  <Button
                    onClick={onClose}
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Fechar
                  </Button>
                  <Button
                    onClick={() => {
                      onClose();
                      // TODO: Navegar para o Mural de Investidores
                      toast.info('Redirecionando para o Mural de Investidores...');
                    }}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Ver Mural de Investidores
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
