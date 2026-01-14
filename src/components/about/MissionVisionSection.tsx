import { Target, Eye, Heart, Users } from "lucide-react";

const MissionVisionSection = () => {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif text-[#7F5539] mb-4">
            Nuestro Propósito
          </h2>
          <div
            className="w-24 h-1 bg-linear-to-r from-[#DDB892] to-[#9C6644] 
                        mx-auto rounded-full mb-6"
          ></div>
          <p className="text-lg text-[#B08968] max-w-2xl mx-auto">
            Guiados por principios que definen cada experiencia que creamos
          </p>
        </div>

        {/* Misión y Visión */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Misión */}
          <div
            className="group p-8 rounded-3xl bg-linear-to-br from-[#F9F5F0] 
                        to-white border border-[#EDE0D4] hover:border-[#DDB892] 
                        transition-all duration-300 hover:shadow-xl"
          >
            <div className="flex flex-col items-center text-center">
              <div
                className="w-20 h-20 rounded-full bg-[#EDE0D4] 
                            flex items-center justify-center mb-6
                            group-hover:bg-[#DDB892]/20 transition-colors"
              >
                <Target className="h-10 w-10 text-[#9C6644]" />
              </div>

              <h3 className="text-2xl font-serif text-[#7F5539] mb-4">
                Nuestra Misión
              </h3>

              <p className="text-lg text-[#B08968] leading-relaxed">
                Ofrecer tratamientos de belleza que respeten y realcen la
                individualidad de cada persona, combinando técnicas avanzadas
                con un enfoque holístico del bienestar, creando experiencias que
                nutren tanto el cuerpo como el espíritu.
              </p>
            </div>
          </div>

          {/* Visión */}
          <div
            className="group p-8 rounded-3xl bg-linear-to-br from-[#F9F5F0] 
                        to-white border border-[#EDE0D4] hover:border-[#DDB892] 
                        transition-all duration-300 hover:shadow-xl"
          >
            <div className="flex flex-col items-center text-center">
              <div
                className="w-20 h-20 rounded-full bg-[#EDE0D4] 
                            flex items-center justify-center mb-6
                            group-hover:bg-[#DDB892]/20 transition-colors"
              >
                <Eye className="h-10 w-10 text-[#9C6644]" />
              </div>

              <h3 className="text-2xl font-serif text-[#7F5539] mb-4">
                Nuestra Visión
              </h3>

              <p className="text-lg text-[#B08968] leading-relaxed">
                Ser reconocidos como el referente en belleza integral, donde la
                innovación en tratamientos estéticos se une a un profundo
                compromiso con el bienestar emocional y físico de nuestras
                clientas, transformando vidas a través del cuidado personal.
              </p>
            </div>
          </div>
        </div>

        {/* Valores */}
        <div
          className="bg-linear-to-b from-[#F9F5F0] to-white 
                      rounded-3xl p-8 sm:p-10 border border-[#EDE0D4]"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-serif text-[#7F5539] mb-4">
              Nuestros Valores
            </h3>
            <p className="text-[#B08968]">
              Principios que guían cada interacción y tratamiento
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              className="p-6 rounded-2xl bg-white border border-[#EDE0D4] 
                          hover:border-[#DDB892] transition-colors"
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className="w-14 h-14 rounded-full bg-[#EDE0D4]/30 
                              flex items-center justify-center mb-4"
                >
                  <Heart className="h-7 w-7 text-[#9C6644]" />
                </div>
                <h4 className="text-lg font-medium text-[#7F5539] mb-2">
                  Empatía
                </h4>
                <p className="text-sm text-[#B08968]">
                  Escuchamos y entendemos tus necesidades individuales
                </p>
              </div>
            </div>

            <div
              className="p-6 rounded-2xl bg-white border border-[#EDE0D4] 
                          hover:border-[#DDB892] transition-colors"
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className="w-14 h-14 rounded-full bg-[#EDE0D4]/30 
                              flex items-center justify-center mb-4"
                >
                  <Target className="h-7 w-7 text-[#9C6644]" />
                </div>
                <h4 className="text-lg font-medium text-[#7F5539] mb-2">
                  Excelencia
                </h4>
                <p className="text-sm text-[#B08968]">
                  Buscamos la perfección en cada detalle y tratamiento
                </p>
              </div>
            </div>

            <div
              className="p-6 rounded-2xl bg-white border border-[#EDE0D4] 
                          hover:border-[#DDB892] transition-colors"
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className="w-14 h-14 rounded-full bg-[#EDE0D4]/30 
                              flex items-center justify-center mb-4"
                >
                  <Users className="h-7 w-7 text-[#9C6644]" />
                </div>
                <h4 className="text-lg font-medium text-[#7F5539] mb-2">
                  Confianza
                </h4>
                <p className="text-sm text-[#B08968]">
                  Construimos relaciones basadas en transparencia y respeto
                </p>
              </div>
            </div>

            <div
              className="p-6 rounded-2xl bg-white border border-[#EDE0D4] 
                          hover:border-[#DDB892] transition-colors"
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className="w-14 h-14 rounded-full bg-[#EDE0D4]/30 
                              flex items-center justify-center mb-4"
                >
                  <Heart className="h-7 w-7 text-[#9C6644]" />
                </div>
                <h4 className="text-lg font-medium text-[#7F5539] mb-2">
                  Innovación
                </h4>
                <p className="text-sm text-[#B08968]">
                  Implementamos las últimas técnicas y tecnologías en belleza
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Frase final */}
        <div className="text-center mt-12 pt-10 border-t border-[#EDE0D4]">
          <p className="text-xl text-[#9C6644] font-serif italic">
            "Porque creemos que la belleza verdadera nace del equilibrio entre
            el cuidado externo y el bienestar interno"
          </p>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
