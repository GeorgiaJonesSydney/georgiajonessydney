import { preloaderSeenKey } from "@/lib/preloader";

const fontChoiceKey = "georgia-jones-font";

export const fontOptions = [
  { id: "akzidenz", typeface: "Hanken Grotesk", spirit: "In the spirit of early Swiss grotesques. Softer and more open. The current choice." },
  { id: "franklin", typeface: "Libre Franklin", spirit: "In the spirit of Franklin Gothic." },
  { id: "helvetica", typeface: "Arimo", spirit: "In the spirit of Helvetica. Neutral and familiar." },
  { id: "futura", typeface: "Jost", spirit: "In the spirit of Futura. Geometric, with a fashion history." },
  { id: "gill", typeface: "Cabin", spirit: "In the spirit of Gill Sans. British and a little warmer." },
];

export const fontChoiceScript = `try{var f=new URLSearchParams(location.search).get("font");if(f){sessionStorage.setItem("${fontChoiceKey}",f);sessionStorage.removeItem("${preloaderSeenKey}")}var c=sessionStorage.getItem("${fontChoiceKey}");if(c)document.documentElement.dataset.font=c}catch(e){}`;
