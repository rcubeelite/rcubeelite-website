# RCUBE ELITE Digital Agency Website

A responsive, multi-page static website built with HTML, CSS and vanilla JavaScript.

## Included
- Home, Services, About, Client Work and Contact pages
- Individual service pages in `/services`
- Responsive navigation and mobile menu
- Contact form that prepares an email using the visitor's default email application
- WhatsApp shortcut
- Original RCUBE ELITE logo and favicon extracted from the supplied website blueprint
- Poppins and Montserrat typography

## Preview locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or run a local static server from this folder:
   - Python: `python -m http.server 8000`
   - Then visit `http://localhost:8000`

## Upload to GitHub Pages
1. Create a new GitHub repository.
2. Upload the **contents** of this folder (not the ZIP itself).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. GitHub will provide the published website URL after deployment.

## Before publishing
- Confirm the phone number, email address and social links.
- Replace or supplement the capability showcase on the Client Work page with approved, real client projects if you want to present named case studies.
- The contact form currently opens the visitor's email app; it does not store submissions. To receive enquiries without relying on the visitor's email app, connect a form backend such as Formspree or a CRM form endpoint.
- Google Fonts are loaded from Google Fonts, so typography requires an internet connection.

## Project structure
```
rcube-elite-website/
├── index.html
├── services.html
├── about.html
├── client-work.html
├── contact.html
├── assets/
│   ├── logo.png
│   ├── favicon.png
│   ├── style.css
│   └── script.js
└── services/
    ├── amazon-brand-registry.html
    ├── ecommerce-startup.html
    ├── a-plus-content.html
    ├── amazon-account-management.html
    ├── virtual-assistance.html
    ├── google-meta-ads.html
    ├── seo.html
    ├── social-media-marketing.html
    ├── ai-video-services.html
    ├── ai-product-videos.html
    ├── youtube-marketing.html
    └── amazon-ppc.html
```
