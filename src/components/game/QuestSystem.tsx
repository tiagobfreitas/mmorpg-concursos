/**
 * 🎯 SISTEMA DE QUESTS COMPLETO
 * Gerenciador de missões educacionais
 */

import { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Award, BookOpen, Clock, Target } from 'lucide-react';
import { Button } from '../ui/button';
import { Quest, Question } from '../../data/quests-educacionais';

interface QuestSystemProps {
  quest: Quest;
  onComplete: (results: QuestResults) => void;
  onCancel: () => void;
}

interface QuestResults {
  questId: string;
  questName: string;
  completed: boolean;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  xpEarned: number;
  coinsEarned: number;
}

export default function QuestSystem({ quest, onComplete, onCancel }: QuestSystemProps) {
  const [currentStep, setCurrentStep] = useState<'intro' | 'questions' | 'results'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [startTime] = useState(Date.now());
  const [timeRemaining, setTimeRemaining] = useState(quest.timeLimit ? quest.timeLimit * 60 : null);

  const currentQuestion = quest.questions?.[currentQuestionIndex];
  const totalQuestions = quest.questions?.length || 0;

  // Timer
  useEffect(() => {
    if (currentStep !== 'questions' || !timeRemaining) return;

    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentStep, timeRemaining]);

  const handleSelectAnswer = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
  };

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null || !currentQuestion) return;

    setAnswers([...answers, selectedAnswer]);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    const correctAnswers = answers.filter((ans, idx) => {
      return quest.questions?.[idx]?.correta === ans;
    }).length;

    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const completed = score >= 70; // 70% para passar

    const results: QuestResults = {
      questId: quest.id,
      questName: quest.name,
      completed,
      score,
      totalQuestions,
      correctAnswers,
      timeSpent,
      xpEarned: completed ? quest.rewards.xp : Math.round(quest.rewards.xp * 0.5),
      coinsEarned: completed ? quest.rewards.coins : Math.round(quest.rewards.coins * 0.3)
    };

    setCurrentStep('results');
    setTimeout(() => onComplete(results), 3000);
  };

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return '';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // TELA DE INTRODUÇÃO
  if (currentStep === 'intro') {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-4 border-yellow-600 rounded-2xl p-8 max-w-2xl w-full">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-yellow-600 rounded-full flex items-center justify-center">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-yellow-400">{quest.name}</h2>
              <p className="text-gray-400">{quest.npcName} • {quest.materia}</p>
            </div>
          </div>

          <p className="text-gray-300 mb-6 leading-relaxed">{quest.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-gray-400">Questões</span>
              </div>
              <div className="text-2xl font-bold text-white">{totalQuestions}</div>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-orange-400" />
                <span className="text-sm text-gray-400">Tempo Limite</span>
              </div>
              <div className="text-2xl font-bold text-white">
                {quest.timeLimit ? `${quest.timeLimit} min` : 'Ilimitado'}
              </div>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-yellow-400" />
                <span className="text-sm text-gray-400">XP</span>
              </div>
              <div className="text-2xl font-bold text-yellow-400">+{quest.rewards.xp}</div>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">💰</span>
                <span className="text-sm text-gray-400">Moedas</span>
              </div>
              <div className="text-2xl font-bold text-yellow-400">+{quest.rewards.coins}</div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={onCancel}
              variant="outline"
              className="flex-1 border-gray-600"
            >
              Cancelar
            </Button>
            <Button
              onClick={() => setCurrentStep('questions')}
              className="flex-1 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700"
            >
              Começar Missão
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // TELA DE QUESTÕES
  if (currentStep === 'questions' && currentQuestion) {
    const isCorrect = selectedAnswer === currentQuestion.correta;

    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-4 border-yellow-600 rounded-2xl p-8 max-w-3xl w-full">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <span className="text-yellow-400 font-bold text-xl">
                {currentQuestionIndex + 1}/{totalQuestions}
              </span>
              <div className="h-2 w-64 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-600 to-orange-600 transition-all"
                  style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
                />
              </div>
            </div>

            {timeRemaining !== null && (
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                timeRemaining < 60 ? 'bg-red-900/50 text-red-400' : 'bg-slate-700/50 text-gray-300'
              }`}>
                <Clock className="w-5 h-5" />
                <span className="font-mono font-bold">{formatTime(timeRemaining)}</span>
              </div>
            )}
          </div>

          {/* Questão */}
          <div className="mb-6">
            <div className="bg-slate-700/30 rounded-lg p-4 mb-4">
              <p className="text-white text-lg leading-relaxed">{currentQuestion.questao}</p>
            </div>

            {currentQuestion.dica && !showExplanation && (
              <div className="bg-blue-900/30 border border-blue-600/50 rounded-lg p-3 mb-4">
                <p className="text-blue-300 text-sm">💡 {currentQuestion.dica}</p>
              </div>
            )}
          </div>

          {/* Opções */}
          <div className="space-y-3 mb-6">
            {currentQuestion.opcoes.map((opcao, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectAnswer = index === currentQuestion.correta;
              
              let bgColor = 'bg-slate-700/50 hover:bg-slate-700';
              let borderColor = 'border-gray-600';
              
              if (showExplanation) {
                if (isCorrectAnswer) {
                  bgColor = 'bg-green-900/50';
                  borderColor = 'border-green-500';
                } else if (isSelected && !isCorrect) {
                  bgColor = 'bg-red-900/50';
                  borderColor = 'border-red-500';
                }
              } else if (isSelected) {
                bgColor = 'bg-yellow-900/50';
                borderColor = 'border-yellow-500';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${bgColor} ${borderColor} ${
                    showExplanation ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-yellow-400 bg-yellow-600' : 'border-gray-500'
                    }`}>
                      <span className="text-white font-bold">{String.fromCharCode(65 + index)}</span>
                    </div>
                    <span className="text-white flex-1">{opcao}</span>
                    {showExplanation && isCorrectAnswer && (
                      <CheckCircle2 className="w-6 h-6 text-green-400" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explicação */}
          {showExplanation && (
            <div className={`rounded-lg p-4 mb-6 border-2 ${
              isCorrect 
                ? 'bg-green-900/30 border-green-600' 
                : 'bg-red-900/30 border-red-600'
            }`}>
              <div className="flex items-start gap-3">
                {isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-green-400 mt-1" />
                ) : (
                  <Circle className="w-6 h-6 text-red-400 mt-1" />
                )}
                <div>
                  <h4 className={`font-bold mb-2 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {isCorrect ? '✅ Correto!' : '❌ Incorreto!'}
                  </h4>
                  <p className="text-gray-300">{currentQuestion.explicacao}</p>
                </div>
              </div>
            </div>
          )}

          {/* Botões */}
          <div className="flex gap-3">
            {!showExplanation ? (
              <>
                <Button
                  onClick={onCancel}
                  variant="outline"
                  className="border-gray-600"
                >
                  Abandonar
                </Button>
                <Button
                  onClick={handleConfirmAnswer}
                  disabled={selectedAnswer === null}
                  className="flex-1 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 disabled:opacity-50"
                >
                  Confirmar Resposta
                </Button>
              </>
            ) : (
              <Button
                onClick={handleNextQuestion}
                className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700"
              >
                {currentQuestionIndex < totalQuestions - 1 ? 'Próxima Questão' : 'Ver Resultado'}
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // TELA DE RESULTADOS
  if (currentStep === 'results') {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    const correctAnswers = answers.filter((ans, idx) => {
      return quest.questions?.[idx]?.correta === ans;
    }).length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const passed = score >= 70;

    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-4 border-yellow-600 rounded-2xl p-8 max-w-2xl w-full text-center">
          <div className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center ${
            passed ? 'bg-green-600' : 'bg-red-600'
          }`}>
            <span className="text-6xl">{passed ? '🎉' : '😔'}</span>
          </div>

          <h2 className={`text-4xl font-bold mb-4 ${passed ? 'text-green-400' : 'text-red-400'}`}>
            {passed ? 'Quest Completa!' : 'Tente Novamente'}
          </h2>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-1">Pontuação</div>
              <div className="text-3xl font-bold text-white">{score}%</div>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-1">Acertos</div>
              <div className="text-3xl font-bold text-white">{correctAnswers}/{totalQuestions}</div>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-1">Tempo</div>
              <div className="text-3xl font-bold text-white">{formatTime(timeSpent)}</div>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-1">XP Ganho</div>
              <div className="text-3xl font-bold text-yellow-400">
                +{passed ? quest.rewards.xp : Math.round(quest.rewards.xp * 0.5)}
              </div>
            </div>
          </div>

          {passed && (
            <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4">
              <p className="text-yellow-300">
                🎁 Você ganhou: <strong>{quest.rewards.coins} moedas</strong>
                {quest.rewards.items && quest.rewards.items.length > 0 && (
                  <> e <strong>{quest.rewards.items[0]}</strong></>
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
