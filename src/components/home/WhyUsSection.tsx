import { benefits } from "../../data/InitialData";

const WhyUsSection = () => {
  return (
    <div className="py-12 sm:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif text-[#7F5539] mb-4">
            Por qué elegirnos
          </h2>
          <p className="text-lg text-[#B08968] max-w-2xl mx-auto">
            Comprometidos con tu bienestar y satisfacción en cada detalle
          </p>
        </div>

        {/* Beneficios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl border border-[#EDE0D4] 
                       hover:border-[#DDB892] transition-all duration-300 
                       hover:shadow-lg bg-white"
            >
              <div className="flex flex-col items-center text-center">
                {/* Icono con fondo sutil */}
                <div
                  className="w-16 h-16 rounded-full bg-[#EDE0D4]/30 
                              flex items-center justify-center mb-6
                              group-hover:bg-[#DDB892]/20 transition-colors"
                >
                  <benefit.icon className="h-8 w-8 text-[#9C6644]" />
                </div>

                {/* Contenido */}
                <h3 className="text-lg font-medium text-[#7F5539] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-[#B08968] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyUsSection;
