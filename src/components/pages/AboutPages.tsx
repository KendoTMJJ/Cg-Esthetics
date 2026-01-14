import { AboutBanner, MissionVisionSection, TeamSection } from "../about";
import { SEO } from "../contact";
import AnimatedSection from "../ui/AnimatedSection";

const AboutPages = () => {
  return (
    <div>
      <SEO
        title="Nosotros | Cg Esthetics"
        description="Conoce la historia, misión y visión de Cg Esthetics en Duitama, Boyacá. Descubre nuestro compromiso con la belleza y el bienestar de nuestros clientes."
      />

      <AnimatedSection>
        <AboutBanner />
      </AnimatedSection>

      <AnimatedSection>
        <TeamSection />
      </AnimatedSection>

      <AnimatedSection>
        <MissionVisionSection />
      </AnimatedSection>
    </div>
  );
};

export default AboutPages;
