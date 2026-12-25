# Vision Dashboard | 2027 product brief

**What do I want my life to look like by the end of the year, and what can I do about it this month?**

Vision Dashboard is a personal vision board and yearly goal planner. Start with an image, a phrase, or a goal. Give it a next step when you're ready. Over the year, the board holds both what you imagined and the work you did to get there.

## The personal workspace

| View | What you do there |
| --- | --- |
| **Vision Board** | Drag and rearrange photo, text, and goal cards to match your priorities. Your arrangement is saved. A card can stand on its own or open a linked goal, its steps, and its next action. |
| **This Month** | Pick a handful of goals to focus on and give each one a concrete next step. |
| **Review** | See what moved, what changed, and what to carry into the next month. Save the board at year-end so you can revisit it. |
| **Completed Goals** | Revisit finished goals and see their completion dates. |
| **Personal Notes** | Write and revisit private notes. A note can stand on its own or link to a goal. |

The board is the home screen. On desktop, a small **This Month** panel keeps your next actions visible while you plan and arrange cards. On mobile, capture a photo, check your next action, or complete a step. Launch the personal app from an icon on desktop and iPhone.

For example, a photo of a mountain trail might link to *Hike a national park this year*. The first step could be *Choose a park*, followed by *Set a trip budget*. Other photos can simply capture how you want the year to feel.

Keep boards, card arrangements, photos, goals, completed steps, personal notes, and reminder settings in a private cloud workspace that syncs between devices. Keep the latest board available to view offline.

## The 2027 progress heat map

Give the heat map a prominent spot on the board and include it in Review. Use GitHub's contribution calendar as the reference for the layout. Show every date from January 1 through December 31, 2027, including dates with zero completions. On desktop, show the full year in a single grid. On iPhone, show one month at a time and let the user reach every month with the month controls shown in the current mockup.

Proposed rules for the first version:

- **Count completed work.** Each completed step, explicitly completed goal, recurring check-in, or completed savings transfer adds one event on its activity date. If the final step automatically closes a goal, record one event for that action and show the goal status in the day's details.
- **Shade by activity.** Start with a simple legend of 0, 1, 2, 3, and 4+ completions. Use a distinct treatment for future dates.
- **Show the work behind each square.** Hover, focus, or tap to see the date, exact count, and the names of the steps and goals completed that day. Let the user filter the calendar to a single goal.
- **Keep dates stable across devices.** Use one calendar time zone for the board, defaulting to the user's time zone when the board is created. An undone completion should disappear, and syncing the same completion from two devices should count it once.
- **Give the year context.** Show totals for completed steps and completed goals alongside the calendar. The color shows how much was checked off that day, while goal status shows which outcomes were reached.

## Goal reminders

Let the user opt in from a goal or its next step and choose when to be reminded. Start with one-time and weekly reminders. Tapping an alert should open the relevant goal or step. Completing the item should cancel its pending reminders, including when the completion comes from another synced device.

Example notification:

> Choose a park for your 2027 hike.

## iPhone without the Apple membership fee

See the [stack notes](../docs/stack.md#iphone-app-and-goal-reminders) for the install and notification flow.

**Proposed first release:** an installable desktop app and a private iPhone Home Screen web app. Open the private link once to add it to the iPhone Home Screen. From then on, open it from its icon in standalone mode, without browser tabs or an address bar. On iOS 16.4 and later, an installed Home Screen web app can receive Web Push after the user grants permission. The cloud service sends the scheduled reminders even when the app is closed. Apple Developer Program membership is unnecessary for Web Push. [WebKit's guide to iOS Web Push](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).

| Path | What it gives us |
| --- | --- |
| **iPhone Home Screen web app** | An app icon and server-sent reminder notifications without an Apple membership fee. This is a web app under the hood and requires a browser for the initial install. |
| **Free native testing with Xcode** | Install a development build on your own iPhone using a Mac and a free Personal Team. Apple's provisioning profile expires after seven days. A native build can schedule local reminders on the device. Remote native push requires the paid capability. [Apple's account overview](https://developer.apple.com/help/account/basics/about-your-developer-account) · [iOS capabilities](https://developer.apple.com/help/account/reference/supported-capabilities-ios/) · [Local notifications](https://developer.apple.com/documentation/usernotifications/scheduling-a-notification-locally-from-your-app) |
| **Paid native release** | The conventional path for native remote push and distribution through TestFlight or the App Store. Apple lists the Developer Program at $99 USD per membership year. [Apple enrollment](https://developer.apple.com/programs/enroll/) |

## Recruiter and client demo

Publish a shareable browser demo with a fictional 2027 board and a few months of example activity. Visitors can open a vision card, see the goal and its next step, check off that step, and watch the relevant heat-map square update. They can explore and reset the sample board without an account. The public demo uses its own sample data and never reads the private cloud workspace.

## First usable version

Start with one 2027 board, rearrangeable photo and text cards, optional linked goals with steps, a **This Month** panel, monthly review and year-end archive, Completed Goals, Personal Notes, the full-year heat map, cloud sync and offline board viewing, iPhone reminders, and the public demo.

The first build milestone is logging a savings contribution through the C# API and verifying the saved result in both the goal card and heat map across devices. The [development flow](development-flow.md) links the approved mockups to the build milestones. See the [stack notes](../docs/stack.md) for the architecture.
