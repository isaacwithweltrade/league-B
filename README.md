# Rising Stars League · Weltrade West Africa – Festive Season Tournament

This is the public leaderboard for the **Rising Stars League** (League B, for emerging, returning and new IB partners). It is a separate, standalone GitHub Pages site for this league's partners only. The other league has its own site, files and data, and nothing on this site refers to it.

- Prizes: **$800 / $500 / $400** (total $1,700)
- Minimum to win a prize: **at least 3 qualified FTDs and $250 net deposits**
- Competition: 15 Dec 2026 – 15 Jan 2027 (WAT)
- Colour theme: red

## The files

| File | Who uses it | What it does |
|---|---|---|
| `index.html` | Rising Stars League partners | The public page: description, countdown, prizes, scoring, rules, key dates and the leaderboard. |
| `data.js` | You, daily | Holds all the figures for this league. **This is the only file you change each day.** |
| `admin.html` | You | Previews the CSV and generates the new `data.js` for this league. |
| `terms.html` | Partners | The Terms & Conditions for this league, linked from the leaderboard. Use its direct link in emails. |
| `README.md` | You | These instructions. |

## Link for emails

The Terms & Conditions page is at `https://<org>.github.io/<repo>/terms.html`. Use this as the direct link in partner emails. It only changes if the rules change, so it doesn't need a daily update.

## Daily update (about 5 minutes, before 12:00 WAT)

1. **Export today's figures** to a CSV, with one row per IB covering the competition window so far:
   ```
   affiliate_id,net_deposits,ftds,active_clients,spreadpay
   123456,2500.50,6,14,320.75
   ```
   - A `league` column is optional. If it's there, `admin.html` keeps only rows marked `rising`, `Rising Stars League`, `Rising Stars` or `B` and leaves out every other row. This means you can drop the **same full CSV** into both leagues' admin pages, and each one keeps only its own IBs.
   - Use raw figures: USD for money, counts for FTDs and active clients. Apply the qualifying rules before you export (such as the $50 FTD minimum, KYC, minimum volume, the 2-minute trade filter and the 7-day hold). The `ftds` column must be **qualified FTDs only**, because the prize minimum is checked against it.
   - Column names are flexible. For example, `Partner ID` and `IB com total` are recognised.
2. **Open this league's `admin.html`** and drop in the CSV. Click **Calculate scores** and fix any errors it lists.
3. **Check the preview.** It shows raw figures next to points, whether each IB meets the prize minimum, and who is currently in line for each prize. Read the warnings: they tell you how many rows were left out for belonging to another league, and whether any prize would currently go unpaid.
4. Set **Last updated**, click **Generate data.js**, then **Download data.js**.
5. **Replace `data.js` in this league's repository** and commit. Make sure you're in the right repository: the file header and the admin page title both name the league.
6. Wait about 1–3 minutes, then hard-refresh the public page (Ctrl/Cmd + Shift + R).

## Christmas Week Booster (21–27 Dec 2026)

While a booster is running, add two more columns to the CSV, with figures for the **booster window only**, not since 15 Dec:

```
affiliate_id,league,net_deposits,ftds,active_clients,spreadpay,booster_ftds,booster_net_deposits
```

- `booster_ftds` = qualified FTDs made inside the booster window. `booster_net_deposits` = net deposits inside the window (USD).
- `admin.html` scores the booster separately (qualified FTDs 60 points, net deposits 40 points, compared with the best in the league), checks the booster minimum and assigns the booster prizes ($150 / $100). The public page then shows the booster panel and an "Xmas Booster" column.
- If the booster columns are missing, the main leaderboard still updates and the booster panel shows "First booster update …".
- The booster settings (dates, prizes, minimum) are in `config.league.booster` in `data.js`.

### How scores are calculated (done automatically)

- `KPI points = (IB result ÷ best result in the Rising Stars League) × weight`
- Weights: Net Deposits **45**, FTDs **25**, Active Clients **15**, SpreadPay **15**, for a maximum of **100**.
- Negative net deposits count as 0. Ties are broken by higher SpreadPay, then more qualified FTDs, then higher Net Deposits.

### Prize minimum (also done automatically)

- To win any prize, an IB must reach: **at least 3 qualified FTDs and $250 net deposits**.
- `admin.html` checks every IB against this using the raw CSV figures. Prizes go in ranking order to IBs who meet it. If the 1st-ranked IB hasn't met it, the prize passes to the next qualified IB. If not enough IBs qualify, the remaining prizes are shown as unpaid.
- The public page shows a "✓ Minimum met" badge and, next to the relevant IDs, who is currently in line for each prize. The rule is stored in `config.league.minimum` in `data.js`.

### Privacy

- `data.js` contains **only rank, Affiliate ID, points, a yes/no for the prize minimum and any prize amount** for this league. Raw figures stay in your browser.
- Never commit the CSV, because everything in the repository is public.
- `admin.html` holds no data, but anyone can open it. To keep it private, delete it from the repository and run it locally next to a copy of `data.js`.

## One-time setup

1. **Create the repository** under the **Weltrade organisation account**, for example `ib-tournament-rising-stars`, and upload the four files to its root.
2. Go to **Settings → Pages**, set *Source* to **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. The site appears at `https://<org>.github.io/ib-tournament-rising-stars/`. For a Weltrade domain, add it under **Settings → Pages → Custom domain** and ask Tech for the DNS record.
4. **Check the settings** in the `config` section of `data.js`. `admin.html` keeps them in every new `data.js`, so you only edit them once:
   - `startDate` / `endDate`: the countdown uses these.
   - `league`: name, tagline, intro text, prizes, prize `minimum` and colour theme (`green` or `red`).
   - `about`, `rules`, `keyDates`: the text in the dropdown sections.
5. **Launch state.** `data.js` starts empty: no sample data and no standings. Until your first update on 16 Dec, the page shows "The leaderboard isn't live yet". The first `data.js` you generate in `admin.html` fills the board.

## Ownership

- Daily updates: **Isaac Olufemi**
- Cover on 25 Dec and 1 Jan: **Samuel Dinah**

## Troubleshooting

| Problem | Fix |
|---|---|
| "Leaderboard data not found" | `data.js` is missing or broken. Re-generate it and upload it again. |
| The update isn't showing | Wait 3 minutes, hard-refresh, and check the commit is on `main`. |
| An IB is missing | Check they're in the CSV and their `league` value is `rising`, `Rising Stars League`, `Rising Stars` or `B`. |
| The wrong league's IBs appear | The wrong `data.js` was uploaded. Re-generate it from this league's `admin.html`. |
