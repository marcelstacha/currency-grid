import { useEffect, useRef, useState } from "react";

const funfactsArray = [
   "Der Euro wurde am 1. Januar 1999 als Buchgeld eingeführt. Als Bargeld gibt es ihn erst seit dem 1. Januar 2002.",
   "Die zwölf Gründungsländer des Euro-Bargelds waren DEU, NLD, BEL, LUX, FRA, IRL, ESP, ITA, PRT, AUT, FIN und GRC.",
   "Ein Euro entspricht genau 1,95583 D-Mark. Dieser Umrechnungskurs wurde zum Start 1999 unwiderruflich festgelegt.",
   "Bulgarien hat am 1. Januar 2026 als 21. Land den Euro eingeführt. Davor war Kroatien 2023 das 20. Land.",
   "Die Fenster, Tore und Brücken auf den Euro-Banknoten zeigen keine echten Bauwerke, um kein Land zu bevorzugen.",
   "Monaco, San Marino, der Vatikan und Andorra dürfen eigene Euro-Münzen prägen, obwohl sie nicht zur EU gehören.",
   "Der 500-Euro-Schein wird seit 2019 nicht mehr ausgegeben, ist aber weiterhin ein gültiges Zahlungsmittel.",
   "Um den Euro einzuführen, müssen Länder wirtschaftliche Bedingungen erfüllen, die sogenannten Maastricht-Kriterien.",
   "Die European Currency Unit (ECU) war ab 1979 der Vorläufer des Euro und wurde 1999 im Verhältnis 1:1 in Euro umgestellt.",
   "Rund 350 Millionen Menschen in Europa bezahlen mit dem Euro.",
   "Der Euro ist die gemeinsame Währung von 21 der 27 EU-Staaten. Zusammen bilden sie die Eurozone.",
   "Das Wort „Dollar“ stammt vom „Taler“, einer Silbermünze aus Joachimsthal im heutigen Tschechien.",
   "Amerikanische Banknoten bestehen nicht aus gewöhnlichem Papier, sondern zu 75% aus Baumwolle und zu 25% aus Leinen.",
   "Ecuador, El Salvador und Panama verwenden den US-Dollar als offizielles Zahlungsmittel.",
   "Am 12. Juli 2022 war ein Euro erstmals seit fast 20 Jahren wieder genau einen US-Dollar wert.",
   "Das Pfund Sterling gilt als älteste Währung der Welt, die bis heute ohne Unterbrechung in Gebrauch ist.",
   "Bis 1971 bestand ein Pfund aus 20 Shilling oder 240 Pence. Erst seitdem gilt: 1 Pfund = 100 Pence.",
   "Die Bank of England wurde 1694 gegründet und ist eine der ältesten Zentralbanken der Welt.",
   "Der Schweizer Franken wurde 1850 eingeführt und ersetzte zahlreiche Währungen der einzelnen Kantone.",
   "Der 1000-Franken-Schein gehört zu den wertvollsten Banknoten, die heute weltweit im Umlauf sind.",
   "Der Schweizer Franken ist die einzige Währung in Europa, die heute noch „Franken“ heißt.",
   "Die Tschechische Krone gibt es seit 1993. Damals teilte sich die Tschechoslowakei in Tschechien und die Slowakei.",
   "Die Dänen haben die Einführung des Euro im Jahr 2000 per Volksabstimmung abgelehnt.",
   "Der Forint ist nach der Stadt Florenz benannt, deren Goldmünze „Fiorino“ im Mittelalter in ganz Europa bekannt war.",
   "Der Forint ersetzte 1946 den Pengő. Davor erlebte Ungarn die schlimmste jemals gemessene Hyperinflation.",
   "1946 gab Ungarn einen Schein über 100 Trillionen (20 Nullen) Pengő aus, die Banknote mit dem höchsten Nennwert aller Zeiten.",
   "Norwegen führte die Krone 1875 ein und schloss sich damit der Skandinavischen Münzunion mit Dänemark und Schweden an.",
   "Anders als die meisten Banknoten der Welt sind die Schweizer Banknoten hochkant gestaltet.",
   "Neben Dänemark, Norwegen und Schweden nennt auch Tschechien seine Währung „Krone“.",
   "Alle aktuellen norwegischen Banknoten haben dasselbe Thema: das Meer.",
   "Hinter dem Kürzel CHF steckt der lateinische Landesname der Schweiz: CH für Confoederatio Helvetica, F für Franken.",
   "1995 strich Polen vier Nullen: 10.000 alte Złoty (PLZ) entsprachen 1 neuem Złoty (PLN).",
   "Leu heißt übersetzt „Löwe“. Der Name stammt von niederländischen Silbermünzen mit Löwenmotiv.",
   "2005 strich Rumänien vier Nullen: 10.000 alte Lei (ROL) entsprachen 1 neuem Leu (RON).",
   "Seit 2005 bestehen alle rumänischen Banknoten aus Kunststoff statt aus Papier.",
   "Schweden gab 1661 die ersten Banknoten Europas aus.",
   "Der US-Dollar ist die wichtigste Reservewährung der Welt: Zentralbanken halten rund 57 % ihrer Reserven in Dollar.",
   "Seinen Namen verdankt das Pfund dem Gewicht: 240 Silberpennys ergaben ursprünglich ein Pfund Silber.",
   "Die schwedische Riksbank wurde 1668 gegründet und ist die älteste noch bestehende Zentralbank der Welt.",
   "Der Yen wurde 1871 eingeführt. Das Schriftzeichen 円 (en) bedeutet „Kreis“ oder „rund“.",
   "Die 1-Yen-Münze besteht aus reinem Aluminium und ist mit 1g so leicht, dass sie auf Wasser schwimmen kann.",
   "Die 5-Yen-Münze heißt „go-en“ und klingt wie das Wort für „Schicksalsverbindung“. Deshalb wird sie gern in Schreinen gespendet.",
   "Zwischen 2014 und 2019 war der Yen in Simbabwe offizielles Zahlungsmittel, neben US-Dollar, Yuan und weiteren Währungen.",
   "Renminbi bedeutet „Volkswährung“. Die Einheit heißt Yuan, als Kürzel wird CNY verwendet.",
   "China führte im 11. Jahrhundert unter der Song-Dynastie als erstes Land der Welt Papiergeld ein.",
];

