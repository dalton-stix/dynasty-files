import type { Receipt } from "@/lib/types";

// Each receipt has a stable `id` — when a receipt's status changes (e.g. a
// prediction resolves), amend the matching entry in place rather than
// adding a new one, so the record stays a single running history.
export const receipts: Receipt[] = [
  {
    id: "speers-third-place-ranking-2026",
    placeholder: false,
    quote: "Yes, I'm ranking myself third. File a complaint.",
    owner: "Dalton Speers",
    date: "August 31, 2026",
    updateLabel: "Latest update",
    updateDate: "December 30, 2026",
    context:
      'Speers ranked himself third and Joel seventh in the 2026 preseason issue, with Joel just outside his projected playoff six.',
    outcome:
      "Joel won their Week 1 matchup 163.02–120.15, a 42.87-point response. Speers moved to sixth in the Week 1 power rankings; Joel climbed to third. JP then beat Speers 135.72–103.01 in Week 2. Through two weeks, Speers is 0–2 with 223.16 points, ninth in the standings and eighth in the power rankings. That quote remains available on a website I helped create. Week 3 update — September 30: Speers has his first win, a 1–2 record and 329.56 points, but sits ninth in the power rankings. Week 4 update — October 7: Speers lost 124.05–103.00 to Kyle, fell to 1–3 and remains ninth in the power rankings. The preseason quote is still doing more work than the team. Week 5 update — October 14: Speers beat Brandon 202.53–80.89, improved to 2–3 and remains ninth in the standings and power rankings. The season’s first 200-point score is a substantial counterpoint; the preseason third-place prediction remains open. Week 6 update — October 21: Speers beat Hutch 110.29–110.16, improved to 3–3, and moved to sixth in the standings and eighth in the power rankings. The preseason third-place call remains open. Week 7 update — October 28: Speers beat Jacob 107.36–99.85 for his third straight win, improving to 4–3 and sixth in the standings. This edition places him seventh in the power rankings. The preseason third-place call remains open. Week 8 update — November 4: Speers beat Jordan 132.11–71.89 for his fourth straight win, improving to 5–3 and sixth in the standings. This edition ranks him sixth. The preseason third-place prediction remains open. Week 9 update — November 11: Speers beat Matt 160.30–119.80 for his fifth straight win. His 6–3 record and 1,145.15 points put him fifth in the standings. The preseason third-place prediction remains open. Week 10 update — November 18: Alex beat Speers 153.48–125.19, ending his five-game winning streak. Speers is 6–4 and sixth in the standings with 1,270.34 points. The preseason third-place prediction remains open. Week 11 update — November 25: Deco beat Speers 119.10–111.89, handing Speers his second consecutive loss. Speers is 6–5 and sixth in the standings with 1,382.23 points. The preseason third-place prediction remains open. Week 12 update — December 2: Speers beat Joel 127.90–112.32, ending his two-game losing streak. Speers is 7–5 and sixth in the standings with 1,510.13 points. The preseason third-place prediction remains open. Week 13 update — December 9: Speers beat JP 124.22–81.11, improving to 8–5 and securing the sixth playoff place. He remains sixth in the standings with 1,634.35 points. The preseason third-place prediction remains open. Week 14 update — December 16: Speers beat Sam 109.89–83.34 and finished the regular season 9–5 with 1,744.24 points and the fourth playoff seed. Joel finished 10–4 with 1,893.49 points and the third seed. The original preseason rankings of Speers third and Joel seventh remain on the record; postseason results are still pending. Week 15 update · December 23. I had Joel seventh and myself third in August. He finished third in the regular season. I finished fourth. Kyle knocked Joel out 143.77–126.20 and I advanced 147.99–121.78 over Jacob. I’m going to need another week to decide which part of this I’d like to take credit for. Week 16 update · December 30. I beat the top seed by 5.07 and get the second seed for the title. I finished fourth in the regular season. I’ll finish first or second in the playoffs. I’ve damn near hit every number around the one I picked.",
    status: "Regular season complete — Joel third, Speers fourth. Speers advanced to the championship.",
    links: [
      { label: "The 2026 Season Preview", href: "/issues/2026/preseason" },
      {
        label: "The Commissioner Would Like His Apology",
        href: "/issues/2026/week-1",
      },
      {
        label: "Five Correct Picks. One Personal Problem.",
        href: "/issues/2026/week-2",
      },
      {
        label: "The Regime Falls by 1.01.",
        href: "/issues/2026/week-3",
      },
      {
        label: "View the Supreme Commissioner →",
        href: "/hall-of-shame#supreme-commissioner-2026",
      },
      {
        label: "The Unbeaten Table Has One Seat.",
        href: "/issues/2026/week-5",
      },
      {
        label: "Alex Is Perfect. The Rest of Us Need an Undo Button.",
        href: "/issues/2026/week-6",
      },
      {
        label: "Sam Is on the Board. The Champ Is Taking Offers.",
        href: "/issues/2026/week-7",
      },
      {"label":"Eight Wins. Zero Mercy.","href":"/issues/2026/week-8"},
      { label: "The Week 9 results", href: "/issues/2026/week-9" },
      { label: "The Week 10 results", href: "/issues/2026/week-10" },
      { label: "The Week 11 results", href: "/issues/2026/week-11" },
      { label: "The Week 12 results", href: "/issues/2026/week-12" },
      { label: "The Week 13 results", href: "/issues/2026/week-13" },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
    ],
  },
  {
    id: "jp-marshawn-lloyd-faab-2026",
    placeholder: false,
    quote: "JP paid $51 of his $100 FAAB budget for MarShawn Lloyd.",
    isQuote: false,
    owner: "Josh Paul",
    date: "September 2, 2026",
    updateLabel: "Latest update",
    updateDate: "December 16, 2026",
    context:
      "The winning preseason bid beat Jacob's $40, Deco's $28, Matt's $25 and Alex's $13.",
    outcome:
      "Lloyd scored 4.74 outside JP's Week 1 starting lineup. JP had $49 remaining after the September 16 waiver run. Lloyd added 9.08 outside the Week 2 lineup, and JP won without needing him in the starting lineup. JP has $46 remaining as of September 23 after paying $3 for Alvin Kamara. Record the numbers; leave the verdict open. Week 3 update — September 30: Lloyd scored 3.12 outside the starting lineup, bringing his three-week total to 16.94 with no starts for JP. Week 4 update — October 7: Lloyd scored 7.96 outside the lineup, bringing the four-week total to 24.90 with no starts. JP has $39 remaining after adding Will Shipley and Dallas's defense. Week 5 update — October 14: Lloyd scored 17.00 outside JP’s lineup, bringing his five-week total to 41.90 with no starts. JP is 2–3 with $39 remaining at the October 14 noon cutoff. Week 6 update — October 21: Lloyd made his first start for JP and scored 1.64 after producing 41.90 outside the first five starting lineups. His six-week total is 43.54, with 1.64 counted in JP’s starting lineups. JP is 2–4 and has $36 FAAB remaining. The dynasty return remains open. Week 7 update — October 28: Lloyd scored 4.98 outside JP’s starting lineup. His seven-week rostered total is 48.52; his one start has contributed 1.64. JP is 2–5 with $36 remaining. The long-term verdict remains open. Week 8 update — November 4: Lloyd scored 2.34 in his second start for JP. His eight-week rostered total is 50.86, with 3.98 counted across two starts. JP is 3–5 with $36 remaining. The dynasty verdict remains open. Week 9 update — November 11: Lloyd recorded zero outside JP’s starters. His nine-week rostered total is 50.86, with 3.98 counted across two starts. JP is 3–6 with $36 remaining. Week 10 update — November 18: Lloyd scored 5.72 outside JP’s starters. His ten-week rostered total is 56.58, with 3.98 counted across two starts. JP is 3–7 with $36 remaining. Week 11 update — November 25: Lloyd recorded zero outside JP’s starters during Green Bay’s bye. His eleven-week rostered total remains 56.58, with 3.98 counted across two starts. JP is 3–8 with $36 remaining. Week 12 update — December 2: Lloyd scored 2.18 outside JP’s starters. His twelve-week rostered total is 58.76, with 3.98 counted across two starts. JP is 4–8 with $36 remaining. Week 13 update — December 9: Lloyd recorded zero outside JP’s starters. His thirteen-week rostered total remains 58.76, with 3.98 counted across two starts. JP is 4–9 with $36 remaining. Week 14 update — December 16: Lloyd recorded zero outside JP’s starters. His fourteen-week rostered total remains 58.76, with 3.98 counted across two starts. JP finished the regular season 4–10 with $36 remaining.",
    status: "Open — dynasty return still developing.",
    links: [
      {
        label: "The Commissioner Would Like His Apology",
        href: "/issues/2026/week-1",
      },
      {
        label: "Five Correct Picks. One Personal Problem.",
        href: "/issues/2026/week-2",
      },
      {
        label: "The Regime Falls by 1.01.",
        href: "/issues/2026/week-3",
      },
      {
        label: "The Unbeaten Table Has One Seat.",
        href: "/issues/2026/week-5",
      },
      {
        label: "Alex Is Perfect. The Rest of Us Need an Undo Button.",
        href: "/issues/2026/week-6",
      },
      {
        label: "Sam Is on the Board. The Champ Is Taking Offers.",
        href: "/issues/2026/week-7",
      },
      {"label":"Eight Wins. Zero Mercy.","href":"/issues/2026/week-8"},
      { label: "The Week 9 results", href: "/issues/2026/week-9" },
      { label: "The Week 10 results", href: "/issues/2026/week-10" },
      { label: "The Week 11 results", href: "/issues/2026/week-11" },
      { label: "The Week 12 results", href: "/issues/2026/week-12" },
      { label: "The Week 13 results", href: "/issues/2026/week-13" },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
    ],
  },
  {
    id: "speers-week-2-forecast-2026",
    placeholder: false,
    quote: "Speers went 5–1 on his Week 2 picks. The only team he got wrong was his own.",
    isQuote: false,
    owner: "Dalton Speers",
    date: "September 16, 2026",
    updateLabel: "Outcome recorded",
    updateDate: "September 23, 2026",
    context:
      "The Week 1 issue picked Speers, Jacob, Joel, Hutch, Deco and Alex to win their Week 2 matchups.",
    outcome:
      "Jacob, Joel, Hutch, Deco and Alex won. JP beat Speers 135.72–103.01. The article reads other people's teams beautifully.",
    status: "Resolved — 5–1, with one personal problem.",
    links: [
      {
        label: "The original Week 2 picks",
        href: "/issues/2026/week-1",
      },
      {
        label: "Five Correct Picks. One Personal Problem.",
        href: "/issues/2026/week-2",
      },
    ],
  },
  {
    id: "speers-adonai-mitchell-faab-2026",
    placeholder: false,
    quote: "Speers paid $25 for Adonai Mitchell. Jordan bid $5. Jacob bid $0.",
    isQuote: false,
    owner: "Dalton Speers",
    date: "September 23, 2026",
    updateLabel: "Latest update",
    updateDate: "December 30, 2026",
    context:
      "The post-Week-2 waiver run awarded Mitchell to Speers for $25, with Baltimore's defense dropped. His offer was $20 higher than the next bidder's. The other two claims failed and cost nothing.",
    outcome:
      "Speers also spent $1 on Spencer Shrader that morning, leaving $74 of his $100 budget. After Week 2, the team was 0–2; Mitchell's return was still to come. If we're keeping JP's paperwork, we're keeping mine. Week 3 update — September 30: Mitchell scored zero outside the starting lineup. The $1 Shrader scored 19.70 inside it. Week 4 update — October 7: Mitchell supplied a second consecutive zero outside the lineup. Speers is 1–3 with $54 remaining after the Joe Mixon claim. The useful dollar has introduced itself; Mitchell's long-term return remains open. Week 5 update — October 14: Mitchell supplied a third consecutive zero outside the lineup and remains week to week after a hand procedure, per NFL reporting on October 14. Speers is 2–3 with $54 remaining. The injury does not settle the long-term return. Week 6 update — October 21: Mitchell supplied a fourth consecutive zero outside the starting lineup since the $25 acquisition. The $1 Spencer Shrader has supplied 67.40 across four starts. Speers is 3–3 with $54 remaining. The medical timetable is not updated by this scoring receipt. Week 7 update — October 28: Mitchell recorded his fifth consecutive zero outside the starting lineup since the $25 acquisition. The $1 Spencer Shrader purchase added 4.30 in his fifth start, bringing that return to 71.70. Speers is 4–3 with $50 remaining. Week 8 update — November 4: Mitchell ended five consecutive zeroes with 26.45 outside Speers’ starting lineup. His rostered total since the $25 acquisition is 26.45, with no starting points. The $1 Shrader scored 1.00 in his sixth start, bringing his starting return to 72.70. Speers is 5–3 with $50 remaining. Week 9 update — November 11: Mitchell made his first start since the $25 acquisition and scored zero. His seven-week rostered total is 26.45, all outside the starting lineup. The $1 Shrader scored 17.60 in his seventh straight start, bringing his starting total to 90.30. Speers is 6–3 with $38 remaining. Week 10 update — November 18: Mitchell scored 8.15 outside Speers’ starting lineup. His eight-week rostered total is 34.60, with zero counted in his one start. The $1 Shrader scored 8.10 in his eighth consecutive start, bringing his starting total to 98.40. Speers is 6–4 with $38 remaining. Week 11 update — November 25: Mitchell scored 4.50 in Speers’ starting lineup, his first counted points since the $25 acquisition. His nine-week rostered total is 39.10, with 4.50 counted across two starts. The $1 Shrader scored 3.40 in his ninth consecutive start, bringing his starting total to 101.80. Speers is 6–5 with $38 remaining. Week 12 update — December 2: Mitchell scored 14.75 outside Speers’ starting lineup. His ten-week rostered total is 53.85, with 4.50 counted across two starts. The $1 Shrader scored 16.10 in his tenth consecutive start, bringing his starting total to 117.90. Speers is 7–5 with $38 remaining. Week 13 update — December 9: Mitchell recorded zero outside Speers’ starters. His eleven-week rostered total remains 53.85, with 4.50 counted across two starts. Shrader was on bye and outside the starting lineup; the $1 acquisition remains at 117.90 counted across ten starts. Speers is 8–5 with $38 remaining. Week 14 update — December 16: Mitchell scored 6.85 outside Speers’ starters. His twelve-week rostered total is 60.70, with 4.50 counted across two starts. The $1 Shrader scored 8.90 in the lineup, bringing his counted return to 126.80 across eleven starts. Speers finished the regular season 9–5 with $38 remaining; his failed $15 Sean Tucker claim on December 16 cost nothing. Week 15 update · December 23. Mitchell scored 6.40 outside my quarterfinal lineup. He’s at 67.10 rostered points and 4.50 counted in two starts. Spencer Shrader’s 2.00 brings the $1 kicker to 128.80 counted in twelve starts. Week 16 update · December 30. Mitchell recorded zero outside my lineup. He’s at 67.10 rostered and 4.50 counted in two starts. The other guy I bought that morning, Spencer Shrader, leaves with 128.80 counted in twelve starts. I dropped him for Matt Gay on Saturday. Shrader cost a dollar. Hell of a dollar.",
    status: "Open — 4.50 counted for Mitchell. Shrader’s $1 run ended at 128.80.",
    links: [
      {
        label: "Five Correct Picks. One Personal Problem.",
        href: "/issues/2026/week-2",
      },
      {
        label: "The Regime Falls by 1.01.",
        href: "/issues/2026/week-3",
      },
      {
        label: "The Unbeaten Table Has One Seat.",
        href: "/issues/2026/week-5",
      },
      {
        label: "Alex Is Perfect. The Rest of Us Need an Undo Button.",
        href: "/issues/2026/week-6",
      },
      {
        label: "Sam Is on the Board. The Champ Is Taking Offers.",
        href: "/issues/2026/week-7",
      },
      {"label":"Eight Wins. Zero Mercy.","href":"/issues/2026/week-8"},
      { label: "The Week 9 results", href: "/issues/2026/week-9" },
      { label: "The Week 10 results", href: "/issues/2026/week-10" },
      { label: "The Week 11 results", href: "/issues/2026/week-11" },
      { label: "The Week 12 results", href: "/issues/2026/week-12" },
      { label: "The Week 13 results", href: "/issues/2026/week-13" },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
    ],
  },
  {
    id: "deco-ollie-gordon-faab-2026",
    placeholder: false,
    quote: "Deco paid $56 for Ollie Gordon. Matt bid $33, Jacob $15 and Brandon $13.",
    isQuote: false,
    owner: "Evan DeCovich",
    date: "September 30, 2026",
    updateLabel: "Latest update",
    updateDate: "December 30, 2026",
    context:
      "The post-Week-3 waiver run awarded Gordon to Deco, with Justice Hill dropped. His winning offer was $23 higher than the next bidder's. The other three claims failed and cost nothing.",
    outcome:
      "Deco has $39 of his $100 budget remaining. Week 4 update — October 7: Gordon scored 18.72 outside Deco's starting lineup. The production exists; the receipt still has not produced a starting point for Deco. Week 5 update — October 14: Gordon scored 16.24 in Deco’s starting lineup, his first starting return since the claim. Deco is 4–1 and has $37 remaining after a $2 Kansas City defense claim. The purchase is now producing starting points; the long-term verdict stays open. Week 6 update — October 21: Gordon scored zero outside Deco’s lineup. His Week 4–6 rostered total is 34.96, with 16.24 counted in his one start. Deco is 4–2 with $37 remaining. No unrostered earlier-week scores are implied. Week 7 update — October 28: Gordon scored 19.80 in Deco’s starting lineup. His rostered Week 4–7 total is 54.76, with 36.04 counted across two starts. Deco is 5–2 with $37 remaining. These totals cover the rostered post-acquisition period, not untracked earlier games. Week 8 update — November 4: Gordon scored 8.42 outside Deco’s starting lineup. His rostered Week 4–8 total is 63.18, with 36.04 counted across two starts. Deco is 5–3 with $37 remaining. Earlier unrostered games are not included. Week 9 update — November 11: Gordon scored 8.18 outside Deco’s starters. From his Week 4 acquisition through Week 9 he has 71.36 rostered points, with 36.04 counted across two starts. Deco is 6–3 with $37 remaining. Week 10 update — November 18: Gordon scored 16.10 in Deco’s starting lineup in a 125.84–117.44 win over Joel. From his Week 4 acquisition through Week 10 he has 87.46 rostered points, with 52.14 counted across three starts. Deco is 7–3 with $37 remaining. Week 11 update — November 25: Gordon scored 8.58 in Deco’s starting lineup in a 119.10–111.89 win over Speers. From his Week 4 acquisition through Week 11 he has 96.04 rostered points, with 60.72 counted across four starts. Deco is 8–3 with $37 remaining. Week 12 update — December 2: Gordon scored 17.08 in Deco’s starting lineup in a 121.48–94.13 win over Sam. From his Week 4 acquisition through Week 12 he has 113.12 rostered points, with 77.80 counted across five starts. Deco is 9–3 with $37 remaining. Week 13 update — December 9: Gordon scored 5.16 outside Deco’s starters in the 148.53–82.86 win over Kyle. From his Week 4 acquisition through Week 13 he has 118.28 rostered points, with 77.80 counted across five starts. Deco is 10–3 with $37 remaining. Week 14 update — December 16: Gordon recorded zero outside Deco’s starters in the 143.68–125.36 win over Brandon. From his Week 4 acquisition through Week 14 he has 118.28 rostered points, with 77.80 counted across five starts. Deco finished 11–3 with the first seed and $37 remaining. Week 15 update · December 23. Gordon recorded zero on Deco’s bye. The return since the Week 4 claim stays at 118.28 rostered points, with 77.80 counted in five starts. A separate $12 claim for Green Bay left Deco with $25. Week 16 update · December 30. Gordon scored 15.58 outside Deco’s semifinal lineup. The $56 pickup finishes Deco’s title run with 133.86 rostered points and 77.80 counted in five starts.",
    status: "2026 title run complete — 77.80 counted. Dynasty return remains open.",
    links: [
      {
        label: "The Regime Falls by 1.01.",
        href: "/issues/2026/week-3",
      },
      {
        label: "The Unbeaten Table Has One Seat.",
        href: "/issues/2026/week-5",
      },
      {
        label: "Alex Is Perfect. The Rest of Us Need an Undo Button.",
        href: "/issues/2026/week-6",
      },
      {
        label: "Sam Is on the Board. The Champ Is Taking Offers.",
        href: "/issues/2026/week-7",
      },
      {"label":"Eight Wins. Zero Mercy.","href":"/issues/2026/week-8"},
      { label: "The Week 9 results", href: "/issues/2026/week-9" },
      { label: "The Week 10 results", href: "/issues/2026/week-10" },
      { label: "The Week 11 results", href: "/issues/2026/week-11" },
      { label: "The Week 12 results", href: "/issues/2026/week-12" },
      { label: "The Week 13 results", href: "/issues/2026/week-13" },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
    ],
  },
  {
    id: "kyle-ends-joel-unbeaten-run-week-3-2026",
    placeholder: false,
    quote: "Kyle beat Joel 140.49–139.48. The regime fell by 1.01.",
    isQuote: false,
    owner: "Kyle Lucas / Joel Wiggins",
    date: "2026 · Week 3",
    updateLabel: "Outcome recorded",
    updateDate: "September 30, 2026",
    context:
      "Joel entered Week 3 at 2–0 after scoring 163.02 and 170.90. Kyle entered at 0–2 after opening against Alex and Deco.",
    outcome:
      "Kyle earned his first win by 1.01. Joel scored the third-highest total of Week 3 and still lost. He remains second in the power rankings, but the unbeaten record is gone.",
    status: "Resolved — Kyle's first win, Joel's first loss.",
    links: [
      {
        label: "The Regime Falls by 1.01.",
        href: "/issues/2026/week-3",
      },
      {
        label: "View the Supreme Commissioner →",
        href: "/hall-of-shame#supreme-commissioner-2026",
      },
    ],
  },
  {
    id: "speers-week-4-picks-2026",
    placeholder: false,
    quote: "The Week 4 picks went 4–2, moving the published 2026 record to 13–5.",
    isQuote: false,
    owner: "Dalton Speers",
    date: "2026 · Week 4",
    updateLabel: "Outcome recorded",
    updateDate: "October 7, 2026",
    context:
      "The Week 3 issue picked Jacob, Deco, Joel, JP, Jordan and Kyle to win their Week 4 matchups.",
    outcome:
      "Deco, Joel, JP and Kyle won. Alex beat the Jacob pick by 9.53, and Matt beat the Jordan pick by 78.25. The published season record moves from 9–3 to 13–5.",
    status: "Resolved — 4–2 for the week, 13–5 for the season.",
    links: [
      {
        label: "The Week 4 picks",
        href: "/issues/2026/week-3",
      },
      {
        label: "The Unbeaten Table Has Two Seats.",
        href: "/issues/2026/week-4",
      },
    ],
  },
  {
    id: "speers-joe-mixon-faab-2026",
    placeholder: false,
    quote: "Speers paid $20 for Joe Mixon and dropped him about 12 hours later.",
    isQuote: false,
    owner: "Dalton Speers",
    date: "October 7, 2026",
    updateLabel: "Outcome recorded",
    updateDate: "October 7, 2026",
    context:
      "Seattle had already declined to sign Mixon following a physical. Speers won the Wednesday waiver claim anyway, dropping San Francisco's defense.",
    outcome:
      "Speers dropped Mixon at 2:06 p.m. Central the same day. Mixon scored zero points for the roster, and the $20 FAAB was not refunded. Speers added Dohnte Meyers for free one minute later.",
    status: "Resolved — zero points, zero roster days and $20 gone.",
    links: [
      {
        label: "The Unbeaten Table Has Two Seats.",
        href: "/issues/2026/week-4",
      },
      {
        label: "View the Hall of Shame →",
        href: "/hall-of-shame#joe-mixon-faab-2026",
      },
    ],
  },
  {
    id: "speers-week-5-picks-2026",
    placeholder: false,
    quote: "The Week 5 picks went 4–2, moving the published 2026 record to 17–7.",
    isQuote: false,
    owner: "Dalton Speers",
    date: "2026 · Week 5",
    updateLabel: "Latest update",
    updateDate: "October 21, 2026",
    context: "The Week 4 issue picked Kyle, JP, Joel, Alex, Speers and Jacob to win their Week 5 matchups.",
    outcome: "Kyle, Alex, Speers and Jacob won. Matt beat the JP pick by 40.12, and Hutch beat the Joel pick by 35.04. The published season record moves from 13–5 to 17–7. Source correction — October 21: Matt’s Week 5 margin is now 41.12 after a one-point Sleeper defensive-score adjustment. The original 40.12 figure above reflects the publication-day snapshot; the 4–2 pick result and 17–7 cumulative record are unchanged.",
    status: "Resolved — 4–2 for the week, 17–7 for the season.",
    links: [
      {
        label: "The Week 5 picks",
        href: "/issues/2026/week-4"
      },
      {
        label: "The Unbeaten Table Has One Seat.",
        href: "/issues/2026/week-5"
      },
      {
        label: "Alex Is Perfect. The Rest of Us Need an Undo Button.",
        href: "/issues/2026/week-6",
      },
    ]
  },
  {
    id: "speers-season-funeral-week-5-2026",
    placeholder: false,
    quote: "My season is fucked anyways",
    owner: "Dalton Speers",
    date: "October 7, 2026",
    updateLabel: "Latest update",
    updateDate: "December 30, 2026",
    context: "Speers posted this in league chat after spending $20 on Joe Mixon and dropping him the same day. The Week 4 issue preserved the quote.",
    outcome: "The next completed matchup produced 202.53 points and a 121.64-point win over Brandon. Speers is still 2–3 and ninth in the standings. The receipt resolves the four-day funeral, not the season’s eventual outcome. Week 16 update · December 30. I called it a season at 1–3. I’ve gone 10–2 since, counting the two playoff wins. Three months ago I spent $20 on Joe Mixon and held a funeral. This morning I spent $20 on a tight end for the championship game.",
    status: "Original funeral resolved — Speers reached the final. Title result pending.",
    links: [
      {
        label: "The original chat receipt",
        href: "/issues/2026/week-4"
      },
      {
        label: "The Unbeaten Table Has One Seat.",
        href: "/issues/2026/week-5"
      },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
    ]
  },
  {
    id: "matt-two-week-rebound-2026",
    placeholder: false,
    quote: "Matt followed 159.39 with 158.97 and won both games.",
    isQuote: false,
    owner: "Matt Choice",
    date: "2026 · Weeks 4–5",
    updateLabel: "Latest update",
    updateDate: "December 16, 2026",
    context: "Matt ranked eleventh in total scoring after three weeks, with 280.63 points. Week 4’s 159.39 and 78.25-point win prompted an upward correction.",
    outcome: "Week 5 added 158.97 and a 40.12-point win over JP. The two-week total is a league-high 318.36. Matt is 3–2 and rises to fifth in the Week 5 power rankings, while his season point total remains ninth. Source correction — October 21: Sleeper increased Washington’s Week 5 defensive score from 10 to 11. Matt’s Week 5 result is now 159.97–118.85, a 41.12 margin, and his Week 4–5 total is 319.36. The original 158.97/318.36 reporting remains preserved above. Week 6: Matt scored 117.90 in a loss to Alex and is 3–3, sixth in the power rankings. Week 7 update — October 28: Matt scored 123.34, the week’s fifth-highest total, but lost to Deco’s 166.62. He is 3–4 and remains sixth in the power rankings. The previously disclosed Week 5 scoring correction and original reporting remain preserved above. Week 8 update — November 4: Matt scored 100.75 in a loss to Joel, his third consecutive defeat after losses to Alex and Deco. He is 3–5 and ranks eighth in this edition. Week 9 update — November 11: Matt scored 119.80, sixth-highest for the week, in a 40.50-point loss to Speers. His four consecutive defeats came against Alex, Deco, Joel and Speers. He is 3–6 and seventh in the standings with 1,061.78 points. Week 10 update — November 18: Matt ended his four-game losing streak by beating Sam 95.91–77.73. His 95.91 was the week’s eleventh-highest score, and only Sam scored less. Matt is 4–6 and eighth in the standings with 1,157.69 points. The original Week 4–5 rebound and its disclosed scoring correction remain part of this receipt. Week 11 update — November 25: Matt scored 131.59, third-highest for the week, and lost 163.35–131.59 to Kyle’s weekly high. His score rose 35.68 from the 95.91 that won the previous week. Matt is 4–7 and eighth in the standings with 1,289.28 points. The original Week 4–5 rebound and its disclosed scoring correction remain part of this receipt. Week 12 update — December 2: Matt scored a season-best 170.46, the weekly high, and beat Brandon 170.46–98.17. Matt is 5–7 and seventh in the standings with 1,459.74 points, 38.78 ahead of Hutch before their Week 13 matchup. The original Week 4–5 rebound and its disclosed scoring correction remain part of this receipt. Week 13 update — December 9: Matt beat Hutch 109.74–102.56, a 7.18-point margin and his second consecutive win. Matt is 6–7 and seventh in the standings with 1,569.48 points. Speers’ win put all six playoff teams on at least eight victories, eliminating Matt with one regular-season game remaining. The original Week 4–5 rebound and its disclosed scoring correction remain part of this receipt. Week 14 update — December 16: Matt scored the weekly high of 158.48 and beat Jacob 158.48–118.43, a 40.05-point margin. He finished the regular season with three consecutive wins and 438.68 points across them. His final regular-season record is 7–7, with 1,727.96 points and seventh place outside the championship playoffs. The original Week 4–5 rebound and its disclosed scoring correction remain part of this receipt.",
    status: "2026 regular season complete — 7–7 and outside the championship playoffs; original rebound and correction preserved.",
    links: [
      {
        label: "The Week 4 correction",
        href: "/issues/2026/week-4"
      },
      {
        label: "The Unbeaten Table Has One Seat.",
        href: "/issues/2026/week-5"
      },
      {
        label: "Alex Is Perfect. The Rest of Us Need an Undo Button.",
        href: "/issues/2026/week-6",
      },
      {
        label: "Sam Is on the Board. The Champ Is Taking Offers.",
        href: "/issues/2026/week-7",
      },
      {"label":"Eight Wins. Zero Mercy.","href":"/issues/2026/week-8"},
      { label: "The Week 9 results", href: "/issues/2026/week-9" },
      { label: "The Week 10 results", href: "/issues/2026/week-10" },
      { label: "The Week 11 results", href: "/issues/2026/week-11" },
      { label: "The Week 12 results", href: "/issues/2026/week-12" },
      { label: "The Week 13 results", href: "/issues/2026/week-13" },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
    ]
  },
  {
    id: "speers-week-6-picks-2026",
    placeholder: false,
    quote: "The Week 6 picks went 3–3, moving the published 2026 record to 20–10.",
    isQuote: false,
    owner: "Dalton Speers",
    date: "2026 · Week 6",
    updateLabel: "Outcome recorded",
    updateDate: "October 21, 2026",
    context: "The Week 5 issue picked Jacob, Deco, Kyle, Alex, Hutch and Brandon.",
    outcome: "Kyle, Alex and Brandon won. Joel beat the Jacob pick by 26.37, Jordan beat the Deco pick by 16.45, and Speers beat the Hutch pick by 0.13. The published season record moves from 17–7 to 20–10.",
    status: "Resolved — 3–3 for the week, 20–10 for the season.",
    links: [
      {
        label: "The Week 6 picks",
        href: "/issues/2026/week-5"
      },
      {
        label: "Alex Is Perfect. The Rest of Us Need an Undo Button.",
        href: "/issues/2026/week-6"
      }
    ]
  },
  {
    id: "speers-week-7-picks-2026",
    placeholder: false,
    quote: "The Week 7 picks went 2–4, moving the published 2026 record to 22–14.",
    isQuote: false,
    owner: "Dalton Speers",
    date: "2026 · Week 7",
    updateLabel: "Outcome recorded",
    updateDate: "October 28, 2026",
    context: "The published Week 6 issue picked Joel, Matt, Alex, Jacob, Kyle and Hutch to win in Week 7.",
    outcome: "Joel and Alex won. Deco beat the Matt pick by 43.28, Speers beat the Jacob pick by 7.51, Brandon beat the Kyle pick by 20.90, and Sam beat the Hutch pick by 6.52. The published record moves from 20–10 to 22–14.",
    status: "Resolved — 2–4 for the week, 22–14 for the season.",
    links: [
      {
        label: "The original Week 7 picks",
        href: "/issues/2026/week-6"
      },
      {
        label: "Sam Is on the Board. The Champ Is Taking Offers.",
        href: "/issues/2026/week-7"
      }
    ]
  },
  {
    "id": "speers-week-8-picks-2026",
    "placeholder": false,
    "isQuote": false,
    "owner": "Dalton Speers",
    "date": "October 28, 2026 (draft calls)",
    "updateLabel": "Outcome recorded",
    "updateDate": "November 4, 2026",
    "quote": "The original October 28 Week 8 calls went 5–1, moving the recorded forecast ledger from 22–14 to 27–15.",
    "context": "The calls picked Alex, Joel, JP, Speers, Kyle and Sam. They were drafted October 28 and published unchanged in Week 7 on November 3, after the games; this is not a claim of pregame public publication.",
    "outcome": "Alex, Joel, JP, Speers and Kyle won. Jacob beat Sam 148.75–81.77, a 66.98-point rejection of the only wrong call. The original Sam pick remains preserved.",
    "status": "Resolved — 5–1 for the week; 27–15 recorded ledger, with publication timing disclosed.",
    "links": [
      {
        "label": "Original October 28 calls, published November 3",
        "href": "/issues/2026/week-7"
      },
      {
        "label": "Eight Wins. Zero Mercy.",
        "href": "/issues/2026/week-8"
      }
    ]
  },
  {
    id: "speers-week-9-picks-2026",
    owner: "Dalton Speers",
    placeholder: false,
    isQuote: false,
    date: "November 4, 2026",
    updateLabel: "Outcome recorded",
    updateDate: "November 11, 2026",
    quote: "The Week 9 picks went 4–2, moving the recorded 2026 forecast ledger to 31–17.",
    context: "The November 4 Week 8 edition picked Alex, Deco, Jacob, Speers, Hutch and Jordan before the Week 9 games. The prior 27–15 ledger includes the October 28 draft calls published November 3 with their timing disclosed.",
    outcome: "Deco, Jacob, Speers and Jordan won. Joel beat the Alex pick by 6.84 and Brandon beat the Hutch pick by 25.24.",
    status: "Resolved — 4–2 for the week and 31–17 in the recorded ledger.",
    links: [
      {
        label: "The published Week 9 picks",
        href: "/issues/2026/week-8"
      },
      {
        label: "The Week 9 results",
        href: "/issues/2026/week-9"
      }
    ]
  },
  {
    id: "joel-ends-alex-unbeaten-run-week-9-2026",
    owner: "Joel Wiggins / Alex Amadeo",
    placeholder: false,
    isQuote: false,
    date: "2026 · Week 9",
    updateLabel: "Outcome recorded",
    updateDate: "November 11, 2026",
    quote: "Joel beat Alex 160.40–153.56 and handed him his first loss after an 8–0 start.",
    context: "Alex entered Week 9 undefeated and first in points. Joel entered 6–2 and second in points, and the Week 8 issue picked Alex to win their matchup.",
    outcome: "Joel posted the weekly high, 0.10 above Speers’ 160.30. Alex finished third in weekly scoring and lost by 6.84. Alex is 8–1 and Joel is 7–2.",
    status: "Resolved — Alex’s first defeat and Joel’s fourth consecutive win.",
    links: [
      {
        label: "The 8–0 issue",
        href: "/issues/2026/week-8"
      },
      {
        label: "The Week 9 results",
        href: "/issues/2026/week-9"
      }
    ]
  },
  {
    id: "speers-week-10-picks-2026",
    owner: "Dalton Speers",
    placeholder: false,
    isQuote: false,
    date: "November 11, 2026 (calls published November 12)",
    updateLabel: "Outcome recorded",
    updateDate: "November 18, 2026",
    quote: "The Week 10 picks went 4–2, moving the recorded 2026 forecast ledger to 35–19.",
    context: "The November 11 morning calls in the Week 9 edition, published November 12, picked Joel, JP, Matt, Alex, Kyle and Jacob. The prior 31–17 ledger includes the October 28 draft calls published November 3 with their timing disclosed.",
    outcome: "Matt, Alex, Kyle and Jacob won. Deco beat the Joel pick 125.84–117.44, and Hutch beat the JP pick 145.90–96.41.",
    status: "Resolved — 4–2 for the week and 35–19 in the recorded ledger.",
    links: [
      {
        label: "The published Week 10 picks",
        href: "/issues/2026/week-9"
      },
      {
        label: "The Week 10 results",
        href: "/issues/2026/week-10"
      }
    ]
  },
  {
    id: "jacob-season-scoring-high-week-10-2026",
    owner: "Jacob Loughman",
    placeholder: false,
    isQuote: false,
    date: "2026 · Week 10",
    updateLabel: "Outcome recorded",
    updateDate: "December 16, 2026",
    quote: "Jacob scored 235.98 against Brandon, the highest team score through the first ten weeks of the 2026 season.",
    context: "The previous season high was Speers’ 202.53 against Brandon in Week 5. Week 1–10 historical matchup totals establish this season’s comparison.",
    outcome: "Jacob beat Brandon 235.98–118.93, raised the season scoring high by 33.45 and improved to 7–3. The 117.05 margin is the season’s second largest, behind Speers’ 121.64 over Brandon in Week 5. Week 11 update — November 25: Jacob followed his 235.98 with 160.30 in a win over Hutch. His two-week total is 396.28. He is 8–3 with four consecutive wins and now leads the season in points with 1,649.43, 37.02 ahead of Alex. The 235.98 remains the season high through Week 11. Week 12 update — December 2: Jacob scored 144.17, third-highest for the week, and lost 168.62–144.17 to JP. His Week 10–12 total is 540.45. He is 8–4 and still leads the season in points with 1,793.60, 49.91 ahead of Alex. The 235.98 remains the season high through Week 12. Week 13 update — December 9: Jacob scored 110.75, fifth-highest for the week, and lost 116.24–110.75 to Jordan. He is 8–5 and still leads the season in points with 1,904.35, 103.31 ahead of Alex. The 235.98 remains the season high through Week 13. Week 14 update — December 16: Jacob scored 118.43, eighth-highest for the week, and lost to Matt 158.48–118.43. He finished the regular season 8–6 with three consecutive losses and the fifth playoff seed. His 2,022.78 points lead the league by 112.95 over Alex. The Week 10 score of 235.98 is the completed 2026 regular season’s highest team score.",
    status: "2026 regular-season scoring high — 235.98 in Week 10.",
    links: [
      {
        label: "The previous season high",
        href: "/issues/2026/week-5"
      },
      {
        label: "The Week 10 results",
        href: "/issues/2026/week-10"
      },
      { label: "The Week 11 results", href: "/issues/2026/week-11" },
      { label: "The Week 12 results", href: "/issues/2026/week-12" },
      { label: "The Week 13 results", href: "/issues/2026/week-13" },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
    ]
  },
  {
    "id": "speers-week-11-picks-2026",
    "owner": "Dalton Speers",
    "placeholder": false,
    "isQuote": false,
    "date": "November 18, 2026",
    "updateLabel": "Outcome recorded",
    "updateDate": "November 25, 2026",
    "quote": "The Week 11 picks went 6–0, moving the recorded 2026 forecast ledger to 41–19.",
    "context": "The November 18 Week 10 edition picked Joel, Deco, Kyle, Alex, Jacob and Brandon before the Week 11 games. The prior 35–19 ledger includes the October 28 draft calls published November 3 with their timing disclosed.",
    "outcome": "All six won. Joel beat JP 108.75–108.47, and Brandon beat Jordan 93.34–87.30. Deco, Kyle, Alex and Jacob won the other four matchups.",
    "status": "Resolved — 6–0 for the week and 41–19 in the recorded ledger.",
    "links": [
      {
        "label": "The published Week 11 picks",
        "href": "/issues/2026/week-10"
      },
      {
        "label": "The Week 11 results",
        "href": "/issues/2026/week-11"
      }
    ]
  },
  {
    "id": "deco-matt-pollard-two-seconds-2026",
    "owner": "Evan Decovich / Matt Choice",
    "placeholder": false,
    "isQuote": false,
    "date": "November 21, 2026",
    "updateLabel": "Latest update",
    "updateDate": "December 30, 2026",
    "quote": "Deco acquired Tony Pollard from Matt for Deco’s own 2027 and 2028 second-round picks.",
    "context": "The trade completed November 21 at 7:51 a.m. Central. Sleeper transaction 1429595277282545664 and the current pick-ownership snapshot record the two original Deco selections moving to Matt. This was the first completed league trade in the retrieved season feeds since August 5.",
    "outcome": "Pollard scored 13.68 in Deco’s Week 11 starting lineup in a 119.10–111.89 win over Speers. Matt owns the two future seconds. Neither selection has been used. Week 12 update — December 2: Pollard scored 13.30 outside Deco’s starting lineup in the win over Sam. Since the November 21 trade, he has 26.98 rostered points, with 13.68 counted in one start. Matt still owns Deco’s original 2027 and 2028 second-round picks. Neither selection has been used. Week 13 update — December 9: Pollard scored 15.16 in Deco’s starting lineup in the win over Kyle. Since the November 21 trade, he has 42.14 rostered points, with 28.84 counted across two starts. Deco has won all three games since the trade. Matt still owns Deco’s original 2027 and 2028 second-round picks; neither selection has been used. Week 14 update — December 16: Pollard scored 23.74 in Deco’s starting lineup in the win over Brandon. Since the November 21 trade, he has 65.88 rostered points, with 52.58 counted across three starts. Deco has won all four games since the trade and finished 11–3 with the first seed. Matt still owns Deco’s original 2027 and 2028 second-round picks; neither selection has been used. Week 15 update · December 23. Pollard put up 19.80 on Deco’s bye. That makes 85.68 rostered points since the trade. The 52.58 counted in three starts stays put. Matt still owns Deco’s 2027 and 2028 seconds. Week 16 update · December 30. Pollard led Deco’s running backs with 19.52 in the semifinal. He got me for 13.68 in Week 11 and 19.52 in the rematch. I preferred the rematch. That’s 105.20 rostered for Deco, including 19.80 on the bye, and 72.10 counted across four starts. Matt still holds Deco’s 2027 and 2028 seconds.",
    "status": "2026 title run complete — 72.10 counted. Both picks remain outstanding.",
    "links": [
      {
        "label": "The Week 11 results",
        "href": "/issues/2026/week-11"
      },
      {
        "label": "Sleeper trade record, November 21",
        "href": "https://api.sleeper.app/v1/league/1386354593331437568/transactions/11"
      },
      {
        "label": "Current pick ownership",
        "href": "https://api.sleeper.app/v1/league/1386354593331437568/traded_picks"
      },
      { label: "The Week 12 results", href: "/issues/2026/week-12" },
      { label: "The Week 13 results", href: "/issues/2026/week-13" },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
    ]
  },
  {
    "id": "speers-week-12-picks-2026",
    "owner": "Dalton Speers",
    "placeholder": false,
    "isQuote": false,
    "date": "November 25, 2026",
    "updateLabel": "Outcome recorded",
    "updateDate": "December 2, 2026",
    "quote": "The Week 12 picks went 5–1, moving the recorded 2026 forecast ledger to 46–20.",
    "context": "The November 25 Week 11 edition picked Speers, Deco, Jacob, Matt, Kyle and Hutch before the Week 12 games. The prior 41–19 ledger includes the October 28 draft calls published November 3 with their timing disclosed.",
    "outcome": "Speers, Deco, Matt, Kyle and Hutch won. JP beat the Jacob pick 168.62–144.17, a 24.45-point margin.",
    "status": "Resolved — 5–1 for the week and 46–20 in the recorded ledger.",
    "links": [
      {
        "label": "The published Week 12 picks",
        "href": "/issues/2026/week-11"
      },
      {
        "label": "The Week 12 results",
        "href": "/issues/2026/week-12"
      }
    ]
  },
  {
    "id": "alex-jordan-evans-dart-2026",
    "owner": "Alex Amadeo / Jordan VanRoekel",
    "placeholder": false,
    "isQuote": false,
    "date": "November 26, 2026",
    "updateLabel": "Latest update",
    "updateDate": "December 30, 2026",
    "quote": "Alex acquired Mike Evans from Jordan for Jaxson Dart and Alex’s own 2029 second-round pick.",
    "context": "The trade completed November 26 at 9:16 a.m. Central. Sleeper transaction 1431697005473701888 records Evans moving to Alex, Dart moving to Jordan, and Alex’s original 2029 second moving to Jordan. The current pick-ownership snapshot confirms the transfer.",
    "outcome": "Evans scored 5.40 in Alex’s Week 12 starting lineup in a 139.77–131.28 loss to Kyle. Dart recorded zero outside Jordan’s starters and is on his fantasy reserve list at the December 2 cutoff. The 2029 selection has not been used. Week 13 update — December 9: Evans scored 8.40 in Alex’s starting lineup in the 113.27–57.35 loss to Brandon. His two-week post-trade return is 13.80, all counted across two starts. Dart recorded zero outside Jordan’s starters again and remains on his current fantasy reserve list. Jordan still owns Alex’s original 2029 second-round pick, which has not been used. Week 14 update — December 16: Evans scored 2.55 in Alex’s starting lineup in the 153.52–108.79 loss to Hutch. His three-week post-trade return is 16.35, all counted across three starts. Dart recorded zero outside Jordan’s starters again and remains on his current fantasy reserve list. Jordan still owns Alex’s original 2029 second-round pick, which has not been used. Alex finished 10–4 with the second seed and a first-round bye. Week 15 update · December 23. Evans scored 15.35 during Alex’s bye, bringing the post-trade total to 31.70 rostered and 16.35 counted in three starts. Jordan still holds Alex’s 2029 second. Week 16 update · December 30. Evans recorded zero outside Alex’s semifinal lineup. His return since the trade stays at 31.70 rostered points and 16.35 counted in three starts. Jordan still holds Alex’s 2029 second.",
    "status": "Open — 16.35 counted for Alex. Dart and the future pick remain part of the return.",
    "links": [
      {
        "label": "The Week 12 results",
        "href": "/issues/2026/week-12"
      },
      {
        "label": "Sleeper trade record, November 26",
        "href": "https://api.sleeper.app/v1/league/1386354593331437568/transactions/12"
      },
      {
        "label": "Current pick ownership",
        "href": "https://api.sleeper.app/v1/league/1386354593331437568/traded_picks"
      },
      { label: "The Week 13 results", href: "/issues/2026/week-13" },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
    ]
  },
  {
    "id": "alex-joe-milton-faab-2026",
    "owner": "Alex Amadeo",
    "placeholder": false,
    "isQuote": false,
    "date": "December 2, 2026",
    "updateLabel": "Latest update",
    "updateDate": "December 30, 2026",
    "quote": "Alex paid $24 of his original $100 FAAB budget for Joe Milton.",
    "context": "The December 2 waiver run awarded Milton to Alex for $24, with Kimani Vidal dropped. A separate $16 Milton claim under Alex’s same account failed, as did his $6 Stafford claim; neither failed claim cost FAAB. This is not evidence that another owner bid $16 for Milton.",
    "outcome": "The acquisition occurred after Week 12. Alex has $48 remaining at the December 2 reporting cutoff; Milton’s return for Alex begins with the new acquisition. Week 13 update — December 9: Milton scored 16.20 outside Alex’s historical starting lineup in the first week after the $24 acquisition. The post-acquisition return is 16.20 rostered points and zero counted starts or points. Alex remains at $48 FAAB. The earlier failed $16 Milton claim was Alex’s own separate claim and cost nothing; the successful purchase remains $24. Week 14 update — December 16: Milton scored 3.12 outside Alex’s historical starting lineup. His two-week post-acquisition return is 19.32 rostered points and zero counted starts or points. The successful acquisition still cost $24; Alex’s earlier separate failed $16 Milton claim cost nothing. Alex now has $21 FAAB after a separate $27 Sean Tucker claim on December 16. Week 15 update · December 23. Milton scored 25.04 during Alex’s bye. He’s at 44.36 rostered points, zero counted starts and zero counted points since the $24 purchase. Philadelphia placed Milton on injured reserve December 23, ending his season. Week 16 update · December 30. Milton recorded zero outside Alex’s semifinal lineup. Alex dropped him Wednesday for Audric Estime. The $24 claim ends with 44.36 rostered points, including 25.04 on the bye, and zero starts in games that counted.",
    "status": "Closed — $24 spent, 44.36 rostered, zero counted before the drop.",
    "links": [
      {
        "label": "The Week 12 results",
        "href": "/issues/2026/week-12"
      },
      {
        "label": "Sleeper waiver records, December 2",
        "href": "https://api.sleeper.app/v1/league/1386354593331437568/transactions/12"
      },
      { label: "The Week 13 results", href: "/issues/2026/week-13" },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
      { label: "Philadelphia placed Milton on injured reserve December 23", href: "https://www.philadelphiaeagles.com/news/eagles-place-saquon-barkley-joe-milton-and-byron-young-on-injured-reserve-aj-dillon-keyshawn-james-newby-zion-wilson" },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
    ]
  },
  {
    "id": "speers-week-13-picks-2026",
    "owner": "Dalton Speers",
    "placeholder": false,
    "isQuote": false,
    "date": "December 2, 2026",
    "updateLabel": "Outcome recorded",
    "updateDate": "December 9, 2026",
    "quote": "The Week 13 picks went 3–3, moving the recorded 2026 forecast ledger to 49–23.",
    "context": "The Week 12 edition picked Joel, Deco, Speers, Hutch, Alex and Jacob from its December 2 morning draft cutoff. It was published December 4 after the Thursday opener, with that delay disclosed. These are not six wholly pregame published calls. The prior 46–20 ledger also includes the October 28 draft calls published November 3 after Week 8 concluded.",
    "outcome": "Joel, Deco and Speers won. Matt beat Hutch 109.74–102.56, Brandon beat Alex 113.27–57.35, and Jordan beat Jacob 116.24–110.75. The three misses were by 7.18, 55.92 and 5.49 points respectively.",
    "status": "Resolved — 3–3 for the week and 49–23 in the recorded ledger; publication timing disclosed.",
    "links": [
      {
        "label": "The published Week 13 picks and timing note",
        "href": "/issues/2026/week-12"
      },
      {
        "label": "The Week 13 results",
        "href": "/issues/2026/week-13"
      }
    ]
  },
  {
    "id": "jacob-sione-vaki-faab-2026",
    "owner": "Jacob Loughman",
    "placeholder": false,
    "isQuote": false,
    "date": "December 9, 2026",
    "updateLabel": "Latest update",
    "updateDate": "December 23, 2026",
    "quote": "Jacob paid $20 of his original $100 FAAB budget for Sione Vaki.",
    "context": "Sleeper transaction 1436195377022787584 completed December 9 at 2:04:44 a.m. Central, awarding Vaki to Jacob for $20 and dropping Cincinnati’s defense. The acquisition occurred after Week 13.",
    "outcome": "Jacob’s remaining budget moved from $73 to $53. Vaki’s return for Jacob begins with this acquisition; no earlier NFL or league points are credited to it. Week 14 update — December 16: Vaki scored 5.96 in Jacob’s historical starting lineup in his first week after the $20 acquisition. Jacob lost to Matt 158.48–118.43. The initial return is 5.96 rostered points, all counted in one start. Jacob now has $38 FAAB after a separate $15 Raheim Sanders claim on December 16. Week 15 update · December 23. Jacob dropped Vaki for Kansas City’s defense on December 17. Vaki’s $20 stint lasted one counting game and returned 5.96. Kansas City scored 8.00 in the quarterfinal.",
    "status": "Closed — $20 for 5.96 counted in one start before the drop.",
    "links": [
      {
        "label": "The Week 13 results",
        "href": "/issues/2026/week-13"
      },
      {
        "label": "Sleeper waiver records, December 9",
        "href": "https://api.sleeper.app/v1/league/1386354593331437568/transactions/14"
      },
      { label: "The Week 14 results", href: "/issues/2026/week-14" },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
    ]
  },
  {
    id: "speers-week-14-picks-2026",
    owner: "Dalton Speers",
    placeholder: false,
    isQuote: false,
    date: "December 9, 2026",
    updateLabel: "Outcome recorded",
    updateDate: "December 16, 2026",
    quote: "The Week 14 picks went 4–2, moving the recorded 2026 forecast ledger to 53–25.",
    context: "The December 9 Week 13 edition picked Joel, Deco, Jordan, Jacob, Speers and Alex before the Week 14 games. The prior 49–23 ledger retains the December 2 draft calls published December 4 after the Thursday opener and the October 28 draft calls published November 3 after Week 8 concluded.",
    outcome: "Joel, Deco, Jordan and Speers won. Matt beat Jacob 158.48–118.43 and Hutch beat Alex 153.52–108.79; the two misses were by 40.05 and 44.73 points.",
    status: "Resolved — 4–2 for the week and 53–25 in the recorded ledger; historical publication timing preserved.",
    links: [
      {
        label: "The published Week 14 picks",
        href: "/issues/2026/week-13"
      },
      {
        label: "The Week 14 results",
        href: "/issues/2026/week-14"
      }
    ]
  },
  {
    id: "alex-sean-tucker-faab-2026",
    owner: "Alex Amadeo",
    placeholder: false,
    isQuote: false,
    date: "December 16, 2026",
    updateLabel: "Latest update",
    updateDate: "December 30, 2026",
    quote: "Alex paid $27 of his original $100 FAAB budget for Sean Tucker.",
    context: "Sleeper transaction 1438744469418541056 completed December 16 at 2:04:10 a.m. Central, awarding Tucker to Alex for $27 and dropping Isiah Pacheco. Speers’ separate $15 Tucker claim failed because another owner claimed the player and cost nothing.",
    outcome: "Alex’s remaining budget moved from $48 to $21. Pacheco had supplied 9.40 in Alex’s Week 14 starting lineup after a free Sunday acquisition; that earlier return is Pacheco’s, not Tucker’s. Tucker’s return begins with the December 16 acquisition. Week 15 update · December 23. Tucker scored 22.98 on Alex’s bye. The $27 purchase gets its first chance to help Alex win a game against Kyle. Alex still has $21. Week 16 update · December 30. I bid $15. Alex bid $27. Tucker went for 22.98 on the bye and 23.80 in a semifinal Alex won by 3.59. That’s 46.78 on the roster and 23.80 in one counted start. Now I finally get to see Tucker in my matchup.",
    status: "Open — 23.80 counted in one start. Alex plays Speers for the title.",
    links: [
      {
        label: "The Week 14 results",
        href: "/issues/2026/week-14"
      },
      {
        label: "Sleeper waiver records, December 16",
        href: "https://api.sleeper.app/v1/league/1386354593331437568/transactions/14"
      },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
    ]
  },
  {
    id: "jacob-raheim-sanders-faab-2026",
    owner: "Jacob Loughman",
    placeholder: false,
    isQuote: false,
    date: "December 16, 2026",
    updateLabel: "Latest update",
    updateDate: "December 23, 2026",
    quote: "Jacob paid $15 of his original $100 FAAB budget for Raheim Sanders.",
    context: "Sleeper transaction 1438757161286004736 completed December 16 at 2:04:10 a.m. Central, awarding Sanders to Jacob for $15 and dropping Devin Singletary. The acquisition occurred after Week 14.",
    outcome: "Jacob’s remaining budget moved from $53 to $38. Sanders’ return for Jacob begins with the December 16 acquisition; no earlier points are credited to it. Week 15 update · December 23. Sanders scored 12.08 outside Jacob’s starting lineup in the 147.99–121.78 quarterfinal loss to Speers. The $15 claim returned zero counted points before Jacob’s title run ended.",
    status: "2026 title run complete — 12.08 rostered, zero counted. Dynasty return remains open.",
    links: [
      {
        label: "The Week 14 results",
        href: "/issues/2026/week-14"
      },
      {
        label: "Sleeper waiver records, December 16",
        href: "https://api.sleeper.app/v1/league/1386354593331437568/transactions/14"
      },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
    ]
  },
  {
    id: "speers-irving-trade-2026",
    owner: "Dalton Speers",
    placeholder: false,
    isQuote: true,
    date: "December 16, 2026",
    updateLabel: "Latest update",
    updateDate: "December 30, 2026",
    quote: "Worst trade ever.",
    context: "Speers drafted Jordan Whittington at 3.01 in 2024. Jordan VanRoekel took Bucky Irving at 3.05. On October 29, 2025, Speers sent VanRoekel Kenneth Walker III, Zach Charbonnet, the 2027 firsts originally belonging to Brandon and Speers, and Speers’ 2028 first for Irving and Tyjae Spears. The remark came in the December 16 conversation about Irving’s possible retirement.",
    outcome: "Irving led Speers with 250.16 counted points in 13 starts this regular season. VanRoekel still holds all three firsts. His Week 14 win included 17.34 from Charbonnet. Walker contributed 10.52 to Joel’s lineup. The quote records a reaction, with the draft picks still to come and Irving’s future unresolved. Week 15 update · December 23. Irving and Tyjae Spears were both outside my quarterfinal lineup. Kenneth Walker III scored 27.30 in Joel’s loss to Kyle. Jordan still owns all three firsts from the trade. I’m in the semifinals and still paying him. Week 16 update · December 30. Bucky Irving and Tyjae Spears were both outside my lineup again. Jordan still owns the two 2027 firsts that started with Brandon and me, plus my 2028 first. I’ve got a chance to win a championship before he gets to use the first damn one.",
    status: "Open — three firsts outstanding. Speers advanced to the final.",
    links: [
      {
        label: "2024 draft",
        href: "https://api.sleeper.app/v1/draft/1120441320608309249/picks"
      },
      {
        label: "2025 trade",
        href: "https://api.sleeper.app/v1/league/1261430106035867648/transactions/9"
      },
      {
        label: "pick ownership",
        href: "https://api.sleeper.app/v1/league/1386354593331437568/traded_picks"
      },
      {
        label: "The Week 14 results",
        href: "/issues/2026/week-14"
      },
      { label: "The Week 15 results", href: "/issues/2026/week-15" },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
    ]
  },
  {
    id: "speers-week-15-picks-2026",
    owner: "Dalton Speers",
    placeholder: false,
    isQuote: false,
    date: "December 16, 2026",
    updateLabel: "Outcome recorded",
    updateDate: "December 23, 2026",
    quote: "The Week 15 title picks went 1–1. That puts the recorded 2026 ledger at 54–26.",
    context: "The December 16 edition picked Jacob and Kyle. The regular-season ledger closed at 53–25 and retains the October 28 draft published November 3 and December 2 draft published December 4 timing qualifications. Only the two championship quarterfinals count.",
    outcome: "Kyle beat Joel 143.77–126.20. I picked Jacob to beat me, then beat him 147.99–121.78. I’ll take the loss on paper.",
    status: "Resolved — 1–1 in the quarterfinals, 54–26 overall.",
    links: [
      { label: "Published picks", href: "/issues/2026/week-14" },
      { label: "Quarterfinal results", href: "/issues/2026/week-15" },
    ],
  },
  {
    id: "deco-green-bay-faab-2026",
    owner: "Evan DeCovich",
    placeholder: false,
    isQuote: false,
    date: "December 23, 2026",
    updateLabel: "Latest update",
    updateDate: "December 30, 2026",
    quote: "Deco spent $12 of his original $100 budget on Green Bay’s defense.",
    context: "At 2:04:59 a.m. Central on December 23, Deco added Green Bay and dropped Matt Gay. Sleeper files the transaction under leg 15. The claim cleared after the quarterfinals.",
    outcome: "Deco went from $37 to $25. Green Bay’s first chance to score for him comes in the semifinal against Speers. Week 16 update · December 30. Deco started Minnesota for 10.00. Green Bay scored 8.00 outside his lineup. I picked up the guy he dropped for Green Bay, Matt Gay, for free on December 26. Gay got me 9.70 against the guy who cut him. I won by 5.07. Deco got the defense right. I’d like to thank him for his help with my kicker.",
    status: "2026 title run complete — $12 spent, 8.00 rostered, zero counted.",
    links: [
      { label: "The Week 15 edition", href: "/issues/2026/week-15" },
      { label: "Wednesday waivers", href: "https://api.sleeper.app/v1/league/1386354593331437568/transactions/15" },
      { label: "The Week 16 results", href: "/issues/2026/week-16" },
      { label: "December 26 pickup", href: "https://api.sleeper.app/v1/league/1386354593331437568/transactions/16" },
    ],
  },
  {
    id: "jacob-six-field-goals-2026",
    owner: "Jacob Loughman",
    placeholder: false,
    isQuote: true,
    date: "Week 15 league chat",
    updateLabel: "Verified",
    updateDate: "December 24, 2026",
    quote: "I need Gibbs to drain six 50 yarders",
    context: "Jacob was answering my request for six of ’em from Spencer Shrader.",
    outcome: "Gibbs scored 31.78 playing running back. I still won by 26.21. Give Jacob five hypothetical 50-yard field goals on top of that and he loses by 1.21. Give him all six and he beats me by 3.79.",
    status: "Resolved — He had the number right. Indianapolis never gave my guy a try.",
    links: [
      { label: "From the Chat", href: "/issues/2026/week-15" },
      { label: "Quarterfinal scores", href: "https://api.sleeper.app/v1/league/1386354593331437568/matchups/15" },
      { label: "Shrader’s game log", href: "https://www.colts.com/team/players-roster/spencer-shrader/logs/2026/reg/" },
    ],
  },
  {
    id: "speers-week-16-picks-2026",
    owner: "Dalton Speers",
    placeholder: false,
    isQuote: false,
    date: "December 23, 2026",
    updateLabel: "Outcome recorded",
    updateDate: "December 30, 2026",
    quote: "I picked both guys who got knocked out. I missed the entire championship game by 8.66 points.",
    context: "The December 23 edition picked Kyle and Deco. Both calls stood in the Christmas Eve update. The regular season closed at 53–25, with the October 28 draft published November 3 and the December 2 draft published December 4. The quarterfinals went 1–1.",
    outcome: "Alex beat Kyle 141.96–138.37. I beat Deco 111.04–105.97. Add 3.59 and 5.07 and you’ve got my two misses. I’ve picked against myself twice in the playoffs. Both times I’ve been delighted with the results.",
    status: "Resolved — 0–2 in the semifinals, 1–3 in the playoffs, 54–28 overall.",
    links: [
      { label: "Published picks", href: "/issues/2026/week-15" },
      { label: "Semifinal results", href: "/issues/2026/week-16" },
    ],
  },
  {
    id: "alex-audric-estime-faab-2026",
    owner: "Alex Amadeo",
    placeholder: false,
    isQuote: false,
    date: "December 30, 2026",
    updateLabel: "Latest update",
    updateDate: "December 30, 2026",
    quote: "Alex spent $15 of his last $21 on Audric Estime.",
    context: "Alex dropped Joe Milton at 2:05:04 a.m. Central on December 30. Sleeper filed the waiver under Week 16. Alex had already beaten Kyle by 3.59.",
    outcome: "He’s got $6 left and one game to play. Estime’s first chance to count for Alex on this claim comes against me.",
    status: "Open — $15 spent, championship pending.",
    links: [
      { label: "The Week 16 edition", href: "/issues/2026/week-16" },
      { label: "Wednesday claims", href: "https://api.sleeper.app/v1/league/1386354593331437568/transactions/16" },
    ],
  },
  {
    id: "speers-brevyn-spann-ford-faab-2026",
    owner: "Dalton Speers",
    placeholder: false,
    isQuote: false,
    date: "December 30, 2026",
    updateLabel: "Latest update",
    updateDate: "December 30, 2026",
    quote: "I spent $20 on Brevyn Spann-Ford and dropped Tommy Tremble.",
    context: "The claim cleared at 2:05:04 a.m. Central on December 30, after the semifinal. I went from $38 to $18. Tremble cost me nothing, got me 15.50 against Jacob and took two hundredths back against Deco.",
    outcome: "That’s 15.48 for the free tight end. The guy I paid twenty bucks for has one game to catch him.",
    status: "Open — $20 spent, championship pending.",
    links: [
      { label: "The Week 16 edition", href: "/issues/2026/week-16" },
      { label: "Wednesday claims", href: "https://api.sleeper.app/v1/league/1386354593331437568/transactions/16" },
    ],
  },
];
