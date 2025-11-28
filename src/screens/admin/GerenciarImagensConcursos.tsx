import { useState } from 'react';
import { Plus, Trash2, Upload, Image as ImageIcon, Edit2, X } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useApp } from '../../context/AppContext';

export default function GerenciarImagensConcursos() {
  const { concursos, addConcursoImage, removeConcursoImage, updateConcursoImage } = useApp();
  const [selectedConcurso, setSelectedConcurso] = useState<string>(concursos[0]?.id || '');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editImageUrl, setEditImageUrl] = useState('');

  const currentConcurso = concursos.find(c => c.id === selectedConcurso);
  const currentImages = currentConcurso?.sliderImages || [];
  const maxImages = 5;
  const canAddMore = currentImages.length < maxImages;

  const handleAddImage = () => {
    if (!newImageUrl.trim()) {
      alert('❌ Por favor, insira uma URL válida!');
      return;
    }

    if (!canAddMore) {
      alert('❌ Máximo de 5 imagens atingido!');
      return;
    }

    addConcursoImage(selectedConcurso, newImageUrl);
    setNewImageUrl('');
    setShowAddModal(false);
    alert('✅ Imagem adicionada com sucesso!');
  };

  const handleRemoveImage = (index: number) => {
    if (confirm(`Tem certeza que deseja remover esta imagem?\n\nEla será removida do slider do concurso ${currentConcurso?.name} para TODOS os usuários.`)) {
      removeConcursoImage(selectedConcurso, index);
      alert('✅ Imagem removida com sucesso!');
    }
  };

  const handleEditImage = () => {
    if (editingIndex === null) return;
    
    if (!editImageUrl.trim()) {
      alert('❌ Por favor, insira uma URL válida!');
      return;
    }

    updateConcursoImage(selectedConcurso, editingIndex, editImageUrl);
    setShowEditModal(false);
    setEditingIndex(null);
    setEditImageUrl('');
    alert('✅ Imagem atualizada com sucesso!');
  };

  const openEditModal = (index: number, currentUrl: string) => {
    setEditingIndex(index);
    setEditImageUrl(currentUrl);
    setShowEditModal(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (isEdit) {
          setEditImageUrl(result);
        } else {
          setNewImageUrl(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Gerenciar Imagens dos Concursos</h1>
        <p className="text-muted-foreground">Gerencie até 5 imagens para cada slider de concurso</p>
      </div>

      {/* Alert Info */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="text-2xl">💡</div>
          <div>
            <p className="font-semibold text-blue-900 mb-1">Sistema de Slides Sincronizado</p>
            <p className="text-sm text-blue-700">
              As imagens que você adicionar/remover aqui aparecem automaticamente nos cards de concurso 
              da <strong>Home do Aluno</strong> e <strong>Painel do Professor</strong>. Cada concurso pode ter até 5 imagens que ficam rodando automaticamente.
            </p>
          </div>
        </div>
      </Card>

      {/* Seletor de Concurso */}
      <Card className="p-6">
        <Label className="mb-3 block">Selecione o Concurso</Label>
        <select
          value={selectedConcurso}
          onChange={(e) => setSelectedConcurso(e.target.value)}
          className="w-full h-12 px-4 rounded-xl border-2 border-border bg-white text-lg"
        >
          {concursos.map(concurso => (
            <option key={concurso.id} value={concurso.id}>
              {concurso.name} - {concurso.fullName}
            </option>
          ))}
        </select>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Imagens Atuais</p>
          <p className="text-2xl font-semibold">{currentImages.length} / {maxImages}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Espaço Disponível</p>
          <p className="text-2xl font-semibold text-green-600">{maxImages - currentImages.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Status</p>
          <p className={`text-sm font-semibold ${canAddMore ? 'text-green-600' : 'text-orange-600'}`}>
            {canAddMore ? '✓ Pode adicionar mais' : '⚠️ Limite atingido'}
          </p>
        </Card>
      </div>

      {/* Galeria de Imagens */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3>Imagens do Slider - {currentConcurso?.name}</h3>
          <Button
            onClick={() => setShowAddModal(true)}
            disabled={!canAddMore}
            className="bg-gradient-to-r from-green-600 to-green-700"
          >
            <Plus className="w-5 h-5 mr-2" />
            Adicionar Imagem ({currentImages.length}/{maxImages})
          </Button>
        </div>

        {currentImages.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-border rounded-xl">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h4 className="mb-2 text-muted-foreground">Nenhuma imagem cadastrada</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Adicione até 5 imagens para o slider deste concurso
            </p>
            <Button onClick={() => setShowAddModal(true)} className="bg-gradient-to-r from-green-600 to-green-700">
              <Plus className="w-5 h-5 mr-2" />
              Adicionar Primeira Imagem
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentImages.map((imageUrl, index) => (
              <div key={index} className="group relative">
                <Card className="overflow-hidden">
                  {/* Preview */}
                  <div className="aspect-video bg-gradient-to-br from-purple-400 to-pink-500 overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={`Slide ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold">Slide {index + 1}</p>
                      <div className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                        Posição {index + 1}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground truncate mb-3">
                      {imageUrl.substring(0, 40)}...
                    </p>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditModal(index, imageUrl)}
                        className="flex-1"
                      >
                        <Edit2 className="w-4 h-4 mr-2" />
                        Trocar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRemoveImage(index)}
                        className="border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Badge de ordem */}
                <div className="absolute -top-3 -left-3 w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold shadow-lg z-10">
                  {index + 1}
                </div>
              </div>
            ))}

            {/* Slot vazio - Adicionar mais */}
            {canAddMore && (
              <button
                onClick={() => setShowAddModal(true)}
                className="border-2 border-dashed border-border rounded-xl p-6 hover:border-green-500 hover:bg-green-50 transition-all group"
              >
                <div className="aspect-video flex flex-col items-center justify-center text-muted-foreground group-hover:text-green-600 transition-colors">
                  <Plus className="w-12 h-12 mb-3" />
                  <p className="font-semibold">Adicionar Imagem</p>
                  <p className="text-xs mt-1">Slot {currentImages.length + 1}/{maxImages}</p>
                </div>
              </button>
            )}
          </div>
        )}
      </Card>

      {/* Modal - Adicionar Imagem */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2>Adicionar Nova Imagem</h2>
              <button onClick={() => setShowAddModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <Label>URL da Imagem</Label>
                <Input
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="https://exemplo.com/imagem.jpg"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Cole a URL da imagem ou faça upload abaixo
                </p>
              </div>

              {/* Preview */}
              {newImageUrl && (
                <div>
                  <Label>Preview</Label>
                  <div className="aspect-video bg-muted rounded-xl overflow-hidden">
                    <img
                      src={newImageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Upload */}
              <div className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-8 text-center">
                <Upload className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Ou faça upload do arquivo</p>
                <p className="text-xs text-muted-foreground mb-4">
                  Recomendado: 800x600px, formato JPG ou PNG
                </p>
                <label htmlFor="file-upload-add" className="cursor-pointer">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-input rounded-md hover:bg-muted transition-colors">
                    <Upload className="w-4 h-4" />
                    <span className="text-sm">Selecionar Arquivo</span>
                  </div>
                </label>
                <input
                  id="file-upload-add"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, false)}
                  className="hidden"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button onClick={() => setShowAddModal(false)} variant="outline" className="flex-1">
                Cancelar
              </Button>
              <Button onClick={handleAddImage} className="flex-1 bg-gradient-to-r from-green-600 to-green-700">
                Adicionar
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Modal - Editar Imagem */}
      {showEditModal && editingIndex !== null && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2>Trocar Imagem - Slide {editingIndex + 1}</h2>
              <button onClick={() => setShowEditModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Nova URL da Imagem</Label>
                <Input
                  value={editImageUrl}
                  onChange={(e) => setEditImageUrl(e.target.value)}
                  placeholder="https://exemplo.com/imagem.jpg"
                />
              </div>

              {/* Preview */}
              {editImageUrl && (
                <div>
                  <Label>Preview</Label>
                  <div className="aspect-video bg-muted rounded-xl overflow-hidden">
                    <img
                      src={editImageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Upload */}
              <div className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-8 text-center">
                <Upload className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Ou faça upload do arquivo</p>
                <label htmlFor="file-upload-edit" className="cursor-pointer">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-input rounded-md hover:bg-muted transition-colors">
                    <Upload className="w-4 h-4" />
                    <span className="text-sm">Selecionar Arquivo</span>
                  </div>
                </label>
                <input
                  id="file-upload-edit"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, true)}
                  className="hidden"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button onClick={() => setShowEditModal(false)} variant="outline" className="flex-1">
                Cancelar
              </Button>
              <Button onClick={handleEditImage} className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700">
                Salvar Alteração
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
