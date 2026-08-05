# Appliance Revival Website

A responsive, one-page website for Appliance Revival in Tyler, Texas. The site uses semantic HTML, modern CSS, and vanilla JavaScript—no framework or build process is required.

## Run the website

Open `index.html` directly in a modern browser. For the most accurate local testing, you can also serve the folder with any simple static server (for example, VS Code Live Server or `python -m http.server`).

## File structure

```text
index.html              Page content, SEO metadata, and structured data
styles.css              Design system, layout, animation, and responsive styles
script.js               Mobile menu, review slider, FAQ, form, and utility interactions
assets/images/          Local website photography
README.md               Setup and editing guide
```

## Replace images

Replace files in `assets/images/` while keeping the same filenames, or update the image paths in `index.html` and the hero path in `styles.css`. Keep descriptive `alt` text accurate. Export images around 1400–1800px wide as compressed WebP, AVIF, or quality-optimized JPEG. Preserve width and height attributes to reduce layout shift.

The two technician images were generated for this website. The appliance/laundry images are local copies of royalty-free Unsplash placeholders and should ideally be replaced with the client’s own store, inventory, delivery, and service photographs before launch.

The four `dryer-inside-before-*.jpg` and `dryer-inside-after-*.jpg` files, plus the `dryer-vent-before-3.jpg` and `dryer-vent-after-3.jpg` exterior outlet pair, are clearly named temporary comparison placeholders. Replace each matched pair with real client before-and-after photos captured at the same dimensions and camera angle. Keep the filenames unchanged to update the comparison section without editing the markup.

## Update business information

- **Phone:** Search all files for `903-309-0157` and `+19033090157`. Update visible text, `tel:` links, schema, and form fallback messages together.
- **Address:** Search `11612 County Rd 284`. Update visible address text, LocalBusiness schema, directions links, and the map query.
- **Service cities:** Find `[ADD CONFIRMED EAST TEXAS SERVICE CITIES]` in `index.html`. Add only cities confirmed by the business. Update LocalBusiness `areaServed` when appropriate.
- **Business hours:** Replace `[CONFIRM BUSINESS HOURS]` in the footer. Add hours to structured data only after the client confirms them.
- **Warranty/guarantee:** Find `[CONFIRM CURRENT APPLIANCE WARRANTY OR GUARANTEE]`. Do not publish a universal term until the client confirms exactly what is covered.

## Connect the contact form

The form intentionally does not claim success until a real endpoint accepts the request. Add the endpoint URL to `data-endpoint` on `<form id="contact-form">` in `index.html`.

### Formspree

Create a Formspree form, then set:

```html
<form id="contact-form" novalidate data-endpoint="https://formspree.io/f/YOUR_FORM_ID">
```

The existing JavaScript sends `FormData` and supports Formspree’s JSON response.

### Netlify Forms

For Netlify’s native form handling, add `name="service-request"`, `method="POST"`, and `data-netlify="true"` to the form. Add a hidden `form-name` input. You may either use Netlify’s normal HTML submission or adapt the JavaScript endpoint to `/` and verify Netlify’s response before showing success.

### EmailJS

EmailJS requires its SDK and public/service/template IDs. Replace the `fetch()` block in `script.js` with `emailjs.sendForm(...)`. Never place a private API key in browser code.

### Custom backend

Set `data-endpoint` to an HTTPS route that accepts `multipart/form-data`, validates all values server-side, rate-limits submissions, and returns a successful HTTP status only after processing the request.

## Reviews, map, canonical URL, and social sharing

- Replace the Google Reviews placeholder link in `index.html` with the exact Google Business Profile review URL.
- Verify the current Google rating and review count before displaying either. Find `[VERIFY CURRENT GOOGLE RATING AND REVIEW COUNT BEFORE PUBLISHING]`.
- The map already uses the confirmed address and does not require an API key. Replace it if the business supplies an official Maps embed.
- Replace every `https://www.example.com/` value with the final production URL, including the canonical URL, Open Graph URLs, and LocalBusiness schema.
- Replace Open Graph image URLs after the production domain is known.
- No social profiles are included because none were confirmed. Add only verified profile URLs.
- Replace the privacy policy placeholder link with the final policy page or URL.

## Deployment

This is a static site and can be deployed without a build command:

- **Netlify:** Drag the project folder into Netlify Drop, or connect the repository. Publish directory: project root.
- **Vercel:** Import the repository as an “Other” static project. No build command; output directory is the project root.
- **GitHub Pages:** Push the files to a repository, then enable Pages from the repository root on the chosen branch.
- **Standard hosting:** Upload `index.html`, `styles.css`, `script.js`, and `assets/` to the public web root.

After deploying, test the live form, map, telephone links, canonical URL, social preview, and Google review link.

## Client confirmation checklist

- Current used-appliance warranty or guarantee terms
- Business hours
- Confirmed East Texas service cities/radius
- Current Google rating and review count, if the client wants them displayed
- Exact Google Business Profile and review links
- Final production domain/canonical URL
- Contact form provider and recipient
- Privacy policy URL
- Client photography, current inventory process, and any verified social profiles
- Delivery/installation qualifications or limits

No prices, stock levels, response-time promises, certifications, licensing, insurance, service cities, brand partnerships, or universal warranties have been invented.
