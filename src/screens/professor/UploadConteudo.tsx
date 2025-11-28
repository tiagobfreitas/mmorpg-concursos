import { ChevronLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';

export default function UploadConteudo({ navigate }: any) {
  return (
    <div className="min-h-screen bg-muted p-6">
      <button onClick={() => navigate('professor-dashboard')} className="mb-4">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <h1 className="mb-6">Upload de Conteúdo</h1>
    </div>
  );
}
