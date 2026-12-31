// The final Week 14 field is an archive snapshot. Keys are playoff seeds,
// independent of Sleeper roster IDs and the editorial power rankings.
export const teams = {
  1: { name: "Deco", record: "11–3" },
  2: { name: "Alex", record: "10–4" },
  3: { name: "Joel", record: "10–4" },
  4: { name: "Speers", record: "9–5" },
  5: { name: "Jacob", record: "8–6" },
  6: { name: "Kyle", record: "8–6" },
} as const;

export type Seed = keyof typeof teams;
export const gameIds = ["q1", "q2", "s1", "s2", "final"] as const;
export type GameId = (typeof gameIds)[number];
export type Picks = Partial<Record<GameId, Seed>>;

// One snapshot per published bracket. The original, unversioned tag is
// Week 14, when every game was still open.
export const week15 = "2026-week-15";
export const week16 = "2026-week-16";
export const quarterfinals = {
  q1: { winner: 4, scores: [147.99, 121.78] },
  q2: { winner: 6, scores: [126.20, 143.77] },
} as const;

export const results = {
  ...quarterfinals,
  s1: { winner: 4, scores: [105.97, 111.04] },
  s2: { winner: 2, scores: [141.96, 138.37] },
} as const;

export const week15Winners: Readonly<Picks> = {
  q1: quarterfinals.q1.winner,
  q2: quarterfinals.q2.winner,
};

export const week16Winners: Readonly<Picks> = {
  ...week15Winners,
  s1: results.s1.winner,
  s2: results.s2.winner,
};

export function findBracket(content: string) {
  for (const edition of [week16, week15]) {
    const tag = `<ChampionshipBracket edition="${edition}" />`;
    if (content.includes(tag)) return { tag, edition };
  }
  const original = "<ChampionshipBracket />";
  if (content.includes(original)) return { tag: original, edition: undefined };
}

type Game = {
  label: string;
  slots: readonly [Seed | GameId, Seed | GameId];
  placeholder: string;
  note?: string;
};

// Sleeper league 1386354593331437568, winners_bracket games 1, 2, 3, 4 and 6.
export const games: Record<GameId, Game> = {
  q1: { label: "Quarterfinal 1", slots: [4, 5], placeholder: "Speers or Jacob" },
  q2: { label: "Quarterfinal 2", slots: [3, 6], placeholder: "Joel or Kyle" },
  s1: {
    label: "Semifinal 1",
    slots: [1, "q1"],
    placeholder: "Semifinal 1 winner",
    note: "Deco gets a rematch with one of the last two champions who beat him in the final.",
  },
  s2: {
    label: "Semifinal 2",
    slots: [2, "q2"],
    placeholder: "Semifinal 2 winner",
    note: "Alex beat Joel to the second bye by 16.34 season points.",
  },
  final: {
    label: "Title game",
    slots: ["s1", "s2"],
    placeholder: "Champion",
    note: "The two semifinal winners play for the 2026 title.",
  },
};

export function participants(id: GameId, picks: Picks): [Seed | undefined, Seed | undefined] {
  const resolve = (slot: GameId | Seed) => typeof slot === "number" ? slot : picks[slot];
  const [a, b] = games[id].slots;
  return [resolve(a), resolve(b)];
}

export function togglePick(picks: Picks, id: GameId, seed: Seed, locked: Readonly<Picks> = {}): Picks {
  if (locked[id]) return picks;
  const [a, b] = participants(id, picks);
  if (!a || !b || (seed !== a && seed !== b)) return picks;
  const next = { ...picks };
  if (next[id] === seed) delete next[id];
  else next[id] = seed;

  // Resolve in round order so a new choice can invalidate later picks
  // while preserving every still-possible winner on either side.
  for (const game of gameIds) {
    const [left, right] = participants(game, next);
    if (!left || !right || (next[game] !== left && next[game] !== right)) {
      delete next[game];
    }
  }
  return next;
}

// 2026 Sleeper matchups, Weeks 1–14. Each pair is indexed by ascending
// numerical seed. A row contains the week and each team's actual score.
type Meeting = readonly [week: number, first: number, second: number];
const meetings: Record<number, readonly Meeting[]> = {
  12: [[8, 118.00, 192.80]],
  13: [[10, 125.84, 117.44]],
  14: [[11, 119.10, 111.89]],
  15: [[5, 129.57, 136.80]],
  16: [[2, 147.60, 117.30], [13, 148.53, 82.86]],
  23: [[9, 153.56, 160.40]],
  24: [[10, 153.48, 125.19]],
  25: [[4, 140.91, 131.38]],
  26: [[1, 137.31, 118.68], [12, 131.28, 139.77]],
  34: [[1, 163.02, 120.15], [12, 112.32, 127.90]],
  35: [[6, 145.43, 119.06]],
  36: [[3, 139.48, 140.49], [14, 136.50, 115.72]],
  45: [[7, 107.36, 99.85]],
  46: [[4, 103.00, 124.05]],
  56: [[9, 125.92, 115.73]],
};

export function meetingsFor(a: Seed, b: Seed): readonly Meeting[] {
  return meetings[10 * Math.min(a, b) + Math.max(a, b)] ?? [];
}
