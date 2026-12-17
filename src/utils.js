export const OFFSET = 30;

export function getNewYorkDate({ subtractOffset, asIsoString }) {
   let dateLocal = new Date();

   const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
   });

   const raw = formatter.formatToParts(dateLocal);
   const month = raw[0].value - 1;
   const day = raw[2].value;
   const year = raw[4].value;
   let date = new Date(Date.UTC(year, month, day));

   if (subtractOffset) {
      date.setUTCDate(date.getUTCDate() - OFFSET);
   }

   if (asIsoString) {
      //2025-12-20
      date = date.toISOString().split("T")[0];
   }

   return date;
}

export function removeOldCache(timestampKey) {
   for (const key of Object.keys(localStorage)) {
      if (key.startsWith("currencygrid") && !key.includes(timestampKey)) {
         localStorage.removeItem(key);
         if (import.meta.env.DEV) {
            console.log(`removed ${key} from localstorage`);
         }
      }
   }
}

export function buildChartData(data, selectedCurrency2) {
   const rates = [];
   const labels = [];

   let highestRate = 0;
   let lowestRate = Infinity;

   let currentDay = getNewYorkDate({ subtractOffset: true, asIsoString: false });

   for (let i = 0; i < OFFSET; i++) {
      currentDay.setUTCDate(currentDay.getUTCDate() + 1);
      const dateISO = currentDay.toISOString().split("T")[0];
      let rate;

      try {
         rate = data.response[dateISO][selectedCurrency2];
      } catch {
         return { rates: [], labels: [], highest: 0, lowest: Infinity };
      }

      rates.push(rate);

      if (rate > highestRate) {
         highestRate = rate;
      }
      if (rate < lowestRate) {
         lowestRate = rate;
      }
      const formattedDate = dateISO.slice(5);
      const dayLegend = formattedDate.slice(3, 5);
      const monthLegend = formattedDate.slice(0, 2);
      let legend = dayLegend + "." + monthLegend + ".";
      labels.push(legend);
   }

   return {
      rates: rates,
      labels: labels,
      highest: highestRate,
      lowest: lowestRate,
   };
}
