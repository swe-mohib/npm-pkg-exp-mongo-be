# @immohib/exp-mongo-be

> ⚡ Interactive CLI generator to scaffold a production-ready, scalable **Node.js + Express + MongoDB** backend in seconds.

[![npm version](https://img.shields.io/npm/v/@immohib/exp-mongo-be.svg)](https://www.npmjs.com/package/@immohib/exp-mongo-be)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## Quick Start

You can generate a new backend project with a single command:

```bash
npx @immohib/exp-mongo-be my-backend-app
```

Or run interactively:

```bash
npx @immohib/exp-mongo-be
```

The CLI will prompt you for:
1. **Project Name**
2. **Server Port** (Default: `5000`)
3. **Description**

Then it will create your project folder and automatically run `npm install`.

---

## What's Included Out-of-the-Box?

Every generated backend is equipped with standard, production-ready features:

### 🏛️ Architecture & Code Organization
- **Layered / Type-Based Architecture**: Clear separation of `controllers`, `services`, `models`, `routes`, `middlewares`, `validations`, and `utils`.
- **API Versioning**: Standardized `/api/v1/` route prefixes.
- **ES Modules (`import`/`export`)**: Modern ECMAScript standard.

### 🔐 Authentication & Authorization
- **JWT + httpOnly Cookie Auth**: Seamless web browser cookie support & mobile Bearer token support.
- **Password Reset Flow**: Transactional password reset emails using Nodemailer with SHA-256 secure tokens.
- **Role-Based Access Control (RBAC)**: Built-in `authorize('admin')` middleware.
- **Bcrypt Password Hashing**: Automatic salted password hashing with pre-save Mongoose hooks.

### 🛡️ Security & Performance
- **Data Sanitization**: `express-mongo-sanitize` to defend against NoSQL injection queries.
- **HTTP Security Headers**: `helmet` integration.
- **Rate Limiting**: `express-rate-limit` prevents brute-force / DDoS attacks.
- **CORS**: Configurable cross-origin resource sharing.
- **Compression**: Gzip compression via `compression`.
- **Request Tracing**: `X-Request-Id` correlation tracking on all requests.

### 📖 API Documentation
- **Swagger / OpenAPI 3.0**: Interactive UI live at `http://localhost:<PORT>/api-docs`.

### 🐳 Docker Ready
- Multi-stage `Dockerfile` + `docker-compose.yml` with MongoDB 7 service and persistent volumes.

### 🧪 Testing & Quality
- **Jest & Supertest**: Integration tests for all auth & user endpoints.
- **Database Seeder**: `npm run seed` command with 5 sample users.
- **ESLint & Prettier**: Automated linting and formatting scripts.

---

## Getting Started with Generated Project

```bash
cd my-backend-app

# 1. Setup environment variables
cp .env.example .env

# 2. Start development server
npm run dev

# 3. View Swagger API Docs
# Open http://localhost:5000/api-docs in your browser
```

### Available Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start development server with Nodemon auto-reload |
| `npm start` | Start production server |
| `npm test` | Run Jest + Supertest integration tests |
| `npm run seed` | Seed initial database records |
| `npm run lint` | Check code quality with ESLint |
| `npm run format` | Auto-format codebase with Prettier |

---

## License

MIT
