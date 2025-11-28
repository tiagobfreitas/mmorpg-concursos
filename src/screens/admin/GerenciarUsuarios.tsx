import { useState } from 'react';
import { Search, Filter, UserPlus, Shield, User, GraduationCap } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';

export default function GerenciarUsuarios({ navigate }: any) {
  const [searchTerm, setSearchTerm] = useState('');

  const usuariosMock = [
    { id: 1, nome: 'João Silva', email: 'joao@email.com', role: 'aluno', questoes: 247, acertos: 182, moedas: 1820, cadastro: '15/01/2025' },
    { id: 2, nome: 'Maria Santos', email: 'maria@email.com', role: 'aluno', questoes: 189, acertos: 156, moedas: 1560, cadastro: '18/01/2025' },
    { id: 3, nome: 'Prof. Carlos Lima', email: 'carlos@email.com', role: 'professor', questoes: 0, acertos: 0, moedas: 0, cadastro: '10/01/2025' },
    { id: 4, nome: 'Admin Sistema', email: 'admin@concurseiro.com', role: 'admin', questoes: 0, acertos: 0, moedas: 0, cadastro: '01/01/2025' }
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-700';
      case 'professor': return 'bg-purple-100 text-purple-700';
      case 'aluno': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return Shield;
      case 'professor': return GraduationCap;
      case 'aluno': return User;
      default: return User;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'Administrador';
      case 'professor': return 'Professor';
      case 'aluno': return 'Aluno';
      default: return role;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Gerenciar Usuários</h1>
          <p className="text-muted-foreground">Lista completa de usuários da plataforma</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
          <UserPlus className="w-5 h-5 mr-2" />
          Novo Usuário
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Alunos</p>
              <p className="text-xl font-semibold">1.247</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Professores</p>
              <p className="text-xl font-semibold">12</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <Shield className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Admins</p>
              <p className="text-xl font-semibold">3</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Novos (7 dias)</p>
              <p className="text-xl font-semibold">47</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nome ou email..."
                className="pl-10"
              />
            </div>
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filtros
          </Button>
        </div>
      </Card>

      {/* Lista de Usuários */}
      <div className="space-y-3">
        {usuariosMock.map((usuario) => {
          const RoleIcon = getRoleIcon(usuario.role);
          
          return (
            <Card key={usuario.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${
                  usuario.role === 'admin' ? 'from-red-400 to-red-600' :
                  usuario.role === 'professor' ? 'from-purple-400 to-purple-600' :
                  'from-blue-400 to-blue-600'
                } flex items-center justify-center text-white text-xl font-semibold`}>
                  {usuario.nome.charAt(0)}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4>{usuario.nome}</h4>
                    <Badge className={getRoleColor(usuario.role)}>
                      <RoleIcon className="w-3 h-3 mr-1" />
                      {getRoleLabel(usuario.role)}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{usuario.email}</p>
                </div>

                {usuario.role === 'aluno' && (
                  <div className="hidden md:grid grid-cols-3 gap-6 text-center">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Questões</p>
                      <p className="font-semibold">{usuario.questoes}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Taxa Acerto</p>
                      <p className="font-semibold text-green-600">
                        {Math.round((usuario.acertos / usuario.questoes) * 100)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Moedas</p>
                      <p className="font-semibold text-yellow-600">{usuario.moedas} 💰</p>
                    </div>
                  </div>
                )}

                <div className="text-right">
                  <p className="text-xs text-muted-foreground mb-2">Cadastro</p>
                  <p className="text-sm">{usuario.cadastro}</p>
                </div>

                <Button variant="outline" size="sm">
                  Ver Detalhes
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
