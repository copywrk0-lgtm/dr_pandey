import { BUSINESS,CONTACT } from "@/lib/constants";
export default function Footer(){return <footer id="contact" className="cinematic-footer"><div className="section-wrap">
 <div className="footer-brand-line"><span>DR. PANDEY&apos;S DENTAL HOSPITAL</span><span>UTTAM NAGAR / NEW DELHI</span></div>
 <h2 className="footer-wordmark">DENTAL<span>®</span></h2>
 <div className="footer-details">
  <div><span>VISIT THE CLINIC</span><p>{BUSINESS.address}</p><a href={CONTACT.directions} target="_blank" rel="noreferrer">OPEN IN MAPS ↗</a></div>
  <div><span>CLINIC HOURS</span><p>{BUSINESS.hours}</p><a href={CONTACT.call}>{BUSINESS.phone}</a></div>
  <div><span>GET IN TOUCH</span><a className="footer-call" href={CONTACT.call}>CALL CLINIC ↗</a><a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">WHATSAPP ↗</a></div>
 </div>
 <div className="footer-bottom"><span>© {new Date().getFullYear()} DR. PANDEY&apos;S DENTAL HOSPITAL</span><span>SCHEMATIC ILLUSTRATION · NOT TO SCALE</span></div>
 <p className="footer-disclaimer">Information on this website is for general guidance. Treatment suitability and care plans require an assessment by a dental professional. Claims marked [CONFIRM] must be verified by the clinic before publication.</p>
 </div></footer>}