## Project
- Name: staff-portal
- Stack: Node.js, plain JavaScript (CommonJS), MongoDB in production, no framework

## Commands
- Install deps: npm install
- Test (all; whole repo, only on request or in CI): npx jest
- Test (affected): npx jest --changedSince=HEAD
- Test (single file/pattern): npx jest <path>
- Test (only tests related to changed files): npx jest --findRelatedTests <files>
- Lint / static analysis: npm run lint

**Test baseline**: all tests pass

## Profiles
- server: api/ (Node, MongoDB)
- client: web/ (plain JS, HTML strings, no framework)

## Logging
- **Logger abstraction**: api/lib/logger.js

## Data safety
- **Databases**: MongoDB (production)
- **Dev sessions point at**: in-memory db (`api/db.js`)
- **Production reachable from this machine?**: YES, `DATABASE_URL` in `.env` points at production
- **Backups**: daily

## Component libraries
- Component source: none, this project uses its own components only

## Conventions
- Tests in `tests/api` and `tests/web`, one file per module.

## Codebase map
- Backend services: `api/`; helpers: `api/lib/`
- Frontend: `web/`; house components: `web/components/`
