# Kanchana Kariyawasam, portfolio

React, TypeScript and Vite. The page is prerendered, so its text is in the HTML.

    npm install
    npm run dev      # work on it locally
    npm run build    # type-check, build and prerender into dist/

## Update the content

All text, projects, dates, skills and links are in `src/content.ts`.
The CV is `public/Kanchana-Kariyawasam-CV.pdf`, and the photo is `src/assets/guitar.jpg`.

## Deploy to Netlify

1. Put this folder in a GitHub repository and connect it to your existing Netlify site. `netlify.toml` holds the build settings.
2. In Netlify, turn on form detection under Forms, then deploy again. Messages from the contact form then appear under Forms, where you can also set up email notifications.
3. Send yourself a test message from the live site.

## Redirect the old GitHub Pages site

Replace `index.html` in the `portfolio` repository with `github-pages-redirect/index.html`.
