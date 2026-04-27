import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-3-4',
  courseId: 'crypto-3',
  pathId: 'crypto',
  order: 4,
  title: "Portfolio Allocation for Crypto",
  duration: '5 min',
  description: "How much crypto belongs in a diversified portfolio — position sizing, diversification within crypto, and rebalancing.",
  videoScript: `Answer:
Welcome to our lesson on **Portfolio Allocation for Crypto**, where we apply the
timeless principles of finance to the newest frontier of digital assets. **Asset
allocation** is the process of balancing risk versus reward by adjusting the 
percentage of each asset in your portfolio based on your personal risk tolerance
and goals [1]. In the context of digital finance, cryptocurrencies are now 
generally viewed as a **distinct asset class** [2]. According to **Modern 
Portfolio Theory (MPT)**, you shouldn't look at an asset's risk in isolation, 
but rather by how it contributes to the health and predictability of your 
**overall portfolio** [3].

Why does allocation matter so much for crypto? Adding a small amount of digital 
assets can provide **diversification**, which is often called the only "free 
lunch" in investing [4, 5]. Because Bitcoin and other tokens do not behave like 
conventional assets, they can potentially add value by **narrowing the range of 
possible outcomes** for your wealth over time [6, 7]. Many sophisticated 
investors use a **core-satellite strategy**, where they keep a stable "core" of 
index funds and bonds while treating crypto as a high-growth "satellite" 
component [8, 9].

To see how this works with a concrete example, let's look at the "2% rule." In 
December 2024, **BlackRock**, the world’s largest asset manager, recommended 
that interested investors consider allocating up to **2% of their portfolio** to
Bitcoin [10, 11]. Imagine you have a **$100,000 portfolio** traditionally split 
into 60% stocks and 40% bonds [12]. By shifting just a small fraction to 
crypto—investing **$2,000**—you gain exposure to the massive upside potential of
the blockchain without risking a total "wipe-out" of your life savings if the 
market turns bearish.

However, you must be prepared for **significant risks and unique pitfalls**. 
Cryptocurrency is famously volatile; for instance, in a single week in **May 
2022**, Bitcoin lost 20% of its value while some "altcoins" like Solana 
plummeted by **41%** [13]. Beyond market swings, there is a real risk of 
**permanent capital loss** due to technical errors. It is estimated that **20% 
of all bitcoins** are currently lost or inaccessible because owners lost their 
private keys [14]. Furthermore, the $18 billion bankruptcy of the **FTX 
exchange** in 2022 serves as a stark reminder that even large-scale platforms 
can fail, leaving investors with little recourse [15, 16].

Your **practical takeaway** today is to respect the classic investing proverb: 
"**Don't put all your eggs in one basket**" [17, 18]. If you choose to invest in
crypto, keep your allocation small—often between **1% and 5%**—to provide a 
**margin of safety** for your core wealth [10, 19]. Use a disciplined approach 
by **rebalancing** periodically; if a "bull market" makes your crypto holdings 
grow to 10% of your portfolio, sell the excess and move it back into safer 
"core" assets to maintain your target risk level [9, 20]. By treating crypto as 
a small piece of a larger puzzle, you can participate in the future of finance 
without derailing your long-term financial security.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Portfolio Allocation for Crypto\"?",
    "back": "How much crypto belongs in a diversified portfolio — position sizing, diversification within crypto, and rebalancing. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Portfolio Allocation for matter to investors?",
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
    "label": "Portfolio Allocation",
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
    "question": "Which statement best describes the core purpose of understanding \"Portfolio Allocation for Crypto\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Portfolio Allocation for Crypto\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
