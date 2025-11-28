import { useState } from 'react';
import { Plus, Edit, Trash2, BookOpen } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';

export default function GerenciarMaterias({ navigate }: any) {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    slug: '',
    concurso: 'PM-ERJ',
    descricao: '',
    icone: '📚',
    ordem: '1'
  });

  const materiasMock = [
    { id: 1, nome: 'Português', slug: 'portugues', concurso: 'PM-ERJ', questoes: 156, icone: '📝' },
    { id: 2, nome: 'Matemática', slug: 'matematica', concurso: 'PM-ERJ', questoes: 143, icone: '🔢' },
    { id: 3, nome: 'Direito Constitucional', slug: 'direito-constitucional', concurso: 'CBM-ERJ', questoes: 98, icone: '⚖️' },
    { id: 4, nome: 'Raciocínio Lógico', slug: 'raciocinio-logico', concurso: 'INSS', questoes: 87, icone: '🧠' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Gerenciar Matérias</h1>
          <p className="text-muted-foreground">Organize as matérias por concurso</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-blue-600 to-indigo-600">
          <Plus className="w-5 h-5 mr-2" />
          Nova Matéria
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materiasMock.map((materia) => (
          <Card key={materia.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-2xl">
                {materia.icone}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="border-red-200 text-red-600">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <h4 className="mb-2">{materia.nome}</h4>
            <p className="text-sm text-muted-foreground mb-4">Concurso: {materia.concurso}</p>
            
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span className="text-sm text-muted-foreground">Questões</span>
              <span className="font-semibold">{materia.questoes}</span>
            </div>
          </Card>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl p-6">
            <h2 className="mb-6">Nova Matéria</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <Label>Nome da Matéria *</Label>
                <Input
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  placeholder="Ex: Português"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Slug (URL)</Label>
                  <Input
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="portugues"
                  />
                </div>
                <div>
                  <Label>Concurso</Label>
                  <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                    <option>PM-ERJ</option>
                    <option>CBM-ERJ</option>
                    <option>INSS</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Ícone (Emoji)</Label>
                  <Input
                    value={formData.icone}
                    onChange={(e) => setFormData({ ...formData, icone: e.target.value })}
                    placeholder="📚"
                  />
                </div>
                <div>
                  <Label>Ordem de Exibição</Label>
                  <Input
                    type="number"
                    value={formData.ordem}
                    onChange={(e) => setFormData({ ...formData, ordem: e.target.value })}
                    placeholder="1"
                  />
                </div>
              </div>

              <div>
                <Label>Descrição</Label>
                <Textarea
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  placeholder="Breve descrição da matéria..."
                  rows={3}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setShowModal(false)} variant="outline" className="flex-1">
                Cancelar
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600">
                Criar Matéria
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
