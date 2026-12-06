import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
const poppins=Poppins({subsets:["latin"],weight:["200","400","500","600","700","800","900"],variable:"--font-poppins",display:"swap"});
export const metadata:Metadata={title:"BiznesXpo Earn Programme",description:"Earn additional income by recording eligible tasks you already perform at work."};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en" className={poppins.variable}><body>{children}</body></html>}
