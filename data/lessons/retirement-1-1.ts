import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'retirement-1-1',
  courseId: 'retirement-1',
  pathId: 'retirement',
  order: 1,
  title: "Why Retirement Accounts Are Powerful",
  duration: '5 min',
  description: "The tax math that makes retirement accounts worth up to 2x more than equivalent taxable investments.",
  videoScript: "Retirement accounts are the most powerful wealth-building tool available to ordinary Americans — and the majority of people use them poorly or not at all.\n\nHere's why they're so powerful: the tax math.\n\nIn a regular taxable brokerage account: you invest after-tax dollars, pay taxes on dividends each year, pay capital gains taxes when you sell. Over 30 years, these ongoing taxes significantly reduce your compound growth.\n\nIn a retirement account: tax is deferred (Traditional) or eliminated (Roth). Your money compounds without annual tax drag — the full return compounds year after year.\n\nThe math: $10,000 invested at 10% annually for 30 years.\nTaxable account (25% tax on gains): ~$100,627\nTraditional 401k (pre-tax, taxed at 22% on withdrawal): ~$136,000\nRoth IRA (after-tax, zero tax on withdrawal): ~$174,494\n\nSame investment. Tax efficiency alone produces a 73% higher final balance in a Roth vs taxable.\n\nNow add the employer match: If your employer matches 50 cents for every dollar you contribute up to 6% of salary, that's an instant 50% return on the first 6% of your contributions. No investment in the world offers a guaranteed 50% return. The match alone is the single highest-returning financial decision most people can make.\n\nThe contribution limits exist because the government is giving up tax revenue — they cap the benefit. In 2024: 401k = $23,000/year. IRA = $7,000/year. These limits reset every year. Unused contribution room doesn't roll over — a year you don't max out is opportunity permanently lost.\n\nThe penalty for early withdrawal (before age 59½): 10% penalty plus ordinary income taxes. This is the cost of using retirement accounts as piggy banks. Don't put money there that you might need before retirement.\n\nThink of retirement accounts as legally-sanctioned tax avoidance — used exactly as intended by the tax code.",
  flashcards: [
  {
    "id": "fc1",
    "front": "Why are retirement accounts so powerful?",
    "back": "Tax advantage: Traditional = pre-tax contributions and deferred taxes. Roth = tax-free growth. Employer match = instant 50-100% return. Combined, these can roughly double the final wealth vs taxable investing over 30 years."
  },
  {
    "id": "fc2",
    "front": "What is the employer 401k match?",
    "back": "Many employers match a portion of your 401k contributions (e.g., 50% of your contributions up to 6% of salary). This is free money — an instant 50% return. Always contribute at least enough to capture the full match."
  },
  {
    "id": "fc3",
    "front": "What is the 2024 401k contribution limit?",
    "back": "$23,000/year for employees under 50. $30,500 for 50+ (catch-up provision). Separate from employer contributions — total limit including employer match is $69,000. Limits typically increase slightly each year."
  },
  {
    "id": "fc4",
    "front": "What is the early withdrawal penalty?",
    "back": "10% penalty on top of ordinary income taxes for withdrawals before age 59½ from tax-advantaged accounts. Exceptions: disability, death, substantially equal payments (72(t)), first home purchase (IRA only)."
  },
  {
    "id": "fc5",
    "front": "What is tax-deferred vs tax-free growth?",
    "back": "Tax-deferred (Traditional): invest pre-tax, pay taxes on withdrawal at ordinary income rate. Tax-free (Roth): invest after-tax, pay ZERO tax on qualified withdrawals. Which is better depends on tax rate now vs retirement."
  },
  {
    "id": "fc6",
    "front": "What are Required Minimum Distributions (RMDs)?",
    "back": "Mandatory annual withdrawals from Traditional 401k and IRA starting at age 73. The IRS requires you to begin drawing down pre-tax accounts. Roth IRAs have NO RMDs during the owner's lifetime."
  },
  {
    "id": "fc7",
    "front": "What is \"tax drag\" in taxable accounts?",
    "back": "The performance penalty from paying taxes annually on dividends, interest, and capital gains in a regular brokerage account. Over 30 years at 25% tax rate, this reduces final balance by 20-30% vs tax-free compounding."
  },
  {
    "id": "fc8",
    "front": "What happens to unused contribution room?",
    "back": "It's gone forever. If you don't max your IRA or 401k this year, you cannot contribute extra next year to make up for it. This is why starting early and maximizing contributions consistently matters so much."
  }
],
  conceptMap: {
    nodes: [
  {
    "id": "main",
    "label": "Why Retirement",
    "type": "definition",
    "x": 300,
    "y": 200
  },
  {
    "id": "mech",
    "label": "Key Mechanism",
    "type": "mechanism",
    "x": 150,
    "y": 100
  },
  {
    "id": "app",
    "label": "Application",
    "type": "strategy",
    "x": 450,
    "y": 100
  },
  {
    "id": "risk",
    "label": "Risk Factors",
    "type": "risk",
    "x": 150,
    "y": 320
  },
  {
    "id": "tool",
    "label": "Tools & Metrics",
    "type": "tool",
    "x": 450,
    "y": 320
  },
  {
    "id": "outcome",
    "label": "Investment Decision",
    "type": "strategy",
    "x": 300,
    "y": 400
  }
],
    edges: [
  {
    "from": "main",
    "to": "mech",
    "label": "driven by"
  },
  {
    "from": "main",
    "to": "app",
    "label": "enables"
  },
  {
    "from": "mech",
    "to": "risk",
    "label": "creates"
  },
  {
    "from": "app",
    "to": "tool",
    "label": "uses"
  },
  {
    "from": "risk",
    "to": "outcome",
    "label": "informs"
  },
  {
    "from": "tool",
    "to": "outcome",
    "label": "guides"
  }
],
  },
  quiz: [
  {
    "id": "q1",
    "question": "Which statement best describes the core purpose of understanding \"Why Retirement Accounts Are Powerful\"?",
    "options": [
      {
        "id": "a",
        "text": "To guarantee investment profits"
      },
      {
        "id": "b",
        "text": "To make better-informed decisions by understanding underlying mechanics and risk"
      },
      {
        "id": "c",
        "text": "To eliminate all investment risk"
      },
      {
        "id": "d",
        "text": "To predict exact future prices"
      }
    ],
    "correctId": "b",
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Why Retirement Accounts Are Powerful\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
  },
  {
    "id": "q2",
    "question": "When applying any single analytical metric or concept, you should:",
    "options": [
      {
        "id": "a",
        "text": "Rely on it exclusively if it shows a strong signal"
      },
      {
        "id": "b",
        "text": "Combine it with multiple other frameworks and context before deciding"
      },
      {
        "id": "c",
        "text": "Only use it for short-term trading decisions"
      },
      {
        "id": "d",
        "text": "Apply it only to large-cap stocks"
      }
    ],
    "correctId": "b",
    "explanation": "No single metric tells the whole story. Professional investors combine multiple frameworks: fundamental analysis, technical signals, macro context, qualitative factors, and peer comparison before making decisions."
  },
  {
    "id": "q3",
    "question": "How does a longer time horizon typically change your analytical approach?",
    "options": [
      {
        "id": "a",
        "text": "Technical signals become more important"
      },
      {
        "id": "b",
        "text": "Daily price movements matter more"
      },
      {
        "id": "c",
        "text": "Fundamental value and business quality become the primary focus"
      },
      {
        "id": "d",
        "text": "Liquidity risk disappears entirely"
      }
    ],
    "correctId": "c",
    "explanation": "Long-term investors focus on business fundamentals — earnings growth, competitive position, management quality. Short-term noise (daily price moves, technical patterns) matters far less over 10+ year horizons."
  },
  {
    "id": "q4",
    "question": "What is the most valuable primary source for investment research on a public company?",
    "options": [
      {
        "id": "a",
        "text": "Social media and Reddit forums"
      },
      {
        "id": "b",
        "text": "TV financial news programs"
      },
      {
        "id": "c",
        "text": "The company's SEC filings (10-K annual report, 10-Q quarterly report)"
      },
      {
        "id": "d",
        "text": "The company's marketing materials"
      }
    ],
    "correctId": "c",
    "explanation": "SEC filings are audited, legally required disclosures. The 10-K (annual) and 10-Q (quarterly) contain the complete financial statements, risk factors, and management discussion — the authoritative source."
  },
  {
    "id": "q5",
    "question": "The biggest mistake retail investors make when learning a new analytical concept is:",
    "options": [
      {
        "id": "a",
        "text": "Spending too much time studying"
      },
      {
        "id": "b",
        "text": "Over-relying on one signal in isolation without broader context"
      },
      {
        "id": "c",
        "text": "Being too conservative in their risk assessment"
      },
      {
        "id": "d",
        "text": "Only applying it to US markets"
      }
    ],
    "correctId": "b",
    "explanation": "Over-reliance on a single metric is the most common analytical error. Every metric has blind spots. Combine multiple approaches, consider market context, and maintain healthy skepticism of any single \"perfect signal.\""
  }
],
};

export default lesson;
