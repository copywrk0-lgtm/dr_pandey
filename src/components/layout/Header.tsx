/* eslint-disable react/no-unescaped-entities */
"use client";
import {BUSINESS,CONTACT} from "@/lib/constants";
function Mark(){return <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M31 7C19 18 11 31 15 45c3 10 14 13 23 6 9-7 14-18 12-31-1 9-5 16-11 21 2-12-1-24-8-34Z" fill="#91B72E"/><path d="M34 17c13 4 19 16 13 28-4 8-12 12-21 9 12-1 19-9 18-18-1-8-5-14-10-19Z" fill="#24165D"/></svg>}
export default function Header(){return <header className="site-header"><a href="#top" className="brand"><Mark/><span><b>Dr. Pandey's</b><small>DENTAL HOSPITAL</small></span></a><nav><a href="#treatments">Treatments</a><a href="#visit">Find us</a><a className="header-cta" href={CONTACT.call}>Call clinic ↗</a></nav></header>}