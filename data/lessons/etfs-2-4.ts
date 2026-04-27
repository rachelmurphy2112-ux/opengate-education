import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-2-4',
  courseId: 'etfs-2',
  pathId: 'etfs',
  order: 4,
  title: "International Diversification with ETFs",
  duration: '5 min',
  description: "Why owning only US stocks is a concentration risk — and how to add the rest of the world.",
  videoScript: `Answer:
Welcome to our lesson on **International Diversification with ETFs**, where we 
explore how to look beyond your own borders to build a more resilient portfolio.
**International diversification** is the process of allocating capital across 
different geographic regions to reduce exposure to the risks associated with any
single country's economy [1, 2]. While many investors suffer from "home bias," 
geographic diversification allows you to capture the growth of markets in Asia, 
Europe, and Latin America while reducing overall volatility [2, 3]. This 
strategy is based on the principle that different markets perform differently in
various economic conditions, providing what many financial experts call the 
**"only free lunch"** in the investment game [4, 5].

For the modern investor, this matters because global exposure helps **narrow the
range of possible outcomes** for your wealth over time [2]. By spreading your 
investments worldwide, you ensure that a downturn in one nation's economy 
doesn't lead to a total financial "wipe-out" [6, 7]. Historical pioneers like 
economist John Maynard Keynes recognized this early, managing portfolios with up
to **75% in non-U.K. stocks** [3]. Today, the most efficient way to achieve this
is through **Exchange-Traded Funds (ETFs)**, which own diversified baskets of 
international assets and offer higher **market liquidity** than owning 
individual foreign securities [8].

To see how this works in practice, look at the **iShares MSCI Index Fund 
Shares** (formerly known as WEBS) [9]. Introduced in 1996, these funds were 
innovative because they originally tracked **17 different MSCI country 
indices**, giving casual investors instant access to foreign markets that were 
previously difficult to reach [9]. Instead of attempting to pick individual 
winning companies in Japan or Germany, an investor can simply buy an ETF that 
tracks a broad benchmark like the **MSCI World** or the **FTSE Global Equity 
Index Series** [10, 11]. These funds generally aim to hold each security in the 
index in its respective weight, often based on **market capitalization** [11].

However, international investing carries **unique risks and pitfalls** that you 
must respect. While diversification protects against the failure of a single 
company, it cannot prevent losses during a widespread global market decline [6, 
12]. Investors must also be wary of **tracking error**, or "jitter," where a 
fund’s actual performance deviates from the index it is attempting to mirror 
[13, 14]. This risk is significantly higher in **emerging markets**, where lower
liquidity can make it harder for fund managers to match the index perfectly 
[13]. Furthermore, some global indices can become **heavily concentrated** in a 
few giant multinational companies, which may reduce your actual level of 
diversity [15].

Your **practical takeaway** today is to utilize low-cost international index 
ETFs as a cornerstone of your **asset allocation** [10, 16]. Many sophisticated 
investors aim to "buy the market" by holding a collection of funds that 
represent the global economy in proportion to each country's market 
capitalization [17, 18]. To maintain a proper **margin of safety**, focus on 
funds with low **expense ratios**—some as low as 0.02%—to ensure that high 
management fees don't erode the benefits of your diversification [19, 20]. By 
combining a total domestic stock fund with a total international fund, you 
follow the classic proverb: **"don't put all your eggs in one basket"** [6, 21].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"International Diversification with ETFs\"?",
    "back": "Why owning only US stocks is a concentration risk — and how to add the rest of the world. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does International Diversification with matter to investors?",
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
    "label": "International Diversification",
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
    "question": "Which statement best describes the core purpose of understanding \"International Diversification with ETFs\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"International Diversification with ETFs\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
