import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-3-1',
  courseId: 'crypto-3',
  pathId: 'crypto',
  order: 1,
  title: "What Is DeFi?",
  duration: '6 min',
  description: "Decentralized Finance — the blockchain-based financial system with no banks, no intermediaries, and no sleep.",
  videoScript: `Answer:
Welcome to our lesson on **Decentralized Finance**, or **DeFi**. DeFi is a 
revolutionary shift in finance that provides financial instruments and services 
through **smart contracts** on programmable, permissionless blockchains, 
effectively reducing the need for traditional intermediaries like banks or 
brokerages [1]. This matter to investors because it introduces global 
**accessibility**, allowing anyone with an internet connection to lend, borrow, 
or trade assets without a central authority or the need to comply with 
traditional Know Your Customer (KYC) regulations [2, 3]. To understand the scale
of this movement, total collateral across DeFi protocols reached a massive peak 
of **$178 billion** in November 2021 [4].

The "internal plumbing" of DeFi relies on **programmability and composability**,
often referred to as "**money Legos**" because developers can link different 
protocols together like building blocks to create complex financial services [2,
5]. Instead of a bank manager approving a loan, a **smart contract**—a computer 
program that automatically executes actions based on preset terms—handles the 
entire transaction [1, 6]. These protocols typically run on open-source 
software, meaning the code is visible to all and managed by a decentralized 
community rather than a single corporation [7, 8].

To see how this works in practice, let’s look at a lending protocol like 
**Aave**. In this environment, you can act as a lender by depositing digital 
assets—such as **stablecoins** like USDC or **USDS** (formerly DAI)—into a 
**liquidity pool** [9, 10]. Borrowers can then take loans from this pool by 
providing their own digital assets as collateral [10]. The smart contract 
automatically adjusts the interest rates in real-time based on the immediate 
supply and demand for the asset [10]. Investors often engage in "**yield 
farming**," which involves moving their capital between different protocols to 
maximize their total yield, which can include interest payments and additional 
token rewards [11].

However, the "freewheeling" world of DeFi carries **significant risks and unique
pitfalls**. Unlike a traditional bank account, there is **no government 
guarantee** (like the FDIC) for assets held in these protocols [1, 12]. Because 
blockchain transactions are **irreversible**, an incorrect or fraudulent 
transaction cannot be easily corrected [13]. The most common danger is **coding 
errors or bugs**; since the code is public, hackers can identify and exploit 
vulnerabilities to drain funds [1, 14]. A famous example is the "DAO" hack, 
which resulted in the loss of **$50 million** [14]. Investors must also be wary 
of "**rug pulls**," where developers promote a project and then vanish with the 
invested capital [15].

Your **practical takeaway** today is to treat DeFi as a high-risk, high-reward 
"satellite" component of your overall **asset allocation**. Due to the extreme 
technical risks and volatility, many institutional leaders suggest a disciplined
approach, such as allocating only **2% of your total portfolio** to digital 
assets [16, 17]. To maintain a **margin of safety**, always research a 
protocol's **Total Value Locked (TVL)** to assess its stability and use 
reputable tools like **MetaMask** for your interactions [4, 10]. Most 
importantly, follow the classic investing proverb: "**Don't put all your eggs in
one basket**" [18]. Diversifying across several established protocols can help 
ensure that one single exploit doesn't "wipe out" your entire investment.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"What Is DeFi?\"?",
    "back": "Decentralized Finance — the blockchain-based financial system with no banks, no intermediaries, and no sleep. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does What Is DeFi? matter to investors?",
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
    "question": "Which statement best describes the core purpose of understanding \"What Is DeFi?\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"What Is DeFi?\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
