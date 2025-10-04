import { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedHotels } from './components/FeaturedHotels';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';

export default function App() {
  const [authModal, setAuthModal] = useState({
    isOpen: false,
    mode: 'login' as 'login' | 'register'
  });

  const openAuthModal = (mode: 'login' | 'register') => {
    setAuthModal({ isOpen: true, mode });
  };

  const closeAuthModal = () => {
    setAuthModal({ ...authModal, isOpen: false });
  };

  const toggleAuthMode = () => {
    setAuthModal({
      ...authModal,
      mode: authModal.mode === 'login' ? 'register' : 'login'
    });
  };

  return (
    <div className="min-h-screen bg-background relative">
      {/* Custom cursor */}
      <CustomCursor />
      
      {/* Header */}
      <Header
        onLoginClick={() => openAuthModal('login')}
        onRegisterClick={() => openAuthModal('register')}
      />

      {/* Main content */}
      <main>
        <HeroSection />
        <FeaturedHotels />
      </main>

      {/* Footer */}
      <Footer />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModal.isOpen}
        onClose={closeAuthModal}
        mode={authModal.mode}
        onToggleMode={toggleAuthMode}
      />
    </div>
  );
}