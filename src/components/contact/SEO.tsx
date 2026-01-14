// components/SEO.tsx
import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEO = ({
  title = "Cg Esthetics",
  description = "Belleza natural y bienestar integral",
  image = "/og-image.jpg",
  url = window.location.href,
  type = "website",
}: SEOProps) => {
  useEffect(() => {
    // Actualizar título
    document.title = title;

    // Actualizar o crear meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", description);

    // Open Graph meta tags
    const metaTags = [
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
    ];

    metaTags.forEach((tag) => {
      let metaTag = document.querySelector(`meta[property="${tag.property}"]`);
      if (!metaTag) {
        metaTag = document.createElement("meta");
        metaTag.setAttribute("property", tag.property);
        document.head.appendChild(metaTag);
      }
      metaTag.setAttribute("content", tag.content);
    });

    // Limpiar al desmontar (opcional)
    return () => {
      document.title = "Cg Esthetics";
    };
  }, [title, description, image, url, type]);

  return null; // Este componente no renderiza nada
};

export default SEO;
