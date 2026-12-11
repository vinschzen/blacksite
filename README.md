# Direktorat Arsip Zona

Campaign archive for **What Remains**, a Mutant: Year Zero (Mechatron) campaign. It's a static site with no build step, styled as a classified blacksite terminal.

## Structure
| Path | What |
|---|---|
| `index.html` | The archive: dossiers, branch graph, zone map, memories, Arsip Radio |
| `admin/` | Hidden control page (`/admin`): telemetry dashboard, data import/export, Firebase settings |
| `config.js` | Firebase web config + admin email. `firebase: null` means local-storage mode |
| `js/fb.js` | Shared Firebase loader (compat SDK from gstatic) and device ID |
| `data/seed.json` | Full archive export: entries, photos, tracks, maptiles |
| `firestore.rules` | Security rules. Public read; admin-only writes; visitors can only append visits |
| `photos/ tiles/ sfx/` | Media |

## Data
The site uses four Firestore collections: `entries`, `photos`, `tracks` and `maptiles`. A fifth, `visits`, holds telemetry. Everything round-trips as one JSON file, through `/admin → Data` or the site's Archive page.

If no Firebase is configured, each browser seeds itself from `data/seed.json` and keeps edits in local storage.

## Firebase setup
1. Create a project, add a **Web app**, and copy the config.
2. Create the **Firestore** database (production mode).
3. Under **Authentication**, enable Email/Password and add one user. Its password is the edit passphrase.
4. Open `/admin` and enter the passphrase. Under **Firebase**, paste the config and email, then click **Save & connect**.
5. Click **Download firestore.rules** and publish it in Firestore → Rules.
6. Click **Download config.js**, commit it, and push.
7. Lock `/admin`, re-enter it (now via Firebase Auth), then go to **Data → Upload seed to Firestore**.
8. In Authentication → Settings → Authorized domains, add the Vercel domain.

Once Firebase is live, the edit passphrase on the main site and `/admin` is checked by Firebase Auth, and the rules enforce it server-side. Before that, the gate is a client-side hash, which is a hidden door, not a lock.

## Deploy
Import this repo at vercel.com/new. The framework preset is **Other** and there is no build command. `vercel.json` gives clean URLs (`/admin`) and noindex on admin.
