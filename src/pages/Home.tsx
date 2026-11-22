import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../sections/Hero';
import ProjectsSection from '../sections/ProjectsSection';
import ExpertiseSection from '../sections/ExpertiseSection';
import CreativeSection from '../sections/CreativeSection';
import AboutSection from '../sections/AboutSection';
import ContactSection from '../sections/ContactSection';
import '../styles/home.css';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <ExpertiseSection />
        <CreativeSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
