const AboutBanner = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-125">
        {/* Imagen izquierda */}
        <div className="relative lg:w-1/2 min-h-75">
          <img
            src="https://res.cloudinary.com/dydc6q2fr/image/upload/v1768431328/Nosotros_zieg8y.png"
            alt="Cabina estética"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Difuminado hacia la derecha */}
          <div
            className="absolute inset-0 
                       bg-linear-to-r 
                       from-transparent 
                       via-[#FDFAF7]/70 
                       to-[#FDFAF7]"
          />
        </div>

        {/* Texto derecha */}
        <div className="lg:w-1/2 bg-[#FDFAF7] flex items-center">
          <div className="px-6 sm:px-10 lg:px-14 py-16 max-w-xl">
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-serif 
                         text-[#7F5539] leading-tight mb-4"
            >
              Sobre
              <span className="block text-[#9C6644] font-light mt-2">
                Cg Esthetics
              </span>
            </h1>

            <div className="w-20 h-1 bg-linear-to-r from-[#DDB892] to-[#9C6644] rounded-full mb-6" />

            <p className="text-lg sm:text-xl text-[#B08968] italic leading-relaxed mb-6">
              "Donde la belleza se encuentra con el bienestar, creando
              experiencias que nutren cuerpo y espíritu."
            </p>

            <div className="pt-4 border-t border-[#EDE0D4]">
              <p className="text-base text-[#7F5539] leading-relaxed">
                Desde 2020, ofrecemos tratamientos que respetan tu naturaleza
                única, combinando técnicas avanzadas con un enfoque holístico
                del cuidado personal.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#EDE0D4]">
              <p className="text-sm text-[#9C6644] font-medium tracking-wide">
                BELLEZA NATURAL • BIENESTAR INTEGRAL
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBanner;
