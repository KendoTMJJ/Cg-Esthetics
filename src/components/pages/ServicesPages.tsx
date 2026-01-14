import { SEO } from "../contact";
import { ServiceGrid, ServiceIntro } from "../service";
import AnimatedSection from "../ui/AnimatedSection";

const ServicesPages = () => {
  return (
    <div>
      <SEO
        title="Servicios | Cg Esthetics"
        description="Descubre los servicios de belleza y bienestar que Cg Esthetics ofrece en Duitama, Boyacá. Tratamientos personalizados para realzar tu belleza natural."
      />

      <AnimatedSection>
        <ServiceIntro />
      </AnimatedSection>

      <AnimatedSection>
        <ServiceGrid />
      </AnimatedSection>
    </div>
  );
};

export default ServicesPages;
