# March Madness Blind Picker

A React app that lets you fill out an NCAA Tournament bracket "blind" — you only see star ratings for each team's stats, not their names. After picking all 63 games, the full bracket is revealed.

## Setup

```bash
npm install
npm run dev
```

## Updating for a New Year

The only file you need to change is **`src/data/teams.js`**. Everything else (components, bracket logic, styling) stays the same.

### Step 1: Get the bracket

After Selection Sunday, find the full 64-team bracket from [NCAA.com](https://www.ncaa.com), ESPN, or CBS Sports. You need each team's **name**, **seed** (1-16), and **region** (four regions). If First Four play-in games haven't been played yet, wait for those results so you have exactly 64 teams.

### Step 2: Update the teams array

Replace the `teams` array in `src/data/teams.js`. Each team needs this shape:

```js
{ id: 1, name: "Duke", seed: 1, region: "East", stars: { offense: 4, defense: 5, shooting: 4, rebounding: 5, schedule: 5, overall: 5 } }
```

**Important ordering:** Teams must be listed in matchup-pair order within each region: 1-seed, 16-seed, 8-seed, 9-seed, 5-seed, 12-seed, 4-seed, 13-seed, 6-seed, 11-seed, 3-seed, 14-seed, 7-seed, 10-seed, 2-seed, 15-seed. This matches the `MATCHUP_ORDER` constant (`[1v16, 8v9, 5v12, 4v13, 6v11, 3v14, 7v10, 2v15]`).

IDs should go 1-64 sequentially (16 per region).

### Step 3: Set the star ratings

Star ratings are 1-5 integers across six categories. Use [KenPom](https://kenpom.com) efficiency ratings as a guide:

| KenPom Efficiency Rank | Stars |
|------------------------|-------|
| 1-10                   | 5     |
| 11-25                  | 4     |
| 26-50                  | 3     |
| 51-80                  | 2     |
| 81+                    | 1     |

- **offense** — KenPom adjusted offensive efficiency rank
- **defense** — KenPom adjusted defensive efficiency rank
- **shooting** — estimate from offensive profile (perimeter-oriented teams rate higher)
- **rebounding** — estimate from team size/style (physical teams rate higher)
- **schedule** — conference strength (Power conference starters: 3-5, mid-majors: 1-2)
- **overall** — KenPom overall rank (1-seeds get 5, 15/16-seeds get 1)

For 13-16 seeds without KenPom data readily available, use 1-2 across most categories.

### Step 4: Update the region order

Update both the `regions` array inside `getFirstRoundMatchups()` and the `REGIONS` export to match the year's bracket structure. The order determines Final Four pairings: regions 1 vs 2 and regions 3 vs 4.

```js
// Inside getFirstRoundMatchups():
const regions = ["East", "West", "South", "Midwest"];

// Export:
export const REGIONS = ["East", "West", "South", "Midwest"];
```

### Step 5: Update the comment

Change the year in the comment at the top of the file.

### Step 6: Verify

Run `npm run dev` and:
1. Click "Start Picking" — you should see 32 first-round matchups
2. Complete the full bracket (63 picks)
3. Check the reveal screen — team names, seeds, and regions should all be correct
