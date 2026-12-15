# Users, roles and admins

Everyone who signs in to the panel has a user account. What they can do comes from three things: whether they are an admin, their roles, and extra permissions on their own account.

## Inviting someone

Click **Invite user** on the **Users** page and fill in their email, roles and permissions, the same as for a new user. They pick their own username and password.

- With email set up, AeroStat sends them the link. The email is a [message template](/docs/features/notifications#message-templates) you can change.
- Without email, copy the link from the page and send it yourself.

A link works once and runs out after 7 days. **Open invites** on the Users page lists the ones nobody used yet. **Withdraw** cancels one. Inviting the same address again replaces the old link. You get an email when someone accepts your invite.

## Admins

An admin has full access to everything in the panel, including users, roles and settings, and gets a crown in the users list. Roles don't matter for an admin.

Admin is a switch on the user's page, not a role. Only an admin can make someone else an admin, and nobody can take it away from themselves.

## Owner

The account made in the setup, and accounts made with [`create-admin`](/docs/reference/cli), are admins and the owner of the install. The owner is protected:

- Nobody else can change or delete the owner's account.
- Only the owner can change, suspend or delete another admin, take admin away from someone, or reset their password, email or two-factor.
- Someone who isn't an admin can only manage users who have no more rights than they have.

So one stolen admin account can't lock the owner out. To hand over the install, use `set-owner` in the [command line](/docs/reference/cli).

## Roles

A role is a set of permissions, like "Support" that can post incidents but not touch settings. Create them under **Roles** and give users one or more. A user gets every permission of every role they have, plus any **extra permissions** ticked on their own page.

Permissions come in groups:

| Group | Permissions |
| --- | --- |
| Incidents | view, create, post updates, edit, delete |
| Maintenance | view, schedule, post updates, edit, cancel and reactivate, delete |
| Services | view, add, edit, delete, check now, and add, edit or delete groups |
| Settings | general, appearance, monitoring, Docker hosts, time and region, custom code, notifications |
| Activity | view the activity log |
| System | view, email settings, backups, delivery log, send again |
| Users | view, create, edit, delete |
| Roles | view, create, edit, delete |

Most permissions need their view permission, which is ticked along. Nobody can give a role or permission they don't have themselves.

AeroStat comes with ready-made roles for common jobs. Use them as they are or change them:

| Role | Can |
| --- | --- |
| Viewer | Look at incidents, maintenance and services |
| Editor | Post and edit incidents and maintenance |
| Incident manager | Everything with incidents, including deleting them |
| Maintenance planner | Everything with maintenance, including deleting it |
| On call | Post incidents and updates, and check services now |
| Service manager | Add, edit and delete services and groups |
| Support | Post incidents and updates, and read the activity log |
| Designer | Change the appearance |
| System manager | System, backups, email, deliveries and most settings |
| User manager | Add, edit and delete users |
| Auditor | Read the activity log, the delivery log, users and roles |

## Suspending a user

Tick **Suspended** on a user's page to stop them without deleting the account:

- They are signed out right away and can't sign in.
- They get no email notifications.
- Their activity and settings stay, so turning it off again puts everything back.

Nobody can suspend themselves or the owner, and only the owner can suspend an admin. Locked out of every admin account? `unsuspend` in the [command line](/docs/reference/cli) works from the server.

## View as

To see the panel the way someone else does, open their page under **Users** and press **View as**. You see exactly their pages and buttons, with their permissions. A banner at the top shows it. **Stop viewing** in the account menu at the top right brings you back to your own account. It ends on its own after an hour.

- Admins can view everyone but other admins and the owner. The owner can also view admins. Nobody can view as the owner.
- Security settings can't be changed meanwhile: passwords, two-factor, passkeys, API keys, users, roles, backups and system settings.
- The activity log shows when you started and stopped, and changes you make meanwhile show under their name with a note that you made them.

## Activity log

Everything people change in the panel shows up under **Activity**: who did it, when, and from which IP address, with search and filters. Changes made with the command line show up there too. It is kept for a year, change that under **Settings → Monitoring → Logs**.

When someone changes your password or email in the panel, you get an [email about it](/docs/features/sign-in#security-emails).
