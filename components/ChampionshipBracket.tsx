"use client";

import { useEffect, useRef, useState } from "react";
import {
  gameIds, games, meetingsFor, participants, results, teams, togglePick,
  week15, week15Winners, week16, week16Winners,
  type GameId, type Picks, type Seed,
} from "@/lib/championship-bracket";
import styles from "./ChampionshipBracket.module.css";

const rounds = [
  { title: "Quarterfinals", week: 15, ids: ["q1", "q2"] },
  { title: "Semifinals", week: 16, ids: ["s1", "s2"] },
  { title: "Championship", week: 17, ids: ["final"] },
] as const;

// Derive the four connectors from the same route definitions as the picks.
const routes = gameIds.flatMap((to) =>
  games[to].slots.flatMap((from, position) =>
    typeof from === "string" ? [{ from, to, position }] : []
  )
);

function Trophy({ selected }: { selected: boolean }) {
  return (
    <div className={styles.trophy} aria-hidden="true">
      <svg className={selected ? styles.pop : undefined} viewBox="0 0 96 96" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M25 14H8c0 22 8 29 26 32M71 14h17c0 22-8 29-26 32M47 57v14m4-14v14M38 73h20l3 6H35zM31 79h34v8H31z" />
        <path fill="#382d1c" d="M24 9h48c0 19-2 44-24 50C26 53 24 28 24 9Z" />
        <path d="M30 16c0 10 2 17 4 22M19 9h58M29 87h38" />
        <path fill="currentColor" stroke="none" d="m48 19 3 8 9 .4-7 5.5 2.4 8.2-7.4-5-7.4 5 2.4-8.2-7-5.5 9-.4Z" />
      </svg>
    </div>
  );
}

function Meetings({ a, b }: { a: Seed; b: Seed }) {
  const [first, second] = a < b ? [a, b] : [b, a];
  return (
    <div>
      {meetingsFor(first, second).map(([week, x, y]) => (
        <div key={week}>
          W{week} · {teams[x > y ? first : second].name} won{" "}
          {Math.max(x, y).toFixed(2)}–{Math.min(x, y).toFixed(2)}
        </div>
      ))}
    </div>
  );
}

interface GameProps {
  id: GameId;
  picks: Picks;
  onPick: (id: GameId, seed: Seed) => void;
}

