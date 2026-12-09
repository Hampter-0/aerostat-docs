# Subscribers

Visitors can get incidents and maintenance by email, without an account. Checks themselves never email subscribers: they only hear what you post.

## Turn it on

Go to **Subscribers** in the panel and turn on **Let visitors subscribe by email**. It needs two things first:

- a mail server under **Settings → Email**, see [Email](/docs/features/notifications#email)
- the status page address under **Settings → General**, so the links in the emails work

Until both are set, the switch says what is missing and the status page shows nothing.

## On the status page

The header gets an **Updates by email** button. A visitor fills in their email address and picks what they want to hear about: everything, or only some groups of services. AeroStat then sends a confirmation link, which works for 7 days. Nothing is sent before they click it.

Every update email has a **Stop these emails** link at the bottom. It opens a page on the status page where one click on **Stop updates** is enough. Mail apps like Gmail also show their own unsubscribe button, which works in one click too. The confirmation email has no such link, because nothing is sent until the link in it is clicked.

To stop abuse, one address can't ask for a new link more than once every 5 minutes, and one IP address can sign up at most 10 times an hour.

## What they get

- an incident is posted or updated
- maintenance is planned, starts, ends or is cancelled

Subscribers only get the ones that touch the groups they picked. An incident or maintenance that isn't about any service goes to everyone. The emails use your [message templates](/docs/features/notifications#message-templates) and [email layout](/docs/features/notifications#email-layout).

## The list

**Subscribers** shows every address, what it picked and whether it is confirmed. Search by address, or remove one. A removed subscriber can subscribe again on the status page.