export default function useFunfact() {
   const [factState, setFactState] = useState(() => {
      const index = Math.floor(Math.random() * funfactsArray.length);
      return {
         current: funfactsArray[index],
         remaining: funfactsArray.filter((_, i) => i !== index),
      };
   });

   const timerRef = useRef(null);
   const isHoveringRef = useRef(false);

   const getNextFunfact = () => {
      setFactState((prev) => {
         const currentRemaining = prev.remaining.length === 0 ? funfactsArray : prev.remaining;
         const index = Math.floor(Math.random() * currentRemaining.length);
         return {
            current: currentRemaining[index],
            remaining: currentRemaining.filter((_, i) => i !== index),
         };
      });
   };

   const handleManualClick = () => {
      getNextFunfact();
      if (!isHoveringRef.current) startTimer();
   };

   const startTimer = () => {
      removeTimer();
      timerRef.current = setInterval(getNextFunfact, 8300);
   };

   const removeTimer = () => {
      if (timerRef.current) clearInterval(timerRef.current);
   };

   const handleMouseEnter = () => {
      isHoveringRef.current = true;
      removeTimer();
   };

   const handleMouseLeave = () => {
      isHoveringRef.current = false;
      startTimer();
   };

   useEffect(() => {
      startTimer();
      return () => {
         if (timerRef.current) clearInterval(timerRef.current);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);

   return { funfact: factState.current, handleManualClick, handleMouseEnter, handleMouseLeave };
}
