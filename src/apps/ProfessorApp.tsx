import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { ChevronLeft, Upload, Video, FileText, BookOpen, LogOut } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import PersonalizarAvatar from '../screens/aluno/PersonalizarAvatar';
import BannersSlider from '../components/BannersSlider';

interface ProfessorAppProps {
  navigateToApp: (app: 'aluno' | 'professor' | 'admin') => void;
}

export default function ProfessorApp({ navigateToApp }: ProfessorAppProps) {
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'upload' | 'personalizar-avatar'>('dashboard');
  const { user, concursos } = useApp();

  const navigate = (screen: 'dashboard' | 'upload' | 'personalizar-avatar') => {
    setCurrentScreen(screen);
  };

  const handleLogout = () => {
    // Redirecionar para app aluno (login)
    navigateToApp('aluno');
  };

  // Personalizar Avatar
  if (currentScreen === 'personalizar-avatar') {
    return <PersonalizarAvatar navigate={navigate} />;
  }

  // Dashboard do Professor
  if (currentScreen === 'dashboard') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 shadow-lg">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="mb-2">Painel do Professor</h1>
                <p className="text-white/90">Olá, Prof. {user.name}</p>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair da Conta
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* Avatar & Quick Access */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => navigate('personalizar-avatar')}
              className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white text-left shadow-lg hover:scale-105 transition-transform"
            >
              <div className="flex items-center gap-4">
                <div className="text-6xl">🥷</div>
                <div className="flex-1">
                  <h3 className="text-white mb-2">Meu Avatar</h3>
                  <p className="text-white/80 text-sm mb-3">
                    Personalize seu perfil ninja
                  </p>
                  <div className="inline-block bg-white/20 rounded-lg px-4 py-2 text-sm">
                    ✨ Tudo desbloqueado para professores!
                  </div>
                </div>
              </div>
            </button>

            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
              <div className="flex items-center gap-4">
                <div className="text-6xl">📊</div>
                <div className="flex-1">
                  <h3 className="text-white mb-2">Status</h3>
                  <p className="text-white/80 text-sm">
                    Professor Ativo
                  </p>
                  <div className="mt-3 space-y-1 text-sm">
                    <p className="text-white/90">Acesso: Total</p>
                    <p className="text-white/90">Nível: Master</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Banners/Anúncios - Sincronizado com Admin */}
          <div>
            <h3 className="mb-4">📢 Anúncios e Novidades</h3>
            <BannersSlider />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Video className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Vídeos</p>
                  <p className="text-2xl font-semibold">12</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">PDFs</p>
                  <p className="text-2xl font-semibold">8</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Matérias</p>
                  <p className="text-2xl font-semibold">3</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="mb-4">Ações Rápidas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                onClick={() => navigate('upload')}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90"
              >
                <Upload className="w-5 h-5 mr-2" />
                Upload de Conteúdo
              </Button>
              <Button
                size="lg"
                variant="outline"
              >
                <Video className="w-5 h-5 mr-2" />
                Minhas Aulas
              </Button>
            </div>
          </div>

          {/* Minhas Matérias */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="mb-4">Minhas Matérias Atribuídas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="border-2 border-border rounded-xl p-4 hover:border-purple-500 transition-colors cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">📝</div>
                  <div>
                    <h4>Português</h4>
                    <p className="text-sm text-muted-foreground">PM-ERJ</p>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  5 vídeos enviados
                </div>
              </div>

              <div className="border-2 border-border rounded-xl p-4 hover:border-purple-500 transition-colors cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">⚖️</div>
                  <div>
                    <h4>Direito</h4>
                    <p className="text-sm text-muted-foreground">CBM-ERJ</p>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  3 vídeos enviados
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Upload de Conteúdo
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => navigate('dashboard')} className="flex items-center hover:opacity-80">
              <ChevronLeft className="w-6 h-6" />
              <span className="ml-2">Voltar</span>
            </button>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
          <h1>Upload de Conteúdo</h1>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg space-y-6">
          {/* Selecionar Concurso */}
          <div className="space-y-2">
            <Label>Concurso</Label>
            <select className="w-full p-3 border-2 rounded-xl">
              <option>PM-ERJ</option>
              <option>CBM-ERJ</option>
              <option>INSS</option>
            </select>
          </div>

          {/* Selecionar Matéria */}
          <div className="space-y-2">
            <Label>Matéria</Label>
            <select className="w-full p-3 border-2 rounded-xl">
              <option>Português</option>
              <option>Matemática</option>
              <option>Direito Constitucional</option>
            </select>
          </div>

          {/* Título */}
          <div className="space-y-2">
            <Label>Título da Aula</Label>
            <Input placeholder="Ex: Concordância Verbal - Aula 01" />
          </div>

          {/* Descrição */}
          <div className="space-y-2">
            <Label>Descrição</Label>
            <Textarea placeholder="Descreva o conteúdo desta aula..." rows={4} />
          </div>

          {/* Upload Vídeo */}
          <div className="space-y-2">
            <Label>Vídeo da Aula</Label>
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-purple-500 transition-colors cursor-pointer">
              <Video className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">
                Clique para fazer upload ou arraste o arquivo
              </p>
              <p className="text-xs text-muted-foreground">
                Formatos aceitos: MP4, AVI, MOV (máx. 500MB)
              </p>
            </div>
          </div>

          {/* Upload PDF */}
          <div className="space-y-2">
            <Label>Material de Apoio (PDF)</Label>
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-purple-500 transition-colors cursor-pointer">
              <FileText className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">
                Clique para fazer upload ou arraste o arquivo
              </p>
              <p className="text-xs text-muted-foreground">
                Formato aceito: PDF (máx. 50MB)
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              size="lg"
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600"
            >
              Enviar Conteúdo
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('dashboard')}
            >
              Cancelar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}