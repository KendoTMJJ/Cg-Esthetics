import { Phone, Award, Star, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { teamMember } from "../../data/InitialData";

const TeamSection = () => {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif text-[#7F5539] mb-4">
            Nuestra Fundadora
          </h1>
          <div
            className="w-32 h-1 bg-linear-to-r from-[#DDB892] to-[#9C6644] 
                        mx-auto rounded-full"
          ></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Columna de imagen */}
          <div>
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl 
                          border-4 border-white"
            >
              <img
                src={teamMember.image}
                alt={teamMember.name}
                className="w-full h-auto object-cover"
              />
              <div
                className="absolute bottom-0 left-0 right-0 bg-linear-to-t 
                            from-black/40 to-transparent p-6"
              >
                <div className="text-white">
                  <p className="text-sm opacity-90">{teamMember.role}</p>
                  <h2 className="text-2xl font-serif">{teamMember.name}</h2>
                </div>
              </div>

              {/* Badge de experiencia */}
              <div
                className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm 
                            px-4 py-2 rounded-full shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#9C6644]" />
                  <span className="text-[#7F5539] font-medium">
                    {teamMember.experience} de experiencia
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Columna de información */}
          <div className="space-y-8">
            {/* Descripción */}
            <div>
              <h3 className="text-2xl font-serif text-[#7F5539] mb-4">
                Sobre {teamMember.name.split(" ")[0]}
              </h3>
              <p className="text-lg text-[#B08968] leading-relaxed">
                {teamMember.description}
              </p>
            </div>

            {/* Especialidades */}
            <div>
              <h4 className="text-xl font-medium text-[#7F5539] mb-4">
                Especialidades
              </h4>
              <div className="space-y-2">
                {teamMember.specialties.map((specialty, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-[#9C6644] mt-0.5 shrink-0" />
                    <span className="text-[#B08968]">{specialty}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificaciones */}
            <div>
              <h4 className="text-xl font-medium text-[#7F5539] mb-4">
                Certificaciones Profesionales
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {teamMember.certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-[#F9F5F0] 
                              rounded-lg border border-[#EDE0D4] hover:border-[#DDB892] 
                              transition-all duration-200 hover:shadow-sm"
                  >
                    <div className="bg-[#9C6644]/10 p-2 rounded-full">
                      <Award className="h-4 w-4 text-[#9C6644]" />
                    </div>
                    <span className="text-[#7F5539] font-medium text-sm">
                      {cert}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contacto y CTA */}
            <div className="pt-6 border-t border-[#EDE0D4]">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                {/* Solo teléfono visible */}
                <div className="space-y-3">
                  {teamMember.phone && (
                    <a
                      href={`tel:${teamMember.phone}`}
                      className="flex items-center gap-2 text-[#B08968] 
                               hover:text-[#9C6644] transition-colors group"
                    >
                      <div className="bg-[#F5F1EC] p-2 rounded-full group-hover:bg-[#EDE0D4] transition-colors">
                        <Phone className="h-4 w-4" />
                      </div>
                      <span className="font-medium">{teamMember.phone}</span>
                    </a>
                  )}

                  {/* Nota sobre WhatsApp */}
                  <p className="text-sm text-[#B08968] ml-10">
                    Para una respuesta más rápida, te recomendamos contactarnos
                    por WhatsApp
                  </p>
                </div>

                <div className="sm:ml-auto mt-4 sm:mt-0">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 px-6 py-3 
                             rounded-full bg-linear-to-r from-[#9C6644] to-[#B08968] 
                             text-white hover:from-[#8B5A3A] hover:to-[#9C6644] 
                             transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <Calendar className="h-5 w-5" />
                    <span className="font-semibold">Reservar</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
