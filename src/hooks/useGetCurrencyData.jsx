import { useEffect, useMemo, useRef, useState } from "react";
import { currencies } from "../currencies";
import { getDate, OFFSET } from "../utils";
import useApiCall from "./useApiCall";

export default function useGetCurrencyData(selectedCurrency1, selectedCurrency2) {
   const [shouldReload, setShouldReload] = useState(false);
   const startDate = getDate(true, true);
   const endDate = getDate(false, true);
   const trueDate = new Date();
   const day = trueDate.getDate();
   const month = trueDate.getMonth() + 1;
   const year = trueDate.getFullYear();
   const hour = new Date().getHours();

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
   const storageKey = `currencyBeacon|${digitHour}${hour}:00|-|${dmy}|-|${selectedCurrency1}|`;

   const { data, setData, error, getApiData, isFetching } = useApiCall(url, storageKey);

   useEffect(() => {
      if (shouldReload) {
         getApiData();
         setShouldReload(false);
      }
   }, [shouldReload, getApiData]);

   useEffect(() => {
      const savedData = localStorage.getItem(storageKey);
      if (savedData) {
         setData(JSON.parse(savedData));
         if (import.meta.env.DEV) {
            console.log("LocalStorage loaded");
         }
      } else {
         getApiData();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [selectedCurrency1, endDate]);

   const { dataArray, dateArray, highest, lowest } = useMemo(() => {
      if (!data?.response) {
         return { dataArray: [], dateArray: [], highest: 0, lowest: Infinity };
      }

      const tempDataArray = [];
      const tempDateArray = [];
      let tempHighest = 0;
      let tempLowest = Infinity;
      let workingDate = getDate(true, false);

      for (let i = 0; i < OFFSET; i++) {
         workingDate.setUTCDate(workingDate.getUTCDate() + 1);
         const dateISO = workingDate.toISOString().split("T")[0];
         let value;
         try {
            value = data.response[dateISO][selectedCurrency2];
         } catch {
            return { dataArray: [], dateArray: [], highest: 0, lowest: Infinity };
         }

         tempDataArray.push(value);

         if (value > tempHighest) {
            tempHighest = value;
         }
         if (value < tempLowest) {
            tempLowest = value;
         }
         const formattedDate = dateISO.slice(5);
         const dayLegend = formattedDate.slice(3, 5);
         const monthLegend = formattedDate.slice(0, 2);
         let legend = dayLegend + "." + monthLegend + ".";
         tempDateArray.push(legend);
      }

      return {
         dataArray: tempDataArray,
         dateArray: tempDateArray,
         highest: tempHighest,
         lowest: tempLowest,
      };
   }, [data, selectedCurrency2]);

   const reloadCount = useRef(0);

   useEffect(() => {
      reloadCount.current = 0;
   }, [selectedCurrency1]);

   useEffect(() => {
      if (!data || isFetching) return;

      const isEmpty = dataArray.length === 0;
      const isAllOne = selectedCurrency1 !== selectedCurrency2 && dataArray.every((item) => item === 1);

      if ((isEmpty || isAllOne) && reloadCount.current < 2) {
         reloadCount.current = reloadCount.current + 1;
         localStorage.removeItem(storageKey);
         setShouldReload(true);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [data, dataArray, isFetching]);

   const first = parseFloat(dataArray[0] || 0);
   const latest = parseFloat(dataArray[dataArray.length - 1] || 0);

   return {
      data,
      error,
      dataArray,
      dateArray,
      highest,
      lowest,
      getApiData,
      shouldReload,
      setShouldReload,
      setData,
      storageKey,
      endDate,
      first,
      latest,
      isFetching,
   };
}
