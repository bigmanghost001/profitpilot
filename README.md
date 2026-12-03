# ProfitPilot marketing site

A standalone static landing page concept for a trading decision-support product.

## Files

- `index.html` — landing page
- `connect.html` — account setup preview
- `styles.css` — shared site styles
- `script.js` — landing page menu and early-access form behavior
- `connect.js` — account setup preview interactions
- `supabase/schema.sql` — database table, validation, and row-level security policy
- `supabase-config.js` — browser configuration for the Supabase project
- `supabase-client.js` — initializes the Supabase browser client when configured

## Run it

Serve the folder locally (needed for a reliable Supabase browser connection). Open a terminal in this folder and run:

```sh
py -m http.server 8000
```

Then visit `http://localhost:8000`. You can also use the Live Server extension in Visual Studio Code.

## Connect Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com/).
2. In the Supabase dashboard, open **SQL Editor**, paste the contents of `supabase/schema.sql`, and run it. This creates `public.early_access_signups` with row-level security. Anonymous visitors can insert valid email addresses but cannot read, update, or delete rows.
3. In the project dashboard, copy the Project URL and publishable key (or legacy anon key) from **Project Settings → API**.
4. Put those values in `supabase-config.js` as `url` and `publishableKey`.
5. Reload the site from your local server and submit the early-access form. Signups will appear in the `early_access_signups` table.

The publishable/anon key is designed for browser use with RLS. Never put a service-role or secret key in frontend files. The Supabase JavaScript client is loaded from jsDelivr, so the form needs an internet connection.

## Prototype notes

- The early-access form is front-end only. It does not collect or transmit email addresses.
- The account setup page is a UI preview. It does not connect to a broker, use OAuth, handle credentials, or transfer account data. Never enter account passwords into this prototype.
- The trading terminal and charts are illustrative mockups, not live prices or a record of investment performance.
- Do not advertise a win rate or other performance figure unless it is supported by a verifiable record and a clear explanation of the sample, period, costs, and calculation method.
- Review product descriptions and risk disclosures for the jurisdictions where the site will be marketed.
