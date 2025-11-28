import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Check, Loader } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface ImageUploaderProps {
  onUpload: (files: File[]) => void;
  multiple?: boolean;
  maxSize?: number; // em MB
  acceptedFormats?: string[];
  preview?: boolean;
}

export default function ImageUploader({
  onUpload,
  multiple = false,
  maxSize = 5,
  acceptedFormats = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  preview = true
}: ImageUploaderProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;

    const fileArray = Array.from(files);
    const validFiles: File[] = [];
    let errorMsg = '';

    fileArray.forEach(file => {
      // Validar formato
      if (!acceptedFormats.includes(file.type)) {
        errorMsg = `Formato não aceito: ${file.name}. Use apenas ${acceptedFormats.join(', ')}`;
        return;
      }

      // Validar tamanho
      const fileSizeMB = file.size / (1024 * 1024);
      if (fileSizeMB > maxSize) {
        errorMsg = `Arquivo muito grande: ${file.name}. Máximo ${maxSize}MB`;
        return;
      }

      validFiles.push(file);
    });

    if (errorMsg) {
      setError(errorMsg);
      return;
    }

    setError('');
    const newFiles = multiple ? [...selectedFiles, ...validFiles] : validFiles;
    setSelectedFiles(newFiles);

    // Criar previews
    if (preview) {
      const newPreviews = validFiles.map(file => URL.createObjectURL(file));
      setPreviews(multiple ? [...previews, ...newPreviews] : newPreviews);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    setPreviews(newPreviews);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    setUploading(true);
    setError('');

    try {
      await onUpload(selectedFiles);
      // Limpar após upload bem-sucedido
      setSelectedFiles([]);
      setPreviews([]);
    } catch (err) {
      setError('Erro ao fazer upload. Tente novamente.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
        }`}
      >
        <div className="flex flex-col items-center gap-3">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
            isDragging ? 'bg-blue-100' : 'bg-gray-100'
          }`}>
            <Upload className={`w-8 h-8 ${isDragging ? 'text-blue-600' : 'text-gray-400'}`} />
          </div>
          
          <div>
            <p className="font-semibold text-lg mb-1">
              {isDragging ? 'Solte os arquivos aqui' : 'Clique ou arraste imagens'}
            </p>
            <p className="text-sm text-muted-foreground">
              Formatos aceitos: JPG, PNG, GIF, WebP (máx. {maxSize}MB)
            </p>
            {multiple && (
              <p className="text-xs text-muted-foreground mt-1">
                Você pode selecionar múltiplas imagens
              </p>
            )}
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept={acceptedFormats.join(',')}
          onChange={(e) => handleFileSelect(e.target.files)}
          className="hidden"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Previews */}
      {preview && previews.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="font-semibold">Imagens Selecionadas ({selectedFiles.length})</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedFiles([]);
                setPreviews([]);
              }}
            >
              Limpar Todas
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {previews.map((preview, index) => (
              <Card key={index} className="relative group overflow-hidden">
                <img
                  src={preview}
                  alt={selectedFiles[index].name}
                  className="w-full h-40 object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(index);
                    }}
                    className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Info */}
                <div className="p-2 bg-white">
                  <p className="text-xs truncate font-medium">{selectedFiles[index].name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(selectedFiles[index].size / 1024).toFixed(0)} KB
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Upload Button */}
          <Button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 h-12"
          >
            {uploading ? (
              <>
                <Loader className="w-5 h-5 mr-2 animate-spin" />
                Fazendo Upload...
              </>
            ) : (
              <>
                <Check className="w-5 h-5 mr-2" />
                Fazer Upload ({selectedFiles.length} {selectedFiles.length === 1 ? 'imagem' : 'imagens'})
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
