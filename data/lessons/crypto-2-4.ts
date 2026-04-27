import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-2-4',
  courseId: 'crypto-2',
  pathId: 'crypto',
  order: 4,
  title: "Risk Management in Crypto",
  duration: '5 min',
  description: "Position sizing, stop losses, and portfolio limits for the most volatile asset class on earth.",
  videoScript: `Answer:
Welcome to our lesson on **Risk Management in Crypto**, the disciplined process 
of protecting your capital within a **distinct asset class** known for extreme 
price swings [1, 2]. While the goal of many investors is high returns, effective
risk management focuses on assembling a portfolio where expected returns are 
balanced against your specific **risk tolerance**, goals, and time frame [3, 4].
This strategy involves shifting the focus from the performance of individual 
tokens to the risk characteristics of your overall portfolio to ensure a single 
market crash doesn't lead to a total financial "wipe-out" [3, 5].

This discipline matters because the cryptocurrency market is significantly more 
volatile than traditional financial assets like stocks or bonds [2]. For 
instance, during a single week in **May 2022**, while the Nasdaq tech index fell
7.6%, **Bitcoin lost 20% of its value** and Ethereum dropped by 26% [2]. Smaller
"altcoins" can be even more volatile; in that same week, Solana and Cardano 
plummeted by **41% and 35%** respectively [2]. Without a management plan, these 
rapid drawdowns often trigger panic selling, causing investors to realize 
permanent losses during a bearish cycle [2, 6].

To manage these swings, sophisticated investors often employ a **core-satellite 
asset allocation** strategy [7]. In this model, you maintain a "core" of stable 
traditional investments—such as diversified index funds or bonds—while treating 
crypto as a small "satellite" designed for high-growth exposure [7, 8]. A 
concrete example of this in the real world is the recommendation from 
**BlackRock**, the world’s largest asset manager; they have suggested that 
interested investors consider a disciplined allocation of no more than **2% of 
their total portfolio** to digital assets like Bitcoin [2, 9].

Beyond market volatility, you must manage **unique technical risks** that do not
exist in traditional banking or brokerage environments [10]. In the world of 
crypto, your ownership is proven by a **private key**; if you lose this key or 
discard the hardware storing it, your investment is lost forever with no 
customer support to recover it [11, 12]. This is a massive pitfall, as 
blockchain transactions are **irreversible**, and blockchain analysts currently 
estimate that approximately **20% of all bitcoins** are already permanently lost
or inaccessible [11, 13].

Investors must also stay vigilant against **fraud and scams**, which are 
prolific in decentralized finance (DeFi) and among speculative "memecoins" [14, 
15]. In 2021 alone, **half of all cryptocurrency crime** was related to DeFi, 
often through "rug pulls" where developers promote a project and then vanish 
with the invested capital [15]. Unlike a traditional bank account, crypto assets
generally have **no government guarantee** or statutory compensation if an 
exchange fails, as seen in the $18 billion bankruptcy of **FTX** in 2022 
[16-18].

Your **practical takeaway** today is to follow the classic investing proverb: 
"**Don't put all your eggs in one basket**" [19]. Limit your crypto exposure to 
a small, manageable percentage of your total wealth and practice **periodic 
rebalancing**—if your crypto holdings grow significantly during a bull run, sell
a portion to return to your original target allocation [20, 21]. Finally, 
utilize **cold storage** to keep your long-term private keys offline and never 
invest more capital than you are prepared to lose entirely [2, 22].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Risk Management in Crypto\"?",
    "back": "Position sizing, stop losses, and portfolio limits for the most volatile asset class on earth. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Risk Management in matter to investors?",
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
    "label": "Risk Management",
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
    "question": "Which statement best describes the core purpose of understanding \"Risk Management in Crypto\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Risk Management in Crypto\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
