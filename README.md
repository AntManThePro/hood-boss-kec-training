# HB KEC Training System

The operating system for Hood Boss field training.

Academy is the class: https://hbacademy.netlify.app/
Field checkboxes: https://hb-field-playbook.netlify.app/
New-hire path: https://hb-new-hire-packet.netlify.app/

## Open the system

https://hood-boss-kec-training.netlify.app/

Stop. Protect. Document. Escalate.

## Handover notes

- Technician site only: there is no manager gate and no manager link in this
  repo. A client-side code in a public file is not authentication, so the old
  gate was removed rather than given a new code. Manager sites need their own
  password / sign-in before their links are shared again, privately.
- Removing the old code from the current files does not erase it from git
  history or from copies already downloaded. Treat the old code as known.
- Training Record (ACTIONS menu) now exports the full record: per-path and
  per-module status, quiz scores, sign-off names/dates, and every checklist
  item marked done or open. Export Progress (JSON) backs up the local state.
- Checklist progress is saved by stable item ID (section + item text), not
  by position. Inserting or reordering items no longer shifts saved ticks.
  Existing position-based saves are migrated on first load after this change.
  Editing an item's wording creates a new item ID, so only that one tick is
  lost — it is not shifted onto a different item.
- app-core.js was removed. app.js is the only core file; there is no second,
  unloaded copy to drift out of sync.
