# Incidents and maintenance

Tell visitors what is going on. Incidents are for things that go wrong, maintenance is for work you plan ahead. Both show on the status page with a timeline of updates and the services they affect.

## Incidents

Post one under **Incidents → New incident**: a title, the affected services, a severity and a first update.

When you pick the affected services you can tick a whole group, or **Select all**. The status page then shows the group name, or **All** when every service is affected, instead of a long list.

The colour follows the severity everywhere, on the status page, in the panel, on Discord and in emails: minor and major are yellow, only critical is red. Resolved is green.

| Severity | Meaning |
| --- | --- |
| Minor | Something small, most people won't notice |
| Major | A clear problem for many people |
| Critical | A service is unusable. Its days turn red and count as downtime |

Each update has a status, which moves the incident along:

| Status | Meaning |
| --- | --- |
| Investigating | We are looking into it |
| Identified | We know the cause |
| Monitoring | A fix is out, we are watching |
| Resolved | Everything is back to normal |

Resolving an incident doesn't bring a service back up. When one of its services is still down, the panel asks to confirm first. Resolved it anyway and the service never came back? The overview then lists it under **Down without an incident** with a **Reopen incident** button.

More than one service down without an incident? **One incident for all** opens a new incident with every one of them filled in.

### Past incidents

The status page lists the incidents of the last 7 days under **Past incidents**, one day at a time, with "No incidents reported" on quiet days. Older incidents are under **Incidents**.

### Real start and end times

An incident keeps the time it really started and ended, not the time you typed it in:

- Fill in **Ended at** to add an incident that is already over.
- Date an update back to when it happened. Updates dated back send no notifications.
- Move the end afterwards when it turns out to be wrong.

## Maintenance

Plan maintenance under **Maintenance → Schedule maintenance** with a start, an end and the affected services. Visitors see it coming on the status page: the first three planned windows show at the top, with a link to the rest.

Planned maintenance is yellow, maintenance in progress blue. A service that is down while its maintenance is in progress shows **Maintenance** in blue instead of red, both live and in its uptime bar.

| Status | Meaning |
| --- | --- |
| Scheduled | Planned, not started yet |
| In progress | Work is happening now |
| Completed | Work is done, ends it now |
| Cancelled | Not going ahead |

Cancelled maintenance can be brought back.

AeroStatus adds an **In progress** update when the maintenance starts and a **Completed** update when it ends, so you don't have to post them. Posting one yourself, earlier or with your own message, works too. It isn't added twice.

The newest update in the timeline sets the status. Posting an update or editing the newest one to **In progress** or **Completed** moves the start or end to now. Editing an older update only changes the timeline.

### Recurring maintenance

Pick how often it comes back under **Repeats**:

- **Every week**: the same day and time as the start, every week.
- **Every month**: the same day of the month. In a shorter month it moves to the last day, so the 31st becomes the 30th or the 28th.
- **Cron schedule**: when each window starts, in five parts: minute, hour, day of month, month and day of week. `0 3 * * 0` is 03:00 every Sunday, `30 2 1 * *` is 02:30 on the first of each month.

Pick the timezone the times are in. A window at 02:00 stays at 02:00 when the clocks change. Each window lasts as long as the first one. Starting early or finishing early doesn't change the rest of the series: the next window keeps the planned time and length.

When a window ends, AeroStatus plans the next one with the same title, description and services, and sends the usual "maintenance planned" message. Visitors see the next window on the status page. The repeat moves to the new window, so edit or cancel that one to change or stop the series. Windows missed while the server was off are skipped.

### Team calendar

Turn on **Calendar** under **Settings → Notifications → Integrations** to get one calendar address. Add it once in Google Calendar, Outlook or Apple Calendar, and planned maintenance shows up there by itself. New, changed and cancelled windows follow. Calendar apps check for changes on their own schedule. Google can take up to a day.

Services hidden from the status page are left out, and so is maintenance that only touches hidden services. Turn on **Show hidden services** in the Calendar dialog to put them in.

The address contains a secret part, so only share it with your team. **New address** makes the old one stop working right away. Turning the card off does the same.

## Team call

Open an incident in the panel to get the team together. **Team call** takes a link from Zoom, Teams or Google Meet, or makes a Jitsi call with **Start a Jitsi call**. Everyone who can see the incident in the panel gets a **Join call** button. Visitors never see the link. Remove it when you're done.

## Notices on the status page

The top of the status page shows cards for services that are down or slow, ongoing incidents, maintenance in progress and planned maintenance. Every update on an incident or maintenance page has an info button that shows which services it covered at that moment.

Choose which cards show under **Settings → Appearance → Notices on the status page**. Hiding a card only leaves out the card at the top: every service still shows its own status in the list below.

## Notifications

Posting, updating and resolving incidents, and maintenance that is planned, starts, ends or is cancelled, can go to [your notification channels and email](/docs/features/notifications), and to visitors who [subscribed](/docs/features/subscribers). Link previews of an incident or maintenance page show its live status when you share it.

Who can post, edit or delete incidents and maintenance is set with [roles](/docs/features/users).
