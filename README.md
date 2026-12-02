# PSV Fandesk demo site

A small static site that shows Fin AI Agent answering PSV supporters: ticket questions from the
Fandesk content, and signed-in questions about a season card, an away match, a FANstore order or a
membership. Everything on it is made up for the demo.

## Host it

The site is plain HTML, CSS and JavaScript, so any static host works. On GitHub:

1. Create a **private** repository and upload the contents of this folder (keep `.nojekyll`).
2. Settings, Pages: deploy from the `main` branch, root folder.
3. Open the Pages URL. Only people you give repository access to can open a private Pages site on
   a GitHub organisation plan; on a personal plan the Pages URL is public, so prefer the organisation.

The page works from a sub-folder as well as from a domain root.

## What it calls out to

Only the Intercom Messenger of the demo workspace. No analytics, no other third parties. The
Messenger runs in the workspace's test mode, which the page switches on itself.

## Personas

Use the presenter bar at the bottom of the page, or the Demo guide panel:

- **Visitor**: not signed in; Fin answers from the Fandesk and Ticketinfo pages.
- **Sanne Jansen**: Mijn PSV+ member with a season card, an Uitkaart and an open FANstore order.
- **Daan de Vries**: free Mijn PSV account, no Uitkaart, a delayed FANstore order.

Signed-in personas use pre-signed identity tokens in `persona_jwt.js`. They expire on
**2 March 2027**; after that the signed-in personas fall back to visitors. The demo workspace's
trial ends around **1 February 2027**, and Fin stops answering then unless the workspace is kept.

## Data

All names, identifiers, orders and membership details are synthetic. The supporter profiles and
orders Fin looks up come from a mock service built for the demo, not from PSV systems.

This build is a starting point for an evaluation, not a finished product.
