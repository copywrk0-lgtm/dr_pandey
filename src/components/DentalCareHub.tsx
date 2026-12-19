"use client";

import { useState } from "react";
import { BUSINESS, CONTACT } from "@/lib/constants";

const needs = [
  { id: "toothache", title: "Tooth pain", detail: "Toothache, sensitivity or discomfort while chewing.", treatment: "Toothache / dental examination" },
  { id: "missing", title: "Missing tooth", detail: "Explore options for replacing one or more missing teeth.", treatment: "Dental implant / tooth replacement" },
  { id: "alignment", title: "Teeth alignment", detail: "Crowding, spacing or concerns about your bite.", treatment: "Braces / aligner consultation" },
  { id: "gums", title: "Gum concerns", detail: "Bleeding gums, swelling or persistent bad breath.", treatment: "Gum health consultation" },
  { id: "child", title: "Child's dental care", detail: "A check-up or advice for your child's developing smile.", treatment: "Children's dental consultation" },
  { id: "checkup", title: "Routine check-up", detail: "A preventive visit, cleaning or general oral-health advice.", treatment: "Routine dental check-up" },
];



const faqs = [
  ["How often should I visit a dentist?", "Many people benefit from a routine dental check-up about every six months. Your dentist may suggest a different interval based on your oral health and risk factors."],
  ["Do I need an appointment before visiting?", "Contact the clinic before your visit to ask about availability and the best time to come in."],
  ["Can children visit for dental check-ups?", "Yes. Children can benefit from age-appropriate dental examinations and preventive advice. Contact the clinic to discuss your child's needs."],
  ["What should I do if I have a toothache?", "Arrange a dental assessment rather than relying on home remedies. Facial swelling, fever, difficulty swallowing or difficulty breathing needs urgent medical attention."],
  ["Are braces and aligners suitable for everyone?", "Not always. A dentist or orthodontist needs to assess your teeth, gums and bite before recommending an option."],
  ["How do I find the clinic?", "The hospital is in Uttam Nagar, West Delhi. Use the directions link on this website or call the clinic if you need help finding the entrance."],
];

