import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'stocks-2-4',
  courseId: 'stocks-2',
  pathId: 'stocks',
  order: 4,
  title: "Key Ratios: P/E, P/B, PEG, ROE",
  duration: '6 min',
  description: "The four most important financial ratios for stock analysis — what they mean and when to use them.",
  videoScript: "Four ratios. Master these and you can quickly evaluate almost any public company.\n\nP/E (Price-to-Earnings): Share price ÷ earnings per share. The most used valuation metric. S&P 500 long-run average: ~15-20x. High growth tech: 30-60x. Mature utilities: 10-15x. Cyclicals: vary widely through economic cycle. Forward P/E uses next year's estimated earnings — more forward-looking than trailing P/E.\n\nP/B (Price-to-Book): Share price ÷ book value per share. Book value = assets minus liabilities. Heavily used for financial companies (banks, insurance). P/B under 1 means you're buying assets for less than accounting value. Buffett's early focus. Less relevant for asset-light businesses (software, services).\n\nPEG (Price/Earnings to Growth): P/E ÷ expected earnings growth rate. Adjusts P/E for growth, making comparison fairer across different growth rates. PEG of 1 = paying fairly for growth. PEG under 1 = potential bargain. Over 2 = growth priced richly. Peter Lynch popularized this metric.\n\nROE (Return on Equity): Net income ÷ shareholders' equity. How efficiently is management deploying your capital? ROE of 20%+ = excellent. Average S&P 500: ~15%. Buffett looks for businesses with consistently high ROE (15%+) without excessive debt leverage. High ROE + low debt = genuine competitive advantage.\n\nHow to use them together:\nA stock with: Low P/E + High ROE + Low P/B + PEG under 1 = classic value investment candidate. High P/E + High ROE + High PEG = growth stock — only buy if you believe the growth justifies the price. High P/E + Low ROE = danger zone.\n\nImportant warnings: P/E is meaningless for money-losing companies. P/B is irrelevant for asset-light businesses. ROE can be artificially boosted by debt. Always compare ratios to industry peers, not the broad market. No ratio works in every situation.",
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the P/E ratio?",
    "back": "Price ÷ Earnings Per Share. Measures how much you pay per dollar of earnings. S&P 500 average: 15-20x. Growth stocks: 30-60x. Value stocks: 5-15x. Use Forward P/E for more relevant comparison."
  },
  {
    "id": "fc2",
    "front": "What is the P/B ratio?",
    "back": "Price ÷ Book Value Per Share. Book value = total assets - liabilities. P/B <1 = buying assets below accounting value. Most useful for banks and asset-heavy companies. Less relevant for software/services."
  },
  {
    "id": "fc3",
    "front": "What is the PEG ratio?",
    "back": "P/E ÷ expected EPS growth rate. Adjusts for growth speed. PEG = 1: fairly valued for growth. PEG < 1: potential bargain. PEG > 2: growth richly priced. Popularized by Peter Lynch."
  },
  {
    "id": "fc4",
    "front": "What is ROE (Return on Equity)?",
    "back": "Net Income ÷ Shareholders' Equity. Measures how efficiently management generates profit from capital. ROE 20%+ = excellent. S&P 500 average ~15%. Buffett seeks 15%+ sustained ROE without excessive debt."
  },
  {
    "id": "fc5",
    "front": "What makes a high ROE suspicious?",
    "back": "ROE can be artificially inflated by taking on debt (leverage). A company with $0 equity but lots of debt would show infinite ROE. Always check the debt load (debt-to-equity) alongside ROE."
  },
  {
    "id": "fc6",
    "front": "When is P/E meaningless?",
    "back": "P/E is undefined or meaningless for: money-losing companies (negative earnings), highly cyclical companies at earnings trough, companies with massive one-time gains/losses. Use EV/Sales or P/S instead."
  },
  {
    "id": "fc7",
    "front": "What does \"trailing\" vs \"forward\" P/E mean?",
    "back": "Trailing P/E uses last 12 months' actual earnings. Forward P/E uses next 12 months' estimated earnings. Forward P/E is more relevant for valuation but relies on analyst forecasts (which can be wrong)."
  },
  {
    "id": "fc8",
    "front": "How should you compare ratios?",
    "back": "Always compare within the same industry. A P/E of 25 is expensive for a utility but cheap for a software company. Cross-sector comparisons are misleading. Use industry medians as benchmarks."
  }
],
  conceptMap: {
    nodes: [
  {
    "id": "main",
    "label": "Key Ratios:",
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
    "question": "Which statement best describes the core purpose of understanding \"Key Ratios: P/E, P/B, PEG, ROE\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Key Ratios: P/E, P/B, PEG, ROE\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
