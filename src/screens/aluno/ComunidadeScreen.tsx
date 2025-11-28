import { ArrowLeft } from 'lucide-react';
import Comunidade from '../../components/Comunidade';
import { useModo } from '../../context/ModoContext';

export default function ComunidadeScreen({ navigate }: any) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());
  
  return (
    <div className="relative">
      {/* Botão Voltar Fixo */}
      <button
        onClick={voltarParaHome}
        className="fixed top-4 left-4 z-50 w-12 h-12 bg-[#E63946] text-white rounded-full shadow-xl flex items-center justify-center hover:bg-[#C1121F] transition-all hover:scale-110"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <Comunidade />
    </div>
  );
}
