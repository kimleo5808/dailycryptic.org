export type NavLink = {
  name: string;
  href: string;
  description?: string;
};

export type NavSection = {
  title: string;
  links: NavLink[];
};

export type NavDropdownConfig = {
  label: string;
  /** All hrefs inside this dropdown — used for active-state detection */
  sections: NavSection[];
};

export const NAV_STANDALONE_LINKS: NavLink[] = [
  { name: "Home", href: "/" },
];

export const NAV_DROPDOWNS: NavDropdownConfig[] = [
  {
    label: "Cryptic",
    sections: [
      {
        title: "Minute Cryptic",
        links: [
          {
            name: "Daily Cryptic",
            href: "/daily-cryptic",
            description: "About the daily cryptic format",
          },
          {
            name: "Today's Clue",
            href: "/minute-cryptic-today",
            description: "Solve today's daily clue",
          },
          {
            name: "Archive",
            href: "/minute-cryptic",
            description: "Browse past clues by date or difficulty",
          },
          {
            name: "Daily Solutions",
            href: "/daily-solution",
            description: "Answer breakdowns for every clue",
          },
        ],
      },
      {
        title: "Guide",
        links: [
          {
            name: "Beginner Guide",
            href: "/cryptic-crossword-for-beginners",
            description: "Start here if you're new to cryptics",
          },
          {
            name: "Clue Types",
            href: "/cryptic-clue-types",
            description: "All 8 clue families explained",
          },
          {
            name: "Indicators",
            href: "/cryptic-indicators",
            description: "Signal words for each clue type",
          },
          {
            name: "Misleading Words",
            href: "/cryptic-misleading-words",
            description: "Why flower means river, and more",
          },
          {
            name: "How to Solve",
            href: "/how-to-play-minute-cryptic",
            description: "Step-by-step solving method",
          },
          {
            name: "FAQ",
            href: "/minute-cryptic-faq",
            description: "Common questions answered",
          },
        ],
      },
      {
        title: "Tools",
        links: [
          {
            name: "Clue Solver",
            href: "/cryptic-crossword-solver",
            description: "Search clues by text or pattern",
          },
          {
            name: "Word Finder",
            href: "/crossword-word-finder",
            description: "Find words by letter pattern",
          },
          {
            name: "Anagram Solver",
            href: "/anagram-solver",
            description: "Unscramble letters into words",
          },
        ],
      },
      {
        title: "Reference",
        links: [
          {
            name: "Abbreviations",
            href: "/cryptic-abbreviations",
            description: "Letter codes used in wordplay",
          },
          {
            name: "Common Answers",
            href: "/common-crossword-answers",
            description: "Most frequent crossword words",
          },
          {
            name: "Glossary",
            href: "/cryptic-glossary",
            description: "Every cryptic term explained",
          },
        ],
      },
    ],
  },
  {
    label: "Wordle",
    sections: [
      {
        title: "Hints & Answers",
        links: [
          {
            name: "Today's Wordle Answer",
            href: "/wordle-answer-today",
            description: "Today's hints and answer",
          },
          {
            name: "Wordle Archive",
            href: "/wordle-answer",
            description: "Browse past answers",
          },
        ],
      },
      {
        title: "Solve",
        links: [
          {
            name: "Wordle Solver",
            href: "/wordle-solver",
            description: "Find every word that fits your clues",
          },
          {
            name: "5-Letter Words",
            href: "/5-letter-words",
            description: "Word lists by starting, ending & middle letter",
          },
        ],
      },
    ],
  },
  {
    label: "NYT Hints",
    sections: [
      {
        title: "Connections",
        links: [
          {
            name: "Connections Hints",
            href: "/connections-hint-today",
            description: "Today's hints and answers",
          },
          {
            name: "Connections Archive",
            href: "/connections-hint",
            description: "Browse past puzzles",
          },
        ],
      },
      {
        title: "Strands",
        links: [
          {
            name: "Strands Hints",
            href: "/strands-hint-today",
            description: "Today's hints, spangram and answers",
          },
          {
            name: "Strands Archive",
            href: "/strands-hint",
            description: "Browse past puzzles",
          },
        ],
      },
      {
        title: "Spelling Bee",
        links: [
          {
            name: "Spelling Bee Answers",
            href: "/spelling-bee-answers-today",
            description: "Today's hints, pangram and full word list",
          },
          {
            name: "Spelling Bee Archive",
            href: "/spelling-bee-answers",
            description: "Browse past puzzles and answers",
          },
        ],
      },
      {
        title: "Pips",
        links: [
          {
            name: "Pips Answers",
            href: "/pips-answers-today",
            description: "Today's hints and solutions — Easy, Medium, Hard",
          },
          {
            name: "Pips Archive",
            href: "/pips-answers",
            description: "Browse past puzzles and solutions",
          },
        ],
      },
      {
        title: "Letter Boxed",
        links: [
          {
            name: "Letter Boxed Answers",
            href: "/letter-boxed-answers-today",
            description: "Today's hints and the two-word solution",
          },
          {
            name: "Letter Boxed Archive",
            href: "/letter-boxed-answers",
            description: "Browse past puzzles and answers",
          },
        ],
      },
    ],
  },
  {
    label: "LinkedIn",
    sections: [
      {
        title: "LinkedIn Games",
        links: [
          {
            name: "All LinkedIn Answers",
            href: "/linkedin-games-answers",
            description: "Every LinkedIn game solved today, in one place",
          },
          {
            name: "Queens Answer",
            href: "/linkedin-queens-answer",
            description: "Today's crown placement, hints first",
          },
          {
            name: "Zip Answer",
            href: "/linkedin-zip-answer",
            description: "Today's full numbered path",
          },
          {
            name: "Tango Answer",
            href: "/linkedin-tango-answer",
            description: "Today's sun and moon grid solved",
          },
          {
            name: "Pinpoint Answer",
            href: "/linkedin-pinpoint-answer",
            description: "Today's category, clue by clue",
          },
          {
            name: "Crossclimb Answer",
            href: "/linkedin-crossclimb-answer",
            description: "Every clue plus the finished ladder",
          },
        ],
      },
    ],
  },
  {
    label: "Games",
    sections: [
      {
        title: "Play Online",
        links: [
          {
            name: "Wordle Unlimited",
            href: "/wordle-unlimited",
            description: "Play endless Wordle — 4 to 7 letters, no daily limit",
          },
          {
            name: "Play Quordle",
            href: "/quordle",
            description: "Guess 4 words in 9 tries — daily + practice",
          },
          {
            name: "Play Connections",
            href: "/connections-game",
            description: "Play today's Connections puzzle online",
          },
          {
            name: "Play Strands",
            href: "/strands-game",
            description: "Find hidden words in the letter grid",
          },
          {
            name: "Unlimited Cryptic",
            href: "/minute-cryptic-unlimited",
            description: "Practice with unlimited cryptic clues",
          },
        ],
      },
    ],
  },
];

export const NAV_TRAILING_LINKS: NavLink[] = [
  { name: "Blog", href: "/blog" },
];

export const NAV_CTA: NavLink = {
  name: "Today's Clue",
  href: "/minute-cryptic-today",
};
