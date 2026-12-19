# Abhinav Dixit — Portfolio

Interactive frontend engineering portfolio built with Next.js App Router,
TypeScript, Tailwind CSS, Framer Motion, and Lucide.

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Release checks

```bash
npm run lint
npm run build
```

No environment variables or external runtime services are required.

## Vercel

1. Import the GitHub repository into Vercel.
2. Use the **Next.js** preset and the default root directory.
3. Build command: `npm run build`
4. Install command: `npm ci`
5. Add `abhinavdixit.com` and any desired subdomains in Project Settings →
   Domains.
6. Configure the domain's DNS records as shown by Vercel.

The generated Open Graph image is available at `/opengraph-image`; the résumé
is served at `/Abhinav_Dixit_Frontend_Resume.pdf`.

## Production notes

- The site is statically prerendered; interactive telemetry starts only in the
  browser and only when its mode is active.
- The OG image is generated at build time by Next.js metadata routes.
- Reduced-motion preferences are respected by ambient, kinetic, physics, and
  blueprint effects.
- `metadataBase` and canonical share URLs currently target
  `https://abhinavdixit.com`.
