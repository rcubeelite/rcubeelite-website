# RCube Elite Website

A fast, responsive, multi-page static website (HTML + CSS + JavaScript, no build step).
Fonts: **Poppins** (headings) and **Montserrat** (body), loaded from Google Fonts in all weights.

## Folder structure

```
index.html                      Home
brand-registry.html             E-commerce → Amazon Brand Registry
ecommerce-startup.html          E-commerce → E-commerce Start-up (all marketplaces)
a-plus-content.html             E-commerce → A+ Listing
amazon-account-management.html  E-commerce → Amazon Account Management
virtual-assistant.html          E-commerce → Virtual Assistance & E-commerce
ads-management.html             Digital Marketing → Meta Ads & Google Ads
seo.html                        Digital Marketing → SEO
social-media-marketing.html     Digital Marketing → Social Media Marketing
ai-video-service.html           Digital Marketing → AI Video Service
ai-product-videos.html          Digital Marketing → AI Product Videos
youtube-marketing.html          Digital Marketing → YouTube Marketing
amazon-ppc.html                 Amazon PPC
client-work.html                Client Work
about.html                      About Us
contact.html                    Contact (form + details)
favicon-light.png / favicon-dark.png / apple-touch-icon.png   Favicons (auto-switch with browser theme)
images/                         logo.png, logo-white-text.png (for dark backgrounds), logo-mark.png
css/style.css                   All styling (colours are CSS variables at the top)
js/main.js                      Header, footer, icons, menu, FAQ, tabs, contact form
```

## Publish on GitHub Pages (free)

1. Create a new repository on GitHub (e.g. `rcube-elite-website`).
2. Upload **all files and folders** from this project (keep the folder structure).
3. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

To use your own domain, add it under **Settings → Pages → Custom domain**.

## Easy edits

| What | Where |
|---|---|
| Phone, email, social links | top of `js/main.js` (`SITE` object) |
| Menu items and footer links | `js/main.js` (`NAV` array and `buildFooter`) |
| Brand colours | `:root` variables at the top of `css/style.css` |
| Page text | the matching `.html` file |

Icons are inline SVG: write `<i data-icon="shield"></i>` and the script swaps in the icon.
Available names are listed in the `ICONS` object in `js/main.js`.

## Adding real photos

The site uses clean icon/gradient visuals so it works without image files. To add photos:

1. Create an `images/` folder and add your files (use `.webp` or compressed `.jpg`).
2. Replace a `<div class="page-art">…</div>` block with
   `<img src="images/your-photo.webp" alt="Describe the image" loading="lazy" style="border-radius:18px">`.

## Contact form

The form opens the visitor's email app (or WhatsApp) with the message filled in, so it works on any free host.
To receive submissions directly in your inbox, create a free form endpoint at Formspree or Web3Forms, then change the form tag in `contact.html` to
`<form action="YOUR_ENDPOINT_URL" method="POST">` and remove the `initForm()` call in `js/main.js`.

## SEO checklist after going live

- Add your final domain to each page as `<link rel="canonical" href="https://yourdomain.com/page.html">`.
- Add `sitemap.xml` and submit it in Google Search Console.
- Create / claim your Google Business Profile and link to the site.
- Add your own client results to `client-work.html` once you have them.
