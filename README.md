# Clinic Website Demo

A static demo site (HTML, CSS and vanilla JS) for showing clinics what their website could look like. No clinic brand name is used; the header shows the clinic type (e.g. "Dental Care").
There's no build step: open `index.html` directly in a browser.

## Specialties
Use the **Clinic specialty** dropdown in the top bar to switch between Dermatology, Aesthetics, Dental, IVF and Eye Clinic.
The choice is kept across pages (in the `?specialty=` URL parameter and in localStorage).
You can link straight to one, e.g. `index.html?specialty=dental`.

## Files
- `index.html`, `services.html`, `doctors.html`, `book.html`, `contact.html`: page shells
- `js/data.js`: **all clinic content** (names, colours, headlines, services, doctors, testimonials, FAQs, contact)
- `js/app.js`: renders pages from the data; also holds the icon set
- `css/styles.css`: styles

## Adding a specialty
Copy one block in `js/data.js`, give it a new key (e.g. `physio`) and edit the content and theme colours.
It shows up in the dropdown automatically. Icon names must match one in `ICONS` in `js/app.js`.

Booking and contact form submissions are POSTed as JSON to the LeadConnector webhook set in `WEBHOOK_URL` at the top of `js/app.js`, then a thank-you message is shown.

Every page has a floating WhatsApp button (bottom-right) that opens a chat with `WHATSAPP_NUMBER` (top of `js/app.js`). The pre-filled text comes from each specialty's `whatsappMessage` in `js/data.js` and changes with the selected specialty.
