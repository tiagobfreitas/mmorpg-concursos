import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Gift, Users, TrendingUp, DollarSign, Calendar, Star, CheckCircle, Sparkles, QrCode, CreditCard } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import { QRCodeDoacao } from './QRCodeDoacao';

interface PapaiNoelSocialProps {
  onClose: () => void;
}

const mensagensNoel = [
  "Ho ho ho! A generosidade aquece os corações! 🎅",
  "Cada doação é um presente para quem mais precisa! 🎁",
  "Juntos podemos fazer a diferença! ❤️",
  "O verdadeiro espírito natalino é compartilhar! ⭐",
  "Sua doação transforma vidas! 🌟",
  "Pequenos gestos, grandes mudanças! 💝"
];

export function PapaiNoelSocial({ onClose }: PapaiNoelSocialProps) {
  const { user } = useApp();
  const [step, setStep] = useState<'intro' | 'doar' | 'metodo-pagamento' | 'qrcode' | 'processando' | 'sucesso'>('intro');
  const [mensagemIndex, setMensagemIndex] = useState(0);
  const [valorDoacao, setValorDoacao] = useState('');
  const [mensagemDoador, setMensagemDoador] = useState('');
  const [anonimo, setAnonimo] = useState(false);

  // Estatísticas (mock - futuro virá do backend)
  const [stats] = useState({
    totalArrecadado: 127500,
    totalDoadores: 342,
    familiasAjudadas: 156,
    presentesEntregues: 428,
    meta: 250000
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMensagemIndex((prev) => (prev + 1) % mensagensNoel.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(value);
  };

  const handleDoacao = () => {
    if (!valorDoacao || parseFloat(valorDoacao) < 100) {
      toast.error('Valor mínimo de doação: R$ 1,00');
      return;
    }

    setStep('processando');

    // Simular processamento
    setTimeout(() => {
      // Salvar doação
      const savedDoacoes = localStorage.getItem('doacoesPapaiNoel');
      const doacoes = savedDoacoes ? JSON.parse(savedDoacoes) : [];
      
      const novaDoacao = {
        id: `doacao-${Date.now()}`,
        userId: user.id,
        userName: anonimo ? 'Doador Anônimo' : user.name,
        valor: parseFloat(valorDoacao) / 100,
        mensagem: mensagemDoador,
        data: new Date(),
        anonimo
      };

      doacoes.push(novaDoacao);
      localStorage.setItem('doacoesPapaiNoel', JSON.stringify(doacoes));

      setStep('sucesso');
      toast.success('🎅 Doação realizada com sucesso!');
    }, 2000);
  };

  const percentualMeta = (stats.totalArrecadado / stats.meta) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-gradient-to-br from-red-900 via-green-900 to-red-900 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Natalino */}
        <div className="relative h-56 bg-gradient-to-r from-red-600 via-green-600 to-red-600 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1734570983963-bcd387d45621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW50YSUyMGNsYXVzJTIwY2hyaXN0bWFzJTIwZ2l2aW5nfGVufDF8fHx8MTc2Mzk2MjUzMnww&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-20" />
          
          {/* Neve caindo */}
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full"
                initial={{ 
                  x: Math.random() * 100 + '%', 
                  y: -20,
                  opacity: 0.8
                }}
                animate={{ 
                  y: '120vh',
                  opacity: [0.8, 0.4, 0]
                }}
                transition={{
                  duration: 5 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 3
                }}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", damping: 10 }}
              className="text-8xl mb-3"
            >
              🎅
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white text-center"
            >
              Papai Noel Social
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3 mt-3 border border-white/30"
            >
              <div className="text-white text-center font-bold text-2xl mb-1">
                PROJETO AMAI
              </div>
              <div className="text-white/90 text-sm">
                Diretora: Vinilce
              </div>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-white/90 text-center mt-3 text-lg"
            >
              Transformando doações em sorrisos ❤️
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
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-14rem)]">
          <AnimatePresence mode="wait">
            {step === 'intro' && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {/* Mensagem rotativa */}
                <motion.div
                  key={mensagemIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-6 text-center"
                >
                  <Sparkles className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                  <p className="text-white text-lg italic">
                    {mensagensNoel[mensagemIndex]}
                  </p>
                </motion.div>

                {/* Estatísticas */}
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h3 className="text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    Impacto Social - 20% de Tudo que Entra
                  </h3>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-4 text-center">
                      <DollarSign className="w-6 h-6 text-green-400 mx-auto mb-2" />
                      <div className="text-2xl text-white font-bold">
                        {formatCurrency(stats.totalArrecadado)}
                      </div>
                      <div className="text-white/70 text-xs">Arrecadado</div>
                    </div>

                    <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-4 text-center">
                      <Users className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <div className="text-2xl text-white font-bold">
                        {stats.totalDoadores}
                      </div>
                      <div className="text-white/70 text-xs">Doadores</div>
                    </div>

                    <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl p-4 text-center">
                      <Heart className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <div className="text-2xl text-white font-bold">
                        {stats.familiasAjudadas}
                      </div>
                      <div className="text-white/70 text-xs">Famílias</div>
                    </div>

                    <div className="bg-orange-500/20 border border-orange-500/30 rounded-xl p-4 text-center">
                      <Gift className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                      <div className="text-2xl text-white font-bold">
                        {stats.presentesEntregues}
                      </div>
                      <div className="text-white/70 text-xs">Presentes</div>
                    </div>
                  </div>

                  {/* Barra de Meta */}
                  <div className="mb-4">
                    <div className="flex justify-between text-white/70 text-sm mb-2">
                      <span>Meta 2024: {formatCurrency(stats.meta)}</span>
                      <span>{percentualMeta.toFixed(1)}%</span>
                    </div>
                    <div className="h-4 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentualMeta}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                      />
                    </div>
                  </div>

                  <p className="text-white/70 text-sm text-center">
                    🎯 Faltam apenas {formatCurrency(stats.meta - stats.totalArrecadado)} para atingir nossa meta!
                  </p>
                </div>

                {/* Como Funciona */}
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h3 className="text-white mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400" />
                    Como Funciona
                  </h3>

                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">1</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white mb-1">Você Doa</h4>
                        <p className="text-white/70 text-sm">
                          Faça sua doação de qualquer valor. Toda contribuição é importante!
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">2</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white mb-1">Transformamos em Presentes</h4>
                        <p className="text-white/70 text-sm">
                          Compramos alimentos, roupas, brinquedos e itens essenciais.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">3</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white mb-1">Papai Noel Entrega</h4>
                        <p className="text-white/70 text-sm">
                          Levamos alegria e esperança para famílias carentes.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">4</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white mb-1">Transparência Total</h4>
                        <p className="text-white/70 text-sm">
                          Veja fotos, vídeos e relatórios de cada entrega realizada!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 20% Automático */}
                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-2 border-green-500/50 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white">20% Automático</h3>
                      <p className="text-green-300 text-sm">Compromisso Social</p>
                    </div>
                  </div>
                  <p className="text-white/80">
                    <strong>20% de toda receita</strong> da plataforma (patrocínios, investimentos, 
                    premium) é automaticamente destinado ao fundo social. Além disso, você pode 
                    fazer doações diretas para potencializar o impacto! 🎁
                  </p>
                </div>

                {/* CTAs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    onClick={() => setStep('doar')}
                    size="lg"
                    className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white"
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    Fazer Doação
                  </Button>
                  <Button
                    onClick={() => {
                      onClose();
                      // TODO: Navegar para galeria de impacto
                    }}
                    size="lg"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    <Gift className="w-5 h-5 mr-2" />
                    Ver Entregas
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 'doar' && (
              <motion.div
                key="doar"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h3 className="text-white mb-4">💝 Fazer uma Doação</h3>

                  {/* Valor */}
                  <div className="mb-4">
                    <label className="text-white/80 text-sm mb-2 block">
                      Valor da Doação *
                    </label>
                    <Input
                      value={valorDoacao}
                      onChange={(e) => {
                        const numbers = e.target.value.replace(/\D/g, '');
                        setValorDoacao(numbers);
                      }}
                      placeholder="R$ 0,00"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 text-xl"
                    />
                    {valorDoacao && (
                      <p className="text-green-400 text-lg mt-2 font-bold">
                        {formatCurrency(parseFloat(valorDoacao) / 100)}
                      </p>
                    )}
                  </div>

                  {/* Valores sugeridos */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[1000, 2000, 5000, 10000, 20000, 50000].map((valor) => (
                      <button
                        key={valor}
                        onClick={() => setValorDoacao(String(valor))}
                        className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg p-3 text-white transition-all"
                      >
                        {formatCurrency(valor / 100)}
                      </button>
                    ))}
                  </div>

                  {/* Mensagem */}
                  <div className="mb-4">
                    <label className="text-white/80 text-sm mb-2 block">
                      Mensagem (opcional)
                    </label>
                    <Textarea
                      value={mensagemDoador}
                      onChange={(e) => setMensagemDoador(e.target.value)}
                      placeholder="Deixe uma mensagem de amor e esperança..."
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                      rows={3}
                    />
                  </div>

                  {/* Anônimo */}
                  <div className="mb-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={anonimo}
                        onChange={(e) => setAnonimo(e.target.checked)}
                        className="w-5 h-5 rounded"
                      />
                      <span className="text-white/80">Quero doar anonimamente</span>
                    </label>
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
                      onClick={() => setStep('metodo-pagamento')}
                      className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white"
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      Confirmar Doação
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'metodo-pagamento' && (
              <motion.div
                key="metodo-pagamento"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h3 className="text-white mb-4">💳 Escolha o Método de Pagamento</h3>
                  
                  <p className="text-white/70 text-sm mb-6">
                    Valor: <strong className="text-green-400 text-xl">{formatCurrency(parseFloat(valorDoacao) / 100)}</strong>
                  </p>

                  <div className="space-y-3">
                    {/* PIX QR Code */}
                    <button
                      onClick={() => setStep('qrcode')}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl p-4 flex items-center gap-4 transition-all"
                    >
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                        <QrCode className="w-6 h-6" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-bold">PIX com QR Code</div>
                        <div className="text-sm text-white/80">Pagamento instantâneo</div>
                      </div>
                      <div className="text-2xl">→</div>
                    </button>

                    {/* Cartão de Crédito */}
                    <button
                      onClick={handleDoacao}
                      className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl p-4 flex items-center gap-4 transition-all"
                    >
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                        <CreditCard className="w-6 h-6" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-bold">Cartão de Crédito</div>
                        <div className="text-sm text-white/80">Parcelamento disponível</div>
                      </div>
                      <div className="text-2xl">→</div>
                    </button>
                  </div>

                  <Button
                    onClick={() => setStep('doar')}
                    variant="outline"
                    className="w-full mt-4 border-white/20 text-white hover:bg-white/10"
                  >
                    Voltar
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 'qrcode' && (
              <motion.div
                key="qrcode"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <QRCodeDoacao 
                  valor={parseFloat(valorDoacao)} 
                  onConfirm={handleDoacao}
                  onCancel={() => setStep('metodo-pagamento')}
                />
              </motion.div>
            )}

            {step === 'processando' && (
              <motion.div
                key="processando"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                    scale: { duration: 1, repeat: Infinity }
                  }}
                  className="text-8xl mb-6"
                >
                  🎅
                </motion.div>
                <h3 className="text-white mb-2">Processando sua doação...</h3>
                <p className="text-white/60 text-center">
                  O Papai Noel está preparando os presentes! ❤️
                </p>
              </motion.div>
            )}

            {step === 'sucesso' && (
              <motion.div
                key="sucesso"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", damping: 10 }}
                  className="text-8xl mb-6"
                >
                  🎁
                </motion.div>

                <h3 className="text-white mb-4">❤️ Doação Realizada com Sucesso!</h3>
                <p className="text-white/70 mb-6 max-w-md mx-auto">
                  Muito obrigado por sua generosidade! Sua doação de{' '}
                  <strong className="text-green-400">
                    {formatCurrency(parseFloat(valorDoacao) / 100)}
                  </strong>{' '}
                  vai transformar vidas!
                </p>

                <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-6 mb-6 max-w-md mx-auto">
                  <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                  <p className="text-white/80 text-sm mb-2">
                    ✅ Doação registrada com sucesso
                  </p>
                  <p className="text-white/80 text-sm mb-2">
                    📧 Recibo enviado para seu email
                  </p>
                  <p className="text-white/80 text-sm">
                    📸 Você receberá fotos das entregas!
                  </p>
                </div>

                <Button
                  onClick={onClose}
                  className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white"
                >
                  Fechar
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}