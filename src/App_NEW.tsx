/**
 * 🥷 CONCURSEIRO NINJA - METAVERSO EDUCACIONAL
 * 
 * Sistema de navegação com Login inicial - OTIMIZADO
 * Com suporte a Modo Estudo e Modo Game persistente
 */

import { AppProvider } from './context/AppContext';
import { ModoProvider } from './context/ModoContext';
import AppContent from './AppContent';

export default function App() {
  return (
    <AppProvider>
      <ModoProvider>
        <AppContent />
      </ModoProvider>
    </AppProvider>
  );
}
