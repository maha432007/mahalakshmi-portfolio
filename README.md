
# Mahalakshmi G – Personal Portfolio Website

A responsive, accessible personal portfolio built with **HTML5, CSS3, and vanilla JavaScript** (no frameworks). Designed with a high-contrast Midnight Navy (`#101B2D`) and Teal (`#14B8A6`) palette meeting WCAG AA contrast standards.

## Folder Structure

```text
Mahalakshmi-Portfolio/
├─ index.html                       # Semantic single-page portfolio markup
├─ css/
│  ├─ style.css                     # Core theme variables, layout, components, WCAG AA styles
│  └─ responsive.css                # Mobile-first breakpoints (600px, 768px, 1024px, 1200px)
├─ js/
│  └─ script.js                     # Mobile menu, active nav highlight, smooth scroll, form mailto
├─ assets/
│  ├─ images/
│  │  └─ profile-placeholder.svg    # Temporary monogram placeholder until a real portrait is added
│  ├─ icons/
│  │  └─ favicon.svg                # Site favicon
│  └─ resume/
│     ├─ README.txt                 # Reminder to place your PDF here
│     └─ Mahalakshmi_G_Resume.pdf   # (Add your actual PDF file here)
├─ robots.txt                       # Search engine crawl rules
├─ sitemap.xml                      # Sitemap template (update USERNAME.github.io before publishing)
└─ README.md                        # Project documentation & deployment guide
```

## Before Publishing Checklist

1. **Add your resume PDF:** Copy your resume to `assets/resume/Mahalakshmi_G_Resume.pdf` so the **Download Resume** button works.
2. **Add your portrait photo:** Replace `assets/images/profile-placeholder.svg` with your headshot (e.g., `profile.jpg` or `profile.webp`) and update the `<img>` `src` and `alt` text in `index.html`.
3. **Update `sitemap.xml`:** Replace `USERNAME.github.io` with your actual GitHub Pages URL.
4. **Optional updates:** Add verified internship dates, project repository links, or certificate URLs when ready.

## Preview Locally

Open `index.html` directly in a browser, or use the VS Code **Live Server** extension for automatic reload.

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Initial portfolio build"
git branch -M main
git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
git push -u origin main
```

1. In GitHub, open your repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**, and click **Save**.
3. Your site will go live at `https://USERNAME.github.io/`.

To update the site later:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

# mahalakshmi-portfolio

