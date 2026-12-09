# InvestCore

InvestCore is a standalone Next.js frontend.

## Requirements
- Node.js 22
- pnpm 12

## Development

```bash
pnpm install
pnpm dev
```

## Production

```bash
pnpm build
pnpm start
```

The Next.js application lives at the repository root. There is no Turborepo, pnpm workspace, backend service, or database project in this repository. Configure Vercel with the repository root as the Root Directory and use the standard Next.js framework preset.

Set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_APP_URL` in the deployment environment when connecting this frontend to separately hosted services.
