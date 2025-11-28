import { useState } from 'react';
import { Plus, Edit, Trash2, Upload, Eye } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { useApp } from '../../context/AppContext';

export default function GerenciarConcursos({ navigate }: any) {
  const { concursos } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingConcurso, setEditingConcurso] = useState<any>(null);
  const [formData, setFormData] = useState({
    nome: '',
    sigla: '',
    ano: '',
    descricao: '',
    vagas: '',
    salario: '',
    bannerUrl: '',
    cor: '#3A86FF'
  });

  const handleCreate = () => {
    setEditingConcurso(null);
    setFormData({
      nome: '',
      sigla: '',
      ano: '',
      descricao: '',
      vagas: '',
      salario: '',
      bannerUrl: '',
      cor: '#3A86FF'
    });
    setShowModal(true);
  };

  const handleEdit = (concurso: any) => {
    setEditingConcurso(concurso);
    setFormData({
      nome: concurso.nome || '',
      sigla: concurso.sigla || '',
      ano: concurso.ano || '',
      descricao: concurso.descricao || '',
      vagas: concurso.vagas || '',
      salario: concurso.salario || '',
      bannerUrl: concurso.bannerUrl || '',
      cor: concurso.cor || '#3A86FF'
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingConcurso) {
      alert('✅ Concurso atualizado com sucesso!\n\n(Funcionalidade de edição será implementada com banco de dados)');
    } else {
      alert('✅ Concurso criado com sucesso!\n\n(Funcionalidade de criação será implementada com banco de dados)');
    }
    setShowModal(false);
  };

  const handleDelete = (concurso: any) => {
    if (confirm(`Tem certeza que deseja excluir o concurso ${concurso.nome}?`)) {
      alert('✅ Concurso excluído!\n\n(Funcionalidade será implementada com banco de dados)');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Gerenciar Concursos</h1>
          <p className="text-muted-foreground">Adicione e edite concursos da plataforma</p>
        </div>
        <Button onClick={handleCreate} className="bg-gradient-to-r from-purple-600 to-pink-600">
          <Plus className="w-5 h-5 mr-2" />
          Novo Concurso
        </Button>
      </div>

      {/* Lista de Concursos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {concursos.map((concurso) => (
          <Card key={concurso.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            {/* Banner */}
            <div
              className="h-32 bg-gradient-to-br flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${concurso.cor}, ${concurso.corSecundaria || concurso.cor})` }}
            >
              <div className="text-center text-white">
                <h3 className="text-white mb-1">{concurso.sigla}</h3>
                <p className="text-sm text-white/90">{concurso.ano}</p>
              </div>
            </div>

            {/* Info */}
            <div className="p-4 space-y-3">
              <div>
                <h4 className="mb-1">{concurso.nome}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {concurso.descricao}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-muted/50 rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">Vagas</p>
                  <p className="font-semibold">{concurso.vagas || 'N/A'}</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">Salário</p>
                  <p className="font-semibold">{concurso.salario || 'N/A'}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  onClick={() => handleEdit(concurso)}
                  size="sm"
                  variant="outline"
                  className="flex-1"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button
                  onClick={() => handleDelete(concurso)}
                  size="sm"
                  variant="outline"
                  className="border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}

        {/* Card "Adicionar Novo" */}
        <button
          onClick={handleCreate}
          className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-8 hover:border-purple-400 hover:bg-purple-50 transition-all text-center group"
        >
          <div className="w-16 h-16 rounded-full bg-purple-100 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus className="w-8 h-8 text-purple-600" />
          </div>
          <p className="font-semibold text-muted-foreground group-hover:text-purple-600">
            Adicionar Novo Concurso
          </p>
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 space-y-6">
              <div>
                <h2 className="mb-2">
                  {editingConcurso ? 'Editar Concurso' : 'Novo Concurso'}
                </h2>
                <p className="text-sm text-muted-foreground">
                  Preencha os dados do concurso
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Nome Completo *</Label>
                    <Input
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      placeholder="Polícia Militar do RJ"
                    />
                  </div>
                  <div>
                    <Label>Sigla *</Label>
                    <Input
                      value={formData.sigla}
                      onChange={(e) => setFormData({ ...formData, sigla: e.target.value })}
                      placeholder="PM-ERJ"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Ano *</Label>
                    <Input
                      value={formData.ano}
                      onChange={(e) => setFormData({ ...formData, ano: e.target.value })}
                      placeholder="2025"
                    />
                  </div>
                  <div>
                    <Label>Cor Principal</Label>
                    <div className="flex gap-2">
                      <Input
                        type="color"
                        value={formData.cor}
                        onChange={(e) => setFormData({ ...formData, cor: e.target.value })}
                        className="w-20 h-10"
                      />
                      <Input
                        value={formData.cor}
                        onChange={(e) => setFormData({ ...formData, cor: e.target.value })}
                        placeholder="#3A86FF"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label>Descrição</Label>
                  <Textarea
                    value={formData.descricao}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    placeholder="Descrição do concurso, pré-requisitos, etc."
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Vagas</Label>
                    <Input
                      value={formData.vagas}
                      onChange={(e) => setFormData({ ...formData, vagas: e.target.value })}
                      placeholder="1.000"
                    />
                  </div>
                  <div>
                    <Label>Salário Inicial</Label>
                    <Input
                      value={formData.salario}
                      onChange={(e) => setFormData({ ...formData, salario: e.target.value })}
                      placeholder="R$ 6.500"
                    />
                  </div>
                </div>

                <div>
                  <Label>URL do Banner (opcional)</Label>
                  <div className="flex gap-2">
                    <Input
                      value={formData.bannerUrl}
                      onChange={(e) => setFormData({ ...formData, bannerUrl: e.target.value })}
                      placeholder="https://exemplo.com/banner.jpg"
                    />
                    <Button variant="outline" size="sm">
                      <Upload className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Recomendado: 800x400px, formato JPG ou PNG
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  onClick={() => setShowModal(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600"
                >
                  {editingConcurso ? 'Salvar Alterações' : 'Criar Concurso'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
