import { ChevronLeft } from 'lucide-react';

export default function GerenciarRegras({ navigate }: any) {
  return (
    <div className="min-h-screen bg-muted p-6">
      <button onClick={() => navigate('admin-dashboard')} className="mb-4">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <h1>Gerenciar Regras</h1>
    </div>
  );
}
