import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-1-1',
  courseId: 'options-1',
  pathId: 'options',
  order: 1,
  title: "What Is an Option?",
  duration: '6 min',
  description: "The most misunderstood financial instrument explained clearly — contracts that give you the right, not obligation, to buy or sell.",
  videoScript: "An option is a contract that gives you the right — but not the obligation — to buy or sell 100 shares of a stock at a specific price before a specific date. Read that again: the right, but not the obligation. That distinction is everything.\n\nTwo types of options:\nCall option: The right to BUY 100 shares at the strike price before expiration.\nPut option: The right to SELL 100 shares at the strike price before expiration.\n\nThe key terms:\nStrike price: The price at which you can buy (call) or sell (put) the shares.\nExpiration date: The last date you can exercise the option.\nPremium: The price you pay for the option contract. For one contract (100 shares), you pay premium × 100.\n\nSimple example: Apple is at $185. You buy a call option with a $190 strike expiring in 30 days, paying $2 premium ($200 total for one contract).\n\nIf Apple rises to $200: Your option to buy at $190 is now worth at least $10 ($1,000 for the contract). You paid $200 and made $800 — a 400% return. Meanwhile, owning the stock directly would have returned only 8%.\n\nIf Apple stays at $185 or falls: Your option expires worthless. You lose your $200 premium. 100% loss. The stock buyer lost nothing (or much less on a drop).\n\nThis is the nature of options: leverage on the upside, defined maximum loss on the downside (the premium paid). They amplify both wins and losses.\n\nWho uses options and why:\nHedgers: Portfolio managers buy put options as insurance against market crashes.\nIncome generators: Investors sell covered calls to generate monthly income from stocks they own.\nSpeculators: Traders use options to make leveraged directional bets with limited capital.\n\nOptions are not just for gambling. Used correctly, they can reduce risk (protective puts), generate income (covered calls), and provide leverage when you have high conviction. Used incorrectly, they're one of the fastest ways to lose money in markets.\n\nOne contract = 100 shares. Most option trading is on 100-share lots. The premium you see quoted is per share, so multiply by 100 for the actual cost.",
  flashcards: [
  {
    "id": "fc1",
    "front": "What is an option contract?",
    "back": "A contract giving the buyer the RIGHT (not obligation) to buy (call) or sell (put) 100 shares of a stock at a specific price (strike) before a specific date (expiration). Buyer pays premium to seller."
  },
  {
    "id": "fc2",
    "front": "What is a call option?",
    "back": "Right to BUY 100 shares at the strike price before expiration. Profits when stock rises above strike + premium paid. Maximum loss: premium paid. Maximum gain: unlimited (stock can rise indefinitely)."
  },
  {
    "id": "fc3",
    "front": "What is a put option?",
    "back": "Right to SELL 100 shares at the strike price before expiration. Profits when stock falls below strike - premium paid. Used as portfolio insurance (protective put) or bearish speculation."
  },
  {
    "id": "fc4",
    "front": "What is an option premium?",
    "back": "The price paid for an option contract. Quoted per share, multiply by 100 for total cost (one contract = 100 shares). $2 premium = $200 per contract. Composed of intrinsic value + time value."
  },
  {
    "id": "fc5",
    "front": "What is intrinsic vs time value of an option?",
    "back": "Intrinsic: in-the-money value (how much you could profit by exercising now). Time value: additional premium reflecting time until expiration and volatility. Time value decays to zero at expiration (theta decay)."
  },
  {
    "id": "fc6",
    "front": "Why do options offer leverage?",
    "back": "Control 100 shares for the cost of the premium. A $2 premium controls a $185 stock = ~1:90 leverage. A 5% stock move can produce 100%+ option return. Also 100% loss if stock doesn't move enough."
  },
  {
    "id": "fc7",
    "front": "What are the three uses of options?",
    "back": "1. Hedging (protective puts — portfolio insurance)\n2. Income generation (covered calls — sell premium against owned stock)\n3. Speculation (leverage with defined downside)"
  },
  {
    "id": "fc8",
    "front": "What is expiration Saturday (third Friday rule)?",
    "back": "Most US equity options expire on the third Friday of each month. Some have weekly expirations (0DTE — zero days to expiration). At expiration, options are either exercised (in-the-money) or expire worthless."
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
    "question": "Which statement best describes the core purpose of understanding \"What Is an Option?\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"What Is an Option?\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
