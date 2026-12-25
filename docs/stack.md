# Vision Dashboard stack notes

This is the proposed first-release architecture for the [2027 product brief](../documents/vision-dashboard-product-brief.md). The stack gives us a starting point while the lo-fi prototype defines the main screens and interactions.

## Proposed stack

| Layer | First choice | Role |
| --- | --- | --- |
| Shared app | React, TypeScript, Vite | Build the board, goal details, monthly planning and review, and heat map once. Share components and goal rules across the three entry points. |
| Desktop | Electron and Electron Forge | Package the app for Windows first. Bundle the interface locally so it opens from the Start menu or a shortcut in its own window. Keep Electron's context isolation and process sandbox enabled. [Electron packaging](https://www.electronjs.org/docs/latest/tutorial/tutorial-packaging) · [Electron security](https://www.electronjs.org/docs/latest/tutorial/security) |
| iPhone | Progressive web app over HTTPS | Use the same interface with an iPhone layout, a Home Screen icon, and a service worker for offline loading and push notifications. |
| Cloud data | Supabase Auth, Postgres, and private Storage | Sign in to the same workspace on both devices. Use row-level policies for account-owned data and store uploaded photos in a private bucket. [Supabase row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security) |
| Reminders | Supabase Cron and a server-side Web Push sender | Check for due reminders on a recurring schedule. Try a Supabase Edge Function for the sender and verify the complete delivery flow on an iPhone before relying on it. [Supabase scheduled functions](https://supabase.com/docs/guides/functions/schedule-functions) |
| Public demo | Separate static deployment from the shared React app | Ship a fictional 2027 board with local interactions and a reset button. The demo build needs no authentication, private API calls, or push permission. |

Vite produces the browser build for iPhone and the demo. Electron packages the desktop build and provides the desktop window. Supabase is the source of truth for the signed-in workspace. Keep the desktop and iPhone data access shared, and give the demo a local data source so the same goal and heat-map interactions work with sample data.

## Goal and progress data

| Record | What it holds |
| --- | --- |
| Board | Owner, year, calendar time zone, title, and archive status |
| Card | Text or photo, position, and an optional linked goal |
| Goal | Category such as Money, Body, or Lifestyle, plus tracking type, target, and status |
| Step | Parent goal, order, title, and completion state |
| Progress entry | Dated measurement, recurring check-in, or step or goal completion |
| Monthly review | Month, selected goals, and reflection |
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

## First build sequence

1. Use the lo-fi mockup to define the board, goal detail, and the route from a selected heat-map day back to the work completed that day.
2. Build a local sample flow with one savings goal, one recurring workout goal, and one lifestyle project. Check that each goal has a clear next action and can show its own progress.
3. Package a Windows build and install the private web app on an iPhone. Prove the full path with a real device: create a step on desktop, receive its reminder with the iPhone app closed, complete it on iPhone, and see the desktop heat map update.
4. Publish the demo from the sample data and verify that visitors can complete a step and reset the board without signing in.

The hosting provider and any macOS or Android release can be decided after the first Windows and iPhone test. Screen layout and visual details will follow the mockup.
