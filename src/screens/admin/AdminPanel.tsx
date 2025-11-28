/**
 * 🎛️ PAINEL ADMIN COMPLETO
 * 
 * Central de controle total da plataforma Concurseiro Ninja
 * - Gerenciar matérias
 * - Upload de arquivos
 * - Banners e slides
 * - Editais
 * - Questões
 * - Usuários
 * - Vídeos
 * - Configurações gerais
 */

import { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Image, 
  Upload, 
  FileText, 
  Users, 
  Video, 
  Settings,
  HelpCircle,
  LogOut,
  Menu,
  X,
  Plus,
  BarChart3,
  Shield,
  Bell,
  Search
} from 'lucide-react';

interface AdminPanelProps {
  onLogout: () => void;
}

export default function AdminPanel({ onLogout }: AdminPanelProps) {
  const [menuAberto, setMenuAberto] = useState(true);
  const [telaAtiva, setTelaAtiva] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', nome: 'Dashboard', icone: LayoutDashboard, cor: 'blue' },
    { id: 'materias', nome: 'Matérias', icone: BookOpen, cor: 'green' },
    { id: 'conteudo', nome: 'Conteúdo & Questões', icone: HelpCircle, cor: 'purple' },
    { id: 'banners', nome: 'Banners/Slides', icone: Image, cor: 'orange' },
    { id: 'uploads', nome: 'Upload de Arquivos', icone: Upload, cor: 'pink' },
    { id: 'editais', nome: 'Editais', icone: FileText, cor: 'indigo' },
    { id: 'videos', nome: 'Vídeos', icone: Video, cor: 'red' },
    { id: 'usuarios', nome: 'Usuários', icone: Users, cor: 'teal' },
    { id: 'configuracoes', nome: 'Configurações', icone: Settings, cor: 'gray' }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* SIDEBAR */}
      <aside className={`bg-gradient-to-b from-navy via-accent to-ninja-red text-white transition-all duration-300 ${
        menuAberto ? 'w-72' : 'w-20'
      } flex flex-col shadow-2xl`}>
        
        {/* Header Sidebar */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between">
            {menuAberto && (
              <div>
                <div className="text-3xl mb-1">🥷</div>
                <h2 className="text-white text-lg">Admin Panel</h2>
                <p className="text-xs text-white/70">Concurseiro Ninja</p>
              </div>
            )}
            <button
              onClick={() => setMenuAberto(!menuAberto)}
              className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              {menuAberto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => {
            const Icon = item.icone;
            const ativo = telaAtiva === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setTelaAtiva(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-all ${
                  ativo 
                    ? 'bg-white/20 border-l-4 border-white' 
                    : 'hover:bg-white/10'
                }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${ativo ? 'text-white' : 'text-white/70'}`} />
                {menuAberto && (
                  <span className={`text-sm font-medium ${ativo ? 'text-white' : 'text-white/80'}`}>
                    {item.nome}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            {menuAberto && <span className="text-sm font-medium">Sair</span>}
          </button>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-navy text-2xl mb-1">
                {menuItems.find(m => m.id === telaAtiva)?.nome || 'Dashboard'}
              </h1>
              <p className="text-sm text-muted-foreground">
                Gerencie todos os aspectos da plataforma
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Notificações */}
              <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center relative transition-colors">
                <Bell className="w-5 h-5 text-gray-700" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                  3
                </span>
              </button>

              {/* Avatar Admin */}
              <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-navy">Admin Master</p>
                  <p className="text-xs text-muted-foreground">Acesso total</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Área de Conteúdo */}
        <div className="flex-1 overflow-y-auto p-6">
          {telaAtiva === 'dashboard' && <DashboardContent />}
          {telaAtiva === 'materias' && <MateriasContent />}
          {telaAtiva === 'conteudo' && <ConteudoMateriaContent />}
          {telaAtiva === 'banners' && <BannersContent />}
          {telaAtiva === 'uploads' && <UploadsContent />}
          {telaAtiva === 'editais' && <EditaisContent />}
          {telaAtiva === 'videos' && <VideosContent />}
          {telaAtiva === 'usuarios' && <UsuariosContent />}
          {telaAtiva === 'configuracoes' && <ConfiguracoesContent />}
        </div>
      </main>
    </div>
  );
}

// ==================== DASHBOARD ====================
function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          titulo="Total de Alunos"
          valor="1,234"
          icone={Users}
          cor="blue"
          mudanca="+12%"
        />
        <StatCard
          titulo="Questões Cadastradas"
          valor="5,678"
          icone={FileText}
          cor="green"
          mudanca="+8%"
        />
        <StatCard
          titulo="Matérias Ativas"
          valor="24"
          icone={BookOpen}
          cor="purple"
          mudanca="+2"
        />
        <StatCard
          titulo="Vídeos Publicados"
          valor="156"
          icone={Video}
          cor="red"
          mudanca="+15"
        />
      </div>

      {/* Atividades Recentes */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-navy mb-4">📊 Atividades Recentes</h3>
        <div className="space-y-3">
          {[
            { acao: 'Novo aluno cadastrado', usuario: 'João Silva', tempo: '5 min atrás' },
            { acao: 'Questão adicionada em Português', usuario: 'Admin', tempo: '1h atrás' },
            { acao: 'Banner atualizado', usuario: 'Marketing', tempo: '2h atrás' },
            { acao: 'Vídeo enviado para Matemática', usuario: 'Prof. Carlos', tempo: '3h atrás' }
          ].map((atividade, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-semibold text-navy">{atividade.acao}</p>
                <p className="text-xs text-muted-foreground">{atividade.usuario}</p>
              </div>
              <span className="text-xs text-muted-foreground">{atividade.tempo}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Gráfico Rápido */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-navy mb-4">📈 Crescimento de Usuários</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-muted-foreground">Gráfico será implementado aqui</p>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-navy mb-4">🎯 Taxa de Conclusão</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-muted-foreground">Gráfico será implementado aqui</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== MATÉRIAS ====================
function MateriasContent() {
  // Import dinâmico do componente com bancas
  const GerenciarMateriasComBancas = require('./GerenciarMateriasComBancas').default;
  return <GerenciarMateriasComBancas />;
}

// ==================== CONTEÚDO & QUESTÕES ====================
function ConteudoMateriaContent() {
  // Import dinâmico do componente de conteúdo
  const GerenciarConteudoMateria = require('./GerenciarConteudoMateria').default;
  return <GerenciarConteudoMateria />;
}

// ==================== QUESTÕES (ANTIGO - MANTER POR COMPATIBILIDADE) ====================
function QuestoesContent() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-navy mb-4">❓ Gerenciar Questões</h3>
      <p className="text-muted-foreground">Use o módulo "Conteúdo & Questões" para gerenciar questões por matéria.</p>
    </div>
  );
}
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Matéria</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Código</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Nível</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Questões</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Status</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-navy">Ações</th>
            </tr>
          </thead>
          <tbody>
            {[
              { nome: 'Língua Portuguesa', codigo: 'PORT001', nivel: 'Intermediário', questoes: 250, status: 'Ativo' },
              { nome: 'Raciocínio Lógico', codigo: 'LOG001', nivel: 'Difícil', questoes: 180, status: 'Ativo' },
              { nome: 'Direito Constitucional', codigo: 'DIR001', nivel: 'Fácil', questoes: 320, status: 'Ativo' },
              { nome: 'Informática', codigo: 'INFO001', nivel: 'Fácil', questoes: 150, status: 'Ativo' }
            ].map((materia, idx) => (
              <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-xl">
                      📚
                    </div>
                    <span className="font-semibold text-navy">{materia.nome}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{materia.codigo}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    materia.nivel === 'Fácil' ? 'bg-green-100 text-green-700' :
                    materia.nivel === 'Intermediário' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {materia.nivel}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-navy font-semibold">{materia.questoes}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                    {materia.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button className="px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                      Editar
                    </button>
                    <button className="px-3 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                      Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==================== QUESTÕES ====================
function QuestoesContent() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-navy mb-4">📝 Gerenciar Questões</h3>
      <p className="text-muted-foreground">Módulo de questões será implementado aqui</p>
    </div>
  );
}

// ==================== BANNERS ====================
function BannersContent() {
  // Import dinâmico
  const GerenciarBannersCompleto = require('./GerenciarBannersCompleto').default;
  return <GerenciarBannersCompleto />;
}

// ==================== UPLOADS ====================
function UploadsContent() {
  // Import dinâmico
  const GerenciarUploadsCompleto = require('./GerenciarUploadsCompleto').default;
  return <GerenciarUploadsCompleto />;
}

// ==================== EDITAIS ====================
function EditaisContent() {
  // Import dinâmico
  const GerenciarEditaisCompleto = require('./GerenciarEditaisCompleto').default;
  return <GerenciarEditaisCompleto />;
}

// ==================== VÍDEOS ====================
function VideosContent() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-navy mb-4">🎥 Gerenciar Vídeos</h3>
      <p className="text-muted-foreground">Módulo de vídeos será implementado aqui</p>
    </div>
  );
}

// ==================== USUÁRIOS ====================
function UsuariosContent() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-navy mb-4">👥 Gerenciar Usuários</h3>
      <p className="text-muted-foreground">Módulo de usuários será implementado aqui</p>
    </div>
  );
}

// ==================== CONFIGURAÇÕES ====================
function ConfiguracoesContent() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-navy mb-4">⚙️ Configurações da Plataforma</h3>
      <p className="text-muted-foreground">Módulo de configurações será implementado aqui</p>
    </div>
  );
}

// ==================== COMPONENTE AUXILIAR ====================
function StatCard({ titulo, valor, icone: Icon, cor, mudanca }: any) {
  const cores = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    red: 'from-red-500 to-red-600'
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cores[cor as keyof typeof cores]} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <span className="text-sm font-semibold text-green-600">{mudanca}</span>
      </div>
      <h3 className="text-3xl font-bold text-navy mb-1">{valor}</h3>
      <p className="text-sm text-muted-foreground">{titulo}</p>
    </div>
  );
}
