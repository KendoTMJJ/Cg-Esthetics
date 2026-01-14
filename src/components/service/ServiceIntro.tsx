import { Sparkles } from "lucide-react";

const ServiceIntro = () => {
  return (
    <section className="relative bg-[#FDFAF7] py-14 lg:py-20 px-4 overflow-hidden">
      {/* Glow decorativo */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-125 h-125 
                      bg-[#E6CCB2]/30 rounded-full blur-3xl"
      />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 mb-6 
                        bg-white/80 border border-[#E6CCB2] 
                        rounded-full text-sm text-[#9C6644]"
        >
          <Sparkles className="h-4 w-4" />
          Experiencia profesional
        </div>

        {/* Título */}
        <h1 className="text-3xl lg:text-5xl font-serif text-[#7F5539] mb-4 tracking-wide">
          Nuestros Servicios
        </h1>

        {/* Línea decorativa */}
        <div
          className="w-20 h-1 bg-linear-to-r from-[#DDB892] to-[#9C6644] 
                        rounded-full mx-auto mb-8"
        />

        {/* Frase */}
        <p className="text-lg sm:text-xl text-[#B08968] italic mb-8 max-w-2xl mx-auto">
          “Cada tratamiento está diseñado para ofrecerte una experiencia única
          de bienestar y belleza.”
        </p>

        {/* Texto */}
        <p className="text-[#7F5539] leading-relaxed max-w-2xl mx-auto text-base sm:text-lg">
          En <span className="font-medium">CG Esthetics</span> combinamos
          técnicas avanzadas con un enfoque personalizado para cada cliente.
          Descubre nuestra gama completa de tratamientos profesionales.
        </p>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
          {[
            { value: "6", label: "Servicios" },
            { value: "60'", label: "Sesión promedio" },
            { value: "100%", label: "Personalizado" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/70 backdrop-blur border border-[#E6CCB2] 
                         rounded-2xl py-6 px-4 
                         transition-all duration-300 
                         hover:shadow-lg hover:-translate-y-1"
            >
              <div className="text-2xl font-bold text-[#9C6644] mb-1">
                {item.value}
              </div>
              <div className="text-sm text-[#7F5539]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceIntro;
