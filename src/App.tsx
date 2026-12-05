
import { useEffect } from 'react';

import {
  AppProvider,
  useApp,
} from './context/AppContext';

import { ThemeProvider } from './context/ThemeContext';
import { UIProvider } from './context/UIContext';

import { ToastContainer } from './components/common';

import { HeroSection } from './sections/hero';
import { ProfileSection } from './sections/profile';
import { ProjectsSection } from './sections/projects';
import { ExperienceSection } from './sections/experience';
import { StackSection } from './sections/stack';
import { FundamentalsSection } from './sections/fundamentals';
import { BlogSection } from './sections/blog';
import { ContactSection } from './sections/contact';

/**
 * AppContent
 *
 * Contenido principal de DevBlog.
 */
function AppContent() {
  const { initializeApp } = useApp();

  useEffect(() => {
    initializeApp();
  }, [initializeApp]);

  return (
    <>
      {/* Accesibilidad */}
      <a className="skip-link" href="#main-content">
        Saltar al contenido principal
      </a>

      {/* Contenido principal */}
      <main id="main-content" className="app-main">
        <HeroSection />

        <ProfileSection />

        <ProjectsSection />

        <ExperienceSection />

        <StackSection />

        <FundamentalsSection />

        <BlogSection />

        <ContactSection />
      </main>

      {/* Notificaciones globales */}
      <ToastContainer />
    </>
  );
}

/**
 * App
 *
 * Componente raíz de DevBlog.
 *
 * Gestiona los proveedores globales:
 * - AppProvider
 * - ThemeProvider
 * - UIProvider
 */
function App() {
  return (
    <AppProvider>
      <ThemeProvider>
        <UIProvider>
          <AppContent />
        </UIProvider>
      </ThemeProvider>
    </AppProvider>
  );
}

export default App;
