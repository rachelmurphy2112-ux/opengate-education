import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'alternatives-1-3',
  courseId: 'alternatives-1',
  pathId: 'alternatives',
  order: 3,
  title: "Oil, Energy & Agricultural Commodities",
  duration: '5 min',
  description: "How energy and agricultural markets work and the forces that drive their prices.",
  videoScript: `Answer:
Welcome to our lesson on **Oil, Energy, and Agricultural Commodities**, where we
explore the essential physical building blocks of the global economy. In 
finance, **commodities** are basic physical goods that are interchangeable with 
others of the same type, such as crude oil, natural gas, wheat, and corn [1, 2].
These are classified as **alternative assets** because they are tangible goods 
rather than traditional securities like stocks or bonds [3]. Energy commodities 
are typically dominated by the costs of oil and gas, while agricultural 
products, sometimes called "softs," include food and industrial crops [4, 5].

For investors, these assets matter because they provide **instant 
diversification** and a powerful **hedge against inflation** [6, 7]. While 
traditional assets often fluctuate with the broad business cycle, commodity 
prices are driven by unique forces like global supply and demand or geopolitical
events [8]. Historically, adding commodities to a traditional portfolio of 
stocks and bonds has been shown to **add significant value** by narrowing the 
range of possible outcomes [9, 10]. They are particularly useful during periods 
of "agflation"—where food prices rise faster than general inflation—or during 
energy crises that trigger "cost-push" inflation [4, 8].

To see how this works in practice, let’s look at the **United States Oil Fund 
(USO)**, a popular Exchange-Traded Fund (ETF) [11]. Instead of taking delivery 
of physical barrels of oil, which would be nearly impossible for a retail 
investor to store, you can buy shares of this ETF on a standard stock exchange 
[12, 13]. The fund uses **futures contracts** to track the price of oil, 
allowing you to gain exposure to energy price movements with the same **market 
liquidity** as an individual stock [13, 14]. This structure makes it easy to 
enter or exit a position during normal trading hours without the burden of 
handling physical goods [12, 15].

However, investing in energy and agriculture carries **unique risks and 
pitfalls**. Commodities are notoriously **volatile** and are subject to 
"commodity risk," a type of market risk where prices swing wildly due to 
unpredictable supply shocks like wars, natural disasters, or energy crises [7, 
16, 17]. Unlike a stock that might pay dividends or a bond that pays interest, 
**physical commodities generate no cash flow** while you hold them [18]. You 
only make a profit if you can sell the asset for more than you paid, a concept 
often tied to the **"greater fool theory"** in speculative markets [19]. 
Furthermore, funds that use derivatives may experience **tracking error**, 
meaning the fund's price might not perfectly mirror the actual "spot" price of 
the underlying good [13, 20].

Your **practical takeaway** today is to view energy and agricultural commodities
as a "satellite" component of your overall **asset allocation** [21, 22]. 
Because of their high volatility, many professional managers suggest keeping 
these exposures small—for example, a **2% allocation** is a common weighting 
used for alternative assets to provide a margin of safety without overwhelming 
the portfolio [23, 24]. A smart way to begin is through a **passively managed 
index ETF** that tracks a broad basket of different goods, which allows you to 
follow the classic investing proverb: **"Don't put all your eggs in one 
basket"** [14, 24, 25].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Oil, Energy & Agricultural Commodities\"?",
    "back": "How energy and agricultural markets work and the forces that drive their prices. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Oil, Energy & matter to investors?",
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
    "label": "Oil, Energy",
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
    "question": "Which statement best describes the core purpose of understanding \"Oil, Energy & Agricultural Commodities\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Oil, Energy & Agricultural Commodities\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
