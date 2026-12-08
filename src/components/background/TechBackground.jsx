import { useEffect, useRef } from "react";
import { crearFondoTecnologico } from "../../js/tech-background";

/**
 * Fondo global de circuitos, nodos y código.
 * El canvas es decorativo: no recibe foco ni clics y queda bajo el contenido.
 */
export default function TechBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const controlador = crearFondoTecnologico(canvasRef.current);
    return () => controlador.destruir();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="tech-bg pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden"
    >
      {/* Rejilla estática de respaldo: visible si el canvas no está disponible. */}
      <div className="tech-bg__fallback" />
      <canvas ref={canvasRef} id="tech-bg" className="tech-bg__canvas" />
    </div>
  );
}
