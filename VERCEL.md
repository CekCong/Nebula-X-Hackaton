# Deploying the frontend to Vercel

This repository's Vercel configuration deploys the Vite app in `frontend/`.
The FastAPI API and its persistent scheduling worker must be deployed to a
separate service that can run long-lived processes.

## Vercel dashboard

1. Import this Git repository as a new Vercel project.
2. Keep the project **Root Directory** at the repository root (`.`). The
   checked-in `vercel.json` supplies the install, build, and output settings.
3. Add `VITE_API_BASE_URL` under **Settings > Environment Variables** for
   Production and Preview. Set it to the public HTTPS origin of the deployed
   FastAPI service, without a trailing slash; for example:

   ```text
   VITE_API_BASE_URL=https://api.example.com
   ```

4. Deploy the project.

## Backend configuration

On the backend host, set `FRONTEND_ORIGIN` to the production Vercel origin,
also without a trailing slash. For example:

```text
FRONTEND_ORIGIN=https://your-project.vercel.app
```

Also configure the other production values documented in
`backend/.env.example`, including `DATABASE_URL`, `JWT_SECRET`, and
`SIGNUP_CODE`, and run both the API and scheduling worker processes.

If `VITE_API_BASE_URL` is not configured at build time, the browser app falls
back to `http://localhost:8000`, which is useful locally but will not work for
visitors to the deployed site.
