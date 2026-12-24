import type { Issue } from "./types";

export type PlayoffSnapshot = {
  id: string;
  season: number;
  week: string;
  date: string;
  revision?: string;
  byline?: string;
  issueTitle: string;
  issueHref: string;
  heading: string;
  content: string;
};

// Keep the published column intact, including its odds bounds, cutoff,
// clinch qualifications and sources. There is no second forecast dataset.
export function extractPlayoffSection(content: string) {
  const lines = content.split(/\r?\n/);
  let start = -1;
  let heading = "";
  let fence: { character: string; length: number } | undefined;

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (marker) {
      if (!fence) {
        fence = { character: marker[1][0], length: marker[1].length };
      } else if (
        marker[1][0] === fence.character &&
        marker[1].length >= fence.length &&
        !marker[2].trim()
      ) {
        fence = undefined;
      }
      continue;
    }
    if (fence) continue;

    if (start === -1) {
      const match = line.match(/^##[ \t]+(PLAYOFF POSTURE\b.*)$/i);
      if (match) {
        start = index + 1;
        heading = match[1].trim();
      }
    } else if (/^#{1,2}[ \t]+/.test(line)) {
      return { heading, content: lines.slice(start, index).join("\n").trim() };
    }
  }

  return start === -1
    ? undefined
    : { heading, content: lines.slice(start).join("\n").trim() };
}

export function getPlayoffSnapshots(issues: Issue[]): PlayoffSnapshot[] {
  return issues
    .filter((issue) => issue.frontmatter.published === true)
    .flatMap((issue) => {
      const section = extractPlayoffSection(issue.content);
      if (!section?.content) return [];
      return [{
        id: `${issue.season}-${issue.slug}`,
        season: issue.season,
        week: issue.frontmatter.week,
        date: issue.frontmatter.date,
        revision: issue.frontmatter.revision,
        byline: issue.frontmatter.byline,
        issueTitle: issue.frontmatter.title,
        issueHref: `/issues/${issue.season}/${issue.slug}`,
        ...section,
      }];
    })
    .sort((a, b) =>
      b.date.localeCompare(a.date) || b.id.localeCompare(a.id, "en", { numeric: true }),
    );
}
