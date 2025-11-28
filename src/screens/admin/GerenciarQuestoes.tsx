import { useState } from 'react';
import { Plus, Edit, Trash2, Search, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';

export default function GerenciarQuestoes({ navigate }: any) {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    enunciado: '',
    concurso: 'PM-ERJ',
    materia: 'portugues',
    dificuldade: 'media',
    alternativaA: '',
    alternativaB: '',
    alternativaC: '',
    alternativaD: '',
    alternativaE: '',
    respostaCorreta: 'A',
    explicacao: ''
  });

  // Mock data
  const questoesMock = [
    {
      id: 1,
      enunciado: 'Qual é a classe gramatical da palavra "bonito"?',
      concurso: 'PM-ERJ',
      materia: 'Português',
      dificuldade: 'facil',
      respostaCorreta: 'B',
      alternativas: ['Substantivo', 'Adjetivo', 'Verbo', 'Advérbio', 'Pronome']
    },
    {
      id: 2,
      enunciado: 'Quanto é 15% de 200?',
      concurso: 'INSS',
      materia: 'Matemática',
      dificuldade: 'media',
      respostaCorreta: 'C',
      alternativas: ['20', '25', '30', '35', '40']
    },
    {
      id: 3,
      enunciado: 'Qual órgão fiscaliza o cumprimento da Constituição Federal?',
      concurso: 'CBM-ERJ',
      materia: 'Direito Constitucional',
      dificuldade: 'dificil',
      respostaCorreta: 'A',
      alternativas: ['STF', 'STJ', 'TST', 'TCU', 'CNJ']
    }
  ];

  const handleCreate = () => {
    setFormData({
      enunciado: '',
      concurso: 'PM-ERJ',
      materia: 'portugues',
      dificuldade: 'media',
      alternativaA: '',
      alternativaB: '',
      alternativaC: '',
      alternativaD: '',
      alternativaE: '',
      respostaCorreta: 'A',
      explicacao: ''
    });
    setShowModal(true);
  };

  const handleSave = () => {
    alert('✅ Questão salva com sucesso!\n\n(Será implementado com banco de dados)');
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta questão?')) {
      alert('✅ Questão excluída!\n\n(Será implementado com banco de dados)');
    }
  };

  const getDificuldadeColor = (dificuldade: string) => {
    switch (dificuldade) {
      case 'facil': return 'bg-green-100 text-green-700';
      case 'media': return 'bg-yellow-100 text-yellow-700';
      case 'dificil': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="mb-2">Gerenciar Questões</h1>
          <p className="text-muted-foreground">Adicione e edite questões de múltipla escolha</p>
        </div>
        <Button onClick={handleCreate} className="bg-gradient-to-r from-green-600 to-emerald-600">
          <Plus className="w-5 h-5 mr-2" />
          Nova Questão
        </Button>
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
                placeholder="Buscar questão por enunciado..."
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

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Total de Questões</p>
          <p className="text-2xl font-semibold">3.450</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Fáceis</p>
          <p className="text-2xl font-semibold text-green-600">1.245</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Médias</p>
          <p className="text-2xl font-semibold text-yellow-600">1.680</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Difíceis</p>
          <p className="text-2xl font-semibold text-red-600">525</p>
        </Card>
      </div>

      {/* Lista de Questões */}
      <div className="space-y-4">
        {questoesMock.map((questao) => (
          <Card key={questao.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{questao.concurso}</Badge>
                  <Badge variant="outline">{questao.materia}</Badge>
                  <Badge className={getDificuldadeColor(questao.dificuldade)}>
                    {questao.dificuldade === 'facil' ? 'Fácil' : questao.dificuldade === 'media' ? 'Média' : 'Difícil'}
                  </Badge>
                </div>

                {/* Enunciado */}
                <p className="font-semibold">{questao.enunciado}</p>

                {/* Alternativas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  {questao.alternativas.map((alt, index) => {
                    const letra = String.fromCharCode(65 + index); // A, B, C, D, E
                    const isCorrect = letra === questao.respostaCorreta;
                    return (
                      <div
                        key={index}
                        className={`p-2 rounded-lg border ${
                          isCorrect ? 'bg-green-50 border-green-300' : 'bg-muted/50 border-border'
                        }`}
                      >
                        <span className="font-semibold">{letra})</span> {alt}
                        {isCorrect && <span className="ml-2 text-green-600">✓</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button
                  onClick={() => handleDelete(questao.id)}
                  variant="outline"
                  size="sm"
                  className="border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Excluir
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 space-y-6">
              <div>
                <h2 className="mb-2">Nova Questão</h2>
                <p className="text-sm text-muted-foreground">
                  Preencha todos os campos para criar uma nova questão
                </p>
              </div>

              <div className="space-y-4">
                {/* Info Básica */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Concurso *</Label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background"
                      value={formData.concurso}
                      onChange={(e) => setFormData({ ...formData, concurso: e.target.value })}
                    >
                      <option value="PM-ERJ">PM-ERJ</option>
                      <option value="CBM-ERJ">CBM-ERJ</option>
                      <option value="INSS">INSS</option>
                    </select>
                  </div>
                  <div>
                    <Label>Matéria *</Label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background"
                      value={formData.materia}
                      onChange={(e) => setFormData({ ...formData, materia: e.target.value })}
                    >
                      <option value="portugues">Português</option>
                      <option value="matematica">Matemática</option>
                      <option value="direito">Direito</option>
                      <option value="raciocinio">Raciocínio Lógico</option>
                    </select>
                  </div>
                  <div>
                    <Label>Dificuldade *</Label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background"
                      value={formData.dificuldade}
                      onChange={(e) => setFormData({ ...formData, dificuldade: e.target.value })}
                    >
                      <option value="facil">Fácil</option>
                      <option value="media">Média</option>
                      <option value="dificil">Difícil</option>
                    </select>
                  </div>
                </div>

                {/* Enunciado */}
                <div>
                  <Label>Enunciado da Questão *</Label>
                  <Textarea
                    value={formData.enunciado}
                    onChange={(e) => setFormData({ ...formData, enunciado: e.target.value })}
                    placeholder="Digite o enunciado completo da questão..."
                    rows={3}
                  />
                </div>

                {/* Alternativas */}
                <div className="space-y-3">
                  <Label>Alternativas</Label>
                  
                  <div className="space-y-2">
                    {['A', 'B', 'C', 'D', 'E'].map((letra) => (
                      <div key={letra} className="flex gap-2 items-center">
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-semibold">
                          {letra}
                        </div>
                        <Input
                          value={formData[`alternativa${letra}` as keyof typeof formData]}
                          onChange={(e) =>
                            setFormData({ ...formData, [`alternativa${letra}`]: e.target.value })
                          }
                          placeholder={`Alternativa ${letra}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Resposta Correta */}
                <div>
                  <Label>Resposta Correta *</Label>
                  <select
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                    value={formData.respostaCorreta}
                    onChange={(e) => setFormData({ ...formData, respostaCorreta: e.target.value })}
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                    <option value="E">E</option>
                  </select>
                </div>

                {/* Explicação */}
                <div>
                  <Label>Explicação (opcional)</Label>
                  <Textarea
                    value={formData.explicacao}
                    onChange={(e) => setFormData({ ...formData, explicacao: e.target.value })}
                    placeholder="Explique por que esta é a resposta correta..."
                    rows={3}
                  />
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
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600"
                >
                  Criar Questão
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
