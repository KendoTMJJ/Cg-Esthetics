import { Navigation } from "lucide-react";

const LocationMap = () => {
  const address = "Cra. 9a #14-45, Duitama, Boyacá";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address
  )}`;

  return (
    <div className="bg-[#7F5539] rounded-2xl overflow-hidden shadow-2xl">
      {/* Solo el mapa */}
      <div className="h-64 sm:h-80 md:h-96 w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248.07293685767627!2d-73.03739747615839!3d5.832068199888068!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e6a3f097413c493%3A0x42009bb23a7b6466!2sCra.%209a%20%2314-45%2C%20Duitama%2C%20Boyac%C3%A1!5e0!3m2!1ses-419!2sco!4v1767200265880!5m2!1ses-419!2sco"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación de Cg Esthetics en Google Maps"
          className="w-full h-full"
        />
      </div>

      {/* Solo el botón de cómo llegar */}
      <div className="p-4 bg-[#7F5539]">
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-full 
                   bg-[#EDE0D4] text-[#7F5539] hover:bg-white 
                   transition-all duration-300 shadow-lg hover:shadow-xl 
                   font-medium"
        >
          <Navigation className="h-5 w-5" />
          Cómo llegar en Google Maps
        </a>
      </div>
    </div>
  );
};

export default LocationMap;
