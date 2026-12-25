# Vision Dashboard

A private yearly vision board and goal tracker for Windows and iPhone, with a public demo that uses fictional data.

This repository contains product documentation, prototypes, and the initial app scaffolding. Start with the [implementation handoff](CLAUDE.md), then use the [development flow](documents/development-flow.md) to build the first savings contribution from screen to database.

## Project structure

| Path | Contents |
| --- | --- |
| `apps/web` | React, TypeScript, and Vite frontend |
| `apps/api` | ASP.NET Core API targeting .NET 10 |
| `apps/api/Endpoints` | Route definitions |
| `apps/api/Contracts` | Request and response types |
| `apps/api/Domain` | Boards, goals, and progress entries |
| `apps/api/Data` | EF Core context and migrations |
| `apps/api/Services` | Application logic |

The frontend shows the board with in-memory sample data, which resets on reload. The API is still the stock template with empty placeholder folders.

## Run locally

Requires the .NET 10 SDK and Node.js. Run each app in its own terminal from the repository root.

Frontend, at `http://localhost:5173`:

```powershell
npm --prefix apps/web install
npm --prefix apps/web run dev
```

Frontend checks:

```powershell
npm --prefix apps/web test
npm --prefix apps/web run lint
npm --prefix apps/web run build
```

API, at `http://localhost:5039`:

```powershell
dotnet run --project apps/api --launch-profile http
```

## Configuration

No configuration values are required yet. Supabase and database settings will be listed here when they are added. Keep connection strings and privileged keys out of source control.
