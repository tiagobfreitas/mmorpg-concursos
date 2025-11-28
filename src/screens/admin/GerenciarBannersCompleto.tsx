/**
 * 🖼️ GERENCIAR BANNERS E SLIDES - COMPLETO
 * 
 * Upload, edição e gerenciamento de todos os banners da plataforma
 */

import { useState } from 'react';
import { Upload, Plus, Edit, Trash2, Eye, X, Image as ImageIcon } from 'lucide-react';

export default function GerenciarBannersCompleto() {
  const [banners, setBanners] = useState([
    {
      id: 1,
      titulo: 'Banner TRE-SP 2025',
      imagem: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
      link: '/edital/tre-sp',
      posicao: 1,
      ativo: true,
      tipo: 'Edital'
    },
    {
      id: 2,
      titulo: 'Black Friday Cursos',
      imagem: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800',
      link: '/promocao',
      posicao: 2,
      ativo: true,
      tipo: 'Promoção'
    }
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [bannerEditando, setBannerEditando] = useState<any>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-navy text-xl mb-1">🖼️ Banners e Slides</h2>
          <p className="text-sm text-muted-foreground">
            Gerencie todos os banners exibidos na plataforma
          </p>
        </div>
        <button
          onClick={() => {
            setMostrarFormulario(true);
            setBannerEditando(null);
            setPreview(null);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Novo Banner
        </button>
      </div>

      {/* Formulário */}
      {mostrarFormulario && (
        <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-orange-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-navy">
              {bannerEditando ? '✏️ Editar Banner' : '➕ Adicionar Novo Banner'}
            </h3>
            <button
              onClick={() => setMostrarFormulario(false)}
              className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Título */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-navy mb-2">
                Título do Banner
              </label>
              <input
                type="text"
                placeholder="Ex: Banner TRE-SP 2025"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Upload de Imagem */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-navy mb-2">
                Imagem do Banner
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-orange-500 transition-colors cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="banner-upload"
                />
                <label htmlFor="banner-upload" className="cursor-pointer">
                  {preview ? (
                    <div className="relative">
                      <img
                        src={preview}
                        alt="Preview"
                        className="max-h-48 mx-auto rounded-lg"
                      />
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          setPreview(null);
                        }}
                        className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-1">
                        Clique para fazer upload ou arraste a imagem
                      </p>
                      <p className="text-xs text-gray-400">
                        PNG, JPG ou WEBP (recomendado: 1200x400px)
                      </p>
                    </>
                  )}
                </label>
              </div>
            </div>

            {/* Link */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-navy mb-2">
                Link de Destino (opcional)
              </label>
              <input
                type="text"
                placeholder="Ex: /edital/tre-sp ou https://..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Tipo */}
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Tipo de Banner
              </label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option>Edital</option>
                <option>Promoção</option>
                <option>Novidade</option>
                <option>Informativo</option>
              </select>
            </div>

            {/* Posição */}
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Posição no Slider
              </label>
              <input
                type="number"
                min="1"
                placeholder="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Status */}
            <div className="md:col-span-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 text-orange-600" defaultChecked />
                <span className="text-sm font-semibold text-navy">Banner ativo (visível para os alunos)</span>
              </label>
            </div>
          </div>

          {/* Botões */}
          <div className="flex items-center gap-3">
            <button className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold">
              💾 Salvar Banner
            </button>
            <button
              onClick={() => setMostrarFormulario(false)}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Grid de Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
          >
            {/* Imagem */}
            <div className="relative h-40 bg-gray-100">
              <img
                src={banner.imagem}
                alt={banner.titulo}
                className="w-full h-full object-cover"
              />
              {!banner.ativo && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="px-3 py-1 bg-red-500 text-white rounded-full text-xs font-bold">
                    INATIVO
                  </span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="text-navy font-semibold mb-1">{banner.titulo}</h4>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {banner.tipo}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Posição: {banner.posicao}
                    </span>
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div className="flex items-center gap-2 mt-4">
                <button
                  onClick={() => {
                    setBannerEditando(banner);
                    setMostrarFormulario(true);
                    setPreview(banner.imagem);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
                >
                  <Edit className="w-4 h-4" />
                  Editar
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm">
                  <Eye className="w-4 h-4" />
                  Ver
                </button>
                <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Card "Adicionar Novo" */}
        <button
          onClick={() => {
            setMostrarFormulario(true);
            setBannerEditando(null);
            setPreview(null);
          }}
          className="bg-white rounded-2xl border-2 border-dashed border-gray-300 hover:border-orange-500 transition-colors p-8 flex flex-col items-center justify-center gap-3 min-h-[280px]"
        >
          <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center">
            <Plus className="w-8 h-8 text-orange-600" />
          </div>
          <p className="text-navy font-semibold">Adicionar Novo Banner</p>
          <p className="text-sm text-muted-foreground">Clique para criar</p>
        </button>
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-900">
          💡 <strong>Dica:</strong> Banners inativos não aparecem para os alunos. Use a posição para ordenar os slides.
        </p>
      </div>
    </div>
  );
}