function CompletedGame({ id, locked }: { id: keyof typeof results; locked: Readonly<Picks> }) {
  const { winner, scores } = results[id];
  const margin = Math.abs(scores[0] - scores[1]).toFixed(2);
  const seeds = participants(id, locked);
  const bye = id === "q1" || id === "s1" ? teams[1] : teams[2];
  return (
    <div className={styles.game} data-game={id} role="group" aria-label={games[id].label}>
      <div className={styles.gameTitle}>{games[id].label}<span>Final</span></div>
      <div className={styles.rows} data-rows="">
        {seeds.map((seed, i) => seed && (
          <div key={seed} data-pos={i} className={styles.team} data-winner={seed === winner}>
            <span className={styles.seed}>{seed}</span>
            <span className={styles.name}>{teams[seed].name}</span>
            <span className={styles.score}>{scores[i].toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className={styles.note}>
        <div>
          {teams[winner].name} by {margin}
          {id === "q1" || id === "q2"
            ? ` · ${locked.s1 ? "Met" : "Advances to face"} ${bye.name}`
            : <div>First-round bye · {bye.name}</div>}
        </div>
      </div>
    </div>
  );
}

function Game({ id, picks, onPick }: GameProps) {
  const game = games[id];
  const [a, b] = participants(id, picks);
  const ready = !!a && !!b;
  return (
    <div className={styles.game} data-game={id} role="group" aria-label={game.label}>
      <div className={styles.gameTitle}>
        {game.label}
        <span>{picks[id] ? "Picked" : ready ? "Pick one" : "Waiting"}</span>
      </div>
      <div className={styles.rows} data-rows="">
        {[a, b].map((seed, i) => {
          const slot = game.slots[i];
          if (!seed) {
            return (
              <div key={slot} data-pos={i} className={styles.unknown}>
                <span className={styles.seed} aria-hidden="true">?</span>
                <span>{typeof slot === "string" && games[slot].placeholder}</span>
              </div>
            );
          }
          const { name, record } = teams[seed];
          const selected = picks[id] === seed;
          const bye = typeof slot === "number" && seed <= 2;
          return (
            <button type="button" key={seed} data-pos={i} data-seed={seed}
              className={styles.team} disabled={!ready} aria-pressed={selected}
              aria-label={`${game.label} · Pick ${name}, seed ${seed}, ${record}${bye ? ", first-round bye" : ""}`}
              onClick={() => onPick(id, seed)}>
              <span className={styles.seed}>{seed}</span>
              <span className={styles.name}>{name}</span>
              <span className={styles.wl}>{record}{bye && <span className={styles.tag}> · Bye</span>}</span>
              <svg className={styles.sign} viewBox="0 0 20 20" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d={selected ? "M3 10l5 5 9-10" : "M7 4l6 6-6 6"} />
              </svg>
            </button>
          );
        })}
      </div>
      <div className={styles.note}>{a && b ? <Meetings a={a} b={b} /> : game.note}</div>
    </div>
  );
}

// Anchor paths to the rendered rows so font loading, wrapping, zoom and
// the change from three columns to stacked rounds keep the links aligned.
function connect(board: HTMLDivElement) {
  const base = board.getBoundingClientRect();
  const stacked = getComputedStyle(board).getPropertyValue("--stacked").trim() === "1";
  for (const { from, to, position } of routes) {
    const source = board.querySelector(`[data-game="${from}"]`);
    const target = board.querySelector(`[data-game="${to}"]`);
    const path = board.querySelector(`[data-route="${from}"]`);
    if (!source || !target || !path) continue;
    if (stacked) {
      const start = source.getBoundingClientRect();
      const end = target.getBoundingClientRect();
      const x1 = start.left + start.width / 2 - base.left;
      const offset = to === "final" ? (position === 0 ? 0.18 : 0.82) : 0.5;
      const x2 = end.left + end.width * offset - base.left;
      const y = start.bottom - base.top;
      path.setAttribute("d", `M${x1} ${y}V${y + 15}H${x2}V${end.top - base.top}`);
    } else {
      const row = source.querySelector('[aria-pressed="true"], [data-winner="true"]') ?? source.querySelector("[data-rows]");
      const destination = target.querySelector(`[data-pos="${position}"]`);
      if (!row || !destination) continue;
      const start = row.getBoundingClientRect();
      const end = destination.getBoundingClientRect();
      const x = start.right - base.left;
      const y = start.top + start.height / 2 - base.top;
      const mid = (start.right + end.left) / 2 - base.left;
      path.setAttribute("d", `M${x} ${y}H${mid}V${end.top + end.height / 2 - base.top}H${end.left - base.left}`);
    }
  }
}

export default function ChampionshipBracket({ edition }: { edition?: string }) {
  const semis = edition === week15;
  const titleGame = edition === week16;
  const locked: Readonly<Picks> = titleGame ? week16Winners : semis ? week15Winners : {};
  const openGames = gameIds.filter(id => !locked[id]);
  const pickLabel = openGames.length === 1 ? "pick" : "picks";
  const [picks, setPicks] = useState<Picks>(locked);
  const [announcement, setAnnouncement] = useState("");
  const boardRef = useRef<HTMLDivElement>(null);
  const count = openGames.filter(id => picks[id]).length;
  const champion = picks.final && teams[picks.final].name;

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    connect(board);
    const observer = new ResizeObserver(() => connect(board));
    observer.observe(board);
    board.querySelectorAll("[data-game]").forEach((game) => observer.observe(game));
    return () => observer.disconnect();
  }, [picks]);

  function choose(id: GameId, seed: Seed) {
    const next = togglePick(picks, id, seed, locked);
    setPicks(next);
    const cleared = gameIds.some((g) => g !== id && picks[g] && !next[g]);
    setAnnouncement(
      `${games[id].label} · ${teams[seed].name} ${next[id] ? "selected" : "removed"}. ` +
      `${openGames.filter(g => next[g]).length} of ${openGames.length} ${pickLabel}.` + (cleared ? " Affected picks cleared." : "")
    );
  }

  function reset() {
    setPicks(locked);
    setAnnouncement("All picks cleared.");
    boardRef.current?.querySelector("button")?.focus({ preventScroll: true });
  }

  return (
    <section id="bracket" className={styles.shell} aria-label="2026 championship bracket">
      <div className={styles.heading}>
        <h3>{titleGame ? <>Two left. <i>One trophy.</i></>
          : semis ? <>Four left. <i>Three games.</i></> : <>Six teams. <i>One title.</i></>}</h3>
        <p>{titleGame ? "I picked Kyle and Deco. You’ll notice a problem."
          : semis ? "Deco and Alex got a week off. Kyle and I got a second week."
          : "Deco and Alex have the weekend off. The rest of us have a problem."}</p>
      </div>
      <div className={styles.tools}>
        <div>{titleGame
          ? <><strong>Week 16 is final.</strong> Pick your champion. Your pick stays on this page.</>
          : semis
          ? <><strong>Week 15 is final.</strong> Pick the two semifinal winners and your champion. Picks stay on this page.</>
          : <><strong>Pick the winners.</strong> Try a path to the title. Your picks stay on this page.</>}</div>
        <div className={styles.choice}>
          <span className={styles.meter} aria-hidden="true">
            {openGames.map((id, i) => <i key={id} className={i < count ? styles.on : undefined} />)}
          </span>
          <span className={styles.count}>{count} of {openGames.length} {pickLabel}</span>
          <button className={styles.reset} type="button" disabled={!count} onClick={reset}>
            <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round"
              strokeLinecap="round" strokeWidth="2" aria-hidden="true">
              <path d="M3 4v6h6M3.4 10a9 9 0 1 1 2.2 8" />
            </svg>
            Reset {pickLabel}
          </button>
        </div>
      </div>
      <noscript>Enable JavaScript to make picks and see each potential matchup’s season history.</noscript>
      <div className={styles.board} ref={boardRef}>
        <svg className={styles.paths} aria-hidden="true">
          {routes.map(({ from }) => (
            <path key={from + (picks[from] ?? 0)} data-route={from} pathLength={1}
              className={picks[from] ? styles.lit : undefined} />
          ))}
        </svg>
        {rounds.map(({ title, week, ids }) => (
          <div className={styles.round} key={week}>
            <div className={styles.roundHead}>
              <h4>{title}</h4><span>Week {week}</span>
            </div>
            {week === 17 ? (
              <div className={styles.finish}>
                <Trophy selected={!!champion} />
                <Game id="final" picks={picks} onPick={choose} />
                <div className={styles.winner}>
                  <output className={champion ? styles.done : undefined}>{champion ?? (titleGame ? "Title undecided" : "Your champion awaits")}</output>
                  <span>{champion ? "Your pick for the 2026 title" : titleGame ? "Pick your winner above." : picks.s1 && picks.s2
                    ? "Make your last pick." : "Pick both finalists to unlock the title game."}</span>
                </div>
              </div>
            ) : (
              <div className={styles.games}>
                {ids.map((id) => locked[id]
                  ? <CompletedGame key={id} id={id} locked={locked} />
                  : <Game key={id} id={id} picks={picks} onPick={choose} />)}
              </div>
            )}
          </div>
        ))}
      </div>
      <span className="sr-only" role="status" aria-atomic="true">{announcement}</span>
      <div className={styles.foot}>
        <span>{titleGame ? "Seeds and records through Week 14 · Results through Week 16"
          : semis ? "Seeds and records through Week 14 · Results through Week 15"
          : "Final seeds · Records through Week 14 · Dec 16, 2026"}</span>
        <span>{titleGame ? "December 30, 2026" : semis ? "December 24, 2026" : "Same league. New receipts."}</span>
      </div>
    </section>
  );
}
