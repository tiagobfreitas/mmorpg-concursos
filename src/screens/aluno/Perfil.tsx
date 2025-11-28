import { useState } from 'react';
import { ChevronLeft, LogOut, Settings, Share2, Gift, Edit2, Save, Briefcase, User as UserIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import CoinDisplay from '../../components/CoinDisplay';
import { Button } from '../../components/ui/button';
import { useModo } from '../../context/ModoContext';

interface PerfilProps {
  navigate: (screen: string) => void;
  onLogout?: () => void;
}

export default function Perfil({ navigate, onLogout }: PerfilProps) {
  const { user, updateUser } = useApp();
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());
  const [editandoBio, setEditandoBio] = useState(false);
  const [editandoBioInvestidores, setEditandoBioInvestidores] = useState(false);
  const [bioTemp, setBioTemp] = useState(user.bio || '');
  const [bioInvestidoresTemp, setBioInvestidoresTemp] = useState(user.bioInvestidores || '');

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      navigate('login');
    }
  };

  const handleSalvarBio = () => {
    updateUser({ bio: bioTemp });
    setEditandoBio(false);
  };

  const handleSalvarBioInvestidores = () => {
    updateUser({ bioInvestidores: bioInvestidoresTemp });
    setEditandoBioInvestidores(false);
  };

  return (
    <div className="min-h-screen bg-muted pb-20">
      <div className="bg-gradient-to-br from-navy to-accent px-4 md:px-6 pt-6 pb-12 rounded-b-3xl shadow-lg">
        <button onClick={voltarParaHome} className="text-white mb-6 flex items-center hover:opacity-80 transition-opacity">
          <ChevronLeft className="w-6 h-6" />
          <span className="ml-2">Voltar</span>
        </button>
        
        <div className="text-center text-white">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-5xl border-4 border-white/30">
            👤
          </div>
          
          {/* Student ID Badge */}
          <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-mono font-bold mb-3 border-2 border-white/30">
            {user.studentId}
          </div>
          
          <h2 className="mb-2">{user.name}</h2>
          <p className="text-white/80 mb-1">{user.vulgo}</p>
          <p className="text-white/60 text-sm mb-4">{user.email}</p>
          <div className="flex justify-center">
            <CoinDisplay amount={user.coins} size="lg" />
          </div>
        </div>
      </div>

      <div className="px-4 md:px-6 -mt-8 max-w-2xl mx-auto space-y-4">
        {/* Stats Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="mb-4">Estatísticas</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-semibold text-navy">{user.totalQuestions}</p>
              <p className="text-xs text-muted-foreground">Questões</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-green-600">{user.correctAnswers}</p>
              <p className="text-xs text-muted-foreground">Acertos</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-orange-600">{user.streak} 🔥</p>
              <p className="text-xs text-muted-foreground">Sequência</p>
            </div>
          </div>
        </div>

        {/* Bio Pessoal */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-purple-600" />
              <h3>Bio Pessoal</h3>
            </div>
            {!editandoBio && (
              <button
                onClick={() => {
                  setBioTemp(user.bio || '');
                  setEditandoBio(true);
                }}
                className="text-purple-600 hover:text-purple-700"
              >
                <Edit2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {editandoBio ? (
            <div className="space-y-3">
              <textarea
                value={bioTemp}
                onChange={(e) => setBioTemp(e.target.value)}
                placeholder="Conte um pouco sobre você..."
                className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-500 outline-none resize-none"
                rows={3}
                maxLength={200}
              />
              <div className="text-xs text-muted-foreground text-right">
                {bioTemp.length}/200 caracteres
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleSalvarBio}
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Salvar
                </Button>
                <Button
                  onClick={() => setEditandoBio(false)}
                  variant="outline"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground italic">
              {user.bio || 'Clique no ícone de edição para adicionar sua bio'}
            </p>
          )}
        </div>

        {/* Bio para Investidores */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 shadow-lg border-2 border-yellow-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-orange-600" />
              <h3>Pitch para Investidores 💼</h3>
            </div>
            {!editandoBioInvestidores && (
              <button
                onClick={() => {
                  setBioInvestidoresTemp(user.bioInvestidores || '');
                  setEditandoBioInvestidores(true);
                }}
                className="text-orange-600 hover:text-orange-700"
              >
                <Edit2 className="w-5 h-5" />
              </button>
            )}
          </div>

          <p className="text-xs text-orange-700 mb-4">
            💡 Compartilhe sua ideia de negócio ou projeto com potenciais investidores!
          </p>

          {editandoBioInvestidores ? (
            <div className="space-y-3">
              <textarea
                value={bioInvestidoresTemp}
                onChange={(e) => setBioInvestidoresTemp(e.target.value)}
                placeholder="Descreva sua ideia de negócio, startup ou projeto inovador que você gostaria de apresentar para investidores..."
                className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:border-orange-500 outline-none resize-none"
                rows={6}
                maxLength={500}
              />
              <div className="text-xs text-muted-foreground text-right">
                {bioInvestidoresTemp.length}/500 caracteres
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleSalvarBioInvestidores}
                  className="flex-1 bg-orange-600 hover:bg-orange-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Salvar Pitch
                </Button>
                <Button
                  onClick={() => setEditandoBioInvestidores(false)}
                  variant="outline"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl p-4">
              <p className="text-muted-foreground italic">
                {user.bioInvestidores || 'Clique no ícone de edição para adicionar seu pitch para investidores'}
              </p>
            </div>
          )}
        </div>

        {/* Menu Options */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Settings className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold">Configurações</p>
              <p className="text-xs text-muted-foreground">Preferências da conta</p>
            </div>
          </button>

          <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold">Indicar Amigos</p>
              <p className="text-xs text-muted-foreground">Ganhe moedas extras</p>
            </div>
          </button>

          <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <Gift className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold">Meus Rascunhos</p>
              <p className="text-xs text-muted-foreground">Anotações salvas</p>
            </div>
          </button>
        </div>

        {/* Logout Button */}
        <Button
          onClick={handleLogout}
          variant="outline"
          size="lg"
          className="w-full border-2 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Sair da Conta
        </Button>

        {/* Version */}
        <p className="text-center text-sm text-muted-foreground">
          Concurseiro Ninja v1.0.0
        </p>
      </div>
    </div>
  );
}
