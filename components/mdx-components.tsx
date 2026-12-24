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

export const issueSections = [
  { id: "chat", label: "From the Chat", heading: "From the Chat" },
  { id: "wrapped", label: "Sleeper Wrapped", heading: "Sleeper Wrapped" },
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
      heading && typeof children === "string" && children.toLowerCase().startsWith(heading.toLowerCase())
    );
    return <h2 id={section?.id} {...props}>{children}</h2>;
  },
  h3({ children, ...props }) {
    const wrapped = typeof children === "string" && children.startsWith("Sleeper Wrapped");
    return <h3 id={wrapped ? "wrapped" : undefined} {...props}>{children}</h3>;
  },
  PullQuote,
  StatGrid,
  Stat,
  Figure,
  table: Table,
};
