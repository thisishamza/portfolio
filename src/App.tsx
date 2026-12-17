import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { StatsStrip } from './components/StatsStrip/StatsStrip';
import { ExperienceTimeline } from './components/ExperienceTimeline/ExperienceTimeline';
import { FeaturedProjects } from './components/FeaturedProjects/FeaturedProjects';
import { HowITest } from './components/HowITest/HowITest';
import { SideProjects } from './components/SideProjects/SideProjects';
import { OtherProjects } from './components/OtherProjects/OtherProjects';
import { Skills } from './components/Skills/Skills';
import { Certifications } from './components/Certifications/Certifications';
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
        <ExperienceTimeline />
        <HowITest />
        <FeaturedProjects />
        <SideProjects />
        <OtherProjects />
        <Skills />
        <Certifications />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
