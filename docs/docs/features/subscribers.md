# Subscribers

Visitors can get updates from the status page by email, without an account. You pick which kinds: by default only the incidents and maintenance you post, and if you want also when a service goes down or comes back.

## Turn it on

Go to **Subscribers** in the panel and turn on **Let visitors subscribe by email**. It needs two things first:

- a mail server under **Settings → Email**, see [Email](/docs/features/notifications#email)
- the status page address under **Settings → General**, so the links in the emails work

Until both are set, the switch says what is missing and the status page shows nothing.

## On the status page

The header gets an **Updates by email** button. A visitor fills in their email address and picks what they want to hear about: everything, or only some groups of services. AeroStatus then sends a confirmation link, which works for 7 days. Nothing else is sent before they click it. Right after they confirm, they get a short email that says it worked, with what they picked.

Every update email has a **Stop these emails** link at the bottom. It opens a page on the status page where one click on **Stop updates** is enough. Mail apps like Gmail also show their own unsubscribe button, which works in one click too. The confirmation email has the link too, for someone who changes their mind right away.

To stop abuse, one address can't ask for a new link more than once every 5 minutes, and one IP address can sign up at most 10 times an hour.

## What they get

Under **What they get** on the **Subscribers** page you tick which kinds of email they get:

- **Services:** a service goes down, a service is back up
- **Incidents:** new incident, incident update, incident resolved
- **Maintenance:** planned, starts, ends, cancelled

Incidents and maintenance are on by default. Down and back up are off, so a short hiccup doesn't fill their inbox. Turn them on if you want subscribers to hear about an outage before anyone posts.

The confirmation email, the "updates are on" email and the emails about choices are [message templates](/docs/features/notifications#message-templates) too, so you can change their wording. Every email except the confirmation has a link to stop.

Down and back up emails follow the same rules as your own alerts: only after the number of failed checks you set, and one email for a group that notifies together. Subscribers get a short public version: what is down and since when. They never see the error, the check log or your own template for these alerts, and they get no reminders while something stays down.

Subscribers only get the ones that touch the groups they picked. An incident or maintenance that isn't about any service goes to everyone. The emails use your [message templates](/docs/features/notifications#message-templates) and [email layout](/docs/features/notifications#email-layout).

## The list

With [extra status pages](/docs/features/status-pages#subscribers) the list also says on which page someone signed up.

**Subscribers** shows every address, what it picked and whether it is confirmed. Search by address, or remove one. A removed subscriber can sign up again on the status page.
