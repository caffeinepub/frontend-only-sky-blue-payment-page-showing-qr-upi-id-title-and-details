# Specification

## Summary
**Goal:** Build a single, frontend-only payment page with a clean sky-blue theme that displays the provided QR code, a title, a UPI ID line, and a short details block.

**Planned changes:**
- Add the uploaded `image.png` as a static frontend asset and render it as the QR code image (preserve aspect ratio; no stretching).
- Create a single centered, minimal payment layout (single column) on a sky-blue themed page.
- Store display text in a small frontend config/constants object with defaults:
  - Title: `1 Month - ₹99/- only`
  - UPI ID: `paytm.s1x87m2@pty`
  - Details: short English-only description text.
- Ensure no backend calls or external payment/API integrations are used (display-only page).

**User-visible outcome:** Users can open a static payment page that shows the QR code, the offer title, the UPI ID, and a brief details section, all styled in a consistent sky-blue UI.
