# EMC4U Frontend

Next.js App Router frontend for the EMC4U rebuild challenge.

## Pages

- `/`
- `/expertise`
- `/software`
- `/about`
- `/resources`
- `/resources/[slug]`
- `/contact`

## Environment

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Default API URL:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

## Run

```bash
npm run dev
```

Frontend will be available on `http://localhost:3000`.
