import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroOverlayProps {
  show: boolean;
  onFinish: () => void;
}

const IntroOverlay = ({ show, onFinish }: IntroOverlayProps) => {
  useEffect(() => {
    if (!show) return;

    // ⏱ Duración TOTAL de la intro (ajusta aquí)
    const timer = setTimeout(() => {
      onFinish();
    }, 1200); // 1.2 segundos (ideal)

    return () => clearTimeout(timer);
  }, [show, onFinish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center 
                     bg-[#FDFAF7]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center px-6"
          >
            <img
              src="/estetica_logo.png"
              alt="CG Esthetics"
              className="w-40 mx-auto mb-6"
            />

            <p className="text-[#9C6644] italic text-lg">
              Belleza Natural · Bienestar Integral
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroOverlay;
