import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-2-3',
  courseId: 'etfs-2',
  pathId: 'etfs',
  order: 3,
  title: "Three-Fund Portfolio Strategy",
  duration: '5 min',
  description: "One of the most elegant investing strategies ever devised — global diversification in three funds.",
  videoScript: `Answer:
Welcome to our lesson on the **Three-Fund Portfolio Strategy**, a cornerstone of
passive investing that simplifies building long-term wealth. This strategy is a 
practical implementation of **asset allocation**, which attempts to balance risk
versus reward by adjusting the percentage of different asset classes in your 
portfolio based on your goals and time frame [1]. A three-fund portfolio 
typically consists of three broad-market **index funds** or **Exchange-Traded 
Funds (ETFs)**: a Total U.S. Stock Market index, a Total International Stock 
Market index, and a Total U.S. Bond Market index [2, 3]. By holding these three 
funds, you effectively "buy the market" rather than trying to pick individual 
winners [4].

For investors, this strategy matters because it provides **maximum 
diversification**—often called the only "free lunch" in finance—at an extremely 
low cost [5, 6]. Broad-based index ETFs are designed for simplicity and 
efficiency, with some offering annual **expense ratios as low as 0.02%** [7]. 
This is a massive advantage compared to the **1.15% average fee** charged by 
actively managed mutual funds, which research consistently shows struggle to 
outperform their benchmarks after accounting for costs [4, 8]. By keeping fees 
low and avoiding "style drift," you ensure that more of your money stays in your
account to benefit from the power of **compound interest** [9, 10].

To see how this works in practice, imagine you have a **$100,000 portfolio** and
a moderate **risk tolerance**. Following a classic **60/40 allocation**, you 
might put 60% into stocks and 40% into bonds [11]. Within that stock portion, 
you could allocate $40,000 to a U.S. total market ETF (like VTI) and $20,000 to 
an international fund, while putting the final $40,000 into a total bond market 
ETF (like LQD) [3]. This simple structure allows you to participate in global 
growth while maintaining a **margin of safety** through your bond holdings, 
which generally suffer from less day-to-day volatility than equities [12, 13].

However, even a well-diversified three-fund portfolio carries **key risks and 
pitfalls**. While diversification protects against the failure of a single 
company, it cannot prevent losses during a widespread market decline, such as 
the **May 2022 retreat** where Bitcoin lost 20% and major tech stocks plummeted 
[14, 15]. Additionally, index funds are vulnerable to **"index front running,"**
where algorithmic traders use fast technology to anticipate rebalancing trades, 
costing S&P 500 index fund investors an estimated **21 to 28 basis points** 
every year [16]. Investors also face **inflation risk**, where rising prices 
reduce the purchasing power of the fixed interest earned on the bond portion of 
the portfolio [17, 18].

Your **practical takeaway** today is to use the three-fund strategy as the 
"core" of your **asset allocation** [19]. Because different assets perform 
differently in various economic conditions, you must follow the classic proverb:
"**Don't put all your eggs in one basket**" [5, 20]. As your life circumstances 
or goals change, you should practice **periodic rebalancing** to bring your 
portfolio back to its target percentages [21]. This disciplined approach helps 
you avoid the common pitfall of making irrational decisions based on market 
fears and keeps you focused on long-term participation in the growth of the 
global economy [22, 23].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Three-Fund Portfolio Strategy\"?",
    "back": "One of the most elegant investing strategies ever devised — global diversification in three funds. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Three-Fund Portfolio Strategy matter to investors?",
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
    "label": "Three-Fund Portfolio",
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
    "question": "Which statement best describes the core purpose of understanding \"Three-Fund Portfolio Strategy\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Three-Fund Portfolio Strategy\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
