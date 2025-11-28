import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import {
  LayoutDashboard,
  Trophy,
  BookOpen,
  HelpCircle,
  FileText,
  Image,
  Music,
  Users,
  Video,
  ShoppingBag,
  LogOut,
  Menu,
  X,
  Settings,
  UserCog,
  Building2
} from 'lucide-react';

// Importar telas admin
import AdminDashboard from '../screens/admin/Dashboard';
import GerenciarConcursos from '../screens/admin/GerenciarConcursos';
import GerenciarMaterias from '../screens/admin/GerenciarMaterias';
import GerenciarQuestoes from '../screens/admin/GerenciarQuestoes';
import GerenciarBanners from '../screens/admin/GerenciarBanners';
import GerenciarUsuariosCompleto from '../screens/admin/GerenciarUsuariosCompleto';
import GerenciarVideos from '../screens/admin/GerenciarVideos';
import GerenciarSons from '../screens/admin/GerenciarSons';
import GerenciarLojaAvatar from '../screens/admin/GerenciarLojaAvatar';
import GerenciarImagensConcursos from '../screens/admin/GerenciarImagensConcursos';
import GerenciarImagensCompleto from '../screens/admin/GerenciarImagensCompleto';

interface AdminAppProps {
  navigateToApp: (app: 'aluno' | 'professor' | 'admin') => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'usuarios', label: 'Usuários', icon: Users },
  { id: 'concursos', label: 'Concursos', icon: Trophy },
  { id: 'materias', label: 'Matérias', icon: BookOpen },
  { id: 'questoes', label: 'Questões', icon: HelpCircle },
  { id: 'videos', label: 'Vídeos', icon: Video },
  { id: 'imagens', label: 'Imagens', icon: Image },
  { id: 'slides-concursos', label: 'Slides Concursos', icon: FileText },
  { id: 'banners', label: 'Banners/Slides', icon: FileText },
  { id: 'sons', label: 'Sons', icon: Music },
  { id: 'loja', label: 'Loja Avatar', icon: ShoppingBag }
];

export default function AdminApp({ navigateToApp }: AdminAppProps) {
  const [currentScreen, setCurrentScreen] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useApp();

  const navigate = (screen: string) => {
    setCurrentScreen(screen);
    setSidebarOpen(false);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <AdminDashboard navigate={navigate} />;
      case 'usuarios':
        return <GerenciarUsuariosCompleto navigate={navigate} />;
      case 'concursos':
        return <GerenciarConcursos navigate={navigate} />;
      case 'materias':
        return <GerenciarMaterias navigate={navigate} />;
      case 'questoes':
        return <GerenciarQuestoes navigate={navigate} />;
      case 'videos':
        return <GerenciarVideos navigate={navigate} />;
      case 'imagens':
        return <GerenciarImagensCompleto navigate={navigate} />;
      case 'slides-concursos':
        return <GerenciarImagensConcursos />;
      case 'banners':
        return <GerenciarBanners navigate={navigate} />;
      case 'sons':
        return <GerenciarSons navigate={navigate} />;
      case 'loja':
        return <GerenciarLojaAvatar navigate={navigate} />;
      default:
        return <AdminDashboard navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-gradient-to-b from-navy to-gray-900 text-white fixed h-full">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <h2 className="text-white mb-1">Admin Panel</h2>
          <p className="text-sm text-white/70">Controle Total</p>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-white/20 text-white shadow-lg'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              👤
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-white/70">Administrador</p>
            </div>
          </div>
          <Button
            onClick={() => navigateToApp('aluno')}
            variant="outline"
            size="sm"
            className="w-full bg-red-600 hover:bg-red-700 border-red-600 text-white"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair da Conta
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setSidebarOpen(false)}>
          <aside
            className="w-64 bg-gradient-to-b from-navy to-gray-900 text-white h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Logo */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="text-white mb-1">Admin Panel</h2>
                <p className="text-sm text-white/70">Controle Total</p>
              </div>
              <button onClick={() => setSidebarOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Menu */}
            <nav className="p-4 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentScreen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-white/20 text-white shadow-lg'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* User */}
            <div className="p-4 border-t border-white/10">
              <Button
                onClick={() => navigateToApp('aluno')}
                variant="outline"
                size="sm"
                className="w-full bg-red-600 hover:bg-red-700 border-red-600 text-white"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair da Conta
              </Button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white border-b p-4 flex items-center justify-between sticky top-0 z-40">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <h3>Painel Admin</h3>
          <div className="w-6"></div>
        </div>

        {/* Screen Content */}
        <div className="p-6">
          {renderScreen()}
        </div>
      </main>
    </div>
  );
}