import { Link } from "react-router-dom";
import { navbarLinks, socialLinks } from "../../constans/links";
import { Phone, Clock, MapPin } from "lucide-react";
import { services } from "../../data/InitialData";

const Footer = () => {
  return (
    <footer className="bg-[#F9F5F0] py-12 sm:py-16 border-t border-[#EDE0D4]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-6xl mx-auto">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2">
              <span className="font-serif text-2xl text-[#7F5539]">
                Cg Esthetics
              </span>
            </div>
            <p className="text-sm text-[#B08968] leading-relaxed">
              Belleza y bienestar integral con tratamientos personalizados desde
              2020. Donde cada detalle cuenta.
            </p>
          </div>

          <div>
            <h3 className="font-normal text-lg text-[#7F5539] mb-4">
              Navegación
            </h3>
            <ul className="space-y-2 text-sm text-[#B08968]">
              {navbarLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.href}
                    className="hover:text-[#9C6644] transition-colors duration-200"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-normal text-lg text-[#7F5539] mb-4">
              Servicios
            </h3>
            <ul className="space-y-2 text-sm text-[#B08968]">
              {services.map((services) => (
                <li key={services.id}>{services.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-normal text-lg text-[#7F5539] mb-4">
              Contacto
            </h3>
            <ul className="space-y-3 text-sm text-[#B08968]">
              {/* <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#9C6644] mt-0.5 shrink-0" />
                <span>info@cgesthetics.com</span>
              </li> */}
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#9C6644] mt-0.5 shrink-0" />
                <span>+57 301 2767017</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#9C6644] mt-0.5 shrink-0" />
                <span>
                  Lun-Vie 9am-6pm
                  <br />
                  Sáb 9am-4pm
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#9C6644] mt-0.5 shrink-0" />
                <span>Cra. 9a #14-45, Duitama, Boyacá</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Redes Sociales */}
        <div className="mt-12 pt-8 border-t border-[#EDE0D4]">
          <h3 className="font-normal text-lg text-[#7F5539] mb-4 text-center">
            Síguenos
          </h3>
          <div className="flex justify-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center 
                         rounded-full border border-[#DDB892] 
                         text-[#B08968] hover:bg-[#9C6644] 
                         hover:text-white hover:border-[#9C6644]
                         transition-all duration-300"
              >
                {link.Icon}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-[#EDE0D4] text-center text-sm text-[#B08968]">
          <p>&copy; 2025 Cg Esthetics. Todos los derechos reservados.</p>
          <p className="mt-2 text-xs opacity-70">
            Diseñado con cuidado para tu bienestar integral
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
