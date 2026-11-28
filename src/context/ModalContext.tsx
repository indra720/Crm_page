import React, { createContext, useContext, useState } from 'react';

interface ModalContextType {
  authModalOpen: boolean;
  authMode: 'signin' | 'signup';
  openAuthModal: (mode?: 'signin' | 'signup') => void;
  closeAuthModal: () => void;

  trialModalOpen: boolean;
  selectedPlan: string;
  openTrialModal: (planName?: string) => void;
  closeTrialModal: () => void;

  demoModalOpen: boolean;
  openDemoModal: () => void;
  closeDemoModal: () => void;

  chatWidgetOpen: boolean;
  toggleChatWidget: () => void;
  openChatWidget: () => void;
  closeChatWidget: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Professional');

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [chatWidgetOpen, setChatWidgetOpen] = useState(false);

  const openAuthModal = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };
  const closeAuthModal = () => setAuthModalOpen(false);

  const openTrialModal = (planName: string = 'Professional') => {
    setSelectedPlan(planName);
    setTrialModalOpen(true);
  };
  const closeTrialModal = () => setTrialModalOpen(false);

  const openDemoModal = () => setDemoModalOpen(true);
  const closeDemoModal = () => setDemoModalOpen(false);

  const toggleChatWidget = () => setChatWidgetOpen((prev) => !prev);
  const openChatWidget = () => setChatWidgetOpen(true);
  const closeChatWidget = () => setChatWidgetOpen(false);

  return (
    <ModalContext.Provider
      value={{
        authModalOpen,
        authMode,
        openAuthModal,
        closeAuthModal,
        trialModalOpen,
        selectedPlan,
        openTrialModal,
        closeTrialModal,
        demoModalOpen,
        openDemoModal,
        closeDemoModal,
        chatWidgetOpen,
        toggleChatWidget,
        openChatWidget,
        closeChatWidget,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModals = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModals must be used within a ModalProvider');
  }
  return context;
};
