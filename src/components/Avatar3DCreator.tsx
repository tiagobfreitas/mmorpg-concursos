import { useState, useEffect } from 'react';
import { X, Camera, Upload, Sparkles, Check, ArrowRight, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Avatar3DCreatorProps {
  onClose: () => void;
  onAvatarCreated?: (avatarUrl: string) => void;
}

export default function Avatar3DCreator({ onClose, onAvatarCreated }: Avatar3DCreatorProps) {
  const { user, updateUser } = useApp();
  const [step, setStep] = useState<'intro' | 'method' | 'creating' | 'preview'>('intro');
  const [avatarUrl, setAvatarUrl] = useState<string>(user.avatar3D || '');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Listener para mensagens do Ready Player Me iframe
    const handleMessage = (event: MessageEvent) => {
      // Verificar origem por segurança
      if (event.origin !== 'https://demo.readyplayer.me') return;

      const eventName = event.data?.eventName;

      if (eventName === 'v1.avatar.exported') {
        const url = event.data.data.url;
        setAvatarUrl(url);
        setStep('preview');
        setIsLoading(false);
      }

      if (eventName === 'v1.frame.ready') {
        console.log('Ready Player Me carregado!');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleSaveAvatar = () => {
    updateUser({ avatar3D: avatarUrl });
    if (onAvatarCreated) {
      onAvatarCreated(avatarUrl);
    }
    onClose();
  };

  const handleStartCreation = () => {
    setStep('creating');
    setIsLoading(true);
  };

  const handleRestart = () => {
    setStep('method');
    setAvatarUrl('');
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-[#1B2838] to-[#0D1B2A] rounded-2xl max-w-6xl w-full max-h-[95vh] overflow-y-auto border-2 border-purple-500/50 relative">
        
        {/* Botão Fechar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors z-10"
        >
          <X className="w-6 h-6 text-gray-400" />
        </button>

        {/* INTRO - Apresentação */}
        {step === 'intro' && (
          <div className="p-8 md:p-12 text-center">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-16 h-16 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Crie Seu Avatar 3D
              </h1>
              <p className="text-xl text-gray-300 mb-2">
                Tecnologia de última geração para criar um avatar que parece com VOCÊ!
              </p>
              <p className="text-gray-400">
                Powered by Ready Player Me ✨
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
              <div className="bg-[#0D1B2A] rounded-xl p-6 border-2 border-purple-500/30">
                <div className="text-5xl mb-4">📸</div>
                <h3 className="text-xl font-bold text-white mb-2">Tire uma Selfie</h3>
                <p className="text-gray-400 text-sm">
                  Nossa IA analisa suas características faciais automaticamente
                </p>
              </div>

              <div className="bg-[#0D1B2A] rounded-xl p-6 border-2 border-pink-500/30">
                <div className="text-5xl mb-4">🎨</div>
                <h3 className="text-xl font-bold text-white mb-2">Personalize</h3>
                <p className="text-gray-400 text-sm">
                  Ajuste cabelo, roupas, acessórios e muito mais
                </p>
              </div>

              <div className="bg-[#0D1B2A] rounded-xl p-6 border-2 border-blue-500/30">
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-white mb-2">Use na Plataforma</h3>
                <p className="text-gray-400 text-sm">
                  Seu avatar aparecerá no perfil, ranking, hall e muito mais
                </p>
              </div>
            </div>

            <button
              onClick={() => setStep('method')}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl transition-all text-lg flex items-center gap-2 mx-auto"
            >
              Começar Agora
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* METHOD - Escolha do Método */}
        {step === 'method' && (
          <div className="p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Como você quer criar seu avatar?</h2>
              <p className="text-gray-400">Escolha a melhor opção para você</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Opção 1: Com Foto */}
              <button
                onClick={handleStartCreation}
                className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-left hover:scale-105 transition-transform group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">Com Foto</h3>
                      <span className="bg-green-400 text-green-900 px-3 py-1 rounded-full text-xs font-bold">
                        RECOMENDADO ✨
                      </span>
                    </div>
                  </div>

                  <p className="text-white/90 mb-4">
                    Tire uma selfie ou faça upload de uma foto. Nossa IA criará um avatar baseado nas suas características.
                  </p>

                  <div className="space-y-2 text-sm text-white/80">
                    <p className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      Reconhecimento facial por IA
                    </p>
                    <p className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      Resultado em 30 segundos
                    </p>
                    <p className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      Mais realista e personalizado
                    </p>
                  </div>
                </div>
              </button>

              {/* Opção 2: Personalização Manual */}
              <button
                onClick={handleStartCreation}
                className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 text-left hover:scale-105 transition-transform group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">Criar do Zero</h3>
                      <span className="bg-blue-400 text-blue-900 px-3 py-1 rounded-full text-xs font-bold">
                        CUSTOMIZAÇÃO TOTAL
                      </span>
                    </div>
                  </div>

                  <p className="text-white/90 mb-4">
                    Crie seu avatar do zero escolhendo cada detalhe: rosto, cabelo, corpo, roupas e acessórios.
                  </p>

                  <div className="space-y-2 text-sm text-white/80">
                    <p className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-400" />
                      Controle total de todos os detalhes
                    </p>
                    <p className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-400" />
                      Centenas de opções de customização
                    </p>
                    <p className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-400" />
                      Não precisa de foto
                    </p>
                  </div>
                </div>
              </button>
            </div>

            <div className="text-center mt-8">
              <button
                onClick={() => setStep('intro')}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ← Voltar
              </button>
            </div>
          </div>
        )}

        {/* CREATING - Criador Ready Player Me */}
        {step === 'creating' && (
          <div className="p-4 md:p-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-white mb-2">Criando Seu Avatar 3D</h2>
              <p className="text-gray-400">Use a interface abaixo para criar e personalizar seu avatar</p>
              {isLoading && (
                <div className="mt-4 flex items-center justify-center gap-2 text-purple-400">
                  <div className="w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
                  <span>Carregando criador de avatares...</span>
                </div>
              )}
            </div>

            {/* Ready Player Me iFrame */}
            <div className="bg-[#0D1B2A] rounded-xl overflow-hidden border-2 border-purple-500/30">
              <iframe
                src="https://demo.readyplayer.me/avatar?frameApi"
                allow="camera *; microphone *; clipboard-write"
                className="w-full h-[600px] md:h-[700px]"
                style={{ border: 'none' }}
                title="Avatar Creator"
              />
            </div>

            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm mb-4">
                💡 Dica: Depois de criar seu avatar, clique em "Done" ou "Export" para finalizar
              </p>
              <button
                onClick={() => setStep('method')}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ← Voltar e escolher outro método
              </button>
            </div>
          </div>
        )}

        {/* PREVIEW - Visualização e Confirmação */}
        {step === 'preview' && avatarUrl && (
          <div className="p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="inline-block p-3 bg-green-500/20 rounded-full mb-4">
                <Check className="w-12 h-12 text-green-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Avatar Criado com Sucesso! 🎉</h2>
              <p className="text-gray-400">Veja como ficou incrível!</p>
            </div>

            <div className="max-w-2xl mx-auto">
              {/* Visualizador 3D */}
              <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl p-8 border-2 border-purple-500/30 mb-6">
                <model-viewer
                  src={avatarUrl}
                  alt="Seu Avatar 3D"
                  auto-rotate
                  camera-controls
                  shadow-intensity="1"
                  environment-image="neutral"
                  exposure="1"
                  style={{ 
                    width: '100%', 
                    height: '500px',
                    background: 'transparent'
                  }}
                  className="rounded-xl"
                />
                
                <p className="text-center text-gray-400 text-sm mt-4">
                  🖱️ Arraste para rotacionar • 🔍 Role para zoom • 👆 Toque para interagir
                </p>
              </div>

              {/* Informações */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-[#0D1B2A] rounded-xl p-4 border-2 border-green-500/30">
                  <div className="flex items-center gap-3">
                    <Check className="w-6 h-6 text-green-400" />
                    <div>
                      <p className="text-white font-semibold">Qualidade 3D</p>
                      <p className="text-gray-400 text-sm">Alta resolução</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0D1B2A] rounded-xl p-4 border-2 border-blue-500/30">
                  <div className="flex items-center gap-3">
                    <Check className="w-6 h-6 text-blue-400" />
                    <div>
                      <p className="text-white font-semibold">Compatível</p>
                      <p className="text-gray-400 text-sm">Todos os dispositivos</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleRestart}
                  className="flex-1 px-6 py-4 bg-[#0D1B2A] hover:bg-[#1B2838] text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 border-2 border-gray-700"
                >
                  <RotateCcw className="w-5 h-5" />
                  Criar Outro Avatar
                </button>

                <button
                  onClick={handleSaveAvatar}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Salvar e Usar Avatar
                </button>
              </div>

              <p className="text-center text-gray-400 text-sm mt-4">
                Seu avatar aparecerá em: Perfil • Ranking • Hall • Comunidade • Minha Casa
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Adicionar Script do Model Viewer */}
      <script 
        type="module" 
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.3.0/model-viewer.min.js"
      />
    </div>
  );
}
