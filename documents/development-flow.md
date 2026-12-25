# Vision Dashboard development flow

Use the monochrome Vision Board as the visual reference. The product brief sets feature scope, and the stack notes explain where each part runs. [Product brief](vision-dashboard-product-brief.md) · [Stack notes](../docs/stack.md)

## 1. Build the board shell

| Desktop | iPhone |
| --- | --- |
| Photo-led board with savings and workout cards alongside the photo, followed by a full-year activity grid. | Stack the same cards, show one month of activity at a time, and put Board, This Month, and Review in the bottom navigation. |
| [Desktop WIP PNG](mockups/vision-board-wip-desktop.png) | [iPhone WIP PNG](mockups/vision-board-wip-iphone.png) |

Use React, TypeScript, and Vite for the shared board. Start with the approved charcoal palette, white accents, grayscale activity cells, and the same three sample goals on both screens. The [interactive wireframes](vision-dashboard-lofi-v2.html) show the logging form and calendar interactions that sit behind the PNGs.

**Ready when** the board is readable in a desktop window and on an iPhone-sized screen, and the calendar can show what happened on a selected day.

## 2. Ship the first complete flow

**Board → Savings goal → Log contribution → Save → Updated card → Selected day**

1. Open the board as a signed-in user. Show **$3,800 of $5,000 (76%)**.
2. Choose **Log contribution** and enter **$200** and a date for a completed transfer.
3. Send the entry to the C# API. Verify the caller owns the goal, validate the amount and date, and save the entry to Postgres. Treat a retry of the same submission as the same entry.
4. Show **$4,000 of $5,000 (80%)** and update the corresponding heat-map square. Selecting that day shows the contribution once.
5. Reload the board and open it on the other device. Both should show the saved value and the same activity date.

**Ready when** the amount and the heat map survive reload and agree across desktop and iPhone. A failed save leaves the prior values visible and lets the user retry.

## 3. Make the board yours

| Start in the mockup | Flow | Ready when |
| --- | --- | --- |
| **Add card** | Add a photo or text card → optionally link a goal → save → drag it to match your priorities. Use pointer drag on desktop and press-and-drag on iPhone. | The saved arrangement survives reload and syncs. iPhone shows the same priority order in its vertical stack. |
| **Log workout** | Open Strength Training → log a session → update the weekly count and the activity day. | A session moves the sample from 2 of 3 to 3 of 3, and its entry appears once on that day. |
| **Choose a park** | Open the hike goal → complete the current step → reveal the next step. Once the goal is done, open **Completed Goals**. | The completion date appears in the tab. Finishing a final step that also completes the goal adds one activity event. |
| **Personal Notes** | Open the tab → write a private note → optionally link it to a goal → save and reopen it. | Standalone and linked notes are visible to their owner across devices. |
| **This Month** and **Review** | Choose a few goals for the month → follow their next steps → review activity and write a reflection → archive the year. | Focus selections and reflections persist, and the archived board remains available to revisit. |

The PNGs show the board entry points. The goal detail, Completed Goals, and Personal Notes screens still need layout decisions. For the first iPhone pass, try Completed Goals and Personal Notes as tabs inside **Review** so the three-item bottom navigation stays compact.

## 4. Verify the installed apps and reminders

1. Package the Windows app and install the private HTTPS app from the iPhone Home Screen.
2. Sign in on both devices. Open the last synced board on iPhone while offline and show its last-sync time. Reconnect before saving updates.
3. Turn on reminders on iPhone, schedule a reminder for the hike step, and close the app. Tap the notification to reopen the right step.
4. Complete the step and verify that Windows shows the updated board and heat map after refresh. Verify that the next scheduled alert for that completed step is canceled.

**Ready when** both apps launch from their icons, show the same workspace, and the reminder flow works on a physical iPhone.

## 5. Prepare the recruiter and client demo

Open the public demo → explore the fictional board → log a sample contribution or complete a step → see the changed activity day → reset the board.

**Ready when** visitors can complete the flow without signing in, and the demo works independently of the private workspace.
