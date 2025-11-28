import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import type { Tutorial, TutorialStep } from '../data/tutorialsData';

interface TutorialOverlayProps {
  tutorial: Tutorial;
  onClose: () => void;
  onComplete: () => void;
}

export default function TutorialOverlay({ tutorial, onClose, onComplete }: TutorialOverlayProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [highlightedElement, setHighlightedElement] = useState<HTMLElement | null>(null);

  const currentStep = tutorial.steps[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === tutorial.steps.length - 1;
  const progress = ((currentStepIndex + 1) / tutorial.steps.length) * 100;

  useEffect(() => {
    // Encontrar e destacar o elemento alvo
    if (currentStep.targetElement) {
      const element = document.querySelector(currentStep.targetElement) as HTMLElement;
      if (element) {
        setHighlightedElement(element);
        // Scroll suave até o elemento
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      setHighlightedElement(null);
    }
  }, [currentStep]);

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  // Calcular posição do tooltip baseado no elemento destacado
  const getTooltipPosition = () => {
    if (!highlightedElement) {
      return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
    }

    const rect = highlightedElement.getBoundingClientRect();
    const position = currentStep.position;

    switch (position) {
      case 'top':
        return {
          top: `${rect.top - 20}px`,
          left: `${rect.left + rect.width / 2}px`,
          transform: 'translate(-50%, -100%)'
        };
      case 'bottom':
        return {
          top: `${rect.bottom + 20}px`,
          left: `${rect.left + rect.width / 2}px`,
          transform: 'translate(-50%, 0)'
        };
      case 'left':
        return {
          top: `${rect.top + rect.height / 2}px`,
          left: `${rect.left - 20}px`,
          transform: 'translate(-100%, -50%)'
        };
      case 'right':
        return {
          top: `${rect.top + rect.height / 2}px`,
          left: `${rect.right + 20}px`,
          transform: 'translate(0, -50%)'
        };
      default:
        return {
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)'
        };
    }
  };

  const tooltipPosition = getTooltipPosition();

  return (
    <>
      {/* Overlay Escuro com Spotlight */}
      <div className="fixed inset-0 z-[9998] pointer-events-none">
        {highlightedElement && (
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <mask id="spotlight-mask">
                <rect width="100%" height="100%" fill="white" />
                <rect
                  x={highlightedElement.getBoundingClientRect().left - 8}
                  y={highlightedElement.getBoundingClientRect().top - 8}
                  width={highlightedElement.getBoundingClientRect().width + 16}
                  height={highlightedElement.getBoundingClientRect().height + 16}
                  rx="12"
                  fill="black"
                />
              </mask>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill="rgba(0, 0, 0, 0.75)"
              mask="url(#spotlight-mask)"
            />
          </svg>
        )}
        {!highlightedElement && (
          <div className="absolute inset-0 bg-black/75" />
        )}
      </div>

      {/* Highlight Ring ao redor do elemento */}
      {highlightedElement && (
        <div
          className="fixed z-[9999] pointer-events-none border-4 border-[#E63946] rounded-xl animate-pulse"
          style={{
            top: `${highlightedElement.getBoundingClientRect().top - 8}px`,
            left: `${highlightedElement.getBoundingClientRect().left - 8}px`,
            width: `${highlightedElement.getBoundingClientRect().width + 16}px`,
            height: `${highlightedElement.getBoundingClientRect().height + 16}px`
          }}
        />
      )}

      {/* Tooltip do Tutorial */}
      <div
        className="fixed z-[10000] pointer-events-auto animate-fade-in"
        style={tooltipPosition}
      >
        <div className="bg-gradient-to-br from-[#1B2838] to-[#0D1B2A] border-2 border-[#E63946] rounded-2xl shadow-2xl max-w-md w-[90vw] md:w-[500px]">
          {/* Header */}
          <div className="p-4 border-b border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">{tutorial.icon}</div>
              <div>
                <h3 className="font-bold text-white">{tutorial.title}</h3>
                <p className="text-xs text-gray-400">
                  Passo {currentStepIndex + 1} de {tutorial.steps.length}
                </p>
              </div>
            </div>
            <button
              onClick={handleSkip}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="px-4 pt-2">
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#E63946] to-[#3A86FF] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Emoji/Imagem Grande */}
            {currentStep.image && (
              <div className="text-6xl text-center mb-4 animate-bounce-slow">
                {currentStep.image}
              </div>
            )}

            {/* Título do Step */}
            <h4 className="text-xl font-bold text-white mb-3 text-center">
              {currentStep.title}
            </h4>

            {/* Descrição */}
            <p className="text-gray-300 text-center leading-relaxed whitespace-pre-line">
              {currentStep.description}
            </p>

            {/* Ação Sugerida */}
            {currentStep.action && (
              <div className="mt-4 p-3 bg-[#3A86FF]/20 border border-[#3A86FF] rounded-lg">
                <p className="text-sm text-[#3A86FF] font-semibold text-center">
                  👉 {currentStep.action}
                </p>
              </div>
            )}
          </div>

          {/* Footer com Botões */}
          <div className="p-4 border-t border-gray-700 flex items-center justify-between gap-3">
            {/* Botão Voltar */}
            <button
              onClick={handlePrevious}
              disabled={isFirstStep}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isFirstStep
                  ? 'opacity-50 cursor-not-allowed text-gray-500'
                  : 'hover:bg-gray-700 text-white'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Voltar</span>
            </button>

            {/* Botão Pular */}
            <button
              onClick={handleSkip}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Pular Tutorial
            </button>

            {/* Botão Próximo/Concluir */}
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-2 bg-[#E63946] hover:bg-[#C1121F] text-white rounded-lg transition-all font-semibold"
            >
              {isLastStep ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Concluir</span>
                </>
              ) : (
                <>
                  <span>Próximo</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Seta apontando para o elemento (se houver) */}
        {highlightedElement && currentStep.position !== 'center' && (
          <div
            className={`absolute w-0 h-0 ${
              currentStep.position === 'top'
                ? 'border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-[#E63946] top-full left-1/2 -translate-x-1/2'
                : currentStep.position === 'bottom'
                ? 'border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-[#E63946] bottom-full left-1/2 -translate-x-1/2'
                : currentStep.position === 'left'
                ? 'border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-[#E63946] left-full top-1/2 -translate-y-1/2'
                : 'border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-[#E63946] right-full top-1/2 -translate-y-1/2'
            }`}
          />
        )}
      </div>
    </>
  );
}
