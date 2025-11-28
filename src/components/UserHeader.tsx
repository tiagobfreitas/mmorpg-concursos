/**
 * 👤 HEADER DO USUÁRIO
 * 
 * Exibe informações do usuário logado e opções
 */

import { LogOut, User, Settings } from 'lucide-react';

interface UserHeaderProps {
  usuario?: {
    email: string;
    perfil: 'aluno' | 'professor' | 'admin' | null;
  } | null;
  onLogout?: () => void;
  showLogout?: boolean;
}

export default function UserHeader({ usuario, onLogout, showLogout = true }: UserHeaderProps) {
  if (!usuario) return null;

  const getPerfilIcon = () => {
    switch (usuario.perfil) {
      case 'aluno':
        return '🥷';
      case 'professor':
        return '👨‍🏫';
      case 'admin':
        return '🛡️';
      default:
        return '👤';
    }
  };

  const getPerfilColor = () => {
    switch (usuario.perfil) {
      case 'aluno':
        return 'from-purple-600 to-pink-600';
      case 'professor':
        return 'from-emerald-600 to-teal-600';
      case 'admin':
        return 'from-blue-600 to-indigo-600';
      default:
        return 'from-gray-600 to-slate-600';
    }
  };

  const getPerfilLabel = () => {
    switch (usuario.perfil) {
      case 'aluno':
        return 'Aluno';
      case 'professor':
        return 'Professor';
      case 'admin':
        return 'Administrador';
      default:
        return 'Usuário';
    }
  };

  return (
    <div className="flex items-center gap-3">
      {/* Avatar */}
      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getPerfilColor()} flex items-center justify-center text-xl shadow-lg`}>
        {getPerfilIcon()}
      </div>

      {/* Info */}
      <div className="hidden sm:block">
        <p className="text-sm font-semibold text-slate-800 leading-tight">
          {usuario.email.split('@')[0]}
        </p>
        <p className="text-xs text-slate-500">
          {getPerfilLabel()}
        </p>
      </div>

      {/* Botão Logout */}
      {showLogout && onLogout && (
        <button
          onClick={onLogout}
          className="ml-2 w-9 h-9 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center transition-all hover:scale-105"
          title="Fazer Logout"
        >
          <LogOut className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
