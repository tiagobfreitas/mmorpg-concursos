import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Mail, Lock, User } from 'lucide-react';
import NinjaCat from '../../components/NinjaCat';
import CastleEntrance from '../../components/CastleEntrance';

interface LoginProps {
  navigate: (screen: string) => void;
  navigateToApp?: (app: 'aluno' | 'professor' | 'admin') => void;
}

export default function Login({ navigate, navigateToApp }: LoginProps) {
  const [userType, setUserType] = useState<'aluno' | 'professor' | 'admin'>('aluno');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [showCastleEntrance, setShowCastleEntrance] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Navegar baseado no tipo de usuário selecionado
    if (navigateToApp) {
      navigateToApp(userType);
    } else {
      navigate('home');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Registro vai sempre para aluno (home)
    navigate('home');
  };

  const handleCastleEntranceComplete = () => {
    // Após animação, vai para Home
    if (navigateToApp) {
      navigateToApp('aluno');
    } else {
      navigate('home');
    }
  };

  // Se estiver mostrando entrada do castelo
  if (showCastleEntrance) {
    return (
      <CastleEntrance
        gender={gender}
        userName={name || 'Ninja'}
        onEnterComplete={handleCastleEntranceComplete}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-accent to-ninja-red flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo/NinjaCat */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <NinjaCat size="lg" animate={true} />
          </div>
          <h1 className="text-white mb-2">Concurseiro Ninja</h1>
          <p className="text-white/80">Sua mudança de vida começa aqui</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="w-full grid grid-cols-2 mb-6">
              <TabsTrigger value="login">Entrar</TabsTrigger>
              <TabsTrigger value="register">Criar Conta</TabsTrigger>
            </TabsList>

            {/* Login Form */}
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                {/* User Type Selection */}
                <div className="space-y-2">
                  <Label>Tipo de usuário</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setUserType('aluno')}
                      className={`p-3 rounded-xl border-2 text-sm transition-all ${
                        userType === 'aluno'
                          ? 'border-navy bg-navy text-white'
                          : 'border-border hover:border-accent'
                      }`}
                    >
                      👨‍🎓 Aluno
                    </button>
                    <button
                      type="button"
                      onClick={() => setUserType('professor')}
                      className={`p-3 rounded-xl border-2 text-sm transition-all ${
                        userType === 'professor'
                          ? 'border-navy bg-navy text-white'
                          : 'border-border hover:border-accent'
                      }`}
                    >
                      👨‍🏫 Professor
                    </button>
                    <button
                      type="button"
                      onClick={() => setUserType('admin')}
                      className={`p-3 rounded-xl border-2 text-sm transition-all ${
                        userType === 'admin'
                          ? 'border-navy bg-navy text-white'
                          : 'border-border hover:border-accent'
                      }`}
                    >
                      🛡️ Admin
                    </button>
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="text-sm text-accent hover:underline"
                >
                  Esqueci minha senha
                </button>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-navy hover:bg-navy/90"
                >
                  Entrar
                </Button>
              </form>
            </TabsContent>

            {/* Register Form */}
            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Nome completo</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Seu nome"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Gender Selection */}
                <div className="space-y-2">
                  <Label>Escolha seu avatar</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setGender('male')}
                      className={`p-4 rounded-xl border-2 transition-all hover:scale-105 ${
                        gender === 'male'
                          ? 'border-[#3A86FF] bg-blue-50 shadow-lg'
                          : 'border-gray-300 hover:border-[#3A86FF]'
                      }`}
                    >
                      <div className="text-5xl mb-2">🧑</div>
                      <p className="font-semibold text-gray-800">Menino</p>
                      <p className="text-xs text-gray-500 mt-1">Avatar masculino</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender('female')}
                      className={`p-4 rounded-xl border-2 transition-all hover:scale-105 ${
                        gender === 'female'
                          ? 'border-[#E63946] bg-red-50 shadow-lg'
                          : 'border-gray-300 hover:border-[#E63946]'
                      }`}
                    >
                      <div className="text-5xl mb-2">👧</div>
                      <p className="font-semibold text-gray-800">Menina</p>
                      <p className="text-xs text-gray-500 mt-1">Avatar feminino</p>
                    </button>
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="reg-email">E-mail</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="reg-email"
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="reg-password">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="reg-password"
                      type="password"
                      placeholder="Mínimo 8 caracteres"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-ninja-red hover:bg-red-700"
                >
                  Criar Conta e Entrar 🏰
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}