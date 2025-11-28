import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Clock, CheckCircle, XCircle, Trophy } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { DailyMission, MissionQuestion } from '../../types/mission';
import { useSounds } from '../../hooks/useSounds';

interface MissaoQuestoesProps {
  navigate: (screen: string, data?: any) => void;
  mission: DailyMission;
}

export default function MissaoQuestoes({ navigate, mission }: MissaoQuestoesProps) {
  // Proteção contra mission undefined
  if (!mission) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Missão não encontrada</h2>
          <p className="text-gray-600 mb-6">A missão que você está tentando acessar não existe ou não foi carregada corretamente.</p>
          <Button onClick={() => navigate('missoes')} className="w-full">
            Voltar para Missões
          </Button>
        </div>
      </div>
    );
  }

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [timeLeft, setTimeLeft] = useState(mission.timeLimit ? mission.timeLimit * 60 : null);
  const [showCompletion, setShowCompletion] = useState(false);

  const { playCorrectSound, playWrongSound, playCoinSound } = useSounds();

  const currentQuestion = mission.questions[currentQuestionIndex];
  const totalQuestions = mission.questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  // Timer
  useEffect(() => {
    if (!timeLeft) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null || prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (optionId: string) => {
    if (showFeedback) return;
    setSelectedAnswer(optionId);
  };

  const handleConfirm = () => {
    if (!selectedAnswer) return;

    setShowFeedback(true);
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
      playCorrectSound();
    } else {
      playWrongSound();
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      // Missão completa!
      playCoinSound();
      setShowCompletion(true);
    }
  };

  const handleFinish = () => {
    navigate('missoes');
  };

  const getAnswerColor = (optionId: string) => {
    if (!showFeedback) {
      return selectedAnswer === optionId
        ? 'border-[#3A86FF] bg-blue-50'
        : 'border-gray-300 hover:border-[#3A86FF] hover:bg-blue-50';
    }

    if (optionId === currentQuestion.correctAnswer) {
      return 'border-green-500 bg-green-100';
    }

    if (optionId === selectedAnswer && optionId !== currentQuestion.correctAnswer) {
      return 'border-red-500 bg-red-100';
    }

    return 'border-gray-300 opacity-50';
  };

  // Tela de conclusão
  if (showCompletion) {
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    const passed = percentage >= 70;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 text-center"
        >
          {/* Confetti animation */}
          {passed && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(50)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-2xl"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: '-10%',
                  }}
                  animate={{
                    y: ['0vh', '110vh'],
                    rotate: [0, 360],
                    opacity: [1, 0],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    delay: Math.random() * 0.5,
                  }}
                >
                  {['🎉', '🎊', '⭐', '🏆', '💰', '🎯'][Math.floor(Math.random() * 6)]}
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-8xl mb-6">
            {passed ? '🏆' : '😅'}
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            {passed ? 'Missão Concluída!' : 'Quase lá!'}
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-6">
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <div className="text-3xl font-bold text-[#3A86FF]">{correctAnswers}</div>
                <div className="text-sm text-gray-600">Acertos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#E63946]">{totalQuestions - correctAnswers}</div>
                <div className="text-sm text-gray-600">Erros</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#FFBE0B]">{percentage}%</div>
                <div className="text-sm text-gray-600">Precisão</div>
              </div>
            </div>

            {passed ? (
              <div className="bg-green-100 border-2 border-green-400 rounded-xl p-4">
                <Trophy className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="font-bold text-green-800 mb-2">Recompensa Desbloqueada!</p>
                <div className="flex items-center justify-center gap-2 text-lg">
                  <span>{mission.reward.icon}</span>
                  <span className="font-bold">{mission.reward.name}</span>
                  <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-bold">
                    +{mission.reward.value} pts
                  </span>
                </div>
              </div>
            ) : (
              <div className="bg-yellow-100 border-2 border-yellow-400 rounded-xl p-4">
                <p className="text-yellow-800">
                  Você precisa de pelo menos 70% de acertos para desbloquear a recompensa. Tente novamente! 💪
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            {!passed && (
              <Button
                onClick={() => {
                  setShowCompletion(false);
                  setCurrentQuestionIndex(0);
                  setCorrectAnswers(0);
                  setSelectedAnswer(null);
                  setShowFeedback(false);
                  setTimeLeft(mission.timeLimit ? mission.timeLimit * 60 : null);
                }}
                size="lg"
                className="flex-1 bg-[#3A86FF]"
              >
                🔄 Tentar Novamente
              </Button>
            )}
            <Button
              onClick={handleFinish}
              size="lg"
              className={`flex-1 ${passed ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-gray-600'}`}
            >
              {passed ? '✅ Ir para Minha Casa' : 'Voltar às Missões'}
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F4FF] to-[#FFE5E5]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0D1B2A] to-[#3A86FF] px-4 md:px-8 lg:px-12 py-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Button
              onClick={() => navigate('missoes')}
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Sair
            </Button>

            {timeLeft !== null && (
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-white font-bold text-lg">{formatTime(timeLeft)}</span>
              </div>
            )}
          </div>

          <div className="text-white mb-4">
            <h2 className="text-xl md:text-2xl mb-1">{mission.title}</h2>
            <p className="text-white/80 text-sm">
              Questão {currentQuestionIndex + 1} de {totalQuestions}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-[#FFBE0B] to-[#E63946] h-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="px-4 md:px-8 lg:px-12 py-8">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
            >
              {/* Pergunta */}
              <div className="mb-8">
                <div className="inline-block bg-[#3A86FF] text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
                  Questão {currentQuestionIndex + 1}
                </div>
                <h3 className="text-xl md:text-2xl text-gray-800 leading-relaxed">
                  {currentQuestion.question}
                </h3>
              </div>

              {/* Opções */}
              <div className="space-y-3 mb-8">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswerSelect(option.id)}
                    disabled={showFeedback}
                    className={`w-full text-left p-4 md:p-5 rounded-xl border-2 transition-all ${getAnswerColor(
                      option.id
                    )} ${!showFeedback ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        showFeedback && option.id === currentQuestion.correctAnswer
                          ? 'bg-green-500 text-white'
                          : showFeedback && option.id === selectedAnswer
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}>
                        {option.id.toUpperCase()}
                      </div>
                      <span className="flex-1 text-gray-800">{option.text}</span>
                      {showFeedback && option.id === currentQuestion.correctAnswer && (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      )}
                      {showFeedback && option.id === selectedAnswer && option.id !== currentQuestion.correctAnswer && (
                        <XCircle className="w-6 h-6 text-red-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Explicação (após responder) */}
              {showFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`border-l-4 p-4 rounded-r-lg mb-6 ${
                    selectedAnswer === currentQuestion.correctAnswer
                      ? 'bg-green-50 border-green-500'
                      : 'bg-red-50 border-red-500'
                  }`}
                >
                  <p className="font-bold text-gray-800 mb-2">
                    {selectedAnswer === currentQuestion.correctAnswer ? '✅ Correto!' : '❌ Incorreto'}
                  </p>
                  <p className="text-gray-700 text-sm">{currentQuestion.explanation}</p>
                </motion.div>
              )}

              {/* Ações */}
              <div className="flex gap-3">
                {!showFeedback ? (
                  <Button
                    onClick={handleConfirm}
                    disabled={!selectedAnswer}
                    size="lg"
                    className="w-full bg-gradient-to-r from-[#3A86FF] to-[#E63946]"
                  >
                    Confirmar Resposta
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    size="lg"
                    className="w-full bg-gradient-to-r from-green-500 to-green-600"
                  >
                    {currentQuestionIndex < totalQuestions - 1 ? 'Próxima Questão →' : 'Finalizar Missão 🏆'}
                  </Button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
