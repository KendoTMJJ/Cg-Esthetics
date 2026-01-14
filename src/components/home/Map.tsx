import { MapPin, Clock, Calendar } from "lucide-react";

const Map = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#7F5539] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-2">
        {/* Información - Mantiene colores claros sobre fondo oscuro */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif text-white mb-4">
              Nuestra Ubicación
            </h2>

            <p className="text-lg text-[#EDE0D4] mb-6">
              Visítanos y descubre un espacio diseñado para tu bienestar y
              tranquilidad, donde cada detalle está pensado para tu comodidad.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div
                className="shrink-0 w-10 h-10 rounded-full bg-white/10 
                            border border-[#DDB892]/30 flex items-center justify-center"
              >
                <MapPin className="h-5 w-5 text-[#EDE0D4]" />
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Dirección</h3>
                <p className="text-[#EDE0D4]">
                  Cra. 9a #14-45, Duitama, Boyacá
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div
                className="shrink-0 w-10 h-10 rounded-full bg-white/10 
                            border border-[#DDB892]/30 flex items-center justify-center"
              >
                <Clock className="h-5 w-5 text-[#EDE0D4]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-white font-medium">Horario</h3>
                <p className="text-[#EDE0D4]">
                  Lunes a Viernes: 9:00 am – 6:00 pm
                </p>
                <p className="text-[#EDE0D4]">Sábados: 9:00 am – 4:00 pm</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div
                className="shrink-0 w-10 h-10 rounded-full bg-white/10 
                            border border-[#DDB892]/30 flex items-center justify-center"
              >
                <Calendar className="h-5 w-5 text-[#EDE0D4]" />
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Reservas</h3>
                <p className="text-[#EDE0D4]">Atención con cita previa</p>
              </div>
            </div>
          </div>

          <a
            href="https://www.google.com/maps?q=5.830974084811097,-73.03709434397166"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full 
                     bg-[#EDE0D4] text-[#7F5539] hover:bg-white 
                     transition-colors duration-300 shadow-lg hover:shadow-xl 
                     font-medium"
          >
            <MapPin className="h-5 w-5" />
            Cómo llegar
          </a>
        </div>

        {/* Mapa - Con borde que contraste */}
        <div
          className="h-87.5 md:h-full rounded-2xl overflow-hidden shadow-2xl 
                       border-2 border-white/20"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248.07293685767627!2d-73.03739747615839!3d5.832068199888068!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e6a3f097413c493%3A0x42009bb23a7b6466!2sCra.%209a%20%2314-45%2C%20Duitama%2C%20Boyac%C3%A1!5e0!3m2!1ses-419!2sco!4v1767200265880!5m2!1ses-419!2sco"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Cg Esthetics en Google Maps"
            className="w-full h-full"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Map;
