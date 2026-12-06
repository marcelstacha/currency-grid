export const OFFSET = 30;

export function getDate(offset, iso) {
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

   if (offset) {
      date.setUTCDate(date.getUTCDate() - OFFSET);
   }

   if (iso) {
      //2025-12-20
      date = date.toISOString().split("T")[0];
   }

   return date;
}
