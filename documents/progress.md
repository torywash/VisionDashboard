# Vision Dashboard design progress

## Current WIP · Monochrome Vision Board

The photo-led Vision Board is the working direction. These mid-fi PNGs use white accents, grayscale activity cells, and a black-and-white photo on a charcoal background. Both layouts add direct actions for logging a savings contribution or workout, choosing the next step, and viewing activity for a selected day. The calendars use illustrative cells.

- [Desktop WIP](mockups/vision-board-wip-desktop.png) keeps the photo and goal cards side by side, with the full-year heat map below.
- [iPhone WIP](mockups/vision-board-wip-iphone.png) stacks the cards, shows one month at a time, and puts Board, This Month, and Review in the bottom navigation.

### Requirements for the next revision

- **Rearrange cards by priority.** Drag any card to a new position on desktop and press and drag to reorder the stack on iPhone. Save the arrangement so the board opens with your priorities in place.
- **Completed Goals tab.** Browse finished goals and see when you completed them.
- **Personal Notes tab.** Write and revisit private notes, with the option to keep a note on its own or link it to a goal.

Navigation placement for the two new tabs is open, especially on iPhone.

Follow the [development flow](development-flow.md) to build from these mockups, starting with a saved contribution and the matching heat-map update.

## Mid-fi desktop mockups · Dark mode

These three PNGs were made with the built-in image generator. The shared brief called for graphite panels, thin borders, muted green accents, and a GitHub-inspired activity grid. The calendar cells are visual samples.

- [Weekly Focus](mockups/weekly-focus.png) opens with a short action list and one **Log progress** button. Annual targets and the heat map stay in view.
- [Year at a Glance](mockups/year-at-a-glance.png) puts the full-year heat map first, with a selected day's activity and compact goal cards underneath.
- [Vision Board](mockups/vision-board.png) leads with a photo linked to a lifestyle goal. Savings and workout cards sit beside it, and the heat map spans the bottom.

## Lo-fi prototype v2 · Interactive wireframes

[Open the desktop and iPhone wireframes](vision-dashboard-lofi-v2.html).

The desktop shows the full 2027 heat map alongside savings, workout, and lifestyle cards. The iPhone shows one month at a time with a selected day’s activity. Use **Save contribution** to see the savings ring and heat map update together. The prototype uses sample data and resets on reload.

## December 25, 2026 · Lo-fi prototype v1

![Hand-drawn Vision Dashboard prototype. The desktop layout has a wide heat map above recent transactions, two empty cards, and a savings progress ring. The iPhone layout stacks a greeting, heat map, savings goal, and add control.](vision-dashboard-lofi-v1.jpg)

### Rating

**8/10 as a first lo-fi prototype.** The heat map has a clear place on both screens, and the savings ring shows how a goal can have its own measure of progress alongside the year’s activity. The wide desktop layout gives the calendar room, and the vertical iPhone layout follows a natural reading order. The biggest gap is the path from seeing progress to logging it. The plus signs could mean adding a card, creating a goal, or recording an update. The empty cards also leave open how the vision board will look once it contains photos and goals across several areas of life.

### Suggestions for the next sketch

1. **Draw one complete logging flow.** Give the savings card a **Log contribution** button and label a separate **Add card** control. Sketch what opens after tapping **Log contribution**, including amount, date, and save. Give workouts and milestones their own direct actions, such as **Log workout** and **Complete step**.
2. **Fill the empty cards with different kinds of goals.** Keep the savings ring, add a strength goal showing **2 of 3 workouts this week**, and add a photo card that links to a lifestyle goal and shows its next step. This tests whether the layout can feel like a vision board when it also contains useful numbers. Put recent contributions in the savings goal details so the home screen can give Money, Body, and Lifestyle room.
3. **Sketch the heat map with real cells.** On desktop, draw the full year with month labels and a small activity legend. On iPhone, start at the current month and let users scroll to any month in 2027. Draw the state after selecting a day, with the date, count, and names of completed steps or habits. Try that state with both a busy day and an empty past day.
4. **Keep progress values in sync.** The savings card appears to show **$3,800 of $5,000** alongside **58%**. If those are the intended amounts, the ring should show **76%**. Use those same values on both screens and calculate the percentage from the amounts.

### Interaction to test in v2

Open the savings goal on iPhone → log a $200 contribution for a completed savings transfer → see the ring move from **$3,800 of $5,000 (76%)** to **$4,000 of $5,000 (80%)** → tap that day in the heat map and see the transfer listed once. Reuse the flow in the recruiter demo with fictional data.

[2027 product brief](vision-dashboard-product-brief.md) · [Stack notes](../docs/stack.md)
