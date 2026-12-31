import Link from "next/link";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Container from "@/components/Container";
import ChampionshipBracket from "@/components/ChampionshipBracket";
import { mdxComponents } from "@/components/mdx-components";
import { findBracket, week15, week16 } from "@/lib/championship-bracket";
import { getAllIssues } from "@/lib/issues";
import { getPlayoffSnapshots } from "@/lib/playoff-race";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Playoff Race",
  description:
    "Pick the winners in the interactive championship bracket, read the matchup previews and revisit every playoff forecast from The Dynasty Files.",
};

export default async function PlayoffRacePage({
  searchParams,
}: {
  searchParams: Promise<{ edition?: string | string[] }>;
}) {
  const { edition } = await searchParams;
  const snapshots = getPlayoffSnapshots(getAllIssues());
  const selected = snapshots.find((snapshot) => snapshot.id === edition) ?? snapshots[0];
  const bracket = selected && findBracket(selected.content);
  const hasBracket = !!bracket;
  const singleSeason = snapshots.every((item) => item.season === selected?.season);

  return (
    <Container className={hasBracket ? "pt-8 pb-14" : "py-14"}>
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-[0.3em] text-brick uppercase">
          {hasBracket ? "The road to the title" : "The road to the postseason"}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
          Playoff Race
        </h1>
        {hasBracket ? (
          <p className="mt-3 text-sm text-ink-muted">
            {bracket.edition === week16
              ? "Four games in the books. One pick left. Who wins it all?"
              : bracket.edition === week15
              ? "Two results are in. Three picks are yours."
              : "Build your bracket and see how each matchup went in the regular season."}
          </p>
        ) : (
          <>
            <p className="mt-4 font-display text-xl text-ink-muted italic">
              The standings are only half the argument.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Odds, remaining opponents and the weekly argument over who gets in.
              Updated with each published edition of The Dynasty Files.
            </p>
          </>
        )}
      </div>

      {selected ? (
        <>
          <nav
            aria-label="Playoff Race edition"
            className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2 max-sm:max-w-xs"
          >
            {snapshots.map((snapshot) => (
              <Link
                key={snapshot.id}
                href={`/playoff-race?edition=${encodeURIComponent(snapshot.id)}`}
                aria-current={snapshot.id === selected.id ? "page" : undefined}
                className={`rounded-full border px-4 py-2 text-center text-xs whitespace-nowrap transition-colors ${
                  snapshot.id === selected.id
                    ? "border-gold bg-gold font-semibold text-paper"
                    : "border-paper-line text-ink-muted hover:border-gold-soft hover:text-gold"
                }`}
              >
                <span className={singleSeason ? "max-sm:sr-only" : undefined}>
                  {snapshot.season} &middot;{" "}
                </span>
                {snapshot.week}
              </Link>
            ))}
          </nav>

          {hasBracket ? (
            <div key={selected.id} className="mx-auto mt-6 max-w-2xl">
              <h2 className="sr-only">{selected.season} championship bracket</h2>
              <ChampionshipBracket edition={bracket.edition} />
            </div>
          ) : null}

          <div className="mx-auto mt-9 max-w-2xl border-y border-paper-line py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                {selected.season} &middot; {selected.week}
              </h2>
              <p className="text-xs text-ink-muted">
                {selected.revision ? "Edition of " : "Published "}
                <time dateTime={selected.date}>{formatDate(selected.date)}</time>
                {selected.revision && <> · {selected.revision}</>}
              </p>
            </div>
            <p className="mt-2 text-sm text-ink-muted">
              Playoff Posture{selected.byline ? ` by ${selected.byline}` : ""}
              {" · "}
              <Link className="text-gold underline underline-offset-4 hover:text-ink" href={selected.issueHref}>
                Read the full {selected.week} edition &rarr;
              </Link>
            </p>
            {!hasBracket && (
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                Each edition preserves the estimates, reporting cutoff and assumptions
                from the day it ran.
              </p>
            )}
          </div>

          {!hasBracket && (
            <p className="mx-auto mt-6 max-w-2xl text-xs text-ink-muted sm:hidden">
              Swipe sideways on the odds table to see the full schedule.
            </p>
          )}
          <article
            aria-label={`${selected.week} Playoff Posture`}
            className={`article-body mx-auto mt-9 max-w-2xl ${hasBracket ? "" : "[&_table]:min-w-[600px]"}`}
          >
            {selected.heading.toUpperCase() !== "PLAYOFF POSTURE" ? (
              <h2 className="!mt-0">{selected.heading.replace(/^PLAYOFF POSTURE\s*[—–:·-]?\s*/i, "")}</h2>
            ) : null}
            <MDXRemote
              source={bracket ? selected.content.replace(bracket.tag, "") : selected.content}
              components={mdxComponents}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </article>
          <div className="mx-auto mt-12 max-w-2xl border-t border-paper-line pt-6 text-sm">
            <Link href={selected.issueHref} className="text-gold hover:text-ink">
              More from this edition: {selected.issueTitle} &rarr;
            </Link>
          </div>
        </>
      ) : (
        <div className="mx-auto mt-12 max-w-2xl border border-dashed border-paper-line px-6 py-12 text-center">
          <p className="text-ink-muted">The first playoff forecast is still on the way.</p>
          <Link href="/" className="mt-3 inline-block text-sm text-gold hover:text-ink">
            Read the latest edition &rarr;
          </Link>
        </div>
      )}
    </Container>
  );
}
