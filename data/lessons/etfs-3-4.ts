import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-3-4',
  courseId: 'etfs-3',
  pathId: 'etfs',
  order: 4,
  title: "Leveraged & Inverse ETFs",
  duration: '5 min',
  description: "The most misunderstood products in ETF land — how they work, why they decay, and when they destroy wealth.",
  videoScript: `Answer:
Welcome to our lesson on **Leveraged and Inverse ETFs**, the high-octane tools 
of the trading world designed for amplification and hedging. A **leveraged ETF**
(LETF) uses financial engineering—including equity swaps, derivatives, and 
futures contracts—to seek a daily return that corresponds to a multiple (such as
2x or 3x) of an index's performance [1]. Meanwhile, an **inverse ETF** is built 
to provide the opposite (inverse) return of a benchmark, allowing investors to 
profit when a market index falls [1]. These matter to investors because they 
provide a way to speculate on short-term moves or protect a portfolio from 
downturns without the complexity of opening a margin account or short-selling 
individual stocks [2, 3].

To understand how they work, let’s look at a concrete example using a **3x 
Leveraged S&P 500 ETF**. If the S&P 500 index rises by **1% in a single day**, 
the 3x leveraged fund is designed to return **3%** [1]. Conversely, an **inverse
S&P 500 ETF** would aim to gain **1%** if the index itself dropped by 1% that 
day [1]. These "internal mechanics" rely on the fund issuer, such as 
**ProShares** or **Direxion**, entering into daily contracts with large banks to
replicate these specific price movements [1, 4]. Because they are traded on 
major exchanges like regular stocks, they offer high **market liquidity** and 
can be bought or sold throughout the trading day [2, 5].

However, these funds carry a **significant risk** known as the "volatility tax" 
due to their **daily rebalancing** [1]. Because these ETFs reset their leverage 
every day—effectively selling after losses and buying after gains—their 
performance over long periods can deviate wildly from the underlying index [1]. 
For example, in a seesawing market where an index goes up 10% one day and down 
10% the next, a leveraged fund will lose more value than a standard index fund 
due to the math of compounding [1]. This makes them **unsuitable for long-term 
holding**; they are strictly short-term trading vehicles [6].

Beyond the volatility decay, you must also be aware of **counterparty risk** 
[7]. Since many of these funds use "synthetic" replication—owning derivatives 
rather than the actual underlying stocks—the fund is dependent on the financial 
health of the institutions providing those swaps [7, 8]. If a contract provider 
fails, the ETF could suffer losses regardless of what the index is doing [7]. 
Furthermore, the **expense ratios** for these niche products are typically much 
higher than the 0.02% charged by broad-market "core" ETFs, as the cost of 
managing complex derivatives is passed on to the investor [9].

Your **practical takeaway** today is to treat leveraged and inverse ETFs as 
"tactical" instruments rather than "strategic" core holdings [10]. To maintain a
proper **margin of safety**, most professional advisors suggest keeping these 
high-risk positions as a tiny "satellite" portion of your wealth, while keeping 
the vast majority of your assets in low-cost, diversified index funds [11, 12]. 
Always respect the classic investing proverb: "**don't put all your eggs in one 
basket**" [13]. If you choose to use these tools, monitor them daily and never 
invest capital that you cannot afford to lose in a sharp market reversal.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Leveraged & Inverse ETFs\"?",
    "back": "The most misunderstood products in ETF land — how they work, why they decay, and when they destroy wealth. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Leveraged & Inverse matter to investors?",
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
    "label": "Leveraged &",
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
    "question": "Which statement best describes the core purpose of understanding \"Leveraged & Inverse ETFs\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Leveraged & Inverse ETFs\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
