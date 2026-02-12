# Specification

## Summary
**Goal:** Build a single-page, conversion-focused marketing website for “Versadent – Dental and Orthodontic Center” with appointment bookings, WhatsApp/call CTAs, and local SEO.

**Planned changes:**
- Create a single-page layout with sections (in order): Hero, About, Services (grid), Why Choose Us, Appointment Booking, Google Map, Testimonials, Contact, Footer; add header anchor navigation.
- Apply a clean, minimal premium medical design system (white background, teal + deep blue accents matching the logo, rounded corners, soft shadows, modern sans-serif, hover states, smooth scroll, subtle in-view animations).
- Hero section with banner image, specified headline/subheadline, and CTAs: Book Appointment (scroll), WhatsApp Now (wa.me deep link with prefilled message), Call +91 93468 21731 (tel link).
- Sticky header with persistent “Book Appointment” button and a floating bottom-right WhatsApp button.
- About section copy (“About Versadent”) covering experience, advanced orthodontics, patient-centered care, and modern equipment.
- Services grid with 8 services (icons, short descriptions) and “Book Now” per card that scrolls to booking and preselects the treatment.
- “Why Choose Us” icon bullets for the six provided trust points.
- Appointment Booking form (Name, Phone, Email, Treatment dropdown, Preferred Date, Message) with validation; on submit, store via Motoko backend and show confirmation plus WhatsApp redirect option with a prefilled summary.
- Backend Motoko actor: appointment request type, create method, and admin-friendly list method (stored in canister state).
- Google Maps embed section with specified heading and the provided full address.
- Testimonials section with 3–5 realistic placeholder testimonials including star ratings and names/initials.
- Contact section with full address, click-to-call phone, WhatsApp button, and clearly marked placeholder working hours if not provided.
- Footer with quick links (anchors), services list, contact info, social placeholders, copyright, and a placeholder Privacy Policy link.
- Conversion optimizations: trust badges near key CTAs and an exit-intent booking popup (once per session/cooldown) with Book/WhatsApp CTAs and dismiss.
- On-page SEO: semantic headings, natural inclusion of target keywords, required meta title/description, and JSON-LD for LocalBusiness + MedicalClinic.
- Add the uploaded logo to header and footer and match accent colors to its palette.

**User-visible outcome:** Visitors can browse a polished, mobile-friendly single-page clinic site, quickly contact the clinic via call/WhatsApp, and submit appointment requests that are saved in the backend and confirmed on-page with an optional WhatsApp summary.
