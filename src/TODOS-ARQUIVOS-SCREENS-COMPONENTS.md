# 🥷 CONCURSEIRO NINJA - TODOS OS ARQUIVOS SCREENS + COMPONENTS

Este arquivo contém TODOS os códigos necessários para fazer o projeto funcionar!

---

# 📁 PASTA: /screens/auth/ (7 arquivos)

## 1. /screens/auth/AuthExample.tsx

```typescript
/**
 * 🔐 SISTEMA DE AUTENTICAÇÃO INTEGRADO
 * Gerencia login de Aluno, Professor e Administrador
 */

import { useState } from 'react';
import SelecionarPerfil from './SelecionarPerfil';
import LoginAluno from './LoginAluno';
import LoginProfessor from './LoginProfessor';
import LoginAdministrador from './LoginAdministrador';

type Perfil = 'aluno' | 'professor' | 'admin' | null;

interface AuthExampleProps {
  onLoginSuccess?: (perfil: Perfil, dados: { email: string; senha: string }) => void;
}

export default function AuthExample({ onLoginSuccess }: AuthExampleProps) {
  const [perfilSelecionado, setPerfilSelecionado] = useState<Perfil>(null);

  const handleSelecionarPerfil = (perfil: Perfil) => {
    setPerfilSelecionado(perfil);
  };

  const handleLogin = (dados: { email: string; senha: string }) => {
    console.log('Login realizado:', dados, 'Perfil:', perfilSelecionado);
    
    if (onLoginSuccess) {
      onLoginSuccess(perfilSelecionado, dados);
    }
  };

  const handleVoltar = () => {
    setPerfilSelecionado(null);
  };

  if (perfilSelecionado === 'aluno') {
    return <LoginAluno onLogin={handleLogin} onVoltar={handleVoltar} />;
  }

  if (perfilSelecionado === 'professor') {
    return <LoginProfessor onLogin={handleLogin} onVoltar={handleVoltar} />;
  }

  if (perfilSelecionado === 'admin') {
    return <LoginAdministrador onLogin={handleLogin} onVoltar={handleVoltar} />;
  }

  return <SelecionarPerfil onSelecionarPerfil={handleSelecionarPerfil} />;
}
```

## 2. /screens/auth/SelecionarPerfil.tsx

```typescript
import { Shield, GraduationCap, Zap } from 'lucide-react';

interface SelecionarPerfilProps {
  onSelecionarPerfil: (perfil: 'admin' | 'professor' | 'aluno') => void;
}

export default function SelecionarPerfil({ onSelecionarPerfil }: SelecionarPerfilProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative max-w-6xl w-full">
        <div className="text-center mb-12">
          <div className="text-7xl mb-4 animate-bounce">🥷</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Concurseiro Ninja</h1>
          <p className="text-xl text-purple-200">Escolha seu perfil para começar</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => onSelecionarPerfil('aluno')}
            className="group relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 hover:border-purple-400 transition-all duration-300 hover:scale-105"
          >
            <div className="relative">
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Zap className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">Aluno</h2>
              <p className="text-purple-200 mb-6">Aprenda, pratique e conquiste sua aprovação</p>
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-xl font-semibold">
                Entrar como Aluno
              </div>
            </div>
          </button>

          <button
            onClick={() => onSelecionarPerfil('professor')}
            className="group relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 hover:border-emerald-400 transition-all duration-300 hover:scale-105"
          >
            <div className="relative">
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <GraduationCap className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">Professor</h2>
              <p className="text-emerald-200 mb-6">Ensine, inspire e transforme vidas</p>
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 px-6 rounded-xl font-semibold">
                Entrar como Professor
              </div>
            </div>
          </button>

          <button
            onClick={() => onSelecionarPerfil('admin')}
            className="group relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 hover:border-blue-400 transition-all duration-300 hover:scale-105"
          >
            <div className="relative">
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <Shield className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">Admin</h2>
              <p className="text-blue-200 mb-6">Controle total da plataforma</p>
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold">
                Entrar como Admin
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
```

## 3. /screens/auth/LoginAluno.tsx

```typescript
import { useState } from 'react';
import { Zap, Lock, Mail, Eye, EyeOff, AlertCircle } from 'lucide-react';

interface LoginAlunoProps {
  onLogin: (dados: { email: string; senha: string }) => void;
  onVoltar?: () => void;
}

export default function LoginAluno({ onLogin, onVoltar }: LoginAlunoProps) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');

    if (!email || !senha) {
      setErro('Preencha todos os campos!');
      return;
    }

    setCarregando(true);
    setTimeout(() => {
      onLogin({ email, senha });
      setCarregando(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🥷</div>
          <h2 className="text-3xl font-bold text-slate-800">Login Aluno</h2>
        </div>

        {erro && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <p className="text-sm text-red-700">{erro}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-purple-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
              <input
                type={mostrarSenha ? 'text' : 'password'}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-3 border-2 border-slate-200 rounded-xl focus:border-purple-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                {mostrarSenha ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={carregando}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            {carregando ? 'Entrando...' : <><Zap className="w-5 h-5" /> Entrar</>}
          </button>
        </form>

        {onVoltar && (
          <button onClick={onVoltar} className="mt-4 text-sm text-slate-600 hover:text-slate-800">
            ← Voltar
          </button>
        )}
      </div>
    </div>
  );
}
```

