/**
 * 🎯 CONTEXTO DE MODO (ESTUDO vs GAME)
 * Mantém o modo selecionado persistente durante toda a navegação
 */

import { createContext, useContext, useState, ReactNode } from 'react';

type Modo = 'estudo' | 'game' | null;

interface ModoContextType {
  modo: Modo;
  setModo: (modo: Modo) => void;
  isEstudo: boolean;
  isGame: boolean;
  getHomeScreen: () => string; // Retorna a tela home correta baseada no modo
}

const ModoContext = createContext<ModoContextType | undefined>(undefined);

export function ModoProvider({ children }: { children: ReactNode }) {
  const [modo, setModo] = useState<Modo>(null);

  const getHomeScreen = () => {
    if (modo === 'estudo') {
      return 'modo-estudo';
    } else if (modo === 'game') {
      return 'home';
    }
    return 'escolha-modo';
  };

  return (
    <ModoContext.Provider
      value={{
        modo,
        setModo,
        isEstudo: modo === 'estudo',
        isGame: modo === 'game',
        getHomeScreen
      }}
    >
      {children}
    </ModoContext.Provider>
  );
}

export function useModo() {
  const context = useContext(ModoContext);
  if (context === undefined) {
    throw new Error('useModo must be used within a ModoProvider');
  }
  return context;
}
