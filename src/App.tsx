import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { StatsStrip } from './components/StatsStrip/StatsStrip';
import { About } from './components/About/About';
import { ExperienceTimeline } from './components/ExperienceTimeline/ExperienceTimeline';
import { FeaturedProjects } from './components/FeaturedProjects/FeaturedProjects';
import { HowITest } from './components/HowITest/HowITest';
import { OtherProjects } from './components/OtherProjects/OtherProjects';
import { GitHub } from './components/GitHub/GitHub';
import { Skills } from './components/Skills/Skills';
import { SideProjects } from './components/SideProjects/SideProjects';
import { Certifications } from './components/Certifications/Certifications';
import { Writing } from './components/Writing/Writing';
import { ContactCta } from './components/ContactCta/ContactCta';
import { Footer } from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <StatsStrip />
        <About />
        <ExperienceTimeline />
        <FeaturedProjects />
        <HowITest />
        <OtherProjects />
        <GitHub />
        <Skills />
        <SideProjects />
        <Certifications />
        <Writing />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
