import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Mode } from '../types';
import { setMode } from '../services/api';

interface ModeContextType {
  mode: Mode | null;
  setMode: (mode: Mode) => Promise<void>;
  isOnline: boolean;
  showModeSelector: boolean;
  setShowModeSelector: (show: boolean) => void;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export const ModeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setModeState] = useState<Mode | null>(null);
  const [showModeSelector, setShowModeSelector] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('app_mode') as Mode | null;
    if (savedMode) {
      setModeState(savedMode);
      setMode(savedMode).catch(console.error);
    } else if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      setShowModeSelector(true);
    } else {
      setModeState('online');
    }
  }, []);

  const handleSetMode = async (newMode: Mode) => {
    await setMode(newMode);
    setModeState(newMode);
    localStorage.setItem('app_mode', newMode);
    setShowModeSelector(false);
  };

  return (
    <ModeContext.Provider value={{
      mode,
      setMode: handleSetMode,
      isOnline: mode === 'online',
      showModeSelector,
      setShowModeSelector,
    }}>
      {children}
    </ModeContext.Provider>
  );
};

export const useMode = () => {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
};
