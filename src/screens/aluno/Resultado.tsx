import { Button } from '../../components/ui/button';
import { useModo } from '../../context/ModoContext';

export default function Resultado({ navigate, data }: any) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());
  
  return (
    <div className="min-h-screen bg-muted p-6">
      <h1 className="mb-6">Resultado</h1>
      <Button onClick={() => navigate('conquistas')}>Ver Conquistas</Button>
      <Button onClick={voltarParaHome} variant="outline" className="ml-2">Voltar Home</Button>
    </div>
  );
}
