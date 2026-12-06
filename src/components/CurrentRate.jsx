import HR from "./HR";

export default function CurrentRate({ selectedCurrency1, selectedCurrency2, endDate, latest }) {
   let day = endDate.slice(8, 10);
   let month = endDate.slice(5, 7);
   let year = endDate.slice(0, 4);

   let formattedDate = day + "." + month + "." + year;

   return (
      <>
         <div className="top-card">
            <h5>Aktueller Wechselkurs</h5>
            <HR />
         </div>
         <div className="mid-card">
            <div>
               1 {selectedCurrency1} ={" "}
               <span className="result">
                  {latest.toFixed(4)} {selectedCurrency2}
               </span>
            </div>
            <div>
               1 {selectedCurrency2} ={" "}
               <span className="result">
                  {(1 / latest).toFixed(4)} {selectedCurrency1}
               </span>
            </div>
         </div>
         <h6 className="sub-info">{formattedDate}</h6>
      </>
   );
}
