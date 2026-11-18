import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { extractPlayoffSection, getPlayoffSnapshots } from "../lib/playoff-race.ts";
import { parseIssue } from "../lib/issue-frontmatter.ts";

const publishedPath = path.join("content", "issues", "2026", "week-9.mdx");
const published = parseIssue(fs.readFileSync(publishedPath, "utf8"), publishedPath);

test("published forecast retains every row, qualified odds, schedule, source and cutoff", () => {
  const [snapshot] = getPlayoffSnapshots([published]);
  assert.equal(snapshot.issueHref, "/issues/2026/week-9");
  assert.equal(snapshot.date, "2026-11-12");
  assert.equal(snapshot.content.split("\n").filter((line) => /^\|/.test(line)).length, 14);
  assert.match(snapshot.content, /Alex \(8–1\).*Over 99\.9%/);
  assert.match(snapshot.content, /Sam \(1–8\).*Under 0\.1%/);
  assert.match(snapshot.content, /Clinched: nobody\. Eliminated: nobody/);
  assert.match(snapshot.content, /November 11 at 9:03 a\.m\. Central/);
  assert.match(snapshot.content, /https:\/\/support\.sleeper\.com/);
  assert.doesNotMatch(snapshot.content, /Week 9 Power Rankings/);
});

test("unpublished editions cannot enter the race or its history", () => {
  const draft = { ...published, slug: "private-draft", frontmatter: { ...published.frontmatter, date: "2026-12-01", published: false } };
  const notBoolean = { ...draft, frontmatter: { ...draft.frontmatter, published: "true" } };
  assert.deepEqual(getPlayoffSnapshots([draft, notBoolean, published]).map((item) => item.id), ["2026-week-9"]);
});

test("subtitles, nested headings and Markdown tables are preserved without adjacent sections", () => {
  const body = "A forecast.\n\n### Scenarios\n\n| Owner | Chance | Change |\n|---|---|---|\n| Example | **100% — clinched** | Now clinched |";
  const result = extractPlayoffSection(`## Standings\nEarlier.\n\n## PLAYOFF POSTURE — The race\n\n${body}\n\n## Rankings\nLater.`);
  assert.equal(result.heading, "PLAYOFF POSTURE — The race");
  assert.equal(result.content, body);
  assert.equal(extractPlayoffSection("No forecast yet."), undefined);
  assert.equal(extractPlayoffSection("## PLAYOFF POSTURE\r\nLast section.").content, "Last section.");
});

test("headings inside code fences cannot create or truncate a forecast", () => {
  const source = "```md\n## PLAYOFF POSTURE\nExample only.\n```\n## PLAYOFF POSTURE\nReal.\n~~~md\n## Not a boundary\n~~~\n### Nested\nKeep.\n# Appendix\nStop.";
  const section = extractPlayoffSection(source);
  assert.match(section.content, /^Real\./);
  assert.match(section.content, /## Not a boundary/);
  assert.match(section.content, /### Nested\nKeep\./);
  assert.doesNotMatch(section.content, /Appendix|Example only|Stop\./);
});

test("history is newest first and issues without a forecast are omitted", () => {
  const older = { ...published, season: 2025, frontmatter: { ...published.frontmatter, date: "2025-11-12" } };
  const noForecast = { ...published, slug: "week-1", content: "## The Damage\nScores." };
  assert.deepEqual(getPlayoffSnapshots([older, noForecast, published]).map((snapshot) => snapshot.id), ["2026-week-9", "2025-week-9"]);
});

test("same-day releases select the later numbered week", () => {
  const laterWeek = { ...published, slug: "week-10", frontmatter: { ...published.frontmatter, week: "Week 10" } };
  assert.deepEqual(getPlayoffSnapshots([published, laterWeek]).map((snapshot) => snapshot.id), ["2026-week-10", "2026-week-9"]);
});
