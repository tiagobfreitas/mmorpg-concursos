/**
 * 🧭 HOOK DE NAVEGAÇÃO COM MODO
 * Garante que a navegação sempre volte para o modo correto
 */

import { useModo } from '../context/ModoContext';

export function useNavigateWithMode(navigate: (screen: string, data?: any) => void) {
  const { modo, isEstudo, isGame } = useModo();

  const navigateWithMode = (screen: string, data?: any) => {
    navigate(screen, data);
  };

  const voltarParaHome = () => {
    if (isEstudo) {
      navigate('modo-estudo');
    } else if (isGame) {
      navigate('home');
    } else {
      navigate('escolha-modo');
    }
  };

  const voltarParaVila = () => {
    if (isGame) {
      navigate('vila-ninja');
    } else {
      navigate('modo-estudo');
    }
  };

  return {
    navigate: navigateWithMode,
    voltarParaHome,
    voltarParaVila,
    modo,
    isEstudo,
    isGame
  };
}
