import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  findBracket, gameIds, meetingsFor, participants, quarterfinals, results, teams, togglePick,
  week15, week15Winners, week16, week16Winners,
} from "../lib/championship-bracket.ts";
import { parseIssue } from "../lib/issue-frontmatter.ts";
import { getPlayoffSnapshots } from "../lib/playoff-race.ts";

test("Week 14 embeds one championship board and preserves the earlier forecast", () => {
  const snapshots = getPlayoffSnapshots([13, 14].map((week) => {
    const file = `content/issues/2026/week-${week}.mdx`;
    return parseIssue(fs.readFileSync(file, "utf8"), file);
  }));
  const [field, previous] = snapshots;
  assert.equal(field.id, "2026-week-14");
  assert.equal(field.content.split("<ChampionshipBracket />").length, 2);
  assert.equal(previous.id, "2026-week-13");
  assert.doesNotMatch(previous.content, /ChampionshipBracket/);
  assert.doesNotMatch(field.content, /Final Power Rankings|The 2027 Rookie Draft/);
  for (const [seed, team] of Object.entries(teams)) {
    assert.ok(field.content.includes(`| ${seed} | ${team.name} | ${team.record} |`));
  }
});

test("Week 15 advances the bracket without changing past snapshots", () => {
  const snapshots = getPlayoffSnapshots([9, 10, 11, 12, 13, 14, 15].map(week => {
    const file = `content/issues/2026/week-${week}.mdx`;
    return parseIssue(fs.readFileSync(file, "utf8"), file);
  }));
  assert.equal(snapshots.length, 7);
  const [semis, field, ...forecasts] = snapshots;
  assert.equal(semis.id, week15);
  const board = findBracket(semis.content);
  assert.equal(board.edition, week15);
  assert.doesNotMatch(semis.content.replace(board.tag, ""), /ChampionshipBracket|The Wire|LOOKING AHEAD/);
  assert.equal(findBracket(field.content).tag, "<ChampionshipBracket />");
  assert.ok(forecasts.every(item => !findBracket(item.content)));
  for (const [id, result] of Object.entries(quarterfinals)) {
    const seeds = participants(id, {});
    const winner = result.scores[0] > result.scores[1] ? 0 : 1;
    assert.equal(seeds[winner], week15Winners[id]);
    for (const [i, seed] of seeds.entries()) {
      assert.ok(semis.content.includes(`${seed} ${teams[seed].name} ${result.scores[i].toFixed(2)}`));
      assert.deepEqual(togglePick(week15Winners, id, seed, week15Winners), week15Winners);
    }
  }
});

test("all eight Week 15 paths start from the same two results and clear invalid champions", () => {
  assert.deepEqual(participants("s1", week15Winners), [1, 4]);
  assert.deepEqual(participants("s2", week15Winners), [2, 6]);
  const choose = (state, id, team) => togglePick(state, id, team, week15Winners);
  const paths = ["s1", "s2", "final"].reduce((states, id) =>
    states.flatMap(state => participants(id, state).map(seed => choose(state, id, seed))), [week15Winners]);
  assert.equal(new Set(paths.map(p => JSON.stringify(p))).size, 8);
  for (const p of paths) {
    assert.deepEqual([p.q1, p.q2], [4, 6]);
    assert.ok([p.s1, p.s2].includes(p.final));
    assert.equal(choose(p, "s1", p.s1).final, undefined);
    const flip = choose(p, "s2", p.s2 === 2 ? 6 : 2);
    assert.equal(flip.final, p.final === p.s2 ? undefined : p.final);
    assert.deepEqual(choose(choose(p, "s1", p.s1), "s2", p.s2), week15Winners);
  }
});

