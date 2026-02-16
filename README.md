# Medin Backend

NestJS + Prisma API.

## Local start

1. Install dependencies:
```bash
npm install
```

2. Create env file:
```bash
cp .env.example .env
```

3. Generate Prisma client and build:
```bash
npm run build
```

4. Start:
```bash
npm run start:dev
```

## Production scripts

- `npm run build` - generate Prisma client + build Nest app
- `npm run start:prod` - run compiled app
- `npm run prisma:migrate:deploy` - apply Prisma migrations
- `npm run start:render` - apply migrations and start app

## Deploy to Render

Repository contains `render.yaml` (Blueprint) for:

- `web` service `medin-backend`
- managed PostgreSQL database `medin-db`

### Option 1: Blueprint (recommended)

1. Push this repository to GitHub.
2. In Render: **New +** -> **Blueprint**.
3. Select repository with this backend.
4. Render will create web service + database using `render.yaml`.
5. Set `FRONTEND_ORIGIN` in Render environment variables.

### Option 2: Manual service setup

1. Create PostgreSQL in Render.
2. Create Node Web Service from this repo.
3. Use:
- Build command: `npm ci --include=dev && npm run build`
- Start command: `npm run start:render`
4. Add env vars:
- `DATABASE_URL` (from Render PostgreSQL connection string)
- `FRONTEND_ORIGIN` (your frontend URL)

## Notes

- API listens on `process.env.PORT` (Render provides this automatically).
- Current Prisma migrations are prepared for PostgreSQL.
