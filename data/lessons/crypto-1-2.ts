import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-1-2',
  courseId: 'crypto-1',
  pathId: 'crypto',
  order: 2,
  title: "How Blockchain Works",
  duration: '6 min',
  description: "The distributed ledger technology behind every cryptocurrency — explained without jargon.",
  videoScript: `Answer:
Welcome to our lesson on **How Blockchain Works**, the revolutionary technology 
that is reshaping the landscape of modern finance. At its core, a **blockchain**
is an open, distributed ledger that records transactions between parties in a 
verifiable and permanent way [1]. It consists of a continuously growing list of 
records, called **blocks**, which are linked and secured using advanced 
cryptography [1]. Unlike a traditional bank ledger, which is controlled by a 
single institution, a blockchain operates as a **decentralized system** without 
a central authority or administrator [2].

For investors, understanding blockchain matters because it is the fundamental 
architectural foundation for **cryptocurrencies** and **Decentralized Finance 
(DeFi)** [3, 4]. This technology enables **tokenization**, the process of 
turning physical assets like real estate or private equity into blockchain-based
tokens, potentially making these traditionally illiquid assets more accessible 
to everyday investors [5]. The scale of this shift is immense; total collateral 
levels across DeFi protocols reached a peak of **$178 billion** in late 2021 
[6].

To understand how it works in practice, let’s look at the **Bitcoin 
blockchain**. When a transaction is made, it is broadcast to a network of 
computers, or **nodes**, each of which maintains an independent copy of the 
ledger for verification [7, 8]. These transactions are grouped into blocks, with
a new one created roughly every **10 minutes** [8, 9]. Each block contains a 
unique cryptographic "hash" of the previous block, chaining them together 
chronologically [2]. This structure makes modifications extremely difficult, as 
altering one block would require changing every subsequent block in the chain 
[10].

However, investing in blockchain-based assets carries **significant risks and 
unique pitfalls**. One of the most critical is **irreversibility**; because 
there is no central intermediary, an incorrect or fraudulent transaction cannot 
be easily corrected, if at all [11]. Furthermore, the security of your 
investment depends entirely on your **private key**. If you lose this key, you 
lose access to your assets permanently—in fact, it is estimated that 
approximately **20% of all bitcoins** are currently lost [12]. Investors must 
also watch out for "rug pulls" and coding exploits, which accounted for **half 
of all cryptocurrency crime** in 2021 [13].

Your **practical takeaway** today is to view blockchain assets as a high-risk, 
high-reward component of a modern **asset allocation**. Due to extreme 
volatility—such as in May 2022 when Bitcoin lost **20% of its value** in a 
single week—many institutional leaders suggest a disciplined approach [14]. For 
example, the world's largest asset manager, BlackRock, has recommended that 
interested investors consider a small allocation, such as **2% of their 
portfolio**, to these digital assets [15, 16]. Treat blockchain not as a 
replacement for your core holdings, but as a specialized "satellite" designed to
provide exposure to the future of financial technology.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"How Blockchain Works\"?",
    "back": "The distributed ledger technology behind every cryptocurrency — explained without jargon. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does How Blockchain Works matter to investors?",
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
    "label": "How Blockchain",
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
    "question": "Which statement best describes the core purpose of understanding \"How Blockchain Works\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"How Blockchain Works\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
