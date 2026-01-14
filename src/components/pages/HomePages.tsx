import { useEffect, useState } from "react";
import { FeaturedGrid, Map, WhyUsSection } from "../home";
import AnimatedSection from "../../components/ui/AnimatedSection";
import IntroOverlay from "../home/IntroOverlay";

const HomePages = () => {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const seenIntro = sessionStorage.getItem("seenIntro");

    if (!seenIntro) {
      setShowIntro(true);
      sessionStorage.setItem("seenIntro", "true");
    }
  }, []);

  return (
    <>
      <IntroOverlay show={showIntro} onFinish={() => setShowIntro(false)} />

      {!showIntro && (
        <div>
          <AnimatedSection>
            <WhyUsSection />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <FeaturedGrid />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <Map />
          </AnimatedSection>
        </div>
      )}
    </>
  );
};

export default HomePages;
