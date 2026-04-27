import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-1-2',
  courseId: 'etfs-1',
  pathId: 'etfs',
  order: 2,
  title: "What Is an Index Fund?",
  duration: '5 min',
  description: "The investment vehicle that changed everything — and why owning the market beats picking stocks.",
  videoScript: `Answer:
Welcome to our lesson on **Index Funds**, one of the most effective tools for 
building long-term wealth [1]. An index fund is a type of mutual fund or 
exchange-traded fund (ETF) designed to follow a preset set of rules to replicate
the performance of a specific basket of underlying securities, such as a stock 
or bond market index [1, 2]. Unlike actively managed funds where managers try to
pick specific "winners," index funds provide broad exposure to an entire market 
segment, allowing you to "buy the market" rather than just a handful of 
individual stocks [1, 3].

Understanding why these funds matter is crucial because they are famously 
difficult for professional stock-pickers to beat consistently [1]. Academic 
research has found that most active investors underperform their relevant index 
once you factor in fees and taxes [1]. A major reason for this is **cost**: 
while the average large-cap active mutual fund might charge an expense ratio of 
**1.15%**, a U.S. large company index fund typically costs as little as 
**0.10%** [4]. Over time, these seemingly small differences in fees can result 
in significantly higher net returns for passive investors [4, 5].

To see how this works in practice, let’s look at the most famous example: an 
**S&P 500 index fund** [6]. This fund follows rules set by S&P Dow Jones Indices
to hold the 500 largest publicly traded companies in the U.S. proportionately to
their **market capitalization** [6-8]. If a single company represents 7% of the 
total value of those 500 firms, the index fund will invest approximately 7% of 
its assets in that specific stock [7]. This automated process ensures you own a 
representative slice of the American economy without needing to analyze various 
stocks or wait for a manager to recognize a market "mistake" [1, 6, 9].

However, index funds involve **risks and pitfalls** that you must respect. 
Because many popular indices are market-cap weighted, they can become heavily 
concentrated in a few giant companies, which may reduce your overall 
diversification and increase volatility [10]. Additionally, because these funds 
must periodically rebalance their holdings to match the index, they are 
vulnerable to **"index front running"** [11]. This occurs when algorithmic 
traders use fast technology to anticipate the fund's large rebalancing trades, a
legal practice estimated to cost S&P 500 index fund investors between **21 and 
28 basis points** every year [11].

Your **practical takeaway** today is to use index funds as the "core" of your 
**asset allocation** to achieve instant diversification at the lowest possible 
cost [1, 12]. By holding funds that track broad indices like the **Wilshire 
5000**, you follow the classic investing proverb: "**don't put all your eggs in 
one basket**" [10, 13]. For most retail investors, the simplest path to a 
balanced portfolio is to combine a broad-based stock index fund with a bond 
index fund, providing a **margin of safety** that protects your principal from 
the failure of any single company or industry [12, 14, 15].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"What Is an Index Fund?\"?",
    "back": "The investment vehicle that changed everything — and why owning the market beats picking stocks. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does What Is an matter to investors?",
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
    "question": "Which statement best describes the core purpose of understanding \"What Is an Index Fund?\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"What Is an Index Fund?\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