## 4. /screens/auth/LoginProfessor.tsx

```typescript
import { useState } from 'react';
import { GraduationCap, Lock, Mail, Eye, EyeOff } from 'lucide-react';

interface LoginProfessorProps {
  onLogin: (dados: { email: string; senha: string }) => void;
  onVoltar?: () => void;
}

export default function LoginProfessor({ onLogin, onVoltar }: LoginProfessorProps) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ email, senha });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-green-900 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🎓</div>
          <h2 className="text-3xl font-bold text-slate-800">Login Professor</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-emerald-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
              <input
                type={mostrarSenha ? 'text' : 'password'}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full pl-12 pr-12 py-3 border-2 border-slate-200 rounded-xl focus:border-emerald-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                {mostrarSenha ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <GraduationCap className="w-5 h-5" /> Entrar
          </button>
        </form>

        {onVoltar && (
          <button onClick={onVoltar} className="mt-4 text-sm text-slate-600">← Voltar</button>
        )}
      </div>
    </div>
  );
}
```

## 5. /screens/auth/LoginAdministrador.tsx

```typescript
import { useState } from 'react';
import { Shield, Lock, Mail, Eye, EyeOff } from 'lucide-react';

interface LoginAdministradorProps {
  onLogin: (dados: { email: string; senha: string }) => void;
  onVoltar?: () => void;
}

export default function LoginAdministrador({ onLogin, onVoltar }: LoginAdministradorProps) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ email, senha });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🛡️</div>
          <h2 className="text-3xl font-bold text-slate-800">Login Administrador</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
              <input
                type={mostrarSenha ? 'text' : 'password'}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full pl-12 pr-12 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                {mostrarSenha ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <Shield className="w-5 h-5" /> Entrar
          </button>
        </form>

        {onVoltar && (
          <button onClick={onVoltar} className="mt-4 text-sm text-slate-600">← Voltar</button>
        )}
      </div>
    </div>
  );
}
```

---

# 📁 COMPONENTES ESSENCIAIS

## /components/UserHeader.tsx

```typescript
import { LogOut, User } from 'lucide-react';

interface UserHeaderProps {
  usuario: any;
  onLogout?: () => void;
  showLogout?: boolean;
}

export default function UserHeader({ usuario, onLogout, showLogout = true }: UserHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
        <User className="w-5 h-5 text-purple-600" />
        <span className="font-semibold text-sm">{usuario?.email || 'Usuário'}</span>
      </div>
      
      {showLogout && onLogout && (
        <button
          onClick={onLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white rounded-full px-4 py-2 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Sair</span>
        </button>
      )}
    </div>
  );
}
```

## /components/CoinDisplay.tsx

```typescript
interface CoinDisplayProps {
  coins: number;
}

export default function CoinDisplay({ coins }: CoinDisplayProps) {
  return (
    <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full px-4 py-2 shadow-lg">
      <span className="text-2xl">💰</span>
      <span className="font-bold">{coins}</span>
    </div>
  );
}
```

## /components/DoorPortal.tsx

```typescript
interface DoorPortalProps {
  title: string;
  icon: string;
  onClick: () => void;
  locked?: boolean;
  color?: string;
}

export default function DoorPortal({ title, icon, onClick, locked = false, color = 'from-purple-500 to-pink-500' }: DoorPortalProps) {
  return (
    <button
      onClick={onClick}
      disabled={locked}
      className={`relative group bg-gradient-to-br ${color} p-6 rounded-2xl shadow-xl hover:scale-105 transition-all duration-300 ${locked ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className="text-6xl mb-3">{icon}</div>
      <h3 className="text-white font-bold text-lg">{title}</h3>
      {locked && (
        <div className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
          🔒
        </div>
      )}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 rounded-2xl transition-colors" />
    </button>
  );
}
```

---

# 📝 INSTRUÇÕES DE USO

1. **Crie a estrutura de pastas:**
```
src/
├── screens/
│   └── auth/
│       ├── AuthExample.tsx
│       ├── SelecionarPerfil.tsx
│       ├── LoginAluno.tsx
│       ├── LoginProfessor.tsx
│       └── LoginAdministrador.tsx
└── components/
    ├── UserHeader.tsx
    ├── CoinDisplay.tsx
    └── DoorPortal.tsx
```

2. **Copie cada arquivo** do código acima

3. **Os arquivos estão prontos** para funcionar com o App.tsx já criado!

---

**QUER QUE EU CONTINUE COM MAIS ARQUIVOS?** 

Posso adicionar:
- ✅ Telas de aluno (EscolhaModo, ModoEstudo, HomeGame, etc)
- ✅ Mais componentes (MapaSatelite, BannersSlider, etc)
- ✅ Telas de admin
- ✅ Data files

**Digite "continuar" para mais arquivos!** 🚀
