# Motley Crew Car Club

Club web app for the Motley Crew Car Club, Cape Town: passes and personal bests, club leaderboards, group drives with RSVPs, phone-GPS drive recording, garage, and member approval.

- One page: `index.html`. Hosted on GitHub Pages.
- Data: Supabase project "Motley Crew Car Club Companion". The key in the page is the public (anon) key; access is controlled by the database's row-level security rules.

## Moving to Cloudflare Pages (club addresses)
- Static site, no build step: Cloudflare Pages → connect this repo, branch `main`, build command empty, output directory `/`. Each push to `main` deploys.
- Add one custom domain per club to the Pages project: `cayenne.<domain>`, `motley.<domain>`. The app picks the club from the first part of the address (`clubs.subdomain` in Supabase: `cayenne`, `motley`), so those links need no `?club=`. A new club = a row in `clubs` with its `subdomain` + its custom domain here. `?club=<slug>` still works on any address (the owner's club switcher uses it).
- Supabase → Authentication → URL Configuration: set the Site URL to the main club address and add `https://cayenne.<domain>/**` and `https://motley.<domain>/**` to Redirect URLs. ("Confirm email" is already off.) Nothing else in Supabase depends on the address (the `resolve-maps-link` function allows any origin).
- Keep GitHub Pages on for now so old links and saved home-screen icons still open. Sign-ins are per address: members sign in once more on the new one (same account).
