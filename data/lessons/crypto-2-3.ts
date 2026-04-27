import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-2-3',
  courseId: 'crypto-2',
  pathId: 'crypto',
  order: 3,
  title: "Crypto Market Cycles (Halving, Bull/Bear)",
  duration: '5 min',
  description: "Bitcoin's four-year halving cycle and how it has historically driven crypto market cycles.",
  videoScript: `Answer:
Welcome to our lesson on **Crypto Market Cycles**, the recurring patterns of 
expansion and contraction that define the digital asset landscape. Unlike 
traditional markets, cryptocurrency history is marked by distinct periods of 
rapid growth and sharp retractions, such as the major bubbles and crashes seen 
in 2013, 2017, and 2021 [1]. A **bull market** occurs when prices and investor 
optimism soar, while a **bear market** is characterized by a significant 
downtrend and waning confidence [2]. These cycles matter because they are driven
by a unique mechanism known as the **Bitcoin halving**, which regulates the 
supply of the world’s largest cryptocurrency and often acts as a catalyst for 
broader market movements [2].

To understand how these cycles work, we must look at Bitcoin’s **issuance 
schedule**. Bitcoin is designed with a strict supply limit of **21 million 
coins** [3, 4]. New coins enter circulation through **mining**, where computers 
validate transactions to earn a "block reward" approximately every **10 
minutes** [3-5]. However, this reward is **halved every 210,000 blocks** [3, 4].
For example, the reward started at ₿50 per block in 2009 and has decreased over 
time to **₿3.125** as of 2025 [3, 4]. Historically, as the date of a halving 
approaches, the restricted supply leads to an increase in the total 
**cryptocurrency market capitalization**, which is often followed by a period of
correction [2, 6].

A concrete example of this cycle in action occurred during the **2021-2024 
period**. The total value of all cryptocurrencies reached a staggering **$2 
trillion** at the end of 2021, but this value **halved just nine months later** 
as the market entered a bearish phase [7]. Following this downturn, the market 
cycled back toward growth, and by **December 2024**, the price of Bitcoin 
reached a historic milestone of **$100,000** for the first time [8, 9]. Because 
Bitcoin historically dominates at least **50% of the total market 
capitalization**, its cycles typically dictate the movement of **altcoins**, 
which often experience even more extreme price swings during these transitions 
[6, 7, 10].

However, investors must be wary of the **significant risks and pitfalls** 
inherent in these cycles. The most prominent is **extreme volatility**; in just 
one week in May 2022, Bitcoin lost **20% of its value**, while altcoins like 
**Solana and Cardano plummeted by 41% and 35%** respectively [7]. Furthermore, 
these cycles are highly sensitive to global forces like **inflation forecasts**,
making them "intertwined" with traditional capital markets [7]. Beyond price 
action, there is also the risk of **permanent capital loss** due to exchange 
failures—such as the **$18 billion bankruptcy of FTX**—or the loss of **private 
keys**, with an estimated **20% of all bitcoins** currently inaccessible [8, 11,
12].

Your **practical takeaway** today is to use market cycles as a tool for 
**disciplined asset allocation** rather than a reason to speculate. Because 
digital assets do not behave like traditional securities, they can add value to 
a portfolio by **narrowing the range of possible outcomes**, but only when held 
in small proportions [8, 13]. To maintain a proper **margin of safety**, many 
institutional leaders, including those at **BlackRock**, suggest that interested
investors consider a small allocation—typically around **2% of their total 
portfolio**—to digital assets [8]. 

Always follow the classic investing proverb: "**Don't put all your eggs in one 
basket**" [14]. Diversify your holdings across different asset classes, utilize 
**cold storage** to protect your long-term investments from hacks, and never 
invest capital that you are not prepared to lose during a bear market cycle 
[14-17]. Understanding the "rhythm" of the halving and the resulting market 
swings will help you stay focused on your long-term financial goals without 
being derailed by short-term volatility.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Crypto Market Cycles (Halving, Bull/Bear)\"?",
    "back": "Bitcoin's four-year halving cycle and how it has historically driven crypto market cycles. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Crypto Market Cycles matter to investors?",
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
    "label": "Crypto Market",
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
    "question": "Which statement best describes the core purpose of understanding \"Crypto Market Cycles (Halving, Bull/Bear)\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Crypto Market Cycles (Halving, Bull/Bear)\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
