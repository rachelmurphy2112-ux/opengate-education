import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-1-1',
  courseId: 'etfs-1',
  pathId: 'etfs',
  order: 1,
  title: "What Is an ETF?",
  duration: '5 min',
  description: "Exchange-Traded Funds explained from first principles — why they exist and what makes them powerful.",
  videoScript: "An Exchange-Traded Fund (ETF) is one of the most important financial innovations of the last 30 years. It's how millions of investors now access the stock market cheaply, efficiently, and with instant diversification.\n\nAn ETF is a basket of securities — stocks, bonds, commodities, or other assets — that trades on a stock exchange exactly like an individual stock. You can buy or sell shares of an ETF any time during market hours at whatever the current market price is.\n\nThe first ETF was the SPDR S&P 500 ETF (ticker: SPY), launched in January 1993. It holds all 500 stocks in the S&P 500, in proportion to their market caps. When you buy one share of SPY, you effectively own tiny pieces of Apple, Microsoft, Amazon, and 497 other companies — instantly.\n\nWhy ETFs are revolutionary:\n\nInstant diversification: One purchase, hundreds of companies. Eliminates single-stock risk completely.\n\nLow cost: The largest ETFs have expense ratios of 0.03-0.20% per year. That's $3-20 per year on a $10,000 investment. Traditional mutual funds: 1-2% per year.\n\nTax efficiency: ETFs rarely distribute capital gains to shareholders. The creation/redemption mechanism (covered in a later lesson) allows them to minimize taxable events. Far more tax-efficient than most mutual funds.\n\nTransparency: ETFs disclose their holdings daily. You always know exactly what you own.\n\nFlexibility: Trade any time during market hours. Use limit orders, stop losses. ETFs can even be sold short or optioned.\n\nWhat ETFs are NOT: ETFs are not guaranteed to track their benchmark perfectly (there's \"tracking error\"). Leveraged and inverse ETFs (covered later) behave very differently from standard ETFs. Some ETFs are thinly traded with wide bid-ask spreads.\n\nThe ETF industry has grown from $1B in 1993 to over $10 trillion in assets today. They have democratized professional-grade investing for everyone.",
  flashcards: [
  {
    "id": "fc1",
    "front": "What is an ETF?",
    "back": "Exchange-Traded Fund. A basket of securities (stocks, bonds, etc.) that trades on a stock exchange like a single stock. Provides instant diversification, low cost, and intraday liquidity."
  },
  {
    "id": "fc2",
    "front": "What was the first ETF?",
    "back": "SPDR S&P 500 ETF (SPY), launched January 1993. Holds all 500 S&P 500 stocks proportionally. Now the most heavily traded security in the world by dollar volume."
  },
  {
    "id": "fc3",
    "front": "What is an expense ratio?",
    "back": "Annual fee as a percentage of assets. Automatically deducted from fund NAV. Vanguard VTI: 0.03% ($3/year per $10k). Fidelity FZROX: 0.00%. Actively managed funds: 0.5-1.5%."
  },
  {
    "id": "fc4",
    "front": "Why are ETFs more tax-efficient than mutual funds?",
    "back": "ETFs use in-kind creation/redemption — no need to sell underlying securities for most redemptions. This avoids triggering capital gains. Mutual funds must sell holdings to meet redemptions, creating taxable events."
  },
  {
    "id": "fc5",
    "front": "What is tracking error?",
    "back": "The difference between an ETF's return and its benchmark index return. Caused by: expense ratio, rebalancing costs, dividend reinvestment timing. Low tracking error = ETF closely mirrors index."
  },
  {
    "id": "fc6",
    "front": "What is NAV (Net Asset Value)?",
    "back": "The per-share value of an ETF's underlying holdings. ETF market price should closely track NAV. Large discounts or premiums signal liquidity issues or unusual market conditions."
  },
  {
    "id": "fc7",
    "front": "What is an authorized participant (AP) in ETF creation?",
    "back": "Large institutions (Goldman Sachs, Citadel) that create/redeem ETF shares in large blocks. They buy underlying stocks, deliver to ETF provider, receive ETF shares. This keeps ETF price aligned with NAV."
  },
  {
    "id": "fc8",
    "front": "What types of assets can ETFs hold?",
    "back": "US stocks, international stocks, bonds (government, corporate, municipal), commodities (gold, oil), REITs, currencies, and more. ETFs can track virtually any investable asset class or index."
  }
],
  conceptMap: {
    nodes: [
  {
    "id": "main",
    "label": "What Is",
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
    "question": "Which statement best describes the core purpose of understanding \"What Is an ETF?\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"What Is an ETF?\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
