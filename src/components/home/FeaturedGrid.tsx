import FeaturedCard from "./FeaturedCard";

const FeaturedGrid = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-linear-to-b from-white to-[#F9F5F0]">
      <div className="mx-auto px-6 max-w-6xl">
        {/* Encabezado cálido */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white mb-8 shadow-sm">
            <img
              className="text-2xl text-[#9C6644]"
              src="./public/estetica_logo.png"
              alt="Logo de Cg Esthetics"
            />
          </div>

          <h2 className="text-4xl font-light text-[#7F5539] mb-4">
            Nuestros Tratamientos
            <span className="block text-2xl text-[#B08968] font-normal mt-2">
              Exclusivos y Personalizados
            </span>
          </h2>

          <div className="w-28 h-1 bg-[#DDB892] mx-auto mb-8 opacity-50"></div>

          <p className="text-lg text-[#B08968] max-w-2xl mx-auto leading-relaxed">
            Descubre nuestra selección de tratamientos diseñados para realzar tu
            belleza natural con los más altos estándares de calidad y cuidado
            personalizado.
          </p>
        </div>

        {/* Contenedor de las tarjetas */}
        <div className="mb-20">
          <FeaturedCard />
        </div>

        {/* Llamada a la acción */}
        <div className="text-center">
          <p className="text-[#B08968] mb-6">¿Lista para tu transformación?</p>
          <a
            href="/services"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full 
                     bg-[#9C6644] text-white text-lg
                     hover:bg-[#8B5A3A] transition-colors duration-300 shadow-md"
          >
            Explorar todos los servicios
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedGrid;
