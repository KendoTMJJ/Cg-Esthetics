import { services } from "../../data/InitialData";
import { FaSpa, FaLeaf, FaWater, FaMagic } from "react-icons/fa";

const FeaturedCard = () => {
  const serviceIcons = [FaSpa, FaLeaf, FaWater, FaMagic];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {services.slice(0, 4).map((service, index) => {
        const Icon = serviceIcons[index] || FaSpa;

        return (
          <div
            key={service.id}
            className="group bg-white rounded-2xl overflow-hidden
                       transition-all duration-300 shadow-lg hover:shadow-xl
                       border border-rose-100 hover:border-lotus-pink/30
                       hover:scale-[1.02]"
          >
            <div className="flex flex-col md:flex-row h-full">
              {/* IMAGEN */}
              <div className="md:w-1/3 h-40 md:h-auto overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover
                             group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* CONTENIDO */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                {/* Título + icono */}
                <div className="flex items-center gap-4 mb-3">
                  <div
                    className="shrink-0 w-12 h-12 rounded-xl
                               bg-linear-to-br from-lotus-pink/10 to-lavender/10
                               flex items-center justify-center
                               group-hover:from-lotus-pink/20 group-hover:to-lavender/20
                               transition-all duration-300"
                  >
                    <Icon className="text-lg text-lotus-pink" />
                  </div>

                  <h3
                    className="text-lg font-medium text-slate-700
                               group-hover:text-lotus-pink transition-colors duration-300"
                  >
                    {service.title}
                  </h3>
                </div>

                {/* Descripción */}
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Footer */}
                <div
                  className="pt-4 border-t border-rose-100
                                group-hover:border-lotus-pink/30 transition-colors"
                >
                  <div className="text-xs text-slate-400 flex items-center gap-1">
                    <FaLeaf className="text-xs" />
                    Tratamiento especializado
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FeaturedCard;