export default function DentalCareHub() {
  const [selectedNeed, setSelectedNeed] = useState("toothache");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const selected = needs.find((item) => item.id === selectedNeed) ?? needs[0];
  const enquiry = `Hello, I would like to enquire at ${BUSINESS.name}. My concern is: ${selected.treatment}. Please let me know the next steps.`;

  return (
    <>
      <section id="help-me-choose" className="care-finder-section">
        <div className="section-wrap">
          <div className="care-section-heading">
            <p className="eyebrow text-terracotta">START WITH WHAT YOU NEED</p>
            <h2 className="display-font">How can we help you today?</h2>
            <p>Choose the concern closest to yours. We’ll help you find the right place to start a conversation with the clinic.</p>
          </div>
          <div className="care-finder-layout">
            <div className="care-need-grid">
              {needs.map((item) => (
                <button key={item.id} type="button" onClick={() => setSelectedNeed(item.id)} aria-pressed={selectedNeed === item.id} className={`care-need-card ${selectedNeed === item.id ? "is-selected" : ""}`}>
                  <span className="care-need-number">{String(needs.indexOf(item) + 1).padStart(2, "0")}</span>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                  <i aria-hidden="true">↗</i>
                </button>
              ))}
            </div>
            <aside className="care-finder-result">
              <span className="eyebrow">YOUR SELECTED CONCERN</span>
              <p className="care-result-title">{selected.title}</p>
              <p>{selected.detail}</p>
              <a href={CONTACT.whatsapp + "?text=" + encodeURIComponent(enquiry)} target="_blank" rel="noreferrer" className="cta-primary">Enquire on WhatsApp ↗</a>
              <small>This is a starting point, not a diagnosis. A dentist can advise after an examination.</small>
            </aside>
          </div>
        </div>
      </section>

      <section className="oral-health-feature">
        <div className="section-wrap oral-health-grid">
          <div className="oral-health-art" aria-hidden="true"><span>01</span><div className="oral-health-rings"><b>CARE</b><i>BEGINS</i><b>WITH</b><i>PREVENTION</i></div><small>ORAL HEALTH / EVERY DAY</small></div>
          <div className="oral-health-copy">
            <p className="eyebrow text-terracotta">A HEALTHIER SMILE, ONE HABIT AT A TIME</p>
            <h2 className="display-font">Know your oral health before a small concern becomes a bigger one.</h2>
            <p>Daily brushing, cleaning between teeth, a balanced diet and regular dental visits all play a role in maintaining oral health. If something changes, getting it checked early can help you understand your options.</p>
            <a href="#dental-insights" className="text-link">Explore dental care guides ↗</a>
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="care-trust-section">
        <div className="section-wrap">
          <div className="care-section-heading">
            <p className="eyebrow text-terracotta">PATIENT-FIRST DENTISTRY</p>
            <h2 className="display-font">Dental care built around you.</h2>
            <p>Good dental care starts with listening, a careful assessment and a clear explanation of available options.</p>
          </div>
          <div className="care-trust-grid">
            {[
              ["01", "Clear explanations", "Understand the condition, proposed treatment and alternatives before making a decision."],
              ["02", "Individual care", "Treatment recommendations should reflect your oral health, needs and clinical assessment."],
              ["03", "Prevention matters", "Practical advice can help you care for your teeth and gums between visits."],
              ["04", "A hygienic environment", "Ask the clinical team about instrument sterilisation and the precautions followed during your visit."],
            ].map(([number, title, detail]) => <article className="care-trust-card" key={number}><span>{number}</span><h3>{title}</h3><p>{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section id="dental-health" className="care-plans-section">
        <div className="section-wrap">
          <div className="care-section-heading"><p className="eyebrow text-terracotta">PREVENTIVE DENTAL CARE</p><h2 className="display-font">Make oral health part of your routine.</h2><p>Ask the clinic about a preventive-care schedule that suits your age, dental history and needs.</p></div>
          <div className="care-plan-grid">
            <article><span>01 / EVERYDAY</span><h3>Daily oral care</h3><ul><li>Brush twice daily with fluoride toothpaste.</li><li>Clean between teeth every day.</li><li>Limit frequent sugary snacks and drinks.</li></ul></article>
            <article><span>02 / ROUTINE</span><h3>Regular check-ups</h3><ul><li>Discuss a check-up interval with your dentist.</li><li>Ask about professional cleaning if needed.</li><li>Bring up sensitivity, bleeding or discomfort early.</li></ul></article>
            <article><span>03 / PERSONAL</span><h3>A care plan for you</h3><ul><li>Review your dental and medical history.</li><li>Understand treatment choices and costs.</li><li>Follow the after-care guidance you receive.</li></ul></article>
          </div>
        </div>
      </section>

      <section id="dental-insights" className="care-insights-section">
        <div className="section-wrap">
          <div className="care-section-heading"><p className="eyebrow text-terracotta">THE DENTAL NOTEBOOK</p><h2 className="display-font">Small reads. Healthier habits.</h2><p>General educational information to help you have more informed conversations about your oral health.</p></div>
          <div className="care-insights-grid">
            <article><span>GUIDE 01 · PREVENTION</span><h3>Why regular dental check-ups matter</h3><p>Some dental concerns develop without obvious symptoms. Routine visits can help identify changes and discuss preventive steps.</p></article>
            <article><span>GUIDE 02 · DAILY CARE</span><h3>Brushing without damaging your gums</h3><p>Use a soft-bristled brush, gentle pressure and small movements. Ask your dentist to demonstrate a technique suited to you.</p></article>
            <article><span>GUIDE 03 · CHILDREN</span><h3>Building healthy habits early</h3><p>Make brushing part of a child&apos;s daily routine and seek age-appropriate dental guidance as their teeth develop.</p></article>
          </div>
          <p className="care-disclaimer">These guides are for general education and do not replace professional diagnosis or personalised dental advice.</p>
        </div>
      </section>

      <section id="faqs" className="care-faq-section">
        <div className="section-wrap care-faq-layout">
          <div><p className="eyebrow text-terracotta">NEED TO KNOW</p><h2 className="display-font">Frequently asked questions.</h2><p>Still unsure? Call the hospital and speak with the team.</p><a href={CONTACT.call} className="cta-primary">Call the clinic ↗</a></div>
          <div className="care-faq-list">{faqs.map(([question, answer], index) => <article key={question} className="care-faq-item"><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><i>{openFaq === index ? "−" : "+"}</i></button>{openFaq === index && <p>{answer}</p>}</article>)}</div>
        </div>
      </section>
    </>
  );
}
