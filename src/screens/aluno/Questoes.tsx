import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import CoinDisplay from '../../components/CoinDisplay';
import SenseiNinja from '../../components/SenseiNinja';
import LousaExplicativa from '../../components/LousaExplicativa';
import { gerarQuestaoMatematica, gerarQuestaoConcordancia, QuestaoGerada } from '../../utils/questoesGenerator';
import { getQuestoesAleatorias, type QuestaoPortugues } from '../../data/todasQuestoes1000';

export default function Questoes({ navigate }: any) {
  const { currentMateria, addCoins, user } = useApp();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showSensei, setShowSensei] = useState(false);
  const [senseiMessage, setSenseiMessage] = useState('');
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [showLousa, setShowLousa] = useState(false);
  const [questoesGeradas, setQuestoesGeradas] = useState<QuestaoGerada[]>([]);
  const [totalQuestoes] = useState(10);

  // Gerar questões ao carregar
  useEffect(() => {
    gerarNovasQuestoes();
  }, [currentMateria]);

  const gerarNovasQuestoes = () => {
    const novasQuestoes: QuestaoGerada[] = [];
    
    for (let i = 0; i < totalQuestoes; i++) {
      if (currentMateria?.id === 'portugues') {
        // ✅ USAR AS 1000 QUESTÕES DE PORTUGUÊS!
        const questoesPort = getQuestoesAleatorias(1);
        if (questoesPort.length > 0) {
          const q = questoesPort[0];
          novasQuestoes.push({
            enunciado: q.pergunta,
            alternativas: q.alternativas.map(alt => alt.texto),
            respostaCorreta: q.alternativas.findIndex(alt => alt.letra === q.respostaCorreta),
            explicacao: q.explicacao,
            passosLousa: [
              {
                texto: `Nível: ${q.nivel}`,
                calculo: `Tópico: ${q.topico}`
              },
              {
                texto: 'Resposta Correta:',
                calculo: q.alternativas.find(alt => alt.letra === q.respostaCorreta)?.texto || '',
                destaque: true
              },
              {
                texto: 'Explicação:',
                calculo: q.explicacao
              }
            ]
          });
        }
      } else if (currentMateria?.id === 'matematica' || currentMateria?.id === 'raciocinio') {
        novasQuestoes.push(gerarQuestaoMatematica());
      } else {
        novasQuestoes.push(gerarQuestaoMatematica());
      }
    }
    
    setQuestoesGeradas(novasQuestoes);
  };
  
  if (!currentMateria || questoesGeradas.length === 0) {
    return (
      <div className="min-h-screen bg-muted p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Carregando questões...</p>
        </div>
      </div>
    );
  }

  const question = questoesGeradas[currentQuestion];
  const progress = ((currentQuestion + 1) / totalQuestoes) * 100;

  // Criar AudioContext global e reutilizável
  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = () => {
    if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  };

  // Cleanup ao desmontar componente
  useEffect(() => {
    return () => {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  const playCorrectSound = () => {
    try {
      const audioContext = getAudioContext();
      
      // Resume o contexto se estiver suspenso
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }

      const notes = [523.25, 659.25, 783.99];
      
      notes.forEach((freq, index) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = freq;
        oscillator.type = 'sine';
        
        const startTime = audioContext.currentTime + (index * 0.1);
        gainNode.gain.setValueAtTime(0.3, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + 0.2);
      });
    } catch (error) {
      console.warn('Erro ao tocar som de acerto:', error);
    }
  };

  const playErrorSound = () => {
    try {
      const audioContext = getAudioContext();
      
      // Resume o contexto se estiver suspenso
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }

      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 130.81;
      oscillator.type = 'sawtooth';
      
      gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
      console.warn('Erro ao tocar som de erro:', error);
    }
  };

  const handleAnswer = (index: number) => {
    if (showFeedback) return;
    
    setSelectedAnswer(index);
    const correct = index === question.respostaCorreta;
    setIsCorrect(correct);
    setShowFeedback(true);
    setShowLousa(false);

    if (correct) {
      playCorrectSound();
      const coins = 10;
      setEarnedCoins(coins);
      addCoins(coins);
      setSenseiMessage('Excelente, Ninja! Continue assim! 🥷');
      setShowSensei(true);
      setTimeout(() => setShowSensei(false), 3000);
    } else {
      playErrorSound();
      setSenseiMessage('Não desista! Veja a explicação na lousa! 💪');
      setShowSensei(true);
      setTimeout(() => setShowSensei(false), 3000);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < totalQuestoes - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setEarnedCoins(0);
      setShowLousa(false);
    } else {
      navigate('grade-materias');
    }
  };

  const alternativasLetras = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="min-h-screen bg-muted flex flex-col">
      {/* Header */}
      <div className={`px-4 md:px-6 pt-6 pb-4 bg-gradient-to-br ${currentMateria.color} shadow-lg`}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => navigate('grade-materias')} className="text-white hover:opacity-80 transition-opacity">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <CoinDisplay amount={user.coins} size="md" />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-white text-sm">
              <span>{currentMateria.name}</span>
              <span>Questão {currentQuestion + 1}/{totalQuestoes}</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-white rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>

      <SenseiNinja message={senseiMessage} show={showSensei} size="md" />

      <AnimatePresence>
        {earnedCoins > 0 && (
          <motion.div
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: -50 }}
            className="fixed top-1/4 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-navy px-6 py-3 rounded-full shadow-2xl font-semibold text-xl flex items-center gap-2">
              <span>+{earnedCoins}</span>
              <span>💰</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 px-4 md:px-6 py-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
              <h3 className="mb-2 text-navy">Questão {currentQuestion + 1}</h3>
              <p className="text-lg leading-relaxed">{question.enunciado}</p>
            </div>

            <div className="space-y-3">
              {question.alternativas.map((alternativa, index) => {
                let bgColor = 'bg-white hover:bg-gray-50';
                let borderColor = 'border-border';
                let textColor = 'text-foreground';

                if (showFeedback) {
                  if (index === question.respostaCorreta) {
                    bgColor = 'bg-green-100';
                    borderColor = 'border-green-500';
                    textColor = 'text-green-900';
                  } else if (index === selectedAnswer) {
                    bgColor = 'bg-red-100';
                    borderColor = 'border-red-500';
                    textColor = 'text-red-900';
                  }
                } else if (index === selectedAnswer) {
                  bgColor = 'bg-blue-50';
                  borderColor = 'border-blue-500';
                }

                return (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={showFeedback}
                    whileHover={!showFeedback ? { scale: 1.02 } : {}}
                    whileTap={!showFeedback ? { scale: 0.98 } : {}}
                    className={`w-full text-left p-4 md:p-5 rounded-2xl border-2 ${bgColor} ${borderColor} ${textColor} transition-all shadow-md disabled:cursor-not-allowed`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 flex-shrink-0 rounded-full border-2 ${borderColor} flex items-center justify-center font-semibold ${
                        showFeedback && index === question.respostaCorreta ? 'bg-green-500 text-white border-green-500' :
                        showFeedback && index === selectedAnswer ? 'bg-red-500 text-white border-red-500' :
                        'bg-white'
                      }`}>
                        {alternativasLetras[index]}
                      </div>
                      <span className="flex-1 pt-2">{alternativa}</span>
                      {showFeedback && index === question.respostaCorreta && (
                        <span className="text-2xl">✓</span>
                      )}
                      {showFeedback && index === selectedAnswer && index !== question.respostaCorreta && (
                        <span className="text-2xl">✗</span>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {showFeedback && (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-6 p-6 rounded-2xl shadow-lg ${
                      isCorrect ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'
                    }`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="text-4xl">
                        {isCorrect ? '✅' : '❌'}
                      </div>
                      <div className="flex-1">
                        <h4 className={`mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                          {isCorrect ? 'Parabéns! Resposta Correta! 🎉' : 'Ops! Resposta Incorreta'}
                        </h4>
                        <p className="text-sm mb-3">
                          <strong>Resposta Correta:</strong> {alternativasLetras[question.respostaCorreta]} - {question.alternativas[question.respostaCorreta]}
                        </p>
                        {isCorrect && (
                          <p className="text-sm text-green-700">
                            Você ganhou <strong>+{earnedCoins} moedas</strong>! 💰
                          </p>
                        )}
                      </div>
                    </div>

                    {!showLousa && question.passosLousa && question.passosLousa.length > 0 && (
                      <Button
                        onClick={() => setShowLousa(true)}
                        variant="outline"
                        className="w-full mb-4"
                        size="lg"
                      >
                        📚 Ver explicação do professor na lousa
                      </Button>
                    )}

                    {showLousa && (
                      <Button
                        onClick={() => setShowLousa(false)}
                        variant="outline"
                        className="w-full mb-4"
                        size="lg"
                      >
                        ❌ Fechar lousa
                      </Button>
                    )}

                    <Button
                      onClick={nextQuestion}
                      className="w-full"
                      size="lg"
                    >
                      {currentQuestion < totalQuestoes - 1 ? 'Próxima Questão →' : 'Finalizar'}
                    </Button>
                  </motion.div>

                  {showLousa && question.passosLousa && question.passosLousa.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="mt-6"
                    >
                      <LousaExplicativa
                        passos={question.passosLousa}
                        onComplete={() => {}}
                        autoPlay={true}
                      />
                    </motion.div>
                  )}
                </>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {!showFeedback && (
        <div className="fixed bottom-24 right-6 z-40">
          <button className="w-14 h-14 rounded-full bg-navy text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
            <Volume2 className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}