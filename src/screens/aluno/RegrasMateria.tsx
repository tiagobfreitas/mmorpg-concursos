import { ChevronLeft } from 'lucide-react';

export default function RegrasMateria({ navigate }: any) {
  return (
    <div className="min-h-screen bg-muted p-6">
      <button onClick={() => navigate('materia')} className="mb-4">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <h1>Regras da Matéria</h1>
    </div>
  );
}
