import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { gameIds, meetingsFor, participants, teams, togglePick } from "../lib/championship-bracket.ts";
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