test("Week 16 locks all four results and leaves only the title up to readers", () => {
  const [title, semis, field] = getPlayoffSnapshots([14, 15, 16].map(week => {
    const file = `content/issues/2026/week-${week}.mdx`;
    return parseIssue(fs.readFileSync(file, "utf8"), file);
  }));
  assert.equal(title.id, week16);
  const board = findBracket(title.content);
  assert.equal(board.edition, week16);
  assert.doesNotMatch(title.content.replace(board.tag, ""), /ChampionshipBracket|The Wire|LOOKING AHEAD/);
  assert.equal(findBracket(semis.content).edition, week15);
  assert.equal(findBracket(field.content).edition, undefined);
  const locked = week16Winners;
  assert.deepEqual(locked, { q1: 4, q2: 6, s1: 4, s2: 2 });
  assert.deepEqual(participants("final", locked), [4, 2]);
  assert.deepEqual(meetingsFor(4, 2), [[10, 153.48, 125.19]]);
  for (const [game, { scores }] of Object.entries(results)) {
    const seeds = participants(game, locked);
    const win = scores[0] > scores[1] ? 0 : 1;
    assert.equal(seeds[win], locked[game]);
    if (game in quarterfinals) {
      assert.deepEqual(scores, quarterfinals[game].scores);
    } else {
      assert.ok(title.content.includes(`${scores[win].toFixed(2)}–${scores[1 - win].toFixed(2)}`));
    }
    for (const seed of seeds) assert.equal(togglePick(locked, game, seed, locked), locked);
  }
  const pick = (state, seed) => togglePick(state, "final", seed, locked);
  assert.equal(pick(locked, 1), locked);
  for (const [seed, other] of [[2, 4], [4, 2]]) {
    const picked = pick(locked, seed);
    assert.deepEqual(picked, { ...locked, final: seed });
    assert.deepEqual(pick(picked, seed), locked);
    assert.equal(pick(picked, other).final, other);
  }
});

test("all 32 brackets preserve fixed semifinal paths, even with both upsets", () => {
  assert.deepEqual(participants("q1", {}), [4, 5]);
  assert.deepEqual(participants("q2", {}), [3, 6]);
  let brackets = [{}];
  for (const game of gameIds) {
    brackets = brackets.flatMap((picks) => participants(game, picks).map((seed) => {
      assert.ok(seed);
      return togglePick(picks, game, seed);
    }));
  }
  assert.equal(new Set(brackets.map((p) => JSON.stringify(p))).size, 32);
  assert.deepEqual(new Set(brackets.map((p) => p.final)), new Set([1, 2, 3, 4, 5, 6]));
  for (const p of brackets) {
    assert.ok([1, p.q1].includes(p.s1));
    assert.ok([2, p.q2].includes(p.s2));
    assert.ok([p.s1, p.s2].includes(p.final));
  }
});

test("changing an earlier pick clears only invalid winners and blocks impossible picks", () => {
  const picks = Object.freeze({ q1: 5, q2: 6, s1: 5, s2: 2, final: 5 });
  assert.deepEqual(togglePick(picks, "q1", 4), { q1: 4, q2: 6, s2: 2 });
  assert.deepEqual(togglePick(picks, "q1", 5), { q2: 6, s2: 2 });
  assert.deepEqual(togglePick(picks, "q2", 3), { ...picks, q2: 3 });
  assert.deepEqual(togglePick(picks, "final", 5), { q1: 5, q2: 6, s1: 5, s2: 2 });
  assert.deepEqual(togglePick({}, "s1", 1), {});
  assert.deepEqual(togglePick(picks, "s2", 4), picks);
  assert.deepEqual(togglePick(picks, "final", 7), picks);
});

test("every possible matchup has season history in seed order, including rematches", () => {
  for (let a = 1; a <= 6; a++) {
    for (let b = a + 1; b <= 6; b++) {
      assert.ok(meetingsFor(a, b).length > 0);
      assert.deepEqual(meetingsFor(a, b), meetingsFor(b, a));
    }
  }
  assert.deepEqual(meetingsFor(5, 4), [[7, 107.36, 99.85]]);
  assert.deepEqual(meetingsFor(3, 6), [[3, 139.48, 140.49], [14, 136.50, 115.72]]);
});
