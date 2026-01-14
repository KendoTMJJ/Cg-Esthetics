import { Calendar, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Fondo cálido y acogedor */}
      <div
        className="bg-[#EDE0D4]/20 rounded-3xl sm:rounded-4xl p-6 sm:p-8 lg:p-12 
                     max-w-7xl mx-auto border border-[#E6CCB2]"
      >
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          {/* Badge cálido */}
          <div
            className="inline-flex items-center px-4 py-2 rounded-full 
                         bg-white/80 border border-[#DDB892] 
                         text-[#9C6644] text-sm sm:text-base"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Belleza Natural • Bienestar Integral
          </div>

          {/* Título */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-serif text-balance 
                        leading-tight text-[#7F5539]"
          >
            Realza tu belleza natural
            <span
              className="block text-3xl sm:text-4xl lg:text-5xl 
                           font-light mt-2 text-[#9C6644]"
            >
              con cuidado experto
            </span>
          </h1>

          <p
            className="text-lg sm:text-xl lg:text-2xl text-[#B08968] 
                       leading-relaxed max-w-2xl mx-auto"
          >
            Tratamientos personalizados que armonizan estética y bienestar.
            Descubre el equilibrio perfecto entre cuidado profesional y
            resultados naturales.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            {/* Botón principal - Toffee Brown */}
            <Link
              to="/reservar"
              className="inline-flex items-center justify-center px-8 py-4 
                        text-base sm:text-lg font-medium rounded-lg 
                        bg-[#9C6644] 
                        text-white hover:bg-[#8B5A3A] 
                        transition-all duration-300 shadow hover:shadow-md"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Reservar cita
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center px-8 py-4 
                        text-base sm:text-lg font-medium rounded-lg 
                        bg-white border border-[#9C6644] text-[#9C6644] 
                        hover:bg-[#9C6644] hover:text-white 
                        transition-colors duration-300"
            >
              Nuestros servicios
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
