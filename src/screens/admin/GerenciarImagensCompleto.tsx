import { useState } from 'react';
import { Search, Filter, Folder, Image as ImageIcon, Trash2, Download, Eye, Grid, List, Plus } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import ImageUploader from '../../components/admin/ImageUploader';

interface Imagem {
  id: number;
  nome: string;
  url: string;
  categoria: string;
  tamanho: number;
  dimensoes: string;
  formato: string;
  dataUpload: string;
  usadoEm?: string[];
}

export default function GerenciarImagensCompleto({ navigate }: any) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategoria, setFilterCategoria] = useState<string>('todas');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showUploader, setShowUploader] = useState(false);
  const [selectedImages, setSelectedImages] = useState<number[]>([]);

  const [imagens, setImagens] = useState<Imagem[]>([
    {
      id: 1,
      nome: 'logo-pmerj.png',
      url: '/assets/logos/pmerj.png',
      categoria: 'Logos',
      tamanho: 45000,
      dimensoes: '512x512',
      formato: 'PNG',
      dataUpload: '20/11/2025',
      usadoEm: ['PM-ERJ', 'Dashboard']
    },
    {
      id: 2,
      nome: 'banner-principal.jpg',
      url: '/assets/banners/principal.jpg',
      categoria: 'Banners',
      tamanho: 180000,
      dimensoes: '1920x1080',
      formato: 'JPEG',
      dataUpload: '18/11/2025',
      usadoEm: ['Home']
    },
    {
      id: 3,
      nome: 'avatar-menino-1.png',
      url: '/assets/avatares/menino-1.png',
      categoria: 'Avatares',
      tamanho: 65000,
      dimensoes: '256x256',
      formato: 'PNG',
      dataUpload: '15/11/2025',
      usadoEm: ['Loja Avatar']
    },
    {
      id: 4,
      nome: 'icone-matematica.svg',
      url: '/assets/icones/matematica.svg',
      categoria: 'Ícones',
      tamanho: 8000,
      dimensoes: '64x64',
      formato: 'SVG',
      dataUpload: '10/11/2025',
      usadoEm: ['Matérias']
    },
    {
      id: 5,
      nome: 'slide-concurso-1.jpg',
      url: '/assets/slides/concurso-1.jpg',
      categoria: 'Slides',
      tamanho: 220000,
      dimensoes: '1920x1080',
      formato: 'JPEG',
      dataUpload: '05/11/2025',
      usadoEm: ['PM-ERJ']
    }
  ]);

  const categorias = ['Logos', 'Banners', 'Avatares', 'Ícones', 'Slides', 'Backgrounds', 'Outros'];

  const handleUpload = async (files: File[]) => {
    // Simular upload
    const novosFiles = files.map((file, index) => ({
      id: imagens.length + index + 1,
      nome: file.name,
      url: URL.createObjectURL(file),
      categoria: 'Outros',
      tamanho: file.size,
      dimensoes: '---',
      formato: file.type.split('/')[1].toUpperCase(),
      dataUpload: new Date().toLocaleDateString('pt-BR'),
      usadoEm: []
    }));

    setImagens([...novosFiles, ...imagens]);
    setShowUploader(false);
  };

  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta imagem?')) {
      setImagens(imagens.filter(img => img.id !== id));
      setSelectedImages(selectedImages.filter(imgId => imgId !== id));
    }
  };

  const handleBulkDelete = () => {
    if (confirm(`Tem certeza que deseja excluir ${selectedImages.length} imagens?`)) {
      setImagens(imagens.filter(img => !selectedImages.includes(img.id)));
      setSelectedImages([]);
    }
  };

  const toggleImageSelection = (id: number) => {
    if (selectedImages.includes(id)) {
      setSelectedImages(selectedImages.filter(imgId => imgId !== id));
    } else {
      setSelectedImages([...selectedImages, id]);
    }
  };

  const imagensFiltradas = imagens.filter(imagem => {
    const matchSearch = imagem.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        imagem.categoria.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategoria = filterCategoria === 'todas' || imagem.categoria === filterCategoria;
    return matchSearch && matchCategoria;
  });

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const stats = {
    total: imagens.length,
    tamanhoTotal: imagens.reduce((acc, img) => acc + img.tamanho, 0),
    porCategoria: categorias.map(cat => ({
      categoria: cat,
      quantidade: imagens.filter(img => img.categoria === cat).length
    }))
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="mb-2">Gerenciar Imagens</h1>
          <p className="text-muted-foreground">Upload, organização e gerenciamento de todas as imagens da plataforma</p>
        </div>
        <Button 
          onClick={() => setShowUploader(!showUploader)}
          className="bg-gradient-to-r from-blue-600 to-indigo-600"
        >
          <Plus className="w-5 h-5 mr-2" />
          {showUploader ? 'Fechar Upload' : 'Nova Imagem'}
        </Button>
      </div>

      {/* Uploader */}
      {showUploader && (
        <Card className="p-6">
          <ImageUploader
            onUpload={handleUpload}
            multiple={true}
            maxSize={10}
            preview={true}
          />
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total de Imagens</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <Folder className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Categorias</p>
              <p className="text-2xl font-bold">{stats.porCategoria.filter(c => c.quantidade > 0).length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Download className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tamanho Total</p>
              <p className="text-2xl font-bold">{formatBytes(stats.tamanhoTotal)}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Selecionadas</p>
              <p className="text-2xl font-bold">{selectedImages.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar imagens..."
                className="pl-10"
              />
            </div>
          </div>
          
          <select
            value={filterCategoria}
            onChange={(e) => setFilterCategoria(e.target.value)}
            className="px-4 py-2 border rounded-lg bg-background"
          >
            <option value="todas">Todas as Categorias</option>
            {categorias.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>

          {selectedImages.length > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={handleBulkDelete}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Excluir ({selectedImages.length})
            </Button>
          )}
        </div>
      </Card>

      {/* Images Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {imagensFiltradas.map((imagem) => {
            const isSelected = selectedImages.includes(imagem.id);
            
            return (
              <Card 
                key={imagem.id} 
                className={`overflow-hidden cursor-pointer transition-all ${
                  isSelected ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => toggleImageSelection(imagem.id)}
              >
                <div className="relative aspect-square bg-gray-100">
                  <img
                    src={imagem.url}
                    alt={imagem.nome}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/300x300?text=Imagem';
                    }}
                  />
                  
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                      <Eye className="w-4 h-4 text-white" />
                    </div>
                  )}

                  <Badge className="absolute top-2 left-2 bg-black/70 text-white">
                    {imagem.formato}
                  </Badge>
                </div>

                <div className="p-3 space-y-2">
                  <p className="text-sm font-medium truncate">{imagem.nome}</p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{imagem.dimensoes}</span>
                    <span>{formatBytes(imagem.tamanho)}</span>
                  </div>

                  <Badge variant="outline" className="text-xs">
                    {imagem.categoria}
                  </Badge>

                  {imagem.usadoEm && imagem.usadoEm.length > 0 && (
                    <p className="text-xs text-green-600">
                      Usado em {imagem.usadoEm.length} {imagem.usadoEm.length === 1 ? 'local' : 'locais'}
                    </p>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Preview
                      }}
                    >
                      <Eye className="w-3 h-3" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="flex-1 text-red-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(imagem.id);
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {imagensFiltradas.map((imagem) => {
            const isSelected = selectedImages.includes(imagem.id);
            
            return (
              <Card 
                key={imagem.id}
                className={`p-4 cursor-pointer transition-all ${
                  isSelected ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => toggleImageSelection(imagem.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
                    <img
                      src={imagem.url}
                      alt={imagem.nome}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/100x100?text=Img';
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="truncate">{imagem.nome}</h4>
                      <Badge variant="outline">{imagem.formato}</Badge>
                      <Badge>{imagem.categoria}</Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span>{imagem.dimensoes}</span>
                      <span>{formatBytes(imagem.tamanho)}</span>
                      <span>Adicionado: {imagem.dataUpload}</span>
                      {imagem.usadoEm && imagem.usadoEm.length > 0 && (
                        <span className="text-green-600">
                          Usado em: {imagem.usadoEm.join(', ')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Preview
                      }}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Ver
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="text-red-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(imagem.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Excluir
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {imagensFiltradas.length === 0 && (
        <Card className="p-12 text-center">
          <ImageIcon className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="mb-2">Nenhuma imagem encontrada</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm || filterCategoria !== 'todas' 
              ? 'Tente ajustar os filtros de busca' 
              : 'Comece fazendo upload de imagens'}
          </p>
          {!showUploader && (
            <Button onClick={() => setShowUploader(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Fazer Upload
            </Button>
          )}
        </Card>
      )}
    </div>
  );
}
