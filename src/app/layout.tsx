import type {Metadata,Viewport} from "next";
import {Inter_Tight} from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import {BUSINESS} from "@/lib/constants";
const inter=Inter_Tight({subsets:["latin"],variable:"--font-inter",display:"swap"});
export const metadata:Metadata={metadataBase:new URL("https://dr-pandey.vercel.app"),title:BUSINESS.name+" | Dental care in Uttam Nagar, New Delhi",description:"Thoughtful dental care at Dr. Pandey's Dental Hospital, Deep Vihar, Uttam Nagar, New Delhi.",applicationName:BUSINESS.name,openGraph:{title:BUSINESS.name,description:"Dental care in Uttam Nagar, New Delhi.",type:"website",locale:"en_IN"},robots:{index:true,follow:true}};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#f7f5ef"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={inter.variable}><body><SiteShell>{children}</SiteShell></body></html>}