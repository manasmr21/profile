# Manas Manthan Rout · Developer profile

An interactive profile card built with Next.js, React, TypeScript, and Tailwind CSS. It includes an animated character, light and dark themes, a downloadable résumé, and a **Recruit player** action.

## Run locally

Use Node.js 24 with npm. The project was tested with Node.js 24.21.0 and npm 11.19.0.

Open a terminal in the folder containing `package.json` and `package-lock.json`. If you opened the parent `profile` folder, run `cd frontend` first.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). If port 3000 is busy, use the local URL printed in the terminal. Press **Ctrl+C** to stop the server.

Run `npm ci` on the first setup and when the lockfile changes. For everyday development, just run `npm run dev`. Saved edits appear automatically in the browser.

## Configure recruitment email (optional)

The site runs without an environment file. By default, **Recruit player** opens Gmail compose with the address in `profile.links.email` from [app/profile.ts](app/profile.ts).

To use the in-page invitation form, copy [.env.example](.env.example) to `.env.local` beside `package.json` if the file does not already exist. Fill in all three values using the [EmailJS setup guide](docs/emailjs.md).

```dotenv
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

Restart the development server after editing `.env.local`. If any value is blank or missing, the Gmail fallback stays active. These values are visible in the browser. Use only the EmailJS public key and keep `.env.local` out of Git.

## Check and run a production build

Stop the development server first to free port 3000. Set any EmailJS values before building.

```sh
npm run lint
npm run build
npm start
```

Open [localhost:3000](http://localhost:3000) to preview the production build. Rebuild after changing the source code or public environment variables.

## Deploy to Cloudflare Workers

The profile can run entirely as static files. In Cloudflare Workers Builds, use the following settings for the existing `profile` Worker.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | `frontend` |
| Build command | Leave empty |
| Deploy command | `npx wrangler deploy` |

[Wrangler](frontend/wrangler.jsonc) runs `npm run build:cloudflare` and uploads `frontend/out`. This path skips the OpenNext server. Set optional EmailJS variables in the build environment before deploying.

From `frontend`, run `npx wrangler deploy --dry-run` to check the package without publishing. Run `npm run build` again before using `npm start` for a local Next.js server.

## Customize the profile

- Edit [app/profile.ts](app/profile.ts) to change profile details, tabs, links, and contact information.
- Put replacement sprite sheets and the résumé PDF in [public/](public/) and update their paths in `app/profile.ts`.
- Edit [app/globals.css](app/globals.css) for theme colors, pixel borders, and sprite animation.
