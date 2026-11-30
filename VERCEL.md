# Deploying the complete application to Vercel

The repository deploys as one Vercel project and one public origin:

- Vite serves the browser application.
- FastAPI handles every `/api` request.
- A Vercel Daemon runs the PostgreSQL-backed scheduling worker.

The frontend calls relative `/api` paths, so it has no API URL environment
variable and cannot fall back to a machine-local address.

## Required Vercel features

The Vercel project must have the **Services** framework preset available.
Daemons must also be enabled for the account. Both products are beta features.

## Project settings

1. Import this Git repository or open the existing Vercel project.
2. Keep **Root Directory** set to the repository root (`.`).
3. Set **Framework Preset** to **Services**. Do not override the install,
   build, or output commands; each service owns its build settings.
4. Track the `Deploy` branch for Production.
5. Add the variables below to the **Production** environment.
6. Redeploy without using the previous build cache.

The checked-in `vercel.json` routes `/api` to FastAPI, sends other paths to
Vite, and starts one scheduler Daemon in Singapore.

## Production environment variables

Configure these in **Project Settings > Environment Variables**. Copy the real
values from the private root `.env`; do not upload or commit that file.

```env
APP_ENV=production
DATABASE_URL=postgresql+psycopg://USER:PASSWORD@HOST/DATABASE?sslmode=require
JWT_SECRET=YOUR_RANDOM_SECRET_OF_AT_LEAST_32_CHARACTERS
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
SIGNUP_CODE=YOUR_PRIVATE_SIGNUP_CODE
SOLVER_TIME_LIMIT_SECONDS=60
```

Do not add `VITE_API_BASE_URL` or `FRONTEND_ORIGIN`. Frontend and backend share
the same deployment origin. `REDIS_URL` is also unnecessary in the current
implementation.

`VALIDATOR_COMMAND` is optional and should be omitted unless the referenced
validator executable is also included in the deployed backend image.

## Database initialization

Before first use, initialize the configured database from a trusted local
checkout:

```powershell
cd backend
python -m app.db.init_db
```

The command reads the repository-root `.env` and creates missing tables. It
does not delete existing data.

## Verification

After deployment, verify the API through the same public domain:

```text
https://nebula-x-hackaton.vercel.app/api/health
```

It should return `{"status":"ok","service":"scheduler-api"}`. Then sign in,
submit a scheduling run, and confirm in Vercel Logs that the `scheduler`
Daemon claims the queued job.
