import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-2-2',
  courseId: 'crypto-2',
  pathId: 'crypto',
  order: 2,
  title: "Reading Crypto Charts & On-Chain Data",
  duration: '5 min',
  description: "Technical analysis meets blockchain transparency — the unique data tools available in crypto.",
  videoScript: `Answer:
Welcome to our lesson on **Reading Crypto Charts and On-Chain Data**, where we 
bridge the gap between price patterns and the actual activity on the blockchain.
**Technical analysis** is the study of past market data, primarily price and 
volume, to forecast future movements, while **on-chain data** involves examining
the public distributed ledger for real-time network activity [1, 2]. 
Understanding these tools is vital because cryptocurrency markets operate **24 
hours a day, seven days a week**, and are characterized by much higher 
volatility than traditional stocks [3, 4]. By combining these insights, you can 
move beyond mere speculation and base your decisions on the underlying mechanics
of the **decentralized financial system** [5, 6].

To read a crypto chart, you must first master the **Japanese candlestick**, 
which displays the open, close, high, and low prices for a specific time 
interval [7, 8]. A "hollow" or green candle typically shows that an asset closed
higher than it opened, while a "filled" or red candle indicates a price drop [8,
9]. Traders often overlay these charts with **moving averages**, which smooth 
out short-term fluctuations to highlight longer-term trends or cycles [10, 11]. 
A common strategy involves watching for a **breakout**, where the price 
forcefully penetrates an area of prior support or resistance, often signaling 
the start of a new directional trend [12].

Unlike traditional finance, crypto allows you to peer inside the network using 
**blockchain explorers** to view individual blocks, public addresses, and 
transaction volumes [13]. This **on-chain data** provides unique metrics like 
**Total Value Locked (TVL)**, which measures the amount of capital committed to 
decentralized protocols and peaked at a staggering **$178 billion** in late 2021
[6, 14]. You can also track "whale" movements, as the public record allows for 
**chain analysis** to identify if large quantities of coins are being moved to 
exchanges, potentially signaling an upcoming sell-off [15, 16]. This level of 
**transparency** is a core feature of the blockchain that fundamental analysts 
use to evaluate the health of a digital ecosystem [17, 18].

Let’s look at a concrete example of these tools in action during the **market 
volatility of May 2022**. In a single week, Bitcoin lost **20% of its value** 
and Ethereum dropped by **26%** [4, 19]. A chart reader might have seen the 
price drop below a long-held **support level**, while an on-chain analyst could 
have observed a sudden decline in the TVL of major DeFi protocols as investors 
moved into **stablecoins** like USDS (formerly DAI) [6, 20, 21]. By watching 
both the price "zigzag" of lower highs and the network's shifting collateral 
levels, an investor could have better anticipated the scope of the market 
retreat [14, 22].

However, you must be aware of **significant risks and pitfalls** when 
interpreting this data. Technical analysis is often criticized for having 
**limited predictive power**, as different indicators can produce contradictory 
signals from the same data set [2, 23]. Furthermore, crypto markets are prone to
**scams like "rug pulls,"** where developers inflate a project's metrics 
on-chain before disappearing with the invested capital [24, 25]. You also face 
the risk of **irreversible transactions** and the permanent loss of assets if 
you lose your private key—an error that has already resulted in an estimated 
**20% of all bitcoins** being lost forever [26, 27].

Your **practical takeaway** today is to use these analytical models as a guide 
for **diversification** rather than a crystal ball. Never rely on a single chart
pattern or network metric; instead, integrate multiple indicators to find a 
**margin of safety** for your entries [28, 29]. Because of the extreme risks, 
treat digital assets as a "satellite" component of your **asset allocation**, 
with many institutional leaders suggesting a disciplined allocation of no more 
than **2% of your total portfolio** [30, 31]. Always follow the classic 
investing proverb: "**don't put all your eggs in one basket**" [32, 33].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Reading Crypto Charts & On-Chain Data\"?",
    "back": "Technical analysis meets blockchain transparency — the unique data tools available in crypto. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Reading Crypto Charts matter to investors?",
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
    "label": "Reading Crypto",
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
    "question": "Which statement best describes the core purpose of understanding \"Reading Crypto Charts & On-Chain Data\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Reading Crypto Charts & On-Chain Data\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
