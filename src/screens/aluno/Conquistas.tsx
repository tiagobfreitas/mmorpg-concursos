import { ChevronLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ConquistaCard from '../../components/ConquistaCard';
import { useModo } from '../../context/ModoContext';

const conquistas = [
  { id: 'primeira-questao', title: 'Primeira Questão', description: 'Complete sua primeira questão', icon: '🎯', unlocked: true, rarity: 'comum' as const, unlockedAt: '15/11/2024' },
  { id: 'streak-7', title: 'Sequência de 7 dias', description: 'Estude 7 dias seguidos', icon: '🔥', unlocked: true, rarity: 'raro' as const, unlockedAt: '20/11/2024' },
  { id: 'simulado-100', title: 'Simulado Perfeito', description: 'Acerte 100% de um simulado', icon: '💯', unlocked: false, rarity: 'epico' as const },
];

export default function Conquistas({ navigate }: any) {
  const { user } = useApp();
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());

  return (
    <div className="min-h-screen bg-muted pb-20">
      <div className="bg-gradient-to-br from-navy to-accent px-6 pt-6 pb-8 rounded-b-3xl">
        <button onClick={voltarParaHome} className="text-white mb-4">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-white">Conquistas</h1>
      </div>

      <div className="px-6 -mt-4">
        <div className="grid grid-cols-1 gap-4">
          {conquistas.map((conquista) => (
            <ConquistaCard key={conquista.id} conquista={conquista} />
          ))}
        </div>
      </div>
    </div>
  );
}
