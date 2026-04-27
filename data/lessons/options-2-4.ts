import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-2-4',
  courseId: 'options-2',
  pathId: 'options',
  order: 4,
  title: "Cash-Secured Puts",
  duration: '5 min',
  description: "Get paid to wait for a stock to reach your target buy price — a popular income strategy.",
  videoScript: `Answer:
Welcome to our lesson on **Cash-Secured Puts**, a versatile strategy used for 
both income generation and disciplined stock entry. A cash-secured put is a 
financial transaction where you sell (or "write") a **put option** while 
simultaneously setting aside enough cash in your brokerage account to purchase 
the underlying shares if they are "assigned" to you. [1] This is widely 
considered a more conservative approach than "naked" puts because you have the 
full **collateral** ready to fulfill your legal obligation, providing a vital 
layer of security for your portfolio. [1, 2]

This strategy matters for investors because it serves two powerful purposes: 
**income generation** and **strategic entry**. When you sell a put, the buyer 
pays you an immediate fee called a **premium**, which you keep regardless of 
what happens next. [1, 3] For patient investors, this is a way to "get paid to 
wait" for a stock to hit a desired price. If you follow the principles of 
**value investing**, selling a put allows you to potentially acquire shares at a
discount to their current market value, effectively building in a **margin of 
safety** from the very start. [4, 5]

To see how this works in practice, let’s use a concrete example with **Stock 
XYZ**, which is currently trading at **$48 per share**. You decide you would be 
happy to own XYZ, but only at a "bargain" price of **$45**. You sell one put 
option contract with a **$45 strike price** and receive a premium of **$2.00 per
share**, or **$200 total** for the contract. [1, 6, 7] To "secure" this trade, 
your broker will move **$4,500 cash** into a restricted reserve ($45 strike x 
100 shares) to ensure you can cover the purchase. [1, 6]

There are two primary outcomes for this trade. If Stock XYZ stays above $45 
until the **expiration date**, the option expires worthless; you keep your 
$4,500 and the $200 premium, realizing a quick profit. [1] However, if XYZ drops
to **$42**, you will be "assigned" the shares. You must buy 100 shares at the 
**$45 strike price** using your reserved cash. [1] Because you already collected
the $2.00 premium, your **effective cost basis** is actually **$43 per share** 
($45 strike - $2 premium). You now own a stock you wanted at a $5 discount from 
its original $48 price. [1]

However, you must respect the **significant risks and pitfalls** inherent in 
this strategy. The primary danger is a total price collapse; if XYZ plummeted to
**$10** due to a catastrophic event, you would still be legally obligated to buy
it at $45, resulting in a **permanent loss of capital**. [8] Additionally, 
options are **wasting assets**, meaning their **time value** shrinks every day 
as they approach expiration. [9, 10] You should also verify your **approval 
level** with your brokerage, as selling options typically requires a higher 
level of experience and net worth than simply buying shares. [2]

Your **practical takeaway** today is to only sell cash-secured puts on 
high-quality "blue-chip" companies or broad-market **index ETFs** that you are 
genuinely comfortable holding for the long haul. [11, 12] Use this tool as a 
gateway: if the market doesn't reach your price, you collect the income; if it 
does, you gain a new position at a discount. [1] By matching this strategy to 
your broader **asset allocation** goals, you can navigate market fluctuations 
with the discipline of a professional strategist. [13, 14]

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Cash-Secured Puts\"?",
    "back": "Get paid to wait for a stock to reach your target buy price — a popular income strategy. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Cash-Secured Puts matter to investors?",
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
    "label": "Cash-Secured Puts",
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
    "question": "Which statement best describes the core purpose of understanding \"Cash-Secured Puts\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Cash-Secured Puts\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
