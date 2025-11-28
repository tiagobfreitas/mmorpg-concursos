import { useState } from 'react';
import { Plus, Upload, Trash2, Image, MoveUp, MoveDown, Eye, EyeOff, Edit2, X } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useApp } from '../../context/AppContext';

export default function GerenciarBanners({ navigate }: any) {
  const { banners, addBanner, updateBanner, deleteBanner, concursos } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showManageImagesModal, setShowManageImagesModal] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState<any>(null);
  const [newImageUrl, setNewImageUrl] = useState('');
  
  const [formData, setFormData] = useState({
    titulo: '',
    concursoRelacionado: '',
    ordem: 1,
    ativo: true
  });

  // Criar novo banner
  const handleCreate = () => {
    setFormData({
      titulo: '',
      concursoRelacionado: '',
      ordem: banners.length + 1,
      ativo: true
    });
    setShowCreateModal(true);
  };

  const handleSaveNewBanner = () => {
    if (!formData.titulo.trim()) {
      alert('❌ Preencha o título do banner!');
      return;
    }

    addBanner({
      ...formData,
      imagemUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=600&fit=crop&q=80',
      imagens: [] // Inicia vazio, admin adiciona depois
    });
    
    alert('✅ Banner criado! Agora clique nele para adicionar imagens.');
    setShowCreateModal(false);
  };

  // Gerenciar imagens de um banner
  const handleManageImages = (banner: any) => {
    setSelectedBanner(banner);
    setNewImageUrl('');
    setShowManageImagesModal(true);
  };

  const handleAddImageToBanner = () => {
    if (!newImageUrl.trim()) {
      alert('❌ Insira uma URL válida!');
      return;
    }

    if (!selectedBanner) return;

    const currentImages = selectedBanner.imagens || [];
    if (currentImages.length >= 10) {
      alert('❌ Máximo de 10 imagens por banner!');
      return;
    }

    updateBanner(selectedBanner.id, {
      imagens: [...currentImages, newImageUrl]
    });

    setNewImageUrl('');
    alert('✅ Imagem adicionada ao banner!');
  };

  const handleRemoveImageFromBanner = (imageIndex: number) => {
    if (!selectedBanner) return;

    if (confirm('Remover esta imagem do banner?')) {
      const currentImages = selectedBanner.imagens || [];
      updateBanner(selectedBanner.id, {
        imagens: currentImages.filter((_: any, idx: number) => idx !== imageIndex)
      });
      
      alert('✅ Imagem removida!');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este banner?\n\nEle será removido de todas as telas.')) {
      deleteBanner(id);
      alert('✅ Banner excluído com sucesso!');
    }
  };

  const handleToggleAtivo = (id: string, ativo: boolean) => {
    updateBanner(id, { ativo: !ativo });
  };

  const handleMoveUp = (id: string, ordem: number) => {
    if (ordem === 1) return;
    const targetBanner = banners.find(b => b.ordem === ordem - 1);
    if (targetBanner) {
      updateBanner(id, { ordem: ordem - 1 });
      updateBanner(targetBanner.id, { ordem: ordem });
    }
  };

  const handleMoveDown = (id: string, ordem: number) => {
    const maxOrdem = Math.max(...banners.map(b => b.ordem));
    if (ordem === maxOrdem) return;
    const targetBanner = banners.find(b => b.ordem === ordem + 1);
    if (targetBanner) {
      updateBanner(id, { ordem: ordem + 1 });
      updateBanner(targetBanner.id, { ordem: ordem });
    }
  };

  const sortedBanners = [...banners].sort((a, b) => a.ordem - b.ordem);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Gerenciar Banners com Slider</h1>
          <p className="text-muted-foreground">Clique no banner para adicionar/remover imagens do slider</p>
        </div>
        <Button onClick={handleCreate} className="bg-gradient-to-r from-pink-600 to-purple-600">
          <Plus className="w-5 h-5 mr-2" />
          Novo Banner
        </Button>
      </div>

      {/* Info Alert */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="text-2xl">💡</div>
          <div>
            <p className="font-semibold text-blue-900 mb-1">Como Funciona</p>
            <p className="text-sm text-blue-700">
              <strong>1)</strong> Crie um banner<br/>
              <strong>2)</strong> Clique no card do banner<br/>
              <strong>3)</strong> Adicione até 10 imagens que ficarão passando automaticamente<br/>
              <strong>4)</strong> As alterações aparecem instantaneamente para Aluno e Professor
            </p>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Total de Banners</p>
          <p className="text-2xl font-semibold">{banners.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Banners Ativos</p>
          <p className="text-2xl font-semibold text-green-600">{banners.filter(b => b.ativo).length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Total de Imagens</p>
          <p className="text-2xl font-semibold text-purple-600">
            {banners.reduce((acc, b) => acc + (b.imagens?.length || 0), 0)}
          </p>
        </Card>
      </div>

      {/* Lista de Banners */}
      {sortedBanners.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-20 h-20 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
            <Image className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="mb-2 text-muted-foreground">Nenhum banner cadastrado</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Crie seu primeiro banner para aparecer na home
          </p>
          <Button onClick={handleCreate} className="bg-gradient-to-r from-pink-600 to-purple-600">
            <Plus className="w-5 h-5 mr-2" />
            Criar Primeiro Banner
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedBanners.map((banner) => {
            const imageCount = banner.imagens?.length || 0;
            const firstImage = banner.imagens?.[0] || banner.imagemUrl;

            return (
              <Card 
                key={banner.id} 
                className="overflow-hidden cursor-pointer hover:shadow-2xl transition-all group"
                onClick={() => handleManageImages(banner)}
              >
                {/* Preview com primeira imagem */}
                <div className="relative h-48 bg-gradient-to-br from-purple-400 to-pink-500">
                  {firstImage && (
                    <img 
                      src={firstImage}
                      alt={banner.titulo}
                      className="w-full h-full object-cover"
                    />
                  )}
                  
                  {/* Overlay com ícone de click */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="text-center text-white">
                      <Edit2 className="w-12 h-12 mx-auto mb-2" />
                      <p className="font-semibold">Gerenciar Imagens</p>
                      <p className="text-sm">Clique para editar</p>
                    </div>
                  </div>

                  {/* Badge contador de imagens */}
                  <div className="absolute top-3 right-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    🖼️ {imageCount} {imageCount === 1 ? 'imagem' : 'imagens'}
                  </div>

                  {/* Badge ordem */}
                  <div className="absolute top-3 left-3 w-8 h-8 bg-white rounded-full flex items-center justify-center font-semibold shadow-lg">
                    {banner.ordem}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="flex-1">{banner.titulo}</h4>
                    <div className={`px-2 py-1 rounded text-xs ${banner.ativo ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                      {banner.ativo ? '✓ Ativo' : '○ Inativo'}
                    </div>
                  </div>

                  {banner.concursoRelacionado && (
                    <p className="text-sm text-muted-foreground mb-3">
                      📌 {concursos.find(c => c.id === banner.concursoRelacionado)?.name}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleAtivo(banner.id, banner.ativo);
                      }}
                      className="flex-1"
                    >
                      {banner.ativo ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMoveUp(banner.id, banner.ordem);
                      }}
                      disabled={banner.ordem === 1}
                    >
                      <MoveUp className="w-4 h-4" />
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMoveDown(banner.id, banner.ordem);
                      }}
                      disabled={banner.ordem === sortedBanners.length}
                    >
                      <MoveDown className="w-4 h-4" />
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(banner.id);
                      }}
                      className="border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Modal - Criar Banner */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2>Criar Novo Banner</h2>
              <button onClick={() => setShowCreateModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Título do Banner *</Label>
                <Input
                  value={formData.titulo}
                  onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                  placeholder="Ex: Novidades PM-ERJ 2025"
                />
              </div>

              <div>
                <Label>Concurso Relacionado (opcional)</Label>
                <select
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                  value={formData.concursoRelacionado}
                  onChange={(e) => setFormData({ ...formData, concursoRelacionado: e.target.value })}
                >
                  <option value="">Nenhum</option>
                  {concursos.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.ativo}
                  onChange={(e) => setFormData({ ...formData, ativo: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm">Banner ativo (visível)</span>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
                💡 Após criar, <strong>clique no banner</strong> para adicionar as imagens do slider!
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button onClick={() => setShowCreateModal(false)} variant="outline" className="flex-1">
                Cancelar
              </Button>
              <Button onClick={handleSaveNewBanner} className="flex-1 bg-gradient-to-r from-pink-600 to-purple-600">
                Criar Banner
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Modal - Gerenciar Imagens do Banner */}
      {showManageImagesModal && selectedBanner && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2>🖼️ Gerenciar Slider - {selectedBanner.titulo}</h2>
                <p className="text-sm text-muted-foreground">
                  {selectedBanner.imagens?.length || 0}/10 imagens
                </p>
              </div>
              <button onClick={() => setShowManageImagesModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Adicionar Nova Imagem */}
            <Card className="p-4 mb-6 bg-green-50 border-green-200">
              <h3 className="mb-4">➕ Adicionar Nova Imagem</h3>
              
              <div className="space-y-3">
                <div>
                  <Label>URL da Imagem</Label>
                  <Input
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="https://exemplo.com/imagem.jpg"
                  />
                </div>

                {/* Preview */}
                {newImageUrl && (
                  <div className="h-32 rounded-lg overflow-hidden border">
                    <img
                      src={newImageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Upload */}
                <div className="border-2 border-dashed border-green-300 rounded-lg p-6 text-center">
                  <Upload className="w-10 h-10 mx-auto mb-2 text-green-600" />
                  <p className="text-sm text-gray-600 mb-3">Ou faça upload do arquivo</p>
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-input rounded-md hover:bg-muted transition-colors">
                      <Upload className="w-4 h-4" />
                      <span className="text-sm">Selecionar Arquivo</span>
                    </div>
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>

                <Button
                  onClick={handleAddImageToBanner}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700"
                  disabled={(selectedBanner.imagens?.length || 0) >= 10}
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Adicionar Imagem ao Slider
                </Button>
              </div>
            </Card>

            {/* Lista de Imagens */}
            <div>
              <h3 className="mb-4">📸 Imagens do Slider ({selectedBanner.imagens?.length || 0})</h3>

              {(!selectedBanner.imagens || selectedBanner.imagens.length === 0) ? (
                <div className="text-center py-12 border-2 border-dashed border-border rounded-xl">
                  <Image className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Nenhuma imagem adicionada</p>
                  <p className="text-sm text-muted-foreground">Adicione imagens acima</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedBanner.imagens.map((imageUrl: string, index: number) => (
                    <Card key={index} className="overflow-hidden group">
                      <div className="relative h-40 bg-muted">
                        <img
                          src={imageUrl}
                          alt={`Slide ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Badge posição */}
                        <div className="absolute top-2 left-2 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-semibold shadow-lg">
                          {index + 1}
                        </div>

                        {/* Botão remover */}
                        <button
                          onClick={() => handleRemoveImageFromBanner(index)}
                          className="absolute top-2 right-2 w-8 h-8 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="p-3">
                        <p className="text-xs text-muted-foreground truncate">
                          {imageUrl.substring(0, 40)}...
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-6 pt-6 border-t">
              <Button
                onClick={() => setShowManageImagesModal(false)}
                variant="outline"
                className="flex-1"
              >
                Fechar
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
