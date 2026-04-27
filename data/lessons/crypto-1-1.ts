import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-1-1',
  courseId: 'crypto-1',
  pathId: 'crypto',
  order: 1,
  title: "What Is Cryptocurrency?",
  duration: '5 min',
  description: "Digital money explained from first principles — what makes it different from fiat currency and why it matters.",
  videoScript: "Cryptocurrency is digital money — but that simple description misses what makes it genuinely novel.\n\nTraditional money (dollars, euros, yen) is created and controlled by governments and central banks. A central authority determines how much exists, validates transactions, and can freeze or confiscate accounts. You trust institutions.\n\nCryptocurrency flips this model: no central authority. Transactions are validated by a decentralized network of computers running identical software. No single entity controls it.\n\nBitcoin, created in 2009 by the pseudonymous Satoshi Nakamoto, was the first cryptocurrency. The founding document — the Bitcoin whitepaper — described \"a peer-to-peer electronic cash system\" that could process transactions without banks or governments.\n\nWhat makes crypto different:\nDecentralized: Thousands of computers worldwide maintain identical copies of the transaction ledger. To alter the ledger, you'd need to control 51%+ of all computing power — practically impossible for Bitcoin.\nFixed supply: Bitcoin's protocol limits supply to 21 million coins, ever. No central bank can inflate it.\nPermissionless: Anyone with internet access can participate. No ID required, no bank account needed.\nBorderless: A transaction from New York to Tokyo settles in minutes and costs cents.\n\nAs an investment, cryptocurrency is fundamentally different from stocks and bonds:\nStocks have underlying businesses generating earnings. Bonds have contractual interest payments. Bitcoin generates no cash flow — its value is purely based on what someone will pay for it in the future.\n\nThis makes crypto more speculative than traditional investments. Its price is driven by adoption narrative, scarcity belief, and speculation rather than discounted cash flows.\n\nVolatility is extreme: Bitcoin has dropped 80%+ from peak three separate times in its history, and also produced 10x-100x gains. A small allocation (1-5% of portfolio) is how most financial advisors suggest approaching it — enough to benefit from upside, small enough that a total loss wouldn't be catastrophic.",
  flashcards: [
  {
    "id": "fc1",
    "front": "What is cryptocurrency?",
    "back": "Digital currency using cryptography for security, operating on decentralized networks (blockchains) without central authority. No bank, government, or institution controls it. Bitcoin was the first (2009)."
  },
  {
    "id": "fc2",
    "front": "What makes Bitcoin's supply unique?",
    "back": "Bitcoin is limited to 21 million coins total — hardcoded into the protocol. ~19.5M have been mined. Supply grows predictably via \"halving\" events every 4 years until max is reached. No inflation via supply expansion."
  },
  {
    "id": "fc3",
    "front": "What is the Bitcoin whitepaper?",
    "back": "Published October 2008 by Satoshi Nakamoto. Titled \"Bitcoin: A Peer-to-Peer Electronic Cash System.\" Described a trustless digital payment system using proof-of-work consensus. Foundation of all cryptocurrency."
  },
  {
    "id": "fc4",
    "front": "How is crypto different from stocks as an investment?",
    "back": "Stocks: ownership in cash-flow-generating businesses (value tied to earnings). Crypto: no underlying cash flows — value based on adoption, scarcity belief, and speculation. Higher risk, different valuation framework."
  },
  {
    "id": "fc5",
    "front": "What is the 51% attack?",
    "back": "A theoretical attack on a blockchain where a single entity controls 51%+ of mining power, allowing them to reverse transactions or double-spend. Practically impossible for Bitcoin due to massive network hash rate."
  },
  {
    "id": "fc6",
    "front": "What does \"permissionless\" mean in crypto?",
    "back": "Anyone can use the network — no approval, no ID, no bank account required. Send Bitcoin to anyone worldwide for a small fee, settling in minutes. No institution can block or reverse the transaction."
  },
  {
    "id": "fc7",
    "front": "What is typical crypto portfolio allocation advice?",
    "back": "1-5% of total portfolio for most investors. Enough to benefit from upside, small enough that a total loss (which is possible) wouldn't be catastrophic. Higher allocations appropriate only for those who deeply understand the space."
  },
  {
    "id": "fc8",
    "front": "What is the difference between a coin and a token?",
    "back": "Coin: has its own blockchain (Bitcoin, Ethereum, Solana). Token: built on top of another blockchain (most DeFi tokens run on Ethereum). Tokens depend on the underlying blockchain's security and infrastructure."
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
    "question": "Which statement best describes the core purpose of understanding \"What Is Cryptocurrency?\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"What Is Cryptocurrency?\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
