import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'alternatives-1-4',
  courseId: 'alternatives-1',
  pathId: 'alternatives',
  order: 4,
  title: "How to Invest in Commodities",
  duration: '4 min',
  description: "ETFs, futures, mining stocks, and physical — the practical ways to gain commodity exposure.",
  videoScript: `Answer:
Welcome to our lesson on **How to Invest in Commodities**, a guide to adding 
physical building blocks to your investment strategy. In the world of finance, 
**commodities are basic physical goods** that are interchangeable with others of
the same type, such as precious metals, energy sources, and agricultural 
products [1, 2]. Unlike stocks, which represent ownership in a company, or 
bonds, which are loans to an issuer, commodities are **alternative assets** that
derive value from their utility and rarity in the global economy [3-5]. Common 
examples include "hard" commodities like gold and crude oil, as well as "soft" 
commodities like corn, wheat, and coffee [1, 6, 7].

For investors, commodities matter because they provide **instant 
diversification** and can act as a powerful **hedge against inflation** [8-10]. 
While traditional assets like stocks and bonds often fluctuate based on 
corporate earnings or interest rates, commodity prices are driven by different 
forces, such as global supply and demand or geopolitical events [11-13]. 
Historically, adding commodities to a traditional portfolio mix has been shown 
to **add value and narrow the range of possible outcomes** [14, 15]. For 
instance, during periods of high inflation where the purchasing power of money 
falls, tangible goods like precious metals often retain their intrinsic value 
[10, 16, 17].

To understand how to invest without actually hauling barrels of oil into your 
garage, let’s look at a concrete example using **Exchange-Traded Funds (ETFs)**.
Instead of buying and storing physical bars of gold, which is costly and 
illiquid, an investor can purchase shares of a commodity-backed trust like 
**SPDR Gold Shares** [7, 18, 19]. In this specific fund, each share is designed 
to represent **one-tenth of an ounce of gold** held in a secure vault [18]. This
allows you to track the metal's price with the same ease as buying a single 
stock on an exchange, providing the **market liquidity** that physical ownership
lacks [7, 20].

However, investing in commodities carries **significant risks and unique 
pitfalls**. First, commodities are notoriously **volatile**; their prices can 
swing wildly based on unpredictable supply shocks like natural disasters, wars, 
or sudden energy crises [21, 22]. Second, unlike stocks that pay dividends or 
bonds that pay interest, **physical commodities do not generate cash flow** 
while you hold them [5, 23]. You only make a profit if you can sell the asset to
someone else for a higher price later—a concept often tied to the **"greater 
fool theory"** in speculative markets [24, 25]. Additionally, some ETFs use 
derivatives like futures contracts to track prices, which can lead to **tracking
errors** where the fund's price doesn't perfectly match the physical "spot" 
price of the good [26, 27].

Your **practical takeaway** today is to view commodities as a "satellite" 
portion of your portfolio rather than the core. Because of their volatility, 
many financial frameworks suggest a small allocation to help stabilize long-term
returns without overwhelming your portfolio with risk [28, 29]. A smart way to 
start is through a **passively managed index ETF** that tracks a broad basket of
different commodities [7, 30]. This approach allows you to follow the classic 
investing proverb: **"Don't put all your eggs in one basket"**, ensuring that a 
crash in one specific market, like wheat or natural gas, doesn't wipe out your 
entire investment [31].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"How to Invest in Commodities\"?",
    "back": "ETFs, futures, mining stocks, and physical — the practical ways to gain commodity exposure. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does How to Invest matter to investors?",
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
    "label": "How to",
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
    "question": "Which statement best describes the core purpose of understanding \"How to Invest in Commodities\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"How to Invest in Commodities\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
