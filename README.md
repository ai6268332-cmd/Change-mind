# Etsy Design Studio

A browser-based image preparation tool for Etsy digital-product sellers.

## Features

- Remove image backgrounds in the browser with IMG.LY's open-source background-removal library.
- Export transparent PNG designs at 4000×4000 or 5000×5000.
- Resize square product mockups to 2000×2000 JPG.
- Choose contain/cover fitting and transparent, white, dark, or custom backgrounds.
- Images are processed in the browser and are not uploaded to an application server.

## First use

The background-removal model and WebAssembly runtime are downloaded from IMG.LY the first time the feature is used. The small quantized model is approximately 40 MB and is then cached by the browser.

## Run locally

```bash
npm install
npm run dev
```

## GitHub Pages

This repository includes a workflow at `.github/workflows/deploy.yml`. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Pushes to `main` then build and publish the site.

## Important export note

The resize/export function can increase the pixel dimensions of an image, but it does not generate new fine detail. That is high-quality canvas resampling, not AI super-resolution.

## Licence

The project uses `@imgly/background-removal`, which is distributed under the AGPL licence. This repository is public and includes the source code for the website. Review the package licence before redistributing or modifying the project.
