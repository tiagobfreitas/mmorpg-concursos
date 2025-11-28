import { useState } from 'react';
import { GraduationCap, Mail, Lock, Eye, EyeOff, AlertCircle, Copy, Zap } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';

interface ProfessorLoginProps {
  onLogin: (email: string, password: string) => void;
  onBackToHome: () => void;
}

export default function ProfessorLogin({ onLogin, onBackToHome }: ProfessorLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'password' | null>(null);

  // Credenciais de teste
  const PROFESSOR_EMAIL = 'professor@concurseiro.com';
  const PROFESSOR_PASSWORD = 'prof123';

  const handleCopy = (text: string, field: 'email' | 'password') => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleAutoFill = () => {
    setEmail(PROFESSOR_EMAIL);
    setPassword(PROFESSOR_PASSWORD);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validação básica
    if (!email || !password) {
      setError('Preencha todos os campos');
      setIsLoading(false);
      return;
    }

    if (!email.includes('@')) {
      setError('Email inválido');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Senha deve ter no mínimo 6 caracteres');
      setIsLoading(false);
      return;
    }

    // Simulação de login (substituir por autenticação real)
    setTimeout(() => {
      // Credenciais de exemplo
      if (email === 'professor@concurseiro.com' && password === 'prof123') {
        onLogin(email, password);
      } else {
        setError('Email ou senha incorretos');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-900 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>

      <Card className="w-full max-w-md relative z-10 shadow-2xl">
        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-lg">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="mb-2">Painel do Professor</h2>
              <p className="text-muted-foreground">Concurseiro Ninja</p>
            </div>
          </div>

          {/* Alert de erro */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2 text-red-700">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Credenciais de Teste */}
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-300 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-purple-900">🔑 Credenciais de Acesso</p>
              <Button
                type="button"
                size="sm"
                onClick={handleAutoFill}
                className="bg-purple-600 hover:bg-purple-700 text-white text-xs gap-1"
              >
                <Zap className="w-3 h-3" />
                Preencher
              </Button>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-white/60 rounded-lg p-2">
                <div className="flex-1">
                  <p className="text-xs text-purple-600 mb-0.5">Email:</p>
                  <code className="text-sm text-purple-900 font-mono">{PROFESSOR_EMAIL}</code>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFESSOR_EMAIL, 'email')}
                  className="p-2 hover:bg-purple-100 rounded-lg transition-colors"
                  title="Copiar email"
                >
                  {copiedField === 'email' ? (
                    <span className="text-green-600 text-xs font-semibold">✓ Copiado!</span>
                  ) : (
                    <Copy className="w-4 h-4 text-purple-600" />
                  )}
                </button>
              </div>
              
              <div className="flex items-center justify-between bg-white/60 rounded-lg p-2">
                <div className="flex-1">
                  <p className="text-xs text-purple-600 mb-0.5">Senha:</p>
                  <code className="text-sm text-purple-900 font-mono">{PROFESSOR_PASSWORD}</code>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFESSOR_PASSWORD, 'password')}
                  className="p-2 hover:bg-purple-100 rounded-lg transition-colors"
                  title="Copiar senha"
                >
                  {copiedField === 'password' ? (
                    <span className="text-green-600 text-xs font-semibold">✓ Copiado!</span>
                  ) : (
                    <Copy className="w-4 h-4 text-purple-600" />
                  )}
                </button>
              </div>
            </div>
            
            <p className="text-xs text-purple-700 text-center">
              💡 Clique em "Preencher" para preencher automaticamente os campos
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <Label htmlFor="email">Email do Professor</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="professor@concurseiro.com"
                  className="pl-10"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => handleCopy(email, 'email')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  disabled={isLoading || !email}
                >
                  {copiedField === 'email' ? <Zap className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Senha */}
            <div>
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-10 pr-10"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(password, 'password')}
                  className="absolute right-10 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  disabled={isLoading || !password}
                >
                  {copiedField === 'password' ? <Zap className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Esqueci senha */}
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-purple-600 hover:text-purple-700 transition-colors"
              >
                Esqueci minha senha
              </button>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800 h-12"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Autenticando...</span>
                </div>
              ) : (
                <>
                  <GraduationCap className="w-5 h-5 mr-2" />
                  Entrar como Professor
                </>
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="text-center space-y-3">
            <button
              onClick={onBackToHome}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Voltar para Home
            </button>
            
            <div className="pt-3 border-t">
              <p className="text-xs text-muted-foreground">
                Não tem acesso? Entre em contato com a administração
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-indigo-500/20 rounded-full blur-2xl"></div>
    </div>
  );
}