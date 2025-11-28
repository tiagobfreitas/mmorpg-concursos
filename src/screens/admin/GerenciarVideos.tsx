import { useState } from 'react';
import { Plus, Upload, Trash2, Play, Video as VideoIcon } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';

export default function GerenciarVideos({ navigate }: any) {
  const [showModal, setShowModal] = useState(false);

  const videosMock = [
    { id: 1, titulo: 'Introdução ao Português', materia: 'Português', duracao: '15:32', views: 1247, url: 'https://youtube.com/watch?v=xxx' },
    { id: 2, titulo: 'Matemática Básica - Parte 1', materia: 'Matemática', duracao: '22:18', views: 987, url: 'https://youtube.com/watch?v=yyy' },
    { id: 3, titulo: 'Direito Constitucional', materia: 'Direito', duracao: '18:45', views: 756, url: 'https://youtube.com/watch?v=zzz' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Gerenciar Vídeos</h1>
          <p className="text-muted-foreground">Upload e organize vídeos de aulas</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-orange-600 to-red-600">
          <Plus className="w-5 h-5 mr-2" />
          Novo Vídeo
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videosMock.map((video) => (
          <Card key={video.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center relative group">
              <Play className="w-16 h-16 text-white opacity-80 group-hover:scale-110 transition-transform" />
              <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                {video.duracao}
              </div>
            </div>
            
            <div className="p-4">
              <h4 className="mb-2 line-clamp-1">{video.titulo}</h4>
              <p className="text-sm text-muted-foreground mb-3">{video.materia}</p>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{video.views} views</span>
                <Button variant="outline" size="sm" className="border-red-200 text-red-600">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl p-6">
            <h2 className="mb-6">Adicionar Vídeo</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <Label>Título do Vídeo *</Label>
                <Input placeholder="Ex: Introdução ao Português" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Matéria</Label>
                  <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                    <option>Português</option>
                    <option>Matemática</option>
                    <option>Direito</option>
                  </select>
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

              <div>
                <Label>Descrição</Label>
                <Textarea placeholder="Descrição do conteúdo do vídeo..." rows={3} />
              </div>

              <div>
                <Label>URL do Vídeo (YouTube ou Vimeo) *</Label>
                <Input placeholder="https://youtube.com/watch?v=..." />
              </div>

              <div className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-8 text-center">
                <Upload className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">
                  Ou faça upload do arquivo de vídeo
                </p>
                <p className="text-xs text-muted-foreground">
                  Formatos aceitos: MP4, AVI, MOV (máx. 500MB)
                </p>
                <Button variant="outline" size="sm" className="mt-3">
                  Selecionar Arquivo
                </Button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setShowModal(false)} variant="outline" className="flex-1">
                Cancelar
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-orange-600 to-red-600">
                Adicionar Vídeo
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
