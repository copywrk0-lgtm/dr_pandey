# Dr. Pandey's Dental Hospital

A mobile-first dental clinic website built with Next.js App Router, TypeScript, Tailwind CSS v4, GSAP ScrollTrigger, React Three Fiber and Google `<model-viewer>`.

## Requirements

- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production checks

```bash
npm run lint
npm run build
npm run start
```

## Before launch

1. Confirm the clinic's phone number, address, hours, credentials, rating and review count with the clinic.
2. Confirm the real production domain and add it as `metadataBase` in `src/app/layout.tsx` before launch.
3. Check that the clinic's recognition photograph is approved for public use.
4. Confirm that every 3D model is reachable and that its licence/attribution is appropriate for the site's use.
5. Test the WhatsApp enquiry, phone, directions, map embed and appointment form on mobile and desktop.
6. Review the Tooth Lab animation against the actual GLB model. Its shader is an educational visual effect, not a clinically accurate simulation of caries or restorative dentistry.
7. Validate the final deployed page's structured data and metadata.

## Implementation notes

- The hero and Tooth Lab use the same anatomical tooth asset.
- Tooth Lab progress is driven by GSAP ScrollTrigger. On desktop the section pins during the progression; on smaller screens it follows normal page scrolling.
- Decay staining, reduced gloss and the filling transition are shader-uniform effects. A ceramic crown model lowers into position during the final stage.
- Treatment gallery models are loaded from their external asset URLs and require an internet connection.
- The appointment form opens WhatsApp with a prefilled enquiry. It does not submit to a server or confirm an appointment.
- The map is an embedded Google Maps query. The directions button opens the supplied Google Maps directions URL.
- The language toggle switches authored interface copy between English and Hindi.
- Dental treatment suitability and care plans require an in-person assessment by a dental professional.
