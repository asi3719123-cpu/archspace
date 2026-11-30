import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { FooterSection } from './components/FooterSection';
import { LightboxData, LightboxModal } from './components/LightboxModal';
import { ServiceShowcaseModal } from './components/ServiceShowcaseModal';
import { ThreeDViewerModal } from './components/ThreeDViewerModal';
import { ContactModal } from './components/ContactModal';
import { ServiceModalKind } from './data/studioData';

export default function App() {
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);
  const [serviceModal, setServiceModal] = useState<Exclude<ServiceModalKind, '3d-viewer'> | null>(
    null,
  );
  const [threeViewerOpen, setThreeViewerOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const handleOpenServiceModal = (kind: ServiceModalKind) => {
    if (kind === '3d-viewer') {
      setThreeViewerOpen(true);
    } else {
      setServiceModal(kind);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#1F1E1C]">
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main>
        <HeroSection
          onSelectSlide={(slide) =>
            setLightbox({
              title: `${slide.title} — ${slide.koreanTitle}`,
              subtitle: `${slide.category} · ${slide.location}`,
              image: slide.image,
              description: slide.description,
            })
          }
        />

        <AboutSection
          onOpenImage={(title, subtitle, image) =>
            setLightbox({ title, subtitle, image })
          }
        />

        <PortfolioSection
          onSelectProject={(project) =>
            setLightbox({
              title: `${project.title} — ${project.koreanTitle}`,
              subtitle: `${project.category} · ${project.location} · ${project.area}`,
              image: project.image,
              description: project.description,
            })
          }
        />

        <ServicesSection onOpenServiceModal={handleOpenServiceModal} />

        <ProcessSection />
      </main>

      <FooterSection onOpenContact={() => setContactOpen(true)} />

      <LightboxModal data={lightbox} onClose={() => setLightbox(null)} />
      <ServiceShowcaseModal kind={serviceModal} onClose={() => setServiceModal(null)} />
      <ThreeDViewerModal open={threeViewerOpen} onClose={() => setThreeViewerOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
