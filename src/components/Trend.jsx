import { OFFSET } from "../utils";
import HR from "./HR";

export default function Trend({ selectedCurrency1, selectedCurrency2, first, latest }) {
   const trend = ((latest - first) / first) * 100;

   let trendWording = <span>unverändert</span>;
   if (trend > 0) {
      trendWording = <span className="rising">gestiegen</span>;
   }
   if (trend < 0) {
      trendWording = <span className="dropping">gefallen</span>;
   }

   return (
      <>
         <div className="top-card" id="trend">
            <h5>Trend</h5>
            <HR />
         </div>
         <div className="mid-card">
            <div>
               <span className="bold">{selectedCurrency1}</span> <span>{"=>"}</span> <span className="bold">{selectedCurrency2}</span>
            </div>
            <div>{trendWording}</div>
            <span className="bold">{Math.abs(trend).toFixed(4)}%</span>
         </div>

         <h6 className="sub-info">letzte {OFFSET} Tage</h6>
      </>
   );
}
