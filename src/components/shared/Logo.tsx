import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-4 transition-transform hover:scale-[1.02]"
    >
      {/* Logo circular con borde sutil */}
      <div
        className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full 
                     bg-linear-to-br from-white to-[#EDE0D4] 
                     border border-[#DDB892]/50 flex items-center justify-center
                     shadow-sm overflow-hidden"
      >
        <div className="absolute inset-0.5 rounded-full border border-[#B08968]/20"></div>
        <img
          src="https://res.cloudinary.com/dydc6q2fr/image/upload/v1768431341/estetica_logo_by0stb.png"
          alt="Cg Esthetics"
          className="w-8 h-8 sm:w-10 sm:h-10 object-contain relative z-10"
        />
      </div>

      {/* Nombre de la estética */}
      <div className="font-serif">
        <p className="text-lg sm:text-xl text-[#7F5539] leading-none">Cg</p>
        <p className="text-lg sm:text-xl text-[#7F5539] leading-none">
          Esthetics
        </p>
      </div>
    </Link>
  );
};

export default Logo;
