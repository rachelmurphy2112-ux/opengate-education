import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'stocks-2-1',
  courseId: 'stocks-2',
  pathId: 'stocks',
  order: 1,
  title: "Reading an Income Statement",
  duration: '6 min',
  description: "Learn to decode the document that shows exactly how much money a company made — and where it went.",
  videoScript: "The income statement — also called the Profit & Loss (P&L) statement — is the most commonly analyzed financial document in investing. It tells you how much revenue a company generated, how much it spent, and what it kept as profit over a period of time.\n\nReading from top to bottom:\n\nRevenue (top line): Total sales before any expenses. Also called \"net sales\" or \"net revenue.\" For Apple's 2023 fiscal year: $383 billion. This is the starting point — everything else flows from here.\n\nCost of Goods Sold (COGS): The direct costs of producing what the company sells. For a manufacturer: raw materials, factory costs. For Apple: components, manufacturing. Revenue - COGS = Gross Profit.\n\nGross Profit & Gross Margin: Gross profit tells you how efficiently the company makes its product. Gross margin = gross profit / revenue. Apple's gross margin: ~44%. Software companies often hit 70-80%. Grocery stores: 25-30%. Higher gross margin = more pricing power.\n\nOperating Expenses: Costs beyond COGS — R&D (research and development), SG&A (selling, general & administrative). Subtract these from gross profit: Operating Income (EBIT — Earnings Before Interest and Taxes).\n\nInterest Expense & Other: If the company has debt, it pays interest. This comes after operating income.\n\nPre-Tax Income: Operating income minus interest and other non-operating items.\n\nTaxes: The company's income tax expense.\n\nNet Income (bottom line): What's left after everything. \"The bottom line.\" This is what shareholders technically own (though it's not the same as cash — we'll cover that in cash flow).\n\nEarnings Per Share (EPS): Net income ÷ shares outstanding. The metric most investors track quarter-to-quarter. Expected EPS vs actual EPS drives significant stock price moves.\n\nRed flags to watch: revenue declining while expenses stay flat (margin compression), large discrepancies between net income and cash flow (could signal accounting issues), one-time \"charges\" that appear repeatedly (not really one-time).",
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the income statement?",
    "back": "A financial statement showing revenue, expenses, and profit over a time period (quarter or year). Shows how a company performed operationally. Also called P&L (Profit & Loss) statement."
  },
  {
    "id": "fc2",
    "front": "What is gross profit and gross margin?",
    "back": "Gross profit = Revenue - Cost of Goods Sold. Gross margin = gross profit / revenue. Measures production efficiency and pricing power. Software: 70-80%. Grocery: 25-30%. Higher = more competitive moat."
  },
  {
    "id": "fc3",
    "front": "What is EBIT vs EBITDA?",
    "back": "EBIT = Earnings Before Interest and Taxes (Operating Income). EBITDA adds back Depreciation and Amortization. EBITDA is used to compare operational performance across companies with different capital structures."
  },
  {
    "id": "fc4",
    "front": "What is EPS (Earnings Per Share)?",
    "back": "Net Income ÷ Diluted Shares Outstanding. The most widely tracked quarterly metric. \"Beat\" vs \"miss\" vs analyst EPS estimates drives large short-term stock moves. Basic vs diluted (diluted includes options/warrants)."
  },
  {
    "id": "fc5",
    "front": "What is operating leverage?",
    "back": "When fixed costs are high, a small revenue increase produces a large profit increase. Companies with high fixed costs (tech, pharma) have high operating leverage — great in growth, brutal in downturns."
  },
  {
    "id": "fc6",
    "front": "What are \"one-time charges\" and why be skeptical?",
    "back": "Companies often report \"non-recurring\" charges (restructuring, write-downs). Watch for companies with \"one-time\" charges every year — they're not one-time. They're a way to hide ongoing problems."
  },
  {
    "id": "fc7",
    "front": "What is operating income (EBIT)?",
    "back": "Revenue minus COGS minus Operating Expenses. Represents profit from core operations before interest and taxes. Best measure of operational performance — removes financing decisions and tax rates."
  },
  {
    "id": "fc8",
    "front": "What is net income vs operating cash flow?",
    "back": "Net income includes non-cash items (depreciation, amortization, accruals). Operating cash flow is actual cash generated. Large, persistent gaps (income > cash) can signal accounting manipulation."
  }
],
  conceptMap: {
    nodes: [
  {
    "id": "main",
    "label": "Reading an",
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
    "question": "Which statement best describes the core purpose of understanding \"Reading an Income Statement\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Reading an Income Statement\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
