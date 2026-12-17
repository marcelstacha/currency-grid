import { useEffect, useMemo, useState } from "react";
import { currencies } from "../currencies";
import { buildChartData, getNewYorkDate, removeOldCache } from "../utils";

export default function useGetCurrencyData(selectedCurrency1, selectedCurrency2) {
   const [data, setData] = useState(null);
   const [error, setError] = useState(null);
   const [isFetching, setIsFetching] = useState(false);

   const startDate = getNewYorkDate({ subtractOffset: true, asIsoString: true });
   const endDate = getNewYorkDate({ subtractOffset: false, asIsoString: true });
   const currentLocalTime = new Date();
   const day = currentLocalTime.getDate();
   const month = currentLocalTime.getMonth() + 1;
   const year = currentLocalTime.getFullYear().toString().slice(2, 4);
   const hour = currentLocalTime.getHours();

   let digitHour = "";
   let digitDay = "";
   let digitMonth = "";

   if (hour < 10) digitHour = "0";
   else digitHour = "";

   if (day < 10) digitDay = "0";
   else digitDay = "";

   if (month < 10) digitMonth = "0";
   else digitMonth = "";

   const url = `/.netlify/functions/getRates?start_date=${startDate}&end_date=${endDate}&base=${selectedCurrency1}&symbols=${currencies}`;
   const dmy = digitDay + day + "." + digitMonth + month + "." + year;
   const timestampKey = `${digitHour}${hour}:00+${dmy}`;
   const storageKey = `currencygrid-${timestampKey}+${selectedCurrency1}`;

   async function getApiData() {
      setIsFetching(true);
      try {
         const response = await fetch(url);
         if (!response.ok) {
            throw new Error("Kurse konnten nicht geladen werden");
         }
         const dat = await response.json();
         if (import.meta.env.DEV) {
            console.log("API call");
         }
         setData(dat);
         localStorage.setItem(storageKey, JSON.stringify(dat));
      } catch (err) {
         setError(err);
      } finally {
         setIsFetching(false);
      }
   }

   useEffect(() => {
      const savedData = localStorage.getItem(storageKey);
      if (savedData) {
         setData(JSON.parse(savedData));
         if (import.meta.env.DEV) {
            console.log("LocalStorage loaded");
         }
      } else {
         removeOldCache(timestampKey);
         getApiData();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [selectedCurrency1, endDate]);

   const { rates, labels, highest, lowest } = useMemo(() => {
      if (!data?.response) {
         return { rates: [], labels: [], highest: 0, lowest: Infinity };
      }
      return buildChartData(data, selectedCurrency2);
   }, [data, selectedCurrency2]);

   const first = parseFloat(rates[0] || 0);
   const latest = parseFloat(rates[rates.length - 1] || 0);

   return {
      data,
      error,
      rates,
      labels,
      highest,
      lowest,
      endDate,
      first,
      latest,
      isFetching,
   };
}
