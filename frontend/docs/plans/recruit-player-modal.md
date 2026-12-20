# Recruit Player modal and EmailJS

## Phase 1 — Recruitment modal

- Open a reusable, theme-aware dialog from Recruit player. Match the reference with a dim backdrop, rounded border, heading, invitation to the named player, and Cancel and Send invitation actions.
- Require Guild / Company name, Recruiter name, Email address, and Quest / Opportunity details. Keep the form scrollable on phones. Leave sending disabled until delivery is connected.
- Place a single document icon beside the player's name to download the existing résumé PDF. Keep the portfolio link.

## Phase 2 — EmailJS configuration

- Install `@emailjs/browser` and use its send method. Provide blank `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` entries in both `.env.local` and `.env.example`. Ignore local values in Git and allow the example file. Never expose a private key.
- Document the template parameters `company_name`, `recruiter_name`, `recruiter_email`, `opportunity_details`, and `player_name`. Configure a fixed recipient in EmailJS and set Reply-To to the recruiter email.

## Phase 3 — Form behavior

Completed 2026-12-20. Chrome checks passed at 320px in dark mode and 1200px in light mode with mocked EmailJS responses and with configuration blank. Live delivery remains unverified.

- Validate required fields and email. Handle missing configuration, block duplicate requests, display “Sending...” while pending and “Invitation sent successfully!” on success. Preserve input for retries on error.
- Support keyboard focus management, Escape, backdrop dismissal, Cancel, and touch controls.

## Phase 4 — Verification

Completed 2026-12-20. Lint and the production build passed.

- Chrome passed in light and dark modes at 320, 390, 768 and 1200px. Checks covered viewport fit, keyboard navigation, focus restoration, dialog dismissal and touch activation at 320px.
- The portfolio opened in a new tab at the expected URL. A separate live request returned HTTP 200. The downloaded résumé matched the project PDF byte for byte.
- Required fields, whitespace and invalid email checks passed. Mocked EmailJS requests confirmed duplicate prevention, failure recovery, retry and success. The final build with blank settings correctly disabled sending. Live delivery remains unverified.

- Test both themes down to 320px, keyboard navigation, portfolio access, and PDF download. Check validation and mock EmailJS success, failure, and duplicate submissions until credentials are available.
- Run lint and a production build.
