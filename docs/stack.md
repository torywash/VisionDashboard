# Vision Dashboard stack notes

This is the first-release architecture for the [2027 product brief](../documents/vision-dashboard-product-brief.md). C# is the backend decision. The frontend and database choices below are the recommended starting stack. The [development flow](../documents/development-flow.md) maps the current mockups to build milestones.

## Proposed stack

| Layer | First choice | Role |
| --- | --- | --- |
| Shared app | Vue 3, TypeScript, Vite | Vue renders the board and its responsive screens. Vite runs the development server and builds the frontend. Use React with Vite if the chosen React Bits component is essential and lacks a suitable Vue version. [Vue Quick Start](https://vuejs.org/guide/quick-start.html) · [Vue Bits](https://vue-bits.dev/get-started/introduction) |
| Backend | C# and ASP.NET Core on .NET 10 | A shared HTTPS API handles authorization, validation, board layout saves, goal updates, activity calculations, and notes. [ASP.NET Core Minimal API tutorial](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api?view=aspnetcore-10.0) |
| Desktop | Electron and Electron Forge | Package the app for Windows first. Bundle the interface locally so it opens from the Start menu or a shortcut in its own window. Keep Electron's context isolation and process sandbox enabled. [Electron packaging](https://www.electronjs.org/docs/latest/tutorial/tutorial-packaging) · [Electron security](https://www.electronjs.org/docs/latest/tutorial/security) |
| iPhone | Progressive web app over HTTPS | Use the same interface with an iPhone layout, a Home Screen icon, and a service worker for offline loading and push notifications. |
| Cloud data | Supabase Postgres, Auth, and private Storage | The C# API connects to Postgres via EF Core and Npgsql. Supabase Auth supplies the sign-in identity, which the API verifies before checking resource ownership. Store uploaded photos in a private bucket. [Supabase database connections](https://supabase.com/docs/guides/database/connecting-to-postgres) · [Npgsql EF Core provider](https://www.npgsql.org/efcore/) |
| Reminders | Server-side Web Push and a scheduled sender | Store reminder schedules in Postgres and have a worker call the Web Push service when reminders are due. Choose the worker host after checking the deployment options for the C# API. |
| Public demo | Separate static deployment from the shared frontend | Ship a fictional 2027 board with local interactions and a reset button. The demo build needs no authentication, private API calls, or push permission. |

The Windows and iPhone clients send the same requests to the ASP.NET Core API. The C# service runs on a .NET host and keeps the Postgres connection string server-side. Supabase hosts the database. Keep workspace tables outside the public Data API surface and enforce access in the C# API. Give the demo a local data source so the same goal and heat-map interactions work with sample data.

Postgres fits boards, goals, ordered steps, dated activity, and notes with explicit relationships. A transaction can keep goal status and its completion entry consistent. Use the Supabase SQL Editor or pgAdmin to inspect Postgres. SSMS is Microsoft's management tool for SQL Server and Azure SQL. [Supabase database overview](https://supabase.com/docs/guides/database/overview) · [SSMS overview](https://learn.microsoft.com/en-us/ssms/faq)

## Goal and progress data

| Record | What it holds |
| --- | --- |
| Board | Owner, year, calendar time zone, title, and archive status |
| Card | Text or photo, position, and an optional linked goal |
| Goal | Category such as Money, Body, or Lifestyle, plus tracking type, target, and status |
| Step | Parent goal, order, title, and completion state |
| Progress entry | Dated measurement, recurring check-in, or step or goal completion |
| Monthly review | Month, selected goals, and reflection |
| Personal note | Owner, title, body, timestamps, and optional linked goal |
| Reminder and device subscription | The goal or step to open, reminder time and cadence, and each opted-in device's push subscription |

Start with manual entries and three tracking types:

- **Numeric target.** Support amounts that add up, such as income or savings contributions, and measurements that use the latest value, such as body weight or a savings balance. Record the unit with the goal. Store money as exact values with a currency.
- **Recurring action.** Record each check-in separately so a goal like three strength sessions per week can show both this week's count and its activity history.
- **Milestone.** Track ordered steps and surface the next open step. Allow the parent goal to be marked complete.

Build the heat map from progress entries that represent completed actions. Step completions, explicit goal completions, and recurring check-ins count by default. A numeric measurement updates the goal's chart or total. Pair it with a completed action when appropriate, such as checking off a savings transfer. If a final step automatically closes a goal, count that action once. Compute the calendar day in the board's time zone and keep it stable across devices. Commit a step's status and its completion entry together so duplicate sync attempts or an undo leave both views consistent.

## Sync and offline use

For the first release, saves require a connection. Refresh after writes, when the app returns to the foreground, and periodically while the board is open so changes from another device show up. Cache the latest successfully synced board and its thumbnails for offline viewing, with a last-sync timestamp. Use IndexedDB for the local board snapshot and scope it to the signed-in account. Clear it at sign-out. The iPhone service worker caches the app shell so the board can open offline. [MDN's offline and background operation guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation).

## iPhone app and goal reminders

The first iPhone release will be an installable Home Screen web app. After opening the private app link and choosing **Add to Home Screen**, the user can launch it from its icon in standalone mode. On iOS 16.4 and later, an installed Home Screen web app can receive Web Push without an Apple Developer Program membership. [WebKit’s iPhone Web Push guide](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).

- Serve the private app over HTTPS with a web app manifest configured for standalone display and a service worker for Web Push.
- Request notification permission when the user taps **Enable reminders** in the installed app. Store each device’s push subscription with the signed-in user’s account.
- Have the cloud service schedule one-time and weekly reminders and deliver them through Web Push, including while the app is closed. Check that a goal or step is still open before sending, so completions synced from another device cancel future reminders.
- Open the relevant goal or step when the user taps a notification. Keep the public demo independent of private accounts and push subscriptions.

- Store the reminder's local time and named time zone for weekly scheduling so it follows daylight-saving changes. Give each scheduled occurrence a stable identifier so repeated scheduler runs can recognize deliveries already attempted or sent.
- Start with generic lock-screen text such as “You have a goal reminder.” Show the goal name and details inside the signed-in app.

## Before scaffolding

Review the React Bits component when it arrives. Vue 3 is the default if the component is optional or has a suitable Vue equivalent. Choose the .NET host and HTTPS frontend host before testing sign-in and Web Push across real devices.
