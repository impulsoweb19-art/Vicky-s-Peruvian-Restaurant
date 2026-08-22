import { forwardRef } from "react";

/**
 * Ícono minimalista inspirado en el sol inca (Inti), trazado como líneas
 * SVG livianas (sin imágenes rasterizadas). Se usa tanto en la animación
 * de intro (con stroke-dashoffset) como acento decorativo en el resto del
 * sitio.
 */
export const InkaSun = forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>(
  function InkaSun(props, ref) {
    const rays = Array.from({ length: 12 });
    return (
      <svg
        ref={ref}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <circle
          className="inka-sun-path"
          cx="100"
          cy="100"
          r="34"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle
          className="inka-sun-path"
          cx="100"
          cy="100"
          r="20"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        {rays.map((_, i) => {
          const angle = (i / rays.length) * Math.PI * 2;
          const innerR = 44;
          const outerR = i % 2 === 0 ? 92 : 76;
          const x1 = 100 + Math.cos(angle) * innerR;
          const y1 = 100 + Math.sin(angle) * innerR;
          const x2 = 100 + Math.cos(angle) * outerR;
          const y2 = 100 + Math.sin(angle) * outerR;
          return (
            <line
              key={i}
              className="inka-sun-path"
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    );
  }
);
