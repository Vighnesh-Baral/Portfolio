import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ProjectDetailPage from './pages/project-details/ProjectDetailPage';
import CreativeCategoryPage from './pages/creative/CreativeCategoryPage';
import ScrollProgress from './components/ui/ScrollProgress';
import IntroAnimation, { hasIntroPlayed } from './components/ui/IntroAnimation';
import './styles/intro-animation.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function AppRoutes() {
  const { pathname } = useLocation();
  // The intro plays only on the first homepage visit of a browser tab session.
  const [introDone, setIntroDone] = useState(() => pathname !== '/' || hasIntroPlayed());
  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  return (
    <>
      <ScrollProgress />
      <ScrollToTop />
      {!introDone && <IntroAnimation onDone={handleIntroDone} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/creative/:slug" element={<CreativeCategoryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
