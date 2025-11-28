import { BarChart3, Users, Trophy, HelpCircle, Video, ShoppingBag, TrendingUp, Activity } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { useApp } from '../../context/AppContext';

export default function AdminDashboard({ navigate }: any) {
  const { concursos } = useApp();

  const stats = [
    { label: 'Total Usuários', value: '1.247', icon: Users, color: 'from-blue-500 to-blue-600', change: '+12%' },
    { label: 'Concursos Ativos', value: concursos.length.toString(), icon: Trophy, color: 'from-purple-500 to-purple-600', change: '+2' },
    { label: 'Questões Cadastradas', value: '3.450', icon: HelpCircle, color: 'from-green-500 to-green-600', change: '+156' },
    { label: 'Vídeos Disponíveis', value: '89', icon: Video, color: 'from-orange-500 to-orange-600', change: '+8' },
    { label: 'Matérias Ativas', value: '24', icon: Activity, color: 'from-pink-500 to-pink-600', change: '+3' },
    { label: 'Itens Loja Avatar', value: '80+', icon: ShoppingBag, color: 'from-yellow-500 to-yellow-600', change: '+12' }
  ];

  const quickActions = [
    { label: 'Adicionar Concurso', icon: Trophy, action: () => navigate('concursos'), color: 'bg-purple-500' },
    { label: 'Criar Questão', icon: HelpCircle, action: () => navigate('questoes'), color: 'bg-green-500' },
    { label: 'Upload Vídeo', icon: Video, action: () => navigate('videos'), color: 'bg-orange-500' },
    { label: 'Gerenciar Banners', icon: BarChart3, action: () => navigate('banners'), color: 'bg-blue-500' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Dashboard Administrativo</h1>
        <p className="text-muted-foreground">Visão geral da plataforma Concurseiro Ninja</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <h2 className="mb-1">{stat.value}</h2>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={action.action}
                className={`${action.color} text-white p-6 rounded-2xl hover:opacity-90 transition-opacity text-left group`}
              >
                <Icon className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-semibold">{action.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="mb-4">Atividade Recente</h3>
        <div className="space-y-4">
          {[
            { user: 'João Silva', action: 'Respondeu 15 questões de Português', time: 'há 5 min', color: 'bg-green-100 text-green-700' },
            { user: 'Admin', action: 'Adicionou 12 novas questões de Matemática', time: 'há 15 min', color: 'bg-blue-100 text-blue-700' },
            { user: 'Maria Santos', action: 'Completou o módulo de Direito Administrativo', time: 'há 30 min', color: 'bg-purple-100 text-purple-700' },
            { user: 'Prof. Carlos', action: 'Fez upload de 3 novos vídeos', time: 'há 1 hora', color: 'bg-orange-100 text-orange-700' },
            { user: 'Ana Costa', action: 'Desbloqueou uniforme PM-ERJ no avatar', time: 'há 2 horas', color: 'bg-pink-100 text-pink-700' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-4 p-3 hover:bg-muted/50 rounded-lg transition-colors">
              <div className={`w-10 h-10 rounded-full ${activity.color} flex items-center justify-center font-semibold text-sm`}>
                {activity.user.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  <strong>{activity.user}</strong> {activity.action}
                </p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Sistema de Concursos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="mb-4">Concursos Mais Acessados</h3>
          <div className="space-y-3">
            {[
              { name: 'PM-ERJ 2025', users: 487, progress: 78 },
              { name: 'CBM-ERJ 2025', users: 356, progress: 65 },
              { name: 'INSS 2025', users: 289, progress: 52 }
            ].map((concurso, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{concurso.name}</span>
                  <span className="text-muted-foreground">{concurso.users} alunos</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                    style={{ width: `${concurso.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4">Matérias Populares</h3>
          <div className="space-y-3">
            {[
              { name: 'Português', questoes: 856, taxa: 67 },
              { name: 'Matemática', questoes: 743, taxa: 58 },
              { name: 'Direito Constitucional', questoes: 621, taxa: 72 },
              { name: 'Raciocínio Lógico', questoes: 489, taxa: 55 }
            ].map((materia, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-semibold text-sm">{materia.name}</p>
                  <p className="text-xs text-muted-foreground">{materia.questoes} questões</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm text-green-600">{materia.taxa}%</p>
                  <p className="text-xs text-muted-foreground">acertos</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
