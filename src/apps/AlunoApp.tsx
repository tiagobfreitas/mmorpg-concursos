import { useState } from 'react';

// Screens - Aluno
import LoadingDebug from '../screens/aluno/LoadingDebug';
import Onboarding from '../screens/aluno/Onboarding';
import Login from '../screens/aluno/Login';
import Home from '../screens/aluno/Home';
import HallPrincipal from '../screens/aluno/HallPrincipal';
import VilaNinja from '../screens/aluno/VilaNinja';
import HubEstudos from '../screens/aluno/HubEstudos';
import HubConcursos from '../screens/aluno/HubConcursos';
import HubAvatar from '../screens/aluno/HubAvatar';
import HubMissoes from '../screens/aluno/HubMissoes';
import HubMentores from '../screens/aluno/HubMentores';
import MissoesScreen from '../screens/aluno/MissoesScreen';
import MissaoQuestoes from '../screens/aluno/MissaoQuestoes';
import MinhaCasa from '../screens/aluno/MinhaCasa';
import Edital from '../screens/aluno/Edital';
import ConcursoDetail from '../screens/aluno/ConcursoDetail';
import GradeMaterias from '../screens/aluno/GradeMaterias';
import Questoes from '../screens/aluno/Questoes';
import Conquistas from '../screens/aluno/Conquistas';
import LojaAvatar from '../screens/aluno/LojaAvatar';
import LojaDeMoedas from '../screens/aluno/LojaDeMoedas';
import PersonalizarAvatar from '../screens/aluno/PersonalizarAvatar';
import Perfil from '../screens/aluno/Perfil';
import ComunidadeScreen from '../screens/aluno/ComunidadeScreen';
import AlbertEinsteinHub from '../screens/aluno/AlbertEinsteinHub';
import PapaiNoelHub from '../screens/aluno/PapaiNoelHub';

interface AlunoAppProps {
  navigateToApp: (app: 'aluno' | 'professor' | 'admin') => void;
}

export default function AlunoApp({ navigateToApp }: AlunoAppProps) {
  const [currentScreen, setCurrentScreen] = useState<string>('login');
  const [screenData, setScreenData] = useState<any>({});
  const [userName, setUserName] = useState<string>('Ninja');

  const navigate = (screen: string, data?: any) => {
    setCurrentScreen(screen);
    if (data) {
      setScreenData(data);
      // Salvar nome do usuário se fornecido
      if (data.userName) {
        setUserName(data.userName);
      }
    }
  };

  const handleLogout = () => {
    // Limpar estado e voltar para login
    setCurrentScreen('login');
    setScreenData({});
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'loading':
        return <LoadingDebug onComplete={() => navigate('onboarding')} />;
      case 'onboarding':
        return <Onboarding navigate={navigate} />;
      case 'login':
        return <Login navigate={navigate} navigateToApp={navigateToApp} />;
      case 'home':
        return <Home navigate={navigate} />;
      case 'vila-ninja':
        return <VilaNinja navigate={navigate} userName={userName} />;
      case 'hub-estudos':
        return <HubEstudos navigate={navigate} />;
      case 'hub-concursos':
        return <HubConcursos navigate={navigate} />;
      case 'hub-avatar':
        return <HubAvatar navigate={navigate} />;
      case 'hub-missoes':
        return <HubMissoes navigate={navigate} />;
      case 'hub-mentores':
        return <HubMentores navigate={navigate} />;
      case 'hall-principal':
        return <HallPrincipal navigate={navigate} userName={userName} />;
      case 'missoes':
        return <MissoesScreen navigate={navigate} />;
      case 'missao-questoes':
        return <MissaoQuestoes navigate={navigate} mission={screenData.mission} />;
      case 'minha-casa':
        return <MinhaCasa navigate={navigate} />;
      case 'edital':
        return <Edital navigate={navigate} />;
      case 'concurso-detail':
        return <ConcursoDetail navigate={navigate} />;
      case 'grade-materias':
        return <GradeMaterias navigate={navigate} />;
      case 'questoes':
        return <Questoes navigate={navigate} />;
      case 'conquistas':
        return <Conquistas navigate={navigate} />;
      case 'loja':
        return <LojaAvatar navigate={navigate} />;
      case 'loja-moedas':
        return <LojaDeMoedas navigate={navigate} />;
      case 'personalizar-avatar':
        return <PersonalizarAvatar navigate={navigate} />;
      case 'perfil':
        return <Perfil navigate={navigate} onLogout={handleLogout} />;
      case 'comunidade':
        return <ComunidadeScreen navigate={navigate} />;
      case 'albert-einstein-hub':
        return <AlbertEinsteinHub navigate={navigate} />;
      case 'papai-noel-hub':
        return <PapaiNoelHub navigate={navigate} />;
      default:
    }
  };

  return <>{renderScreen()}</>;
}