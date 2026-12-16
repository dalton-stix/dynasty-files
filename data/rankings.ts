import type { RankingPeriod } from "@/lib/types";

// Each entry is one published ranking period. `rankings` is the ordered list
// of slots — rank is just position in the array (index + 1).
//
// `ownerSlug` is the permanent identity used to track a person across
// periods (movement is derived from it). `teamName` is a point-in-time
// snapshot of what that team was called when THIS period was published —
// it is never re-resolved from owners.ts, so renaming a team in owners.ts
// only affects current/future display and never rewrites how a past period
// reads. An optional `note` is a short editorial blurb explaining that
// team's move; leave it out where there's nothing to say.
//
// Movement is never stored here; it's always derived by comparing a period
// against the immediately previous one (see lib/rankings.ts) so the numbers
// can't drift out of sync with the actual rankings.
//
// To publish a new week, add a new entry with the next `order` value and
// snapshot each team's current name into `teamName` as of that week.
export const rankingPeriods: RankingPeriod[] = [
  {
    season: 2026,
    period: "preseason",
    label: "Preseason",
    date: "2026-08-31",
    order: 0,
    rankings: [
      { ownerSlug: "evan-decovich", teamName: "Drunken Monkeys" },
      { ownerSlug: "jacob-loughman", teamName: "The Dog" },
      { ownerSlug: "dalton-speers", teamName: "3rdDownConversionTherapy" },
      { ownerSlug: "alex-amadeo", teamName: "Domestic Abusers" },
      { ownerSlug: "kyle-lucas", teamName: "Kylelucas28" },
      { ownerSlug: "hutch-burns", teamName: "hburns" },
      { ownerSlug: "joel-wiggins", teamName: "Amon Ra Doggin" },
      { ownerSlug: "brandon-reeve", teamName: "brandonreeve" },
      { ownerSlug: "matt-choice", teamName: "'21" },
      { ownerSlug: "josh-paul", teamName: "#TrustTheProcess" },
      { ownerSlug: "jordan-vanroekel", teamName: "jordo41" },
      { ownerSlug: "sam-munson", teamName: "King Henry Hill" },
    ],
  },
  {
    season: 2026,
    period: "week-1",
    label: "Week 1",
    date: "2026-09-16",
    order: 1,
    rankings: [
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "The defending champion posted the best score, and the veteran-heavy plan immediately worked. He gets the top spot. Everyone else gets to look at Derrick Henry and Gibbs and hope for scheduling mercy.",
      },
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "This is Jacob moving past him, not Deco doing anything wrong. A 140.98-point opener with Chase at 2.70 is a fairly strong argument against panic.",
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "Yes, four spots. He beat me badly enough that leaving him near seventh would turn an opinion into evidence of a personal problem. Walker and Javonte gave the roster a hell of an opening statement.",
      },
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "A solid win, fourth in scoring, and enough production outside the lineup to suggest options. Alex remains exactly where he usually likes to be: good enough to matter while other people create the noise.",
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "Allen, Goedert and a comfortable win. I'm keeping the probability investigation open, but this week's evidence was disappointingly legitimate.",
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy",
        note: "The preseason's third-best team has been instructed to demonstrate that ranking in public. Watson was excellent. The rest of us have received the email.",
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "Jeanty's 32.54 keeps me interested. Waddle's 0.95 keeps me grounded. The playoff prediction survives one loss; it does not come with unlimited extensions.",
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "Sixth in scoring while playing Jacob is a better opener than the record suggests. Bijan and Olave produced, and Coker gave him something worth considering. The process has submitted evidence.",
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 '21",
        note: "Congratulations on the win. Tenth in weekly scoring doesn't persuade me to move him up from ninth here. I'm sure the roster will have several opportunities to appeal through trade before November.",
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "The young talent is still interesting. The 86.47 was not. I'm revising the present, not issuing a final verdict on the rookie class.",
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "Montgomery showed up, Pitts didn't, and a three-move alternate universe isn't a win. There is enough here to be annoying. Let's try converting that into a record.",
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "Still rebuilding. Still dangerous to somebody's season eventually. For now, please get McPherson some help.",
      },
    ],
  },
  {
    season: 2026,
    period: "week-2",
    label: "Week 2",
    date: "2026-09-23",
    order: 2,
    rankings: [
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "The defending champion leads total scoring and has finished first and second in the two weekly scoring lists. Joel is close. The trophy and the 344.19 keep Jacob here.",
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "Two straight weeks above 160. Walker has started well, the veteran receivers just went off, and ranking him below second now would require me to stop looking at the results. The portrait stays.",
      },
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "Still undefeated. Still loaded. I like the depth and the ceiling enough to keep him narrowly ahead of Alex, but Joel has earned his way past. Moving down after scoring 147.60 is annoying; so is competing with this top group.",
      },
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "Third in cumulative scoring, 2–0, and JSN just delivered 41.25. He is close enough to Deco that the order deserves another look next week. For now, the next useful evidence is a matchup with unbeaten Hutch.",
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "Allen has produced 89.08 in two starts. Hutch keeps winning comfortably, even with this week's scoring dropping to sixth. Alex will give us a better read on the supporting cast.",
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "Sixth in Week 1 scoring, fifth in Week 2, and now a win to show for it. Goff, Smith and Olave earned the promotion. Beating the editor expedited the paperwork.",
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "The record is ugly; the first two opponents are a combined 4–0. Kyle is seventh in season scoring, and the quarterback decision was correct. There is enough here to keep the playoff flag planted, though the flag is taking weather damage.",
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "Third in August. Sixth last week. Eighth today. At this rate, the rankings page will need a basement. I need a win more than another explanation of my roster's theoretical appeal.",
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "Taylor is doing his job. The team is ninth in cumulative scoring. The 1–1 record keeps the season perfectly workable, but the points aren't asking for a promotion.",
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "An 82.79 doesn't earn a celebration. This move reflects Brandon sliding below him, plus Jordan's better two-week production. There is very little champagne involved in tenth place at 0–2.",
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "Hampton supplied a bright spot. Two straight weeks below 90 supplied the ranking. The rebuild gets patience; the weekly column gets the actual score.",
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "The score improved by 26.07. The opponent improved by 29.92. That's a brutal way to make progress. A Week 3 win over me would supply considerably more satisfying material.",
      },
    ],
  },
  {
    season: 2026,
    period: "week-3",
    label: "Week 3",
    date: "2026-09-30",
    order: 3,
    rankings: [
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "Three wins, two weekly highs and 491.39 total points. Gibbs just supplied 40.50, and Jacob is 32–1 in all-play. The defending champion keeps making the evidence irritatingly easy to interpret.",
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "The week's third-best score lost by 1.01. That hurts the record, but 473.40 total points still rank second. Kyle interrupted the administration; he didn't make this roster stop being good.",
      },
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "Still 3–0, with 421.23 total points and enough receiving talent to survive uneven weeks. The $56 Ollie Gordon purchase adds a possible backfield option. The workload still has to justify the invoice.",
      },
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "Three wins, and JSN has supplied 75.11 over the last two weeks. Burrow and Purdy cover the quarterback position without Dart, but Hall and Puka's availability needs watching. Now comes unbeaten Jacob, who is considerably less accommodating than the standings page.",
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "The 140.49 was second in weekly scoring and enough to end Joel's unbeaten start. Kyle's first three opponents are a combined 8–1; he caused the one loss. Reed's season-ending injury hurts the depth, but Bowers and Cook give this team a real argument.",
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "Bijan delivered 38.62, but 120.68 wasn't enough against Jordan. Fifth in cumulative scoring still gives the 1–2 team a case. Fannin's unused 22.35 offers a lineup discussion, not a reason to dismantle the process.",
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "The record is still 2–1. The 83.01 and 340.91 season total make the supporting-cast question harder to dodge. When Allen scores 20.60 instead of nearly 48, somebody else has to answer the phone.",
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "A 133.82-point first win, with Garrett Wilson and Juwan Johnson doing real work. Baker's injury complicates the next assignment, but Geno Smith is already on the roster. Jordan has an actual replacement to go with the draft-pick portfolio.",
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "The first win arrived with the week's ninth-best score. Achane's season-ending injury now removes a major piece of the lineup. The record improved; the next few weeks got harder.",
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "The 0–3 remains ugly, but 118.89 was a 37.97-point improvement. London, Love and Skattebo gave the young roster something useful to show. One better week earns a step up, not a victory parade.",
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "Scores of 108.26, 93.88 and 78.49 have left Matt eleventh in total points at 280.63. The transactions remain lively. The starting lineup needs to participate in the activity.",
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "Darnold supplied 38.74 and the team still finished at 89.33. Getting the week's best starting-quarterback score should buy more relief than this. At 0–3, the rest of the lineup needs to turn a big individual day into a win.",
      },
    ],
  },
  {
    season: 2026,
    period: "week-4",
    label: "Week 4",
    date: "2026-10-07",
    order: 4,
    rankings: [
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "Four wins, 581.15 points and 159.92 in a week when Chase barely contributed. The bench produced enough raw points to frighten several starting lineups. Chase's concussion matters; the depth keeps Deco on top while we wait.",
      },
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "Alex beat the defending champion and moved to 4–0. Burrow, Puka, Higgins and LaPorta all cleared 20. The running backs remain the obvious soft spot, but the receiver and quarterback depth has been strong enough to cover it.",
      },
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "One 9.53-point loss does not erase a league-high 622.77 or a 38–6 all-play record. The reigning champion is still the most productive team through four weeks. He drops because two other excellent teams remain perfect.",
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "Second in points and back in the win column. Walker and Javonte combined for 63.48. Lamar's ankle creates a real downgrade for Week 5, but Lawrence gives Joel a usable replacement while the report develops.",
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "The weekly high moves JP to 2–2 and fifth in total scoring. Bijan, Kamara, Goff, Olave, Jameson and Brian Robinson all scored at least 15.70. That's a complete lineup, and Shipley now adds a possible short-term role behind Saquon's uncertainty.",
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "Two consecutive wins after the league's hardest opening pair. Bowers and the running backs keep the foundation useful, and the Moore injury was initially described as not long term. JP's 161.23 forces the one-place drop more than anything Kyle did wrong.",
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "The week's third-best score and a 78.25-point win demand a correction. McMillan's 42.70 was the engine, and Maye's 34.80 on the bench gives Matt a quarterback decision. One huge week does not solve every earlier score; it does make eleventh indefensible.",
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "Two straight losses, 457.81 total points and now a week-to-week Saquon. Allen, Hubbard and the running-back depth keep Hutch competitive. The ceiling becomes harder to reach if the first-round engine is absent.",
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "The Week 4 score ranked ninth, the record is 1–3 and the roster responded by purchasing unemployed Joe Mixon for $20 and cutting him hours later. Nabers remains a legitimate weekly advantage. The rest of the plan currently resembles a group project without assigned roles.",
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "Last in weekly scoring after a real Week 3 breakthrough. Coleman and Metcalf offered unused points, but the full lineup still lacked the firepower to approach Matt. The long-term draft capital is excellent. These rankings are about the team playing now.",
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "Four losses and the second-lowest Week 4 score. Stroud's bench points would have improved the total without changing the result. The young roster still has London, Hampton, Love and Skattebo, but it needs them to deliver together.",
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "Hockenson and Emanuel Wilson scored 50.83 outside the lineup while the starters stayed below 100. Sam remains last in total scoring and 0–4. The rebuild can be coherent and the weekly team can still be twelfth; both are allowed to be true.",
      },
    ],
  },
  {
    season: 2026,
    period: "week-5",
    label: "Week 5",
    date: "2026-10-14",
    order: 5,
    rankings: [
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "The last unbeaten team just scored 154.39. Alex is third in total scoring, fourth in all-play and has repeatedly covered the thin running-back room with elite production elsewhere. Five wins require the top spot."
      },
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "League-high 759.57 points, a 45–10 all-play record and a win over previously unbeaten Deco with zero from Mahomes. Jacob remains the strongest weekly scoring profile. Alex’s perfect record is the only reason this is second."
      },
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "The 7.23-point loss exposed lineup points but did not erase 710.72 or a 40–15 all-play mark. Stevenson now stands to benefit while Henderson is out, and Gordon finally produced in Deco’s starting lineup. The roster is still deep enough to remain in the top three."
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "Second in points and 42–13 in all-play. A 126.28 loss to a 161.32 opponent is not a collapse. Lawrence handled Lamar’s absence, but the ceiling still depends on how quickly the starting quarterback returns."
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "Consecutive scores of 159.39 and 158.97 have changed the evidence. Maye’s 49.02 drove Week 5, and the lineup has now delivered two complete wins. Matt has moved from early-season emergency to legitimate top-half threat."
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "Three straight wins after opening against Alex and Deco, starting with the win that ended Joel’s unbeaten run. Cook and Bowers keep the foundation strong. Deebo’s hamstring remains a concern, but Kyle has earned his place in the top six. Three wins in a row should buy more than another arrow pointing down."
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "Hutch scored 161.32 without Saquon and ended a two-game slide. Allen and Jaylen Warren supplied 71.30 by themselves. Saquon’s status remains important, but Week 5 proved this roster is not one injury away from silence. The rebound earns a one-place climb; Kyle’s three-game streak keeps him just ahead."
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "JP remains fifth in all-play and fifth in total scoring, which is much stronger than the 2–3 record. The 118.85 loss, Shipley injury and Kamara’s 1.84 lower the immediate outlook. This is a three-place correction, not a declaration that the process failed."
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "Scoring 202.53 usually causes a jump. Being 2–3 after declaring the season dead usually causes restraint. The roster showed the highest weekly ceiling in the league and now sits sixth in points. One spectacular Sunday earns belief; it does not rewrite four previous weeks."
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "Rodgers, Evans and Garrett Wilson gave Jordan a competitive top three, but the full lineup stayed 42.42 behind Alex. Montgomery’s groin adds another Week 6 question. The future picks remain excellent. The current team is 1–4."
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "The largest loss of the season was partly opponent-driven and partly another incomplete lineup. London remains productive, and Stroud offered bench points, but Brandon is 0–5 with the second-lowest total. Week 6 is the clearest opening yet."
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "The lowest weekly score, the lowest season total and now injuries to Henderson and Hockenson. The rebuild still has long-term pieces. The Week 6 roster has fewer healthy answers than it did before scoring 70.50."
      }
    ]
  },
  {
    season: 2026,
    period: "week-6",
    label: "Week 6",
    date: "2026-10-21",
    order: 6,
    rankings: [
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "Six wins, a two-game lead and another complete 137.45. The roster has met each assignment without needing every star to explode. Puka may see more opportunity without Adams, though the Rams’ losses also affect the offense and defense Alex owns. The top spot is uncomplicated."
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "The weekly high and a 26.37-point win over Jacob break a near tie: 0.20 separates their season totals, and their all-play records match. Adams’ absence makes this a narrow call; Lawrence’s bye also means Joel needs a quarterback contingency if Lamar stays out. Amon-Ra, Golden and the running backs preserve the broader case. Winning the direct comparison earns a narrow edge, not immunity from the next injury report."
      },
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "Still first in points and tied first in all-play. A 119.06 loss to the highest scorer is not a collapse. McCaffrey, Kittle and the deep running-back group keep Jacob close enough to reclaim second immediately. This is a small separation between two 4–2 contenders."
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "Four straight wins and the week’s third-highest score. Cook, Jeanty, Bowers and Stafford have built a repeatable foundation. The receiving injuries and Cook’s coming bye complicate Week 7, but four victories buy an actual promotion. The arrow finally matches the streak."
      },
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "Still fourth in points, still deep at receiver, now coming off 74.47 and two straight losses. Hurts’ indefinite absence, Monangai’s uncertain status and Henderson’s return all change the immediate outlook. This roster has answers, but the top-three assumption needs new evidence."
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "117.90 was respectable; losing McLaurin is the larger downgrade. Maye and Taylor remain a strong base, and Dell’s expected return plus Douglas’ arrival give Matt options without guaranteeing equal replacement production. The rebound survives one loss. The receiver room needs adjustment."
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "I am not demoting a team because 110.16 lost to 110.29. Hutch still has the slightly better all-play profile than mine. Saquon’s status matters, and the Buffalo bye removes Allen and Shakir for a week; Caleb Williams provides a quarterback alternative. A bad beat is not a roster collapse."
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "Two straight wins, 3–3 and sixth in points. The huge Week 5 ceiling has now been followed by an ordinary score that held up by almost nothing. Doubs’ IR move costs depth. I can move ahead of JP without claiming thirteen hundredths makes me better than Hutch."
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "Two straight losses and 84.27 lower the immediate case, even with a 34–32 all-play record that remains stronger than 2–4. Brown has returned; Warren’s availability and Philadelphia’s quarterback change still matter. The process needs more than 1.64 from its most extensively documented investment."
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "The second win counts. The 90.92 and tenth-ranked season total still describe the current scoring profile. Evans, Mayfield and Montgomery need monitoring. Five 2027 firsts remain an excellent future asset; none can start against Joel on Sunday."
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "The first win ends a miserable stretch. Stroud and Loveland showed useful production, but 99.21 remains below the league’s weekly average. McConkey’s concussion and the Chargers’ bye make the next assignment harder. The stairwell is progress. It is not the penthouse."
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "Henderson’s return is welcome, Tate supplied 17.50 and the young depth has future interest. The present remains 0–6, last in points and 7–59 in all-play. Sam needs several starters to improve together, not another isolated performance from the kicker."
      }
    ]
  },
  {
    season: 2026,
    period: "week-7",
    label: "Week 7",
    date: "2026-11-03",
    order: 7,
    rankings: [
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "October 28 assessment: 7–0, another 159.32 and second in season points. Burrow, JSN, Higgins and Puka give this lineup multiple ways to win. Hall needs monitoring, while Mason offers a conditional answer if Jones misses time in Minnesota. The unbeaten record has substantial production behind it."
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "October 28 assessment: The season scoring leader and best all-play record, with consecutive wins. Cousins proved the quarterback fallback existed; Lamar’s full practice is a positive new signal. Amon-Ra, Golden and Rice still require attention, and Tracy’s IR move costs depth. Second is supported, not guaranteed against every future injury report."
      },
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "October 28 assessment: 166.62 is a convincing response to two losses. Nix, Kyren, Gordon, Lamb and McBride supplied at least 19.80 each, with usable production outside the lineup too. Hurts’ absence still matters and Chase’s rest/ankle entry deserves tracking, but the remaining roster just demonstrated several answers. Alex is the immediate test."
      },
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "October 28 assessment: Two straight losses and 99.85 warrant a measured step down, not a demolition of the defending champion. Third in season points and 55–22 all-play still describe a strong team. McCaffrey’s hamstring, Pierce’s IR move and Gibbs/Kincaid uncertainty matter; the large Week 8 bye cluster is a separate temporary problem. Offering veterans for future value does not itself lower this ranking."
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "October 28 assessment: The four-game winning run ended, but it remains evidence. This is mainly Deco reclaiming space after a major rebound. Cook returns from his bye, and Jeanty plus the quarterback options keep the foundation intact. Bowers, Moore and Waddle make the upcoming receiving decisions less comfortable. One loss does not erase four wins."
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "October 28 assessment: Fifth-highest score, loss to the weekly leader. Maye, Taylor and Flowers keep producing, while Pollard and Corum provide owned alternatives if Jones cannot play. McLaurin’s absence remains real; a new IR announcement does not count as additional damage. The 3–4 record is less persuasive than the actual scoring matchup this week."
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "October 28 assessment: Three straight wins and 4–3 earn a modest move above Hutch. The latest 107.36 was still below the weekly median, and my all-play record is 36–41. I am improving without pretending the schedule has been an innocent bystander. The Week 8 byes thin the lineup; Gainwell’s hip absence makes the new depth conditional."
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "October 28 assessment: Three straight losses, but fifth in season points and 40–37 all-play. A 115.26 loss to Alex is a better performance than the record alone suggests. Brown, Smith and Warren need monitoring, and Kamara/Olave are on bye. This is a relative roster judgment above Hutch, not a prize for losing."
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "October 28 assessment: 96.40 followed last week’s cruel 110.16 defeat. Allen and Shakir return from their bye, so the outlook improves immediately; Saquon, Egbuka and Diggs remain uncertain. Kyle and JP retain stronger season scoring profiles, while my three wins support a small separation. There is still enough here to reverse these arrows quickly."
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "October 28 assessment: Two straight wins, 129.25 and a real win over a team on a four-game streak. Cooper and Loveland gave the receivers and tight ends substance beyond London. The season total now exceeds Jordan’s. Herbert offers a quarterback path while Stroud is off; McConkey’s participation helps, without establishing protocol clearance. This promotion has more than morale behind it."
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "October 28 assessment: The current matchup evidence says 55.40; the older 54.40 does not change the assessment. Brandon has passed him in season scoring. Meyers and Charbonnet are worth watching, while Noel’s IR hurts the future stash. Five 2027 firsts are excellent assets. They are not a substitute for current Sunday points."
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "October 28 assessment: The first win gets the celebration it deserves. The ranking still reflects last place in points, 1–6 and 10–67 all-play. Judkins and Wilson provided a useful foundation this week; Seattle’s potential returns and Tate/Washington’s injury reports complicate repeating it. Beating Jacob through the bye squeeze would supply the next piece of evidence."
      }
    ]
  },
  {
    "season": 2026,
    "period": "week-8",
    "label": "Week 8",
    "date": "2026-11-04",
    "order": 8,
    "rankings": [
      {
        "ownerSlug": "alex-amadeo",
        "teamName": "Domestic Abusers",
        "note": "8–0, 1,205.24 points and 70–18 all-play. The league-leading result now comes with both league-leading scoring measures. Burrow/Higgins drove the latest ceiling, and Swift, Puka and JSN made it broad. Hall’s possible return would add another option; it is not required to justify first place. Joel gets the next attempt."
      },
      {
        "ownerSlug": "joel-wiggins",
        "teamName": "Amon Ra Doggin",
        "note": "Three straight wins, 6–2, second in points and 68–20 all-play. Lamar’s new injury lowers the healthy-roster ceiling, but Lawrence actually started for 26.64 and Cousins supplied 34.58 outside the lineup. Those alternatives and the team’s sustained production keep Joel second. Alex makes the margin for error very small."
      },
      {
        "ownerSlug": "jacob-loughman",
        "teamName": "The Dog",
        "note": "148.75 through the bye squeeze is a convincing rebound. Mahomes, Gibbs, Kincaid and the Keenan addition demonstrated usable depth. He is third in points and 65–23 all-play, with Kittle and Houston players back on the schedule. CMC remains a medical question, and Henry’s quarterback environment has changed. The team that just played earned this advance."
      },
      {
        "ownerSlug": "kyle-lucas",
        "teamName": "kylelucas28",
        "note": "Five wins in six games and 142.68 immediately after the streak ended. Bowers, Cook and Dak supplied a reliable base, with Moore and Waddle contributing. Kyle earns the move above Deco on recent results and current weekly strength despite trailing him in season points. Stafford/Deebo need monitoring, but Dak is an owned answer."
      },
      {
        "ownerSlug": "evan-decovich",
        "teamName": "Drunken Monkeys",
        "note": "Three losses in four games, 118.00 and the unsettled quarterback usage make the current case less persuasive than Jacob’s rebound and Kyle’s five-of-six run. Nix remains owned, and the receiver/TE depth is still excellent. Watson’s role needs verification. Fifth reflects a crowded strong tier; drawing Alex’s 192.80 is only one part of the story."
      },
      {
        "ownerSlug": "dalton-speers",
        "teamName": "3rdDownConversionTherapy🏆",
        "note": "Four straight wins, 132.11 and 5–3 earn a move above Matt. The scoring profile is sixth and all-play is exactly 44–44, so there is a limit to the celebration. Nabers and the Houston options return from byes, but Ferguson’s ankle leaves a tight-end concern and a Hall return could reduce Allen’s workload."
      },
      {
        "ownerSlug": "hutch-burns",
        "teamName": "hburns",
        "note": "Hutch scored fifth-highest this week at 130.43 and ranks seventh in season points. A core of Allen, Hubbard, Chase Brown and Saquon gives him a stronger current case than the other 3–5 teams despite three consecutive losses. Loop’s IR move requires a kicker solution; Warren is on bye and Egbuka remains uncertain."
      },
      {
        "ownerSlug": "matt-choice",
        "teamName": "🏆 ’21",
        "note": "The third straight loss came against the third straight strong opponent: Alex, Deco, Joel. Maye and Pollard produced, and Taylor/Corum/Jones remain owned options, with Pollard off this week. Flowers’ changed quarterback situation and the existing McLaurin loss complicate the receivers. Matt has outscored JP over the last three weeks and did again in Week 8, keeping him narrowly ahead despite the different latest results."
      },
      {
        "ownerSlug": "josh-paul",
        "teamName": "#TrustTheProcess",
        "note": "The win ends a three-game slide. Scoring 95.24 against 55.84 does not automatically improve the underlying case, particularly with Brown and Smith still awaiting verified return news. Kamara and Olave are back on the schedule, Price actually returned, and Goff remains an option. Hutch’s stronger latest performance moves past; Matt’s recent scoring edge keeps this close. The process has a win and more work."
      },
      {
        "ownerSlug": "jordan-vanroekel",
        "teamName": "jordo41",
        "note": "71.89 is not a winning standard, but Tuten’s 31.18 is real upside and Jordan has moved ahead of Brandon in season scoring. Charbonnet is back, Montgomery returns to the schedule and the quarterback options now include Penix. Tuten/Meyers need Thursday decisions, Evans is conditional and Metcalf is on bye. This small relative move reflects Brandon’s new losses as well as Jordan’s available paths forward."
      },
      {
        "ownerSlug": "brandon-reeve",
        "teamName": "brandonreeve",
        "note": "55.84 ended two straight wins, and Love/Harvey IR moves materially reduce the running-back options. Allgeier is already owned and gives the roster a real answer; Hampton and returning-to-the-schedule Stroud also matter. Skattebo is still day-to-day. I can acknowledge that the low total came with genuine injuries while moving the current team below Jordan. The previous wins stay on the record."
      },
      {
        "ownerSlug": "sam-munson",
        "teamName": "King Henry Hill",
        "note": "The 81.77 loss leaves Sam 1–7, last in points and 12–76 all-play. Darnold and Hockenson produced; the running-back slots did not. Henderson’s recovery, Conner’s absence and Seattle’s returning backs all affect the route to a better lineup. The rebuilding pieces still have future interest, but these rankings assess the team available to compete now. Jordan is the next chance to change the evidence."
      }
    ]
  },
  {
    "season": 2026,
    "period": "week-9",
    "label": "Week 9",
    "date": "2026-11-12",
    "order": 9,
    "rankings": [
      {
        "ownerSlug": "alex-amadeo",
        "teamName": "Domestic Abusers",
        "note": "I’m keeping Alex first by a smaller margin. He’s 8–1, leads Joel by 51.05 season points and still scored 153.56 the day the streak ended. Burrow has 90.50 over the last two games. Puka’s injury is the best argument for changing this order. Higgins and JSN are a pretty good answer, and Hall’s 11.40 outside the Week 9 lineup gives Alex an option while Swift sits out Chicago’s bye."
      },
      {
        "ownerSlug": "joel-wiggins",
        "teamName": "Amon Ra Doggin",
        "note": "Four straight wins, the latest against No. 1, and a share of the all-play lead. Walker, Golden and Javonte put up 90.64 between them this week. I’d have a much easier time promoting Joel if Jacobs were healthy. Lawrence has held the quarterback spot together through Lamar’s absence. Joel has a shot at first on the merits, which I imagine he prefers to having the guy who picked him seventh explain the process."
      },
      {
        "ownerSlug": "jacob-loughman",
        "teamName": "The Dog",
        "note": "Third in points, 72–27 all-play and two wins in a row. CMC returned for 23.14 and Boutte provided another 28.50 outside the starters. Mahomes’ elbow is the immediate concern. Shough scored 22.50 for New Orleans and is on Jacob’s taxi in this morning’s snapshot. That gives the champ a decision to make if Mahomes misses time. The rest of the lineup can carry its share either way."
      },
      {
        "ownerSlug": "evan-decovich",
        "teamName": "Drunken Monkeys",
        "note": "Two of Deco’s last three scores are 166.62 and 150.66. When Lamb and Chase have games like this, it takes a fairly unusual opponent to keep up. Deco moves back ahead of Kyle at 6–3 with 64–35 all-play. Stevenson’s knee and Michael Wilson’s season-ending injury thin the depth. Nix’s bye gives the new Rodgers pickup a chance to matter immediately."
      },
      {
        "ownerSlug": "dalton-speers",
        "teamName": "3rdDownConversionTherapy🏆",
        "note": "Five straight wins finally get me into the top five. Love, Watson and Irving accounted for 101.71 this time. I’m fifth in season points with a 54–45 all-play record, one game worse there than Kyle. I’ve earned the move on recent scoring. Bucky’s bye, Pickens’ health and the switch to Waller at tight end leave plenty for me to get wrong against Alex."
      },
      {
        "ownerSlug": "kyle-lucas",
        "teamName": "kylelucas28",
        "note": "Dak, Cook and Bowers gave Kyle 68.47 in a ten-point loss. He has won five of seven. I moved two 6–3 teams past him because one just put up 150.66 behind two elite receivers and the other has won five straight. Kyle still has a two-game cushion over seventh and a usable Pittsburgh defense while Chicago sits. Waddle’s concussion and the Raiders’ change at quarterback matter to how quickly he can close the gap."
      },
      {
        "ownerSlug": "matt-choice",
        "teamName": "🏆 ’21",
        "note": "Matt has scored at least 100 in each of his last four losses. His latest 119.80 beat six of the other eleven scores, and he leads the five 3–6 teams in both points and all-play. Maye, Taylor and Tet give him a foundation, and Douglas, Corum and the kicker all contributed this week. I’m moving him ahead of Hutch. I’m also quite happy to have played him already."
      },
      {
        "ownerSlug": "josh-paul",
        "teamName": "#TrustTheProcess",
        "note": "Bijan and Price gave JP two productive running-back slots, and Olave put up 15.05. Two straight team totals under 100 temper my enthusiasm. He edged Hutch 98.62–94.01 this week and leads him by 2.27 season points. His all-play edge is 46–53 to 43–56. I also prefer JP’s receiving options this week. Brown’s status for New England and Smith’s Philadelphia bye are separate lineup problems. JP gets a chance to defend eighth directly this week."
      },
      {
        "ownerSlug": "hutch-burns",
        "teamName": "hburns",
        "note": "I moved Hutch up last week because 130.43 deserved credit in a loss. The fourth straight defeat came with 94.01. He still has Allen, Hubbard, Chase Brown and a returning-from-bye Warren. At 43–56 all-play he’s slipped behind Matt and JP, and the Week 10 byes hit his receivers, tight ends and Barkley all at once. A good game against JP would settle more than an argument about close margins."
      },
      {
        "ownerSlug": "brandon-reeve",
        "teamName": "brandonreeve",
        "note": "Three wins in four weeks, including Kyle and Hutch. Stroud’s 47.52 makes this a dangerous team to draw, and Brandon has overtaken Jordan in season points. The injuries at running back still matter. Allgeier and Singletary are on hand, Skattebo participated fully Tuesday, and Kaleb Johnson is on Brandon’s current taxi. The opening at defense needs filling before Sunday."
      },
      {
        "ownerSlug": "jordan-vanroekel",
        "teamName": "jordo41",
        "note": "The standings award Jordan the same win anybody else gets. My rankings also have to account for 78.16, the week’s second-lowest score, and Brandon beating Hutch with 119.25. Penix, Tuten and Charbonnet give Jordan some options, and Metcalf comes off Pittsburgh’s bye. Wilson and Evans still need health updates. I like the five 2027 firsts a lot more than I like trying to cover Kyle with this week’s receivers."
      },
      {
        "ownerSlug": "sam-munson",
        "teamName": "King Henry Hill",
        "note": "Kiner’s 12.14 helped. Tennessee and Pittsburgh are back from bye, but Sam still needs news on Tate’s shoulder and Pittman’s return from NFL IR. Sam is still 1–8, last in points, and his leading scorer against Jordan was McPherson. A new quarterback decision arrives with Watson on the roster and McCarthy on taxi. Matt is coming off four straight losses, but Sam needs considerably more than 58.64 to make that stretch last another week."
      }
    ]
  },
  {
    season: 2026,
    period: "week-10",
    label: "Week 10",
    date: "2026-11-18",
    order: 10,
    rankings: [
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "He’s 9–1, leads the league in points and all-play, and just scored 153.48 without Puka. Jacob has made the argument much louder. Alex has supplied ten weeks of evidence, including three straight scores above 150. The Seattle and Rams byes complicate this week’s depth, but Swift and Odunze return to the schedule."
      },
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "235.98, three straight wins and second in season scoring. His season points and 83–27 all-play now put him ahead of or level with Joel, and the healthy McCaffrey–Gibbs–Henry group just made a fairly convincing presentation. Hutch gets the next appointment. My preseason No. 2 has found the office again."
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "Deco beat him, and I’m keeping that result in the rationale. Joel still leads Deco by 78.88 points and twelve all-play wins through ten games. Lawrence and Amon-Ra remain productive, but Jacobs and Walker’s health have turned the running-back depth into a weekly decision. Jacob’s leap pushes Joel down one spot."
      },
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "Chase, Lamb and Jefferson supplied 65.95, Gordon delivered in an actual start, and Deco beat Joel while leaving defense empty. Nix returns from bye. The receiver group gives him a real case for third, and another strong week would help answer Joel’s season-long scoring advantage. The missing position gets its own mention elsewhere."
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "174.63 moves Kyle past me on season points, and his all-play lead grows to 65–45 versus my 60–50. Emmett Johnson’s 34.86 counted. Dak, Cook and Deebo did the rest. Bowers’ ankle is the immediate problem, but I can acknowledge that and still move up the team that just scored 174."
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "Pickens gave me 41.75 and I still lost by 28.29. The five-game streak ends. Bucky returns from bye, but Marks, Harrison and Addison bring health concerns while Green Bay sits out. Sixth is supported by the season scoring and all-play. I would like the standings to stop agreeing with it."
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "145.90 ends the four-game losing streak and puts Hutch above Matt and JP in points and all-play. He did it during the big Eagles/Bucs bye. Barkley, Egbuka, Godwin and Goedert are back on the schedule, giving him more options against Jacob. There are worse times to get reinforcements."
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "He won with 95.91, and Hutch scored nearly fifty more. Maye’s injury makes the next four games harder to project, with Murray unavailable in Week 10 and Bryce Young on taxi in this morning’s snapshot. Taylor, Pollard and Jones give Matt a way to compete. He needs the quarterback plan settled before facing Kyle."
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "Three straight scores below 100, a 49.49-point loss to Hutch and a 3–7 record. Goff scored 29.50, so the latest problem spread well beyond quarterback. Bijan and Price have byes, Brown has a fresh hamstring concern, and Smith’s return to the schedule comes with a health check. Joel is a difficult place to fix all of that at once."
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "He scored 118.93. Losing to 235.98 tells me more about the opponent than it does about a collapse here. Skattebo and Hampton combined for 47.90, which is progress after the running-back injuries. Atlanta’s bye and the receiving depth still matter. Jordan gives him a much more reasonable scoring target."
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "99.02 is his best total in three weeks, and it still ranked ninth this week. Tuten, Wilson and Metcalf contributed. Mayfield’s lower-leg injury and Montgomery’s potential return shape the next lineup, with several other options on bye. The five 2027 firsts remain valuable. This ranking is about the games before he gets to use them."
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "Watson improved the quarterback score to 24.02. The total still stopped at 77.73, and Sam is eliminated. Cleveland and New England’s byes hit several of the players he just started. McCarthy is on his current taxi, and the remaining healthy options will need to carry a spoiler attempt against Alex."
      }
    ]
  },
  {
    season: 2026,
    period: "week-11",
    label: "Week 11",
    date: "2026-11-25",
    order: 11,
    rankings: [
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "Four straight wins, the season points lead, the best all-play record and 396.28 in two weeks. Henry was cleared after his evaluation. Mahomes, Gibbs, McCaffrey, Henry, Collins and Kittle give this lineup enough ways to hurt you that choosing the main concern becomes a clerical task. Alex still owns the better record. Jacob gets my top spot."
      },
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "Ten wins in eleven games and a two-game lead deserve respect. Puka's surgery and Wan'Dale's season-ending news change the receiver outlook, while Seattle has not yet cleared Darnold. JSN is past his bye, Burrow and Hall just supplied 45.16, and this is still a title contender. I am moving him one place based on the current roster picture, not pretending a 10–1 team suddenly needs saving."
      },
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "Three straight wins, a clinched berth and a Pollard purchase that contributed immediately. Kyren has no designation tonight. Chase, Lamb, Jefferson and McBride remain a fairly rude set of receiving options. The backfield has more usable choices than it did a week ago, and this time the defense position participated. I preferred him when that was optional."
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "174.63 followed by 163.35. Dak has supplied 91.96 across those two games, and Emmett Johnson has supplied 60.00 in the flex. Walker being out keeps Johnson relevant again. Bowers remains unresolved, so I am not describing a flawless lineup. I am describing one that just scored 163.35 with his zero. Kyle moves up before the Alex–Deco–Joel closing exam."
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "He is clinched, third in season scoring and second among these three 8–3 teams in PF. The 0.28 win counts in full. My concern is the immediate lineup: Walker is out, Dobbins is suspended, Jacobs is questionable tonight and Adams is not ready. Lawrence, Amon-Ra, Rice, Kelce and Javonte still supply plenty of resistance. This is an availability-driven move, and healthy reinforcements would change the argument."
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "Two losses in a row, sixth in the standings, sixth here. Pickens and Irving have been doing actual work. Mitchell finally contributed 4.50 to the score I can use. I have a two-game cushion and a schedule that offers opportunities, but the next win needs to happen on the field instead of inside the odds model."
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "He followed 145.90 with 105.78 and met Jacob. That matchup was unpleasant without being a reason to erase the roster. Barkley and Goedert have no final Thanksgiving designation, and Hubbard just scored 29.16. Hutch leads Matt by only 12.53 season points. Jordan first, then their direct meeting; the comeback requires considerably more than my favorable paragraph."
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "131.59 was the third-best score. Coleman’s 35.82 and Young’s 21.12 gave the lineup real production while the Maye outlook remained uncertain. Pollard is gone for two future seconds. Matt leads Hutch 347.30–345.69 over their last three weeks; Hutch leads by 12.53 over the season. They remain close, and their Week 13 meeting will be more useful than me arguing about a one-place distinction."
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "Adding Hill for 17.08 and losing by 0.28 is a strong argument for taking a walk before reopening the app. JP is behind Brandon on record but still 192.82 ahead of him in season points. His playoff path is now three wins, help and a tiebreak. Jacob is first. I’m leaving the stronger scoring profile above Brandon rather than confusing the standings with this list."
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "93.34 was enough this time. Stroud and McConkey supplied 47.39, and the win puts him above JP in the standings. Herbert’s protocol matters beyond the quarterback slot because McConkey and Hampton share that offense. Matt is the immediate test; Alex and Deco follow. Brandon’s schedule has been extremely committed to giving this newsletter material."
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "Geno and Santos arrived for free and contributed 33.12. Jordan still finished at 87.30. His mathematical chance survives, but it requires a sweep, three Speers losses and a huge points turnaround. Tuten's aggravation adds another check. The roster can still spoil Hutch’s week without my pretending the larger road is comfortable."
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "The new Brissett–Demercado–Carolina combination counted for 30.20. Sam still finished last for the week and is 1–10. Pittman's return window is a possibility to monitor, not an activation I can announce. The remaining Deco–Joel–Speers schedule gives him influence over byes and qualification. It does not yet give me a reason to move him up."
      }
    ]
  },
  {
    season: 2026,
    period: "week-12",
    label: "Week 12",
    date: "2026-12-04",
    order: 12,
    rankings: [
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "Losing with the week's third-best score does not erase 540.45 across three games or the league-leading 1,793.60 season total. Gibbs scored 49.38 and JP still found a way past him. Henry's bye and the receiver health checks matter for Week 13, but Mahomes, Gibbs and McCaffrey keep the defending champion at the top. The record took a hit; the ceiling did not disappear."
      },
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "Still 10–2, still a win or tie from a bye, still capable of producing 131.28 through a growing list of medical questions. JSN and Swift delivered; Evans is now here, and Milton supplies another quarterback option while Burrow and Purdy remain checks. Kyle earned the win. Alex has earned enough season-long credit to survive an 8.49-point loss without an evacuation order."
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "Three consecutive wins, 477.75 points across them and a clinching result against the league leader. He found 17.05 from Mayer exactly when it counted. That earns a move up. The Week 13 Raiders bye and possible Walker return make Deco a difficult immediate assignment, but I am not treating a scheduled week off as if it erases the football Kyle has just played."
      },
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "Four straight wins and a 9–3 record. This is Kyle passing him on the strength of that run and the Alex win, not a claim Deco has suddenly become bad. Stevenson scored 42.44 outside the lineup, Pollard supplies another option, and Lamb, Jefferson and McBride keep giving him ways to win through a poor quarterback day. I still like him against Kyle's thinner Week 13 lineup. Rankings can contain more than one week's calendar."
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "Javonte's 35.12 and Amon-Ra's 20.85 kept the depleted version competitive. Walker's full practices and Dobbins' reinstatement offer real improvement; Jacobs still needs his practice test, and Adams is not returning to practice this week. Joel has already qualified. The important December question is how much of his roster gets to attend with him."
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "Irving and a free defense ended the losing streak. The 127.90 also left plenty to improve, beginning with 10.65 combined from Daniels and Waller. Harrison and Marks actually returned, Watson still needs concussion clearance, and my new kicker has an immediate use with Shrader on bye. The playoff position is comfortable; that is different from being able to coast through JP."
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "170.46 deserves more than a sympathetic paragraph about the schedule. Corum, Taylor and Young drove the weekly high, and Matt passed Hutch in season points. The immediate problem is that Taylor and Flowers are on bye, Strange has a concussion and the season now requires two wins. The team earned this promotion. Its Week 13 availability did not do it any favors."
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "The playoff route is gone. The ability to ruin somebody else's week is very much operational. DeVonta, Bijan, Goff and Olave powered 168.62 against the champion. Brown's IR placement and the quarterback change behind Olave remain concerns, and one eruption does not erase the earlier low scores. It does make JP a substantially less appealing opponent than his eliminated label suggests."
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "He won, stayed alive and still gets passed by two teams that showed more this week. Hubbard's 46 and Caleb's 30.54 supplied 76.54 of 119.15; Barkley and Goedert now carry fresh injuries, while Brooks' planned return could affect the Carolina backfield. Matt and JP forced their way up. Hutch gets an immediate chance to argue with the Matt part of that decision on the actual scoreboard."
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "Stroud, Hampton and Allgeier combined for 69.38, but the other six positions supplied only 28.79. Loveland's knee injury creates another problem, although Barner is already on the roster. Herbert's protocol status remains relevant even with Stroud available. The playoff route has closed; the last two opponents are Alex and Deco, which is a useful assignment for anyone interested in creating a scene."
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "The new Dart-and-pick package belongs to the longer plan. The current lineup scored 74.37 and suffered its third straight loss. Geno and Garrett are on bye, but Mayfield supplies a real quarterback alternative; Tuten's status still needs checking. Jacob and JP are left. There are future assets to discuss and two present opportunities to make somebody regret looking ahead."
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "Tate's 21.10 and Hockenson's 17.05 were useful in a 94.13-point week. Malik Washington's season-ending injury takes away another option, and Brissett's bye requires a quarterback plan. McCarthy is on the current taxi squad, so I am not pretending a promotion is automatically available or already made. Joel and I remain on the schedule. Spoiler work still counts as work."
      }
    ]
  },
  {
    season: 2026,
    period: "week-13",
    label: "Week 13",
    date: "2026-12-09",
    order: 13,
    rankings: [
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "Five straight wins, 148.53 this week and a tie for the best record. Jefferson, Chase, Lamb and McBride just supplied 100.15 by themselves. I moved Deco down last week; he responded with a 65.67-point win. Correction accepted. The Week 14 Lamb/McBride/Aubrey byes and the Kyren/Gordon health questions make Brandon a real test. This is a vote for the broader team, not a declaration that next week's lineup has already been submitted successfully."
      },
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "The 1,904.35 season points and 109–34 all-play record still lead everybody. Two straight losses mean I cannot keep treating that as immunity. Henry returns from his bye; Gibbs's ankle needs a real update. Jacob remains the scoring standard, but Jordan just demonstrated that the standard can lose by 5.49. The bye is gone. The title argument is not."
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "Walker returned with 20.10, Jacobs also played, and Golden's 25.10 helped deliver the ninth win. Joel is second in all-play wins alongside Alex and still has a route to a bye. Javonte is off and Adams remains unavailable for practice, so this is not a completely repaired roster. It is a stronger room than the one we were monitoring two weeks ago, with something substantial left to win against Kyle."
      },
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "First in the standings, second in season points and coming off 57.35. I can hold all three facts at once. Purdy and Odunze supplied substantial production outside the historical starters, and Hall returns from his bye; the depth has not vanished. Higgins's warmup setback also deserves the actual context. Two straight defeats, including this one, still remove the automatic place near the top. Hutch is not an administrative formality."
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "The three-game winning streak ended at 82.86. Jeanty comes back from the bye, but Bowers still needs clearance, Dowdle is in the protocol and Dak is now off. Ward provides the existing quarterback alternative. I am moving Kyle because the latest result and current availability changed the case, not pretending the preceding three wins never happened. Beating Joel would be a useful rebuttal with seeding consequences."
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "Two straight wins and a playoff place after Love, Irving, Watson and Etienne did most of the heavy lifting. Daniels's MRI news is encouraging, and Love already showed the contingency plan works. Pickens is off this week. I am sixth in the standings and sixth here; qualifying does not entitle me to issue myself a promotion in the same document announcing it."
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "Two straight wins, Taylor and Flowers returning, and a playoff ceiling that disappeared despite doing his own part. Young is the usable quarterback alternative while Maye remains out of practice. Matt can beat somebody good; the timing has been considerably less cooperative. Jacob gets the final demonstration. I would not mistake an eliminated team for a team without an argument."
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "This is a narrow move past JP, not a reward for losing the elimination game. Hutch has more season points, Allen remains the centerpiece, Barkley actually returned and Andrews is back from his bye. The lineup still needs to turn available production into a total. There is no remaining playoff path, but there is a very visible opportunity to complicate Alex's bye."
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "Last week's 168.62 became 81.11. The Goff/Bijan core still supports a higher season scoring base than the teams immediately below him, but Price's season-ending injury and Atlanta's quarterback change add uncertainty. JP has shown both the ceiling that beat Jacob and the floor that lost to me. Jordan gets to find out which version answers the door."
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "A 55.92-point win over Alex deserves the lead story and a proper acknowledgment here. Allgeier, London, McConkey and Barner delivered, and the broader season still contains the league's third-lowest PF. I am retaining tenth on that larger sample, not deleting the win. Allgeier's bye makes the Deco sequel harder. A second straight demolition of the standings leaders would make this placement a very unpleasant thing for me to defend."
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "Jordan beat the champion and had the week's third-highest score. Charbonnet's production and Seattle's changing backfield give the finale something concrete to build on. The season PF and 32–111 all-play record still keep him here for now. That is a ranking explanation, not a request that he stop causing problems. I am giving him another opportunity below."
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "Tate's 30.20 and Emanuel Wilson's 12.82 were real positives. Stafford filled the quarterback slot, and there is useful young production to follow. The record is 1–12 and twelfth is fixed. Sam's final assignment is to play me, which gives him the rare opportunity to improve his week and the entertainment value of next week's introduction simultaneously."
      }
    ]
  },
  {
    season: 2026,
    period: "week-14",
    label: "Week 14 · Final regular season",
    date: "2026-12-16",
    order: 14,
    rankings: [
      {
        ownerSlug: "evan-decovich",
        teamName: "Drunken Monkeys",
        note: "I had him first in August. He’s first in December. Please spend as much time on this one as you spent on Joel. Six straight wins, 11–3, 104–50 all-play and the top seed. His three starting receivers this afternoon are Chase, Jefferson and Lamb. McBride is back from bye. If you’re going to lose Kraft for the season, it helps to have the guy who already counted for 196.48."
      },
      {
        ownerSlug: "joel-wiggins",
        teamName: "Amon Ra Doggin",
        note: "Ten wins, third in points and a share of second in all-play. Only two teams got through fourteen weeks without dipping under a hundred. Joel’s worst Sunday was worth 108.75, and even then he found a man willing to score 108.47. The two guys below him have both lost three straight. I’ll take Joel’s floor."
      },
      {
        ownerSlug: "jacob-loughman",
        teamName: "The Dog",
        note: "He led us in points, all-play and the number of occasions I’ve checked the Lions’ injury report this week. His 2,022.78 beat the next guy by 112.95. Three straight losses cost him a place here. If you’d like to know how seriously I take the fall from second to third, I just picked him to end my season."
      },
      {
        ownerSlug: "alex-amadeo",
        teamName: "Domestic Abusers",
        note: "I can’t put a guy who averaged 99.14 over his last three any higher today. I can’t put Matt ahead of a guy who won his first eight and finished second in points either. Alex got both the bye and a free weekend to see what his $27 investment in Sean Tucker actually buys."
      },
      {
        ownerSlug: "matt-choice",
        teamName: "🏆 ’21",
        note: "Matt finished a game short of the field, went 84–70 all-play and scored 438.68 in the last three weeks. That’s better than anybody still alive over those three games. He passed Kyle and me on the way out. I suspect he’d trade both spots for the chance to play one of us."
      },
      {
        ownerSlug: "dalton-speers",
        teamName: "3rdDownConversionTherapy🏆",
        note: "Nine wins. Sixth in points. Three straight wins to finish, and I needed ten fingers to count down to my score this week. Bucky led my team in scoring and might be done playing football. I’ve gone from Waller to Strange to Tremble in four days. I think I’ve been pretty fair to myself here."
      },
      {
        ownerSlug: "kyle-lucas",
        teamName: "kylelucas28",
        note: "Fifth in points, 89–65 all-play and the guy who put 163.35 on Matt when Matt really needed him to behave. The last two totals were 82.86 and 115.72. That’s how you end up seventh on a list written by a guy you beat by 21.05. Dak coming back and Bowers getting another crack at Kelce make him my upset pick anyway."
      },
      {
        ownerSlug: "hutch-burns",
        teamName: "hburns",
        note: "Scored 30.18 more than he allowed, finished 6–8 and beat the two seed by 44.73 on the way out. The Allen, Hubbard and Chase Brown combination just came within 0.51 of beating Alex by itself. He made a convincing argument for a fifteenth regular-season game."
      },
      {
        ownerSlug: "josh-paul",
        teamName: "#TrustTheProcess",
        note: "The record says eleventh. The points say ninth. He went 71–83 all-play, two wins behind Hutch and 25 ahead of Brandon. His opponents scored 1,828.34. We’ve spent a lot of time asking JP to trust the process. I’d like to see the process play a little defense."
      },
      {
        ownerSlug: "jordan-vanroekel",
        teamName: "jordo41",
        note: "Back-to-back wins over the defending champ and JP. He saved his season high for the last game, needed all but 1.45 of it and got out of here with five firsts. If I told you what the last two Sundays looked like without telling you the owner, how many guesses would it take you to get to Jordan?"
      },
      {
        ownerSlug: "brandon-reeve",
        teamName: "brandonreeve",
        note: "He beat Alex by 55.92, followed it with 125.36 against Deco and went down a spot anyway. Take it up with Jordan. Brandon wins the season points argument between them by 67.16. I’m giving Jordan the edge for beating two straight opponents, including the league’s leading scorer."
      },
      {
        ownerSlug: "sam-munson",
        teamName: "King Henry Hill",
        note: "Sam’s high for the season was 102.92. My low was 103.00. You could’ve given Sam his best Sunday and me my worst and he’d still have lost by eight hundredths. The encouraging part was watching Carnell Tate get to 74.00 in three weeks. Sam has the first pick and a receiver I’d be calling him about if I could get Jordan to answer the phone."
      }
    ]
  },
];
