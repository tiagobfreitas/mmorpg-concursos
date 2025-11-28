import { Button } from '../../components/ui/button';

export default function ProfessorDashboard({ navigate }: any) {
  return (
    <div className="min-h-screen bg-muted p-6">
      <h1 className="mb-6">Painel do Professor</h1>
      <div className="space-y-4">
        <Button onClick={() => navigate('professor-upload')} className="w-full">
          Upload de Conteúdo
        </Button>
        <Button onClick={() => navigate('home')} variant="outline" className="w-full">
          Ver como Aluno
        </Button>
      </div>
    </div>
  );
}
