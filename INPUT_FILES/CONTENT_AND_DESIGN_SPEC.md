# Urban Logistics — Landing Page Content & Design Specification

## Purpose
Present freight coordination, warehousing and last-mile delivery services to Indian B2B decision makers. Encourage a contact request through a clearly labeled call to action. This is a frontend-only marketing page; do not promise automatic shipment tracking or an existing booking service.

## Brand system
Logo: `BRAND_ASSETS/urban_logistics_logo.svg`. Primary #142B37, accent #20A887, pale #EAF8F4, warm highlight #F6C98B, background #F8FAF8, secondary text #5B717B. Preferred font stack: Arial, Helvetica, sans-serif (no font downloads). Minimum accessible contrast for body text and focus indicators. Rounded corners 12–24px; card gaps desktop 26px and mobile 18px. Desktop content width <= 1272px; center within viewport with side gutters. Do not hardcode layout containers to fixed pixels. Use rem, clamp, minmax, %, and max-width.

## Copy (keep exact meaning; avoid unapproved claims)
Navigation: Services / Why Urban / Industries / Get a quote. Mobile menu: toggle with accessible button and keyboard support.
Hero eyebrow: LOGISTICS, SIMPLIFIED
Hero H1: Move goods. Move forward.
Hero text: Flexible freight, smart storage and dependable last-mile coordination for growing businesses.
Primary button: Explore services (link to #services). Secondary: Talk to us (link to #contact).
Services header: Built for everyday business momentum
Services subheading: A coordinated service network with clear updates at every step.
Service 1: Freight coordination — Plan shipments with clear milestones and visibility.
Service 2: Warehouse solutions — Keep inventory moving with organized storage workflows.
Service 3: Last-mile delivery — Reach local customers with reliable dispatch planning.
Why section heading: Why teams choose Urban
Why bullets: Clarity on every shipment; Simple handoffs; Proactive updates; One connected workflow.
Why CTA: Request a callback (link to #contact).
Industries header: From first dispatch to final handoff
Industries: Retail / Manufacturing / D2C brands / Growing enterprises.
Contact banner: Ready for a smoother delivery day? Tell us what you move. We will help map the next step.
Contact CTA: Get in touch. For the frontend-only build use a visible contact section with a labelled form (Name, Business email, Shipment need, consent checkbox) and client-side validation. Show an on-page confirmation of draft request; do not claim that a message was delivered or that a backend exists. No external forms or collection endpoint.
Footer: © 2026 Urban Logistics. Privacy. Contact. Footer `Privacy` anchor can link to #privacy where one-paragraph privacy notice appears: "This page does not transmit enquiry details to an external service." No actual email addresses, phone numbers or third-party tracking.

## Visual matching
Desktop reference 1440px wide, mobile 390px wide. Reflow layout naturally at 320, 390, 768, 1024, 1440 widths. Header mobile hamburger, stacked hero and cards on narrow screens, no horizontal overflow. Assets provided separately as SVG and PNG. Visual references show section proportions and hierarchy, not a pixel-perfect production specification.

## Performance and testing
Target Lighthouse Performance >=90 for the finished production deployment on the tester's documented device and environment. Actual score must be recorded; no score is guaranteed by this brief. Use lazy loading below fold, avoid dependencies beyond Vite/React, responsive image sizes, descriptive alt text, semantic landmarks, keyboard focus and reduced-motion support.
