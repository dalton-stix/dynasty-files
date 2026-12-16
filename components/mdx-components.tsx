import type { MDXComponents } from "mdx/types";
import type { TableHTMLAttributes } from "react";
import ChampionshipBracket from "./ChampionshipBracket";
import PullQuote from "./mdx/PullQuote";
import { StatGrid, Stat } from "./mdx/StatGrid";
import Figure from "./mdx/Figure";

// Wrap raw markdown tables in a scroll container so wide scoreboards and
// standings tables never force the page to overflow horizontally on mobile.
function Table(props: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  );
}

export const bracketTag = "<ChampionshipBracket />";

export const issueSections = [
  { id: "recaps", label: "Recaps", heading: "The Damage" },
  { id: "standings", label: "Standings", heading: "Final Regular-Season Standings" },
  { id: "race", label: "Playoff preview", heading: "PLAYOFF POSTURE" },
  { id: "bracket", label: "Play the bracket", heading: null },
  { id: "power", label: "Power rankings", heading: "Final Power Rankings" },
  { id: "draft", label: "Draft order", heading: "The 2027 Rookie Draft" },
  { id: "ahead", label: "Looking Ahead", heading: "Looking Ahead" },
];

export const mdxComponents: MDXComponents = {
  ChampionshipBracket,
  h2({ children, ...props }) {
    const section = issueSections.find(({ heading }) =>
      heading && typeof children === "string" && children.startsWith(heading)
    );
    return <h2 id={section?.id} {...props}>{children}</h2>;
  },
  PullQuote,
  StatGrid,
  Stat,
  Figure,
  table: Table,
};
