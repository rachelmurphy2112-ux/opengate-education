import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-1-3',
  courseId: 'crypto-1',
  pathId: 'crypto',
  order: 3,
  title: "Bitcoin: Digital Gold",
  duration: '5 min',
  description: "The first and most important cryptocurrency — its design, scarcity, and investment thesis.",
  videoScript: `Answer:
Welcome to our lesson on **Bitcoin: Digital Gold**, where we explore the pioneer
of the cryptocurrency world and its emerging role in modern portfolios. Invented
in 2008 by an anonymous person or group known as **Satoshi Nakamoto**, Bitcoin 
is the world’s first **decentralized cryptocurrency** [1]. It operates on a 
specialized distributed ledger called a **blockchain**, which records 
transactions without the need for a central authority or single administrator 
[2]. Because its protocol strictly limits the total supply to **21 million 
coins**, it is frequently compared to physical gold as a "digital" version of a 
scarce, global asset [3-5].

This asset matters to investors because it is increasingly used as a **store of 
value** and a tool for **diversification** [6, 7]. While Chair of the Federal 
Reserve Jerome Powell has described Bitcoin as a digital competitor to gold, 
other financial leaders have recently labeled it the **"new gold"** [5]. Its 
institutional significance grew significantly in 2020 when major companies like 
**MicroStrategy** began acquiring Bitcoin as a **treasury reserve asset**, and 
by February 2021, its total market capitalization surpassed **$1 trillion** for 
the first time [8].

To understand how Bitcoin works in a real-world context, look at the launch of 
**spot Bitcoin ETFs in January 2024** [9, 10]. Before these funds existed, 
investors had to manage their own digital wallets and private keys, but now you 
can trade Bitcoin on a standard stock exchange with the same **market 
liquidity** as a traditional stock [9, 11]. Behind the scenes, the network 
remains secure through a process called **mining**, where computers collaborate 
to validate transactions and add a new "block" to the chain roughly every **10 
minutes** [12, 13].

However, investing in "digital gold" carries **extreme risks and unique 
pitfalls** that every investor must respect. The most prominent is 
**volatility**; for example, in a single week in May 2022, Bitcoin lost **20% of
its value** due to broader economic concerns [14]. Furthermore, Bitcoin 
transactions are **irreversible**, meaning a mistake cannot be corrected by a 
bank [15]. Security is also a major concern, as losing your **private key** 
means losing your investment forever—in fact, it is estimated that approximately
**20% of all bitcoins** are currently lost or inaccessible [16].

Your **practical takeaway** today is to treat Bitcoin as a specialized 
"satellite" component of your overall **asset allocation** rather than a core 
holding. Because it does not behave like traditional assets, it can add value by
**narrowing the range of possible outcomes** for a long-term portfolio, but only
in small doses [7, 9]. Many professional managers, including those at 
**BlackRock**, suggest that interested investors consider a disciplined 
allocation of no more than **2%** to digital assets [9, 17]. As with any 
high-risk investment, always follow the classic proverb: **"don't put all your 
eggs in one basket"** [18].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Bitcoin: Digital Gold\"?",
    "back": "The first and most important cryptocurrency — its design, scarcity, and investment thesis. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Bitcoin: Digital Gold matter to investors?",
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
    "label": "Bitcoin: Digital",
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
    "question": "Which statement best describes the core purpose of understanding \"Bitcoin: Digital Gold\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Bitcoin: Digital Gold\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
