# Allen Li — Portfolio Site

Vite + React + TypeScript + Tailwind. Hosted on Vercel.

```sh
npm install
npm run dev     # local dev server
```

## Deploying to Vercel (CLI)

**One-time setup**

```sh
npm i -g vercel   # install the CLI
vercel login      # sign in
vercel link       # connect this folder to the existing Vercel project
```

`vercel link` creates a `.vercel/` folder that stores the project ID and adds it to `.gitignore`. Don't commit it.

**Deploy**

```sh
npm run build     # optional: catch build errors locally first
vercel            # preview deploy: gives you a private test URL
vercel --prod     # production deploy: updates the live site
```

Vercel detects Vite automatically (build `npm run build`, output `dist`), so no config file is needed.

**Handy commands**

- `vercel ls`: list recent deployments
- `vercel inspect <url> --logs`: view a deployment's build logs
- `vercel rollback`: revert production to the previous deployment
