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

### Past incidents

The status page lists the incidents of the last 7 days under **Past incidents**, one day at a time, with "No incidents reported" on quiet days. Older incidents are under **Incidents**.

### Real start and end times

An incident keeps the time it really started and ended, not the time you typed it in:

- Fill in **Ended at** to add an incident that is already over.
- Date an update back to when it happened. Updates dated back send no notifications.
- Move the end afterwards when it turns out to be wrong.

## Maintenance

Plan maintenance under **Maintenance → Schedule maintenance** with a start, an end and the affected services. Visitors see it coming on the status page.

Planned maintenance is yellow, maintenance in progress blue. A service that is down while its maintenance is in progress shows **Maintenance** in blue instead of red, both live and in its uptime bar.

| Status | Meaning |
| --- | --- |
| Scheduled | Planned, not started yet |
| In progress | Work is happening now |
| Completed | Work is done, ends it now |
| Cancelled | Not going ahead |

Cancelled maintenance can be brought back.

The newest update in the timeline sets the status. Posting an update or editing the newest one to **In progress** or **Completed** moves the start or end to now. Editing an older update only changes the timeline.

## Notices on the status page

The top of the status page shows cards for services that are down or slow, ongoing incidents, maintenance in progress and planned maintenance. Every update on an incident or maintenance page has an info button that shows which services it covered at that moment.

Choose which cards show under **Settings → Appearance → Notices on the status page**. Hiding a card only leaves out the card at the top: every service still shows its own status in the list below.

## Notifications

Posting, updating and resolving incidents, and maintenance that is planned, starts, ends or is cancelled, can go to [your notification channels and email](/docs/features/notifications), and to visitors who [subscribed](/docs/features/subscribers). Link previews of an incident or maintenance page show its live status when you share it.

Who can post, edit or delete incidents and maintenance is set with [roles](/docs/features/users).
