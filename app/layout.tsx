import {Analytics} from "@vercel/analytics/next";
import type {Metadata} from "next";import {Cormorant_Garamond,DM_Sans} from "next/font/google";import "./globals.css";
import Navbar from "@/components/Navbar";import Footer from "@/components/Footer";import {SITE} from "@/lib/data";
const serif=Cormorant_Garamond({subsets:["latin"],weight:["500","600","700"],variable:"--font-cormorant",display:"swap"});
const sans=DM_Sans({subsets:["latin"],variable:"--font-dm",display:"swap"});
export const metadata:Metadata={metadataBase:new URL(SITE.url),title:{default:`${SITE.name} | ${SITE.tagline}`,template:`%s | ${SITE.name}`},description:"Practical ideas about budgeting, saving, side hustles, online income, AI tools and personal growth.",openGraph:{siteName:SITE.name,type:"website"},twitter:{card:"summary_large_image"},other:{"p:domain_verify":"5de99eab3a96d2a9a50834f2bb23fe1f"}};
export default function RootLayout({children}:{children:React.ReactNode}){return(<html lang="en" className={`${serif.variable} ${sans.variable}`}><head><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7482923106068264" crossOrigin="anonymous"></script></head><body><Navbar/><main>{children}</main><Footer/><Analytics/></body></html>);}
