import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-2-1',
  courseId: 'portfolio-2',
  pathId: 'portfolio',
  order: 1,
  title: "Rebalancing: When & How",
  duration: '5 min',
  description: "Your portfolio drifts from targets as markets move — how and when to bring it back in line.",
  videoScript: `Answer:
Welcome to our lesson on **Rebalancing: When & How**, the disciplined process of
bringing your investment portfolio back to its original target stance. **Asset 
allocation** is the implementation of a strategy that balances risk versus 
reward by adjusting the percentage of each asset class in your portfolio 
according to your goals [1]. Over time, because different assets perform 
differently, your portfolio will naturally "drift" away from your intended mix 
[2, 3]. Rebalancing is vital because it prevents you from unintentionally taking
on more volatility and risk than you can emotionally or financially withstand 
[3, 4].

To see how this works, let’s look at a concrete example using a **60/40 
allocation**—60% in a broad-market stock index fund and 40% in a bond ETF. 
Imagine you start with **$10,000**; if the stock market has a stellar year, your
stock holdings might grow to $7,200 while your bonds stay flat at $4,000 [5, 6].
Your total portfolio is now $11,200, but your stock weight has drifted to 
**64%**. To rebalance, you would sell $480 of your stock fund and use those 
proceeds to buy more of the bond ETF, return both to your intended 60/40 
percentages [6, 7].

This process forces you to follow the classic investing wisdom of **"selling 
high and buying low"** in a systematic way. By selling a portion of your 
"winners" that have become overvalued and buying more of the laggards, you are 
taking profits and maintaining a consistent **margin of safety** [8-10]. This 
discipline prevents "style drift," where a portfolio becomes overly concentrated
in a single sector, potentially leading to a **permanent loss of capital** if 
that sector eventually crashes [11, 12].

However, you must be aware of **significant risks and pitfalls**, primarily 
**substantial costs and fees**. Frequent rebalancing can lead to a "drag" on 
your returns due to brokerage commissions and financial transaction taxes [3, 
13]. Furthermore, selling assets for a profit in a regular taxable account 
triggers **capital gains taxes**, which can immediately reduce your total net 
return [8, 14, 15]. You must also fight **behavioral bias**; many investors 
decide they "want more risk" during a market rally and refuse to sell their 
stocks, essentially abandoning their strategy at the moment of highest danger 
[3].

To manage these risks, most strategists recommend either a **time-based** or a 
**threshold-based** schedule. A time-based approach involves checking your 
portfolio on a fixed date, such as once a year or every quarter, to see if 
adjustments are needed [6, 16]. A threshold-based approach involves rebalancing 
only when an asset class drifts by a specific amount, such as **5%**, away from 
its target [6, 7]. Both methods help you avoid the urge to "time the market," 
which research suggests is difficult for most investors to do successfully [17, 
18].

Your **practical takeaway** today is to document your target allocation and 
commit to a periodic rebalancing system to keep your risk in check. To minimize 
the cost of this maintenance, utilize low-cost **index funds or ETFs**, some of 
which offer annual expense ratios as low as **0.02%** [13, 19]. For a truly 
hands-off experience, many investors choose **Target Date Funds**, which 
automatically handle this internal plumbing by shifting your assets along a 
"glide path" as you approach retirement [20, 21]. By maintaining your target 
percentages, you ensure your portfolio remains a tactical tool built to 
withstand the global economy's inevitable cycles [1, 5].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Rebalancing: When & How\"?",
    "back": "Your portfolio drifts from targets as markets move — how and when to bring it back in line. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Rebalancing: When & matter to investors?",
    "back": "Understanding this concept allows investors to make better-informed decisions, properly assess risk and return, and avoid the costly mistakes that trap uninformed market participants."
  },
  {
    "id": "fc3",
    "front": "What is the primary risk associated with this topic?",
    "back": "The primary risk is applying this knowledge incorrectly or in isolation from other factors. Always combine with fundamental analysis, proper position sizing, and a clear understanding of your time horizon."
  },
  {
    "id": "fc4",
    "front": "How does this concept connect to portfolio construction?",
    "back": "Every investing concept ultimately connects to portfolio construction: it affects how you size positions, which assets you select, how you manage risk, and how you evaluate performance over time."
  },
  {
    "id": "fc5",
    "front": "What is the most common mistake investors make with this topic?",
    "back": "Over-relying on a single metric or signal in isolation. No single measure tells the whole story. Use multiple data points, consider the macro environment, and always check your assumptions."
  },
  {
    "id": "fc6",
    "front": "What is the professional standard for applying this concept?",
    "back": "Institutional investors combine this analysis with multiple other frameworks: qualitative judgment, scenario analysis, peer comparison, and macro context — never relying on any single metric alone."
  },
  {
    "id": "fc7",
    "front": "How does time horizon affect this analysis?",
    "back": "Time horizon changes everything. Short-term traders focus on momentum and technicals. Long-term investors focus on fundamentals and value. Always match your analytical framework to your investment horizon."
  },
  {
    "id": "fc8",
    "front": "What resources help deepen understanding of this topic?",
    "back": "Primary sources: company SEC filings (10-K, 10-Q), earnings call transcripts, industry reports. Secondary sources: financial textbooks, reputable financial media, academic research. Practice with real examples."
  }
],
  conceptMap: {
    nodes: [
  {
    "id": "main",
    "label": "Rebalancing: When",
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
    "question": "Which statement best describes the core purpose of understanding \"Rebalancing: When & How\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Rebalancing: When & How\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
