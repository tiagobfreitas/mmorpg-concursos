import { useState } from 'react';
import { Plus, Upload, Trash2, Play, Music, Volume2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';

export default function GerenciarSons({ navigate }: any) {
  const [showModal, setShowModal] = useState(false);

  const sonsMock = [
    { id: 1, nome: 'Acerto - Plim Plim', tipo: 'acerto', arquivo: 'acerto.mp3', duracao: '2s' },
    { id: 2, nome: 'Erro - PAM', tipo: 'erro', arquivo: 'erro.mp3', duracao: '1s' },
    { id: 3, nome: 'Level Up', tipo: 'conquista', arquivo: 'levelup.mp3', duracao: '3s' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Gerenciar Sons</h1>
          <p className="text-muted-foreground">Sons de feedback para questões e conquistas</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-yellow-600 to-orange-600">
          <Plus className="w-5 h-5 mr-2" />
          Novo Som
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sonsMock.map((som) => (
          <Card key={som.id} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                <Music className="w-6 h-6 text-white" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Play className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="border-red-200 text-red-600">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <h4 className="mb-2">{som.nome}</h4>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Tipo: <span className="font-semibold text-foreground">{som.tipo}</span></p>
              <p className="text-muted-foreground">Arquivo: {som.arquivo}</p>
              <p className="text-muted-foreground">Duração: {som.duracao}</p>
            </div>
          </Card>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl p-6">
            <h2 className="mb-6">Adicionar Som</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <Label>Nome do Som *</Label>
                <Input placeholder="Ex: Acerto - Plim Plim" />
              </div>

              <div>
                <Label>Tipo de Som</Label>
                <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                  <option value="acerto">Acerto de Questão</option>
                  <option value="erro">Erro de Questão</option>
                  <option value="conquista">Conquista Desbloqueada</option>
                  <option value="moedas">Ganhar Moedas</option>
                  <option value="levelup">Subir de Nível</option>
                </select>
              </div>

              <div className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-12 text-center">
                <Volume2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="mb-2">Upload do Arquivo de Áudio</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Formatos aceitos: MP3, WAV, OGG (máx. 5MB)
                </p>
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Selecionar Arquivo
                </Button>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
                <p className="font-semibold text-blue-900 mb-1">💡 Dica:</p>
                <p className="text-blue-700">
                  Sons curtos (1-3 segundos) funcionam melhor para feedback imediato. 
                  Evite arquivos muito grandes que podem atrasar a resposta.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setShowModal(false)} variant="outline" className="flex-1">
                Cancelar
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-yellow-600 to-orange-600">
                Adicionar Som
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
