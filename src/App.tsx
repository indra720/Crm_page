import React from 'react';
import { ModalProvider } from './context/ModalContext';
import { Home } from './pages/Home';
import { AuthModal } from './components/modals/AuthModal';
import { TrialModal } from './components/modals/TrialModal';
import { DemoModal } from './components/modals/DemoModal';
import { ChatWidget } from './components/modals/ChatWidget';

export const App: React.FC = () => {
  return (
    <ModalProvider>
      <Home />
      <AuthModal />
      <TrialModal />
      <DemoModal />
      <ChatWidget />
    </ModalProvider>
  );
};

export default App;
