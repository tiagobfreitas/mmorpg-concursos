/**
 * 📤 GERENCIAR UPLOADS - COMPLETO
 * 
 * Central de upload para todos os tipos de arquivos:
 * - Imagens
 * - Vídeos
 * - PDFs
 * - Áudios
 * - Documentos
 */

import { useState } from 'react';
import { Upload, File, Image, Video, FileText, Music, Download, Trash2, Search, Filter } from 'lucide-react';

export default function GerenciarUploadsCompleto() {
  const [arquivos, setArquivos] = useState([
    {
      id: 1,
      nome: 'edital-tre-sp-2025.pdf',
      tipo: 'PDF',
      tamanho: '2.5 MB',
      data: '2025-01-15',
      url: '#',
      categoria: 'Editais'
    },
    {
      id: 2,
      nome: 'aula-portugues-01.mp4',
      tipo: 'Vídeo',
      tamanho: '125 MB',
      data: '2025-01-14',
      url: '#',
      categoria: 'Vídeos'
    },
    {
      id: 3,
      nome: 'banner-promocao.jpg',
      tipo: 'Imagem',
      tamanho: '850 KB',
      data: '2025-01-13',
      url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
      categoria: 'Banners'
    }
  ]);

  const [filtroTipo, setFiltroTipo] = useState('todos');
  const [arrastar, setArrastar] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setArrastar(true);
  };

  const handleDragLeave = () => {
    setArrastar(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setArrastar(false);
    // Processar arquivos aqui
    const files = Array.from(e.dataTransfer.files);
    console.log('Arquivos:', files);
  };

  const getIconePorTipo = (tipo: string) => {
    switch (tipo) {
      case 'Imagem':
        return <Image className="w-8 h-8 text-blue-600" />;
      case 'Vídeo':
        return <Video className="w-8 h-8 text-red-600" />;
      case 'PDF':
        return <FileText className="w-8 h-8 text-orange-600" />;
      case 'Áudio':
        return <Music className="w-8 h-8 text-green-600" />;
      default:
        return <File className="w-8 h-8 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-navy text-xl mb-1">📤 Central de Uploads</h2>
        <p className="text-sm text-muted-foreground">
          Faça upload e gerencie todos os arquivos da plataforma
        </p>
      </div>

      {/* Área de Upload */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`bg-gradient-to-br from-pink-50 to-purple-50 border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
          arrastar ? 'border-pink-500 bg-pink-100 scale-105' : 'border-gray-300'
        }`}
      >
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
          <Upload className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-navy mb-2">Arraste arquivos aqui</h3>
        <p className="text-sm text-muted-foreground mb-4">
          ou clique no botão abaixo para selecionar
        </p>

        <input
          type="file"
          multiple
          id="file-upload"
          className="hidden"
          onChange={(e) => {
            const files = Array.from(e.target.files || []);
            console.log('Arquivos selecionados:', files);
          }}
        />
        <label
          htmlFor="file-upload"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl hover:opacity-90 transition-opacity cursor-pointer font-semibold"
        >
          <Upload className="w-5 h-5" />
          Selecionar Arquivos
        </label>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4 text-left">
          {[
            { tipo: 'Imagens', icone: Image, formatos: 'JPG, PNG, WEBP', cor: 'blue' },
            { tipo: 'Vídeos', icone: Video, formatos: 'MP4, MOV, AVI', cor: 'red' },
            { tipo: 'PDFs', icone: FileText, formatos: 'PDF', cor: 'orange' },
            { tipo: 'Áudios', icone: Music, formatos: 'MP3, WAV', cor: 'green' },
            { tipo: 'Docs', icone: File, formatos: 'DOCX, TXT', cor: 'gray' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl p-3 border border-gray-200">
              <item.icone className={`w-6 h-6 text-${item.cor}-600 mb-2`} />
              <p className="text-xs font-semibold text-navy">{item.tipo}</p>
              <p className="text-[10px] text-muted-foreground">{item.formatos}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filtros e Busca */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar arquivos..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        <select
          value={filtroTipo}
          onChange={(e) => setFiltroTipo(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="todos">Todos os tipos</option>
          <option value="imagem">Imagens</option>
          <option value="video">Vídeos</option>
          <option value="pdf">PDFs</option>
          <option value="audio">Áudios</option>
        </select>

        <button className="flex items-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
          <Filter className="w-5 h-5" />
          Filtros
        </button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total de Arquivos', valor: '1,234', icone: File, cor: 'blue' },
          { label: 'Espaço Usado', valor: '15.2 GB', icone: Upload, cor: 'purple' },
          { label: 'Uploads Hoje', valor: '45', icone: Upload, cor: 'green' },
          { label: 'Espaço Disponível', valor: '84.8 GB', icone: File, cor: 'orange' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <stat.icone className={`w-6 h-6 text-${stat.cor}-600`} />
              <span className={`text-2xl font-bold text-${stat.cor}-600`}>{stat.valor}</span>
            </div>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Lista de Arquivos */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Arquivo</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Tipo</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Categoria</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Tamanho</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Data</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-navy">Ações</th>
            </tr>
          </thead>
          <tbody>
            {arquivos.map((arquivo) => (
              <tr key={arquivo.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      {getIconePorTipo(arquivo.tipo)}
                    </div>
                    <div>
                      <p className="font-semibold text-navy text-sm">{arquivo.nome}</p>
                      {arquivo.tipo === 'Imagem' && arquivo.url && (
                        <img src={arquivo.url} alt="" className="w-16 h-10 object-cover rounded mt-1" />
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                    {arquivo.tipo}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{arquivo.categoria}</td>
                <td className="px-6 py-4 text-sm font-semibold text-navy">{arquivo.tamanho}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{arquivo.data}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Info */}
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
        <p className="text-sm text-purple-900">
          💡 <strong>Dica:</strong> Organize seus arquivos em pastas e use nomes descritivos para facilitar a busca.
        </p>
      </div>
    </div>
  );
}
