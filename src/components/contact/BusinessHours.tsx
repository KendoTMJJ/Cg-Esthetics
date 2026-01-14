import { Clock, Calendar, Coffee } from "lucide-react";

const BusinessHours = () => {
  const hours = [
    {
      day: "Lunes - Viernes",
      morning: "9:00 am - 12:00 m",
      afternoon: "2:00 pm - 6:00 pm",
      isOpen: true,
    },
    {
      day: "Sábado",
      hours: "9:00 am - 4:00 pm",
      isOpen: true,
    },
  ];

  const specialHours = [
    { date: "Festivos nacionales", status: "Cerrado" },
    { date: "Nochebuena (24 Dic)", status: "9:00 am - 2:00 pm" },
    { date: "Nochevieja (31 Dic)", status: "9:00 am - 2:00 pm" },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#EDE0D4]">
      <div className="flex items-center gap-3 mb-6">
        <Clock className="h-6 w-6 text-[#9C6644]" />
        <h3 className="text-xl font-serif text-[#7F5539]">
          Horario de Atención
        </h3>
      </div>

      <div className="space-y-4">
        {hours.map((item, index) => (
          <div
            key={index}
            className="py-3 px-4 rounded-lg hover:bg-[#F9F5F0] transition-colors"
          >
            <div className="flex justify-between items-center mb-2">
              <span
                className={`font-medium ${
                  item.isOpen ? "text-[#7F5539]" : "text-[#B08968]"
                }`}
              >
                {item.day}
              </span>
              {item.isOpen && (
                <span className="h-2 w-2 bg-[#25D366] rounded-full animate-pulse"></span>
              )}
            </div>

            {item.day === "Lunes - Viernes" ? (
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[#B08968] text-sm">Mañana:</span>
                  <span className="text-[#9C6644] font-semibold">
                    {item.morning}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#B08968] text-sm">Tarde:</span>
                  <span className="text-[#9C6644] font-semibold">
                    {item.afternoon}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-[#B08968] text-sm">
                  Horario completo:
                </span>
                <span className="text-[#9C6644] font-semibold">
                  {item.hours}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Horario de almuerzo */}
      <div className="mt-6 p-4 bg-linear-to-r from-[#F9F5F0] to-[#F5F1EC] rounded-lg border border-[#EDE0D4]">
        <div className="flex items-center gap-3 mb-2">
          <Coffee className="h-5 w-5 text-[#9C6644]" />
          <h4 className="font-medium text-[#7F5539]">Horario de almuerzo</h4>
        </div>
        <p className="text-sm text-[#7F5539]">
          Lunes a Viernes:{" "}
          <span className="font-semibold">12:00 m - 2:00 pm</span>
        </p>
        <p className="text-xs text-[#B08968] mt-1">
          Cerramos temporalmente para el almuerzo del personal
        </p>
      </div>

      {/* Horarios especiales */}
      <div className="mt-8 pt-6 border-t border-[#EDE0D4]">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="h-5 w-5 text-[#9C6644]" />
          <h4 className="font-medium text-[#7F5539]">Horarios especiales</h4>
        </div>

        <div className="space-y-3">
          {specialHours.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span className="text-[#B08968]">{item.date}</span>
              <span className="text-[#7F5539] font-medium">{item.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Nota importante */}
      <div className="mt-6 p-4 bg-linear-to-r from-[#FDFAF7] to-[#F5F1EC] rounded-lg">
        <p className="text-sm text-[#7F5539]">
          <strong>Importante:</strong> Horario Colombia (GMT-5). Para reservas
          fuera del horario habitual, contacta con nosotros por WhatsApp para
          coordinar una cita especial.
        </p>
      </div>
    </div>
  );
};

export default BusinessHours;
