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

Forms are demo-only. Nothing is sent anywhere; submitting shows a thank-you message.
