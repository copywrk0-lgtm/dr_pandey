# Dr. Pandey's Dental Hospital — website source

A mobile-first Next.js App Router website using TypeScript, Tailwind CSS v4, GSAP-ready structure, and an optional React Three Fiber tooth viewer.

## Requirements
- Node.js 20.9 or newer
- npm
- Windows PowerShell

## Run locally
```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Production build
```powershell
npm run build
npm run start
```

## Before publishing
1. Replace `https://example.com` in `src/app/layout.tsx` with the real website domain.
2. Replace `{{DOCTOR_NAME}}`, `{{DOCTOR_QUALIFICATIONS}}`, `{{CLINIC_PHOTO_1}}`, `{{CLINIC_PHOTO_2}}`, `{{CASE_PHOTO_1_BEFORE}}`, `{{CASE_PHOTO_2_BEFORE}}`, and `{{CASE_CAPTION_1}}` / `{{CASE_CAPTION_2}}` with clinic-approved content.
3. Supply real before/after photographs only when the clinic has consent to publish them.
4. Verify all business details and Google listing details with the clinic before launch.
5. Replace the generated tooth diagram with reviewed clinical artwork if it will be used as patient education.

## Optional 3D tooth
The 2D SVG is the default, fast fallback. To enable the optional 3D viewer:
1. Add a clinically appropriate, licensed, optimized GLB file at `public/models/tooth.glb` (target under 500 KB).
2. Set `NEXT_PUBLIC_ENABLE_3D_TOOTH=true` in `.env.local`.
3. Restart the dev server.

The current 3D component changes the model material by selected illustrative stage. It does not claim to morph a decayed tooth into a real post-treatment state or provide a medical simulation. A clipping-plane cross-section and anatomically accurate separate model states require a purpose-built GLB and review.

## Notes
- The appointment form opens WhatsApp with a prefilled enquiry. It does not submit to a server or confirm an appointment.
- The map is an embedded Google Maps query and the directions button uses the supplied Google Maps directions URL.
- Language toggle switches the authored site copy between English and Hindi.
- Google rating/review count are presented as supplied business facts; verify before publishing if they change.
- LocalBusiness and Dentist JSON-LD are emitted from `src/app/page.tsx`. Validate the final deployed URL and structured data before launch.
