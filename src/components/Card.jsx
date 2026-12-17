import { Quantum } from "ldrs/react";
import "ldrs/react/Quantum.css";

export default function Card({ children, style, id, onClick, loading = true, onMouseEnter, onMouseLeave }) {
   const loader = (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }}>
         <Quantum size="45" speed="2" color="var(--font)" />
      </div>
   );

   if (onClick) {
      return (
         <section
            id={id}
            className="card"
            onClick={onClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            role="button"
            tabIndex="0"
            onKeyDown={(e) => {
               if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClick();
               }
            }}
            style={{
               ...style,
            }}
         >
            {loading ? loader : children}
         </section>
      );
   } else {
      return (
         <section
            className="card"
            id={id}
            style={{
               ...style,
            }}
         >
            {loading ? loader : children}
         </section>
      );
   }
}
