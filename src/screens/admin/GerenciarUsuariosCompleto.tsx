import { useState } from 'react';
import { 
  Search, Filter, UserPlus, Shield, User, GraduationCap, 
  Edit, Trash2, Lock, Unlock, Eye, X, Check, 
  Mail, Phone, Calendar, MapPin, Award, TrendingUp,
  Settings, UserCog, Ban, CheckCircle
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Label } from '../../components/ui/label';

interface Usuario {
  id: number;
  nome: string;
  email: string;
  telefone?: string;
  role: 'aluno' | 'professor' | 'admin';
  status: 'ativo' | 'inativo' | 'bloqueado';
  questoes: number;
  acertos: number;
  moedas: number;
  cadastro: string;
  ultimoAcesso: string;
  avatar?: string;
  cidade?: string;
  permissoes?: string[];
}

interface PermissoesModal {
  show: boolean;
  usuario: Usuario | null;
}

export default function GerenciarUsuariosCompleto({ navigate }: any) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('todos');
  const [filterStatus, setFilterStatus] = useState<string>('todos');
  const [showNewUserModal, setShowNewUserModal] = useState(false);
  const [showPermissoesModal, setShowPermissoesModal] = useState<PermissoesModal>({ show: false, usuario: null });
  const [showEditModal, setShowEditModal] = useState<{ show: boolean; usuario: Usuario | null }>({ show: false, usuario: null });

  const [usuarios, setUsuarios] = useState<Usuario[]>([
    { 
      id: 1, 
      nome: 'João Silva', 
      email: 'joao@email.com', 
      telefone: '(21) 99999-1111',
      role: 'aluno', 
      status: 'ativo',
      questoes: 247, 
      acertos: 182, 
      moedas: 1820, 
      cadastro: '15/01/2025',
      ultimoAcesso: '24/11/2025 14:30',
      cidade: 'Rio de Janeiro - RJ'
    },
    { 
      id: 2, 
      nome: 'Maria Santos', 
      email: 'maria@email.com',
      telefone: '(21) 98888-2222',
      role: 'aluno',
      status: 'ativo',
      questoes: 189, 
      acertos: 156, 
      moedas: 1560, 
      cadastro: '18/01/2025',
      ultimoAcesso: '24/11/2025 10:15',
      cidade: 'Niterói - RJ'
    },
    { 
      id: 3, 
      nome: 'Prof. Carlos Lima', 
      email: 'carlos@email.com',
      telefone: '(21) 97777-3333',
      role: 'professor',
      status: 'ativo',
      questoes: 0, 
      acertos: 0, 
      moedas: 0, 
      cadastro: '10/01/2025',
      ultimoAcesso: '24/11/2025 09:00',
      cidade: 'Rio de Janeiro - RJ',
      permissoes: ['criar_questoes', 'editar_questoes', 'ver_relatorios']
    },
    { 
      id: 4, 
      nome: 'Admin Sistema', 
      email: 'admin@concurseiro.com',
      role: 'admin',
      status: 'ativo',
      questoes: 0, 
      acertos: 0, 
      moedas: 0, 
      cadastro: '01/01/2025',
      ultimoAcesso: '25/11/2025 08:00',
      permissoes: ['all']
    },
    {
      id: 5,
      nome: 'Pedro Costa',
      email: 'pedro@email.com',
      role: 'aluno',
      status: 'bloqueado',
      questoes: 45,
      acertos: 20,
      moedas: 200,
      cadastro: '20/01/2025',
      ultimoAcesso: '15/11/2025 16:00',
      cidade: 'Duque de Caxias - RJ'
    }
  ]);

  const permissoesDisponiveis = [
    { id: 'criar_questoes', label: 'Criar Questões', descricao: 'Pode criar novas questões' },
    { id: 'editar_questoes', label: 'Editar Questões', descricao: 'Pode editar questões existentes' },
    { id: 'excluir_questoes', label: 'Excluir Questões', descricao: 'Pode excluir questões' },
    { id: 'criar_materias', label: 'Criar Matérias', descricao: 'Pode criar novas matérias' },
    { id: 'editar_materias', label: 'Editar Matérias', descricao: 'Pode editar matérias' },
    { id: 'criar_simulados', label: 'Criar Simulados', descricao: 'Pode criar simulados' },
    { id: 'ver_relatorios', label: 'Ver Relatórios', descricao: 'Acesso aos relatórios de desempenho' },
    { id: 'gerenciar_alunos', label: 'Gerenciar Alunos', descricao: 'Pode ver e gerenciar alunos' },
    { id: 'upload_videos', label: 'Upload de Vídeos', descricao: 'Pode fazer upload de vídeos' },
    { id: 'upload_imagens', label: 'Upload de Imagens', descricao: 'Pode fazer upload de imagens' },
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-700';
      case 'professor': return 'bg-purple-100 text-purple-700';
      case 'aluno': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ativo': return 'bg-green-100 text-green-700';
      case 'inativo': return 'bg-gray-100 text-gray-700';
      case 'bloqueado': return 'bg-red-100 text-red-700';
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

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'ativo': return 'Ativo';
      case 'inativo': return 'Inativo';
      case 'bloqueado': return 'Bloqueado';
      default: return status;
    }
  };

  const handleDeleteUser = (id: number) => {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
      setUsuarios(usuarios.filter(u => u.id !== id));
    }
  };

  const handleToggleStatus = (id: number) => {
    setUsuarios(usuarios.map(u => {
      if (u.id === id) {
        return { 
          ...u, 
          status: u.status === 'ativo' ? 'bloqueado' : 'ativo'
        };
      }
      return u;
    }));
  };

  const handleSavePermissoes = (usuarioId: number, novasPermissoes: string[]) => {
    setUsuarios(usuarios.map(u => {
      if (u.id === usuarioId) {
        return { ...u, permissoes: novasPermissoes };
      }
      return u;
    }));
    setShowPermissoesModal({ show: false, usuario: null });
  };

  const usuariosFiltrados = usuarios.filter(usuario => {
    const matchSearch = usuario.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        usuario.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = filterRole === 'todos' || usuario.role === filterRole;
    const matchStatus = filterStatus === 'todos' || usuario.status === filterStatus;
    return matchSearch && matchRole && matchStatus;
  });

  const stats = {
    total: usuarios.length,
    alunos: usuarios.filter(u => u.role === 'aluno').length,
    professores: usuarios.filter(u => u.role === 'professor').length,
    admins: usuarios.filter(u => u.role === 'admin').length,
    ativos: usuarios.filter(u => u.status === 'ativo').length,
    bloqueados: usuarios.filter(u => u.status === 'bloqueado').length,
    novos: usuarios.filter(u => {
      const cadastro = new Date(u.cadastro.split('/').reverse().join('-'));
      const seteDiasAtras = new Date();
      seteDiasAtras.setDate(seteDiasAtras.getDate() - 7);
      return cadastro >= seteDiasAtras;
    }).length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="mb-2">Gerenciar Usuários</h1>
          <p className="text-muted-foreground">Controle total sobre todos os usuários da plataforma</p>
        </div>
        <Button 
          onClick={() => setShowNewUserModal(true)}
          className="bg-gradient-to-r from-blue-600 to-indigo-600"
        >
          <UserPlus className="w-5 h-5 mr-2" />
          Novo Usuário
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <Card className="p-4">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-2">
              <Users className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold">{stats.total}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-2">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-blue-600">{stats.alunos}</p>
            <p className="text-xs text-muted-foreground">Alunos</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mb-2">
              <GraduationCap className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-purple-600">{stats.professores}</p>
            <p className="text-xs text-muted-foreground">Professores</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center mb-2">
              <Shield className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-red-600">{stats.admins}</p>
            <p className="text-xs text-muted-foreground">Admins</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-green-600">{stats.ativos}</p>
            <p className="text-xs text-muted-foreground">Ativos</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center mb-2">
              <Ban className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-red-600">{stats.bloqueados}</p>
            <p className="text-xs text-muted-foreground">Bloqueados</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-green-600">{stats.novos}</p>
            <p className="text-xs text-muted-foreground">Novos (7d)</p>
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
          
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-4 py-2 border rounded-lg bg-background"
          >
            <option value="todos">Todos os Perfis</option>
            <option value="aluno">Alunos</option>
            <option value="professor">Professores</option>
            <option value="admin">Administradores</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border rounded-lg bg-background"
          >
            <option value="todos">Todos os Status</option>
            <option value="ativo">Ativos</option>
            <option value="inativo">Inativos</option>
            <option value="bloqueado">Bloqueados</option>
          </select>
        </div>
      </Card>

      {/* Lista de Usuários */}
      <div className="space-y-3">
        {usuariosFiltrados.map((usuario) => {
          const RoleIcon = getRoleIcon(usuario.role);
          
          return (
            <Card key={usuario.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
                {/* Avatar e Info Principal */}
                <div className="flex items-center gap-4 flex-1 w-full lg:w-auto">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${ usuario.role === 'admin' ? 'from-red-400 to-red-600' :
                    usuario.role === 'professor' ? 'from-purple-400 to-purple-600' :
                    'from-blue-400 to-blue-600'
                  } flex items-center justify-center text-white text-xl font-semibold flex-shrink-0`}>
                    {usuario.nome.charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h4 className="truncate">{usuario.nome}</h4>
                      <Badge className={getRoleColor(usuario.role)}>
                        <RoleIcon className="w-3 h-3 mr-1" />
                        {getRoleLabel(usuario.role)}
                      </Badge>
                      <Badge className={getStatusColor(usuario.status)}>
                        {getStatusLabel(usuario.status)}
                      </Badge>
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {usuario.email}
                      </p>
                      {usuario.telefone && (
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {usuario.telefone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Stats (apenas para alunos) */}
                {usuario.role === 'aluno' && (
                  <div className="grid grid-cols-3 gap-4 lg:gap-6 w-full lg:w-auto">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Questões</p>
                      <p className="font-semibold">{usuario.questoes}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Acerto</p>
                      <p className="font-semibold text-green-600">
                        {usuario.questoes > 0 ? Math.round((usuario.acertos / usuario.questoes) * 100) : 0}%
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Moedas</p>
                      <p className="font-semibold text-yellow-600">{usuario.moedas} 💰</p>
                    </div>
                  </div>
                )}

                {/* Info Adicional */}
                <div className="hidden xl:block text-right">
                  <p className="text-xs text-muted-foreground mb-1">Cadastro</p>
                  <p className="text-sm font-medium">{usuario.cadastro}</p>
                  <p className="text-xs text-muted-foreground mt-1">Último acesso</p>
                  <p className="text-xs">{usuario.ultimoAcesso}</p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 w-full lg:w-auto">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowEditModal({ show: true, usuario })}
                    className="flex-1 lg:flex-none"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Editar
                  </Button>
                  
                  {usuario.role === 'professor' && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setShowPermissoesModal({ show: true, usuario })}
                      className="flex-1 lg:flex-none"
                    >
                      <UserCog className="w-4 h-4 mr-1" />
                      Permissões
                    </Button>
                  )}
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleToggleStatus(usuario.id)}
                    className={`flex-1 lg:flex-none ${usuario.status === 'bloqueado' ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {usuario.status === 'bloqueado' ? (
                      <><Unlock className="w-4 h-4 mr-1" />Desbloquear</>
                    ) : (
                      <><Lock className="w-4 h-4 mr-1" />Bloquear</>
                    )}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleDeleteUser(usuario.id)}
                    className="text-red-600 flex-1 lg:flex-none"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Modal de Permissões */}
      {showPermissoesModal.show && showPermissoesModal.usuario && (
        <PermissoesModal 
          usuario={showPermissoesModal.usuario}
          permissoesDisponiveis={permissoesDisponiveis}
          onClose={() => setShowPermissoesModal({ show: false, usuario: null })}
          onSave={handleSavePermissoes}
        />
      )}
    </div>
  );
}

// Modal de Permissões
function PermissoesModal({ 
  usuario, 
  permissoesDisponiveis, 
  onClose, 
  onSave 
}: { 
  usuario: Usuario; 
  permissoesDisponiveis: any[];
  onClose: () => void;
  onSave: (usuarioId: number, permissoes: string[]) => void;
}) {
  const [permissoesSelecionadas, setPermissoesSelecionadas] = useState<string[]>(
    usuario.permissoes || []
  );

  const togglePermissao = (permissaoId: string) => {
    if (permissoesSelecionadas.includes(permissaoId)) {
      setPermissoesSelecionadas(permissoesSelecionadas.filter(p => p !== permissaoId));
    } else {
      setPermissoesSelecionadas([...permissoesSelecionadas, permissaoId]);
    }
  };

  const handleSave = () => {
    onSave(usuario.id, permissoesSelecionadas);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="mb-1">Gerenciar Permissões</h2>
              <p className="text-sm text-muted-foreground">{usuario.nome} - {usuario.email}</p>
            </div>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Permissões */}
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold">Permissões Disponíveis</p>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setPermissoesSelecionadas(permissoesDisponiveis.map(p => p.id))}
              >
                Selecionar Todas
              </Button>
            </div>

            {permissoesDisponiveis.map((permissao) => {
              const isSelected = permissoesSelecionadas.includes(permissao.id);
              
              return (
                <div
                  key={permissao.id}
                  onClick={() => togglePermissao(permissao.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-purple-500 bg-purple-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      isSelected ? 'bg-purple-600' : 'bg-gray-200'
                    }`}>
                      {isSelected && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{permissao.label}</p>
                      <p className="text-sm text-muted-foreground">{permissao.descricao}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancelar
            </Button>
            <Button onClick={handleSave} className="flex-1 bg-purple-600 hover:bg-purple-700">
              <Check className="w-4 h-4 mr-2" />
              Salvar Permissões
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
