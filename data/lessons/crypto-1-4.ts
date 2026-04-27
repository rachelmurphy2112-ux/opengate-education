import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-1-4',
  courseId: 'crypto-1',
  pathId: 'crypto',
  order: 4,
  title: "Ethereum & Smart Contracts",
  duration: '5 min',
  description: "The programmable blockchain that enabled DeFi, NFTs, and the broader crypto ecosystem.",
  videoScript: `Answer:
Welcome to our lesson on **Ethereum and Smart Contracts**, the programmable 
foundation of the modern digital economy. While Bitcoin is often compared to 
"digital gold," a simple ledger for tracking value, **Ethereum** is a 
decentralized global computer [1-3]. Launched in 2015, it introduced the world 
to **smart contracts**: computer programs stored on the blockchain that 
automatically execute, control, or document actions according to the terms of an
agreement [2, 4, 5]. These contracts eliminate the need for a trusted 
middleman—like a bank or a lawyer—allowing parties who don't know each other to 
transact with total confidence that the code will perform exactly as written [4,
6, 7].

For investors, Ethereum matters because it is the primary architecture for 
**Decentralized Finance (DeFi)** and **Non-Fungible Tokens (NFTs)** [4, 6, 8]. 
By using Ethereum, developers have built an entirely new financial system where 
users can lend, borrow, and earn interest in "savings-like" accounts without a 
central authority [6, 9]. The scale of this movement is massive; total 
collateral levels across these protocols reached a peak of **$178 billion** in 
November 2021 [10]. In September 2022, Ethereum completed a historic upgrade 
known as **"the Merge,"** which transitioned the network to a "proof-of-stake" 
system, reducing its energy consumption by an estimated **99.9%** [11, 12].

To see how this works in practice, let’s look at a lending protocol like 
**Aave** [2, 13]. Instead of a bank manager approving a loan, a smart contract 
manages a "liquidity pool" of digital assets [13, 14]. If you deposit funds, the
contract automatically pays you interest; if you want to borrow, the contract 
ensures you provide enough collateral to back the loan [13]. Another real-world 
example is **MakerDAO** (recently rebranded as Sky), which uses smart contracts 
to manage a stablecoin called USDS (formerly DAI) [15]. This decentralized 
system maintains a circulating supply of approximately **$9 billion** without a 
central bank [15].

However, investing in the Ethereum ecosystem carries **significant risks and 
unique pitfalls**. Because "code is law," any **coding error or bug** in a smart
contract can be exploited by hackers [6, 16]. A famous example is the 2016 "DAO"
hack, where an attacker drained **$50 million** in assets before the community 
intervened [17]. Furthermore, blockchain transactions are **irreversible**; if 
you send money to the wrong address or lose your "private key," there is no 
customer support to recover your funds [16, 18, 19]. Investors must also face 
**extreme volatility**; for instance, Ethereum lost **26% of its value** in a 
single week in May 2022 [20].

Your **practical takeaway** today is to view Ethereum as a high-reward, 
high-risk "technology" allocation within your broader **asset allocation** [20, 
21]. Because its value is driven by the utility of the apps built on top of it, 
many institutional leaders, including those at **BlackRock**, suggest that 
interested investors consider a disciplined allocation—often around **2% of a 
portfolio**—to digital assets [21]. To get started safely, use a reputable 
digital wallet like **MetaMask** to interact with the network, and always follow
the classic investing proverb: **"Don't put all your eggs in one basket"** [13, 
22]. Diversifying across different protocols and asset classes is essential to 
provide a **margin of safety** for your wealth [23, 24].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Ethereum & Smart Contracts\"?",
    "back": "The programmable blockchain that enabled DeFi, NFTs, and the broader crypto ecosystem. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Ethereum & Smart matter to investors?",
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
    "label": "Ethereum &",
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
    "question": "Which statement best describes the core purpose of understanding \"Ethereum & Smart Contracts\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Ethereum & Smart Contracts\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
