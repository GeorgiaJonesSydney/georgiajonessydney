import { Arimo, Cabin, Hanken_Grotesk, Jost, Libre_Franklin } from "next/font/google";

const franklin = Libre_Franklin({ variable: "--font-franklin", subsets: ["latin"], preload: false });
const helvetica = Arimo({ variable: "--font-helvetica", subsets: ["latin"], preload: false });
const akzidenz = Hanken_Grotesk({ variable: "--font-akzidenz", subsets: ["latin"] });
const futura = Jost({ variable: "--font-futura", subsets: ["latin"], preload: false });
const gill = Cabin({ variable: "--font-gill", subsets: ["latin"], preload: false });

export const fontVariables = [franklin, helvetica, akzidenz, futura, gill].map((font) => font.variable).join(" ");
