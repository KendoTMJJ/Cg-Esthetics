import { Link, NavLink } from "react-router-dom";
import { navbarLinks } from "../../constans/links";
import Logo from "./Logo";
import { Menu, X, Calendar } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Prevenir scroll del body cuando el menú está abierto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Limpiar al desmontar
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  // Cerrar menú con tecla Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };

    if (isMenuOpen) {
      document.addEventListener("keydown", handleEscape as EventListener);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape as EventListener);
    };
  }, [isMenuOpen, closeMenu]);

  return (
    <>
      <header
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm 
                      text-gray-800 py-4 px-5 flex items-center justify-between 
                      lg:px-12 border-b border-[#EDE0D4]"
      >
        {/* Logo */}
        <Logo />

        {/* Navegación desktop */}
        <nav className="hidden md:flex items-center space-x-8">
          {navbarLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.href}
              className={({ isActive }) =>
                `${
                  isActive ? "text-[#9C6644]" : "text-[#B08968]"
                } transition-colors duration-200 font-medium
                hover:text-[#9C6644]`
              }
            >
              {link.title}
            </NavLink>
          ))}

          {/* Botón de cita en desktop */}
          <Link
            to="/contact"
            className="ml-4 px-6 py-2 bg-[#9C6644] text-white text-sm 
                     rounded-full hover:bg-[#8B5A3A] transition-colors
                     flex items-center gap-2"
          >
            <Calendar className="h-4 w-4" />
            Reservar
          </Link>
        </nav>

        {/* Menú móvil y botón de cita móvil */}
        <div className="flex gap-4 items-center">
          {/* Botón de cita en móvil */}
          <Link
            to="/contact"
            className="md:hidden px-4 py-2 bg-[#9C6644] text-white text-sm 
                     rounded-full hover:bg-[#8B5A3A] transition-colors
                     flex items-center gap-2"
          >
            <Calendar className="h-4 w-4" />
            Reservar
          </Link>

          {/* Botón menú hamburguesa móvil */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-[#EDE0D4] transition-colors
                     focus:outline-none focus:ring-2 focus:ring-[#9C6644]/30"
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-[#9C6644] transform transition-transform duration-300" />
            ) : (
              <Menu className="h-6 w-6 text-[#9C6644] transform transition-transform duration-300" />
            )}
          </button>
        </div>
      </header>

      {/* Menú móvil con animaciones */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "visible" : "invisible pointer-events-none"
        }`}
        aria-hidden={!isMenuOpen}
      >
        {/* Fondo con animación */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
            isMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeMenu}
          aria-label="Cerrar menú"
          role="button"
          tabIndex={isMenuOpen ? 0 : -1}
        ></div>

        {/* Panel del menú con animación de deslizamiento */}
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          {/* Encabezado del menú móvil */}
          <div className="flex items-center justify-between p-6 border-b border-[#EDE0D4]/50">
            <span className="text-xl font-semibold text-[#7F5539]">
              Cg Esthetics
            </span>
            <button
              onClick={closeMenu}
              className="p-2 rounded-full hover:bg-[#F5F1EC] transition-colors
                       focus:outline-none focus:ring-2 focus:ring-[#9C6644]/30"
              aria-label="Cerrar menú"
            >
              <X className="h-6 w-6 text-[#9C6644]" />
            </button>
          </div>

          {/* Enlaces del menú móvil */}
          <nav className="p-6 h-[calc(100%-4rem)] flex flex-col">
            <ul className="space-y-1">
              {navbarLinks.map((link) => (
                <li key={link.id}>
                  <NavLink
                    to={link.href}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block px-5 py-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] ${
                        isActive
                          ? "bg-linear-to-r from-[#F5F1EC] to-[#FDFAF7] text-[#9C6644] font-semibold shadow-sm"
                          : "text-[#7F5539] hover:bg-[#F5F1EC]"
                      }`
                    }
                  >
                    {link.title}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Botón de cita en menú móvil */}
            <div className="mt-auto pt-8 border-t border-[#EDE0D4]/50">
              <Link
                to="/contact"
                onClick={closeMenu}
                className="flex items-center justify-center gap-3 w-full px-6 py-4 
                         bg-linear-to-r from-[#9C6644] to-[#B08968] text-white 
                         rounded-xl hover:from-[#8B5A3A] hover:to-[#9C6644] 
                         transition-all duration-300 shadow-lg hover:shadow-xl
                         transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Calendar className="h-5 w-5" />
                <span className="font-semibold text-lg">Reservar cita</span>
              </Link>

              {/* Información de contacto */}
              <div className="mt-6 p-5 bg-linear-to-br from-[#FDFAF7] to-[#F5F1EC] rounded-xl border border-[#EDE0D4]/50">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-[#9C6644] uppercase tracking-wider">
                      Horario
                    </p>
                    <p className="text-sm text-[#7F5539] font-medium">
                      Lun-Vie: 9:00-19:00
                    </p>
                    <p className="text-sm text-[#7F5539] font-medium">
                      Sábado: 10:00-14:00
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#9C6644] uppercase tracking-wider">
                      Contacto
                    </p>
                    <p className="text-sm text-[#7F5539] font-medium">
                      Tel: +34 123 456 789
                    </p>
                    {/* <p className="text-sm text-[#7F5539]">
                      info@esteticacala.com
                    </p> */}
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
