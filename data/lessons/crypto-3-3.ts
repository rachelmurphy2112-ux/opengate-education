import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-3-3',
  courseId: 'crypto-3',
  pathId: 'crypto',
  order: 3,
  title: "NFTs & Digital Ownership",
  duration: '5 min',
  description: "Non-fungible tokens explained — what they actually are, what they aren't, and their investment reality.",
  videoScript: `Answer:
Welcome to our lesson on **NFTs and Digital Ownership**, a new frontier in the 
world of digital assets. **Non-fungible tokens (NFTs)** are digital assets that 
represent items such as art, collectibles, and gaming, with their ownership data
stored securely on a **blockchain** [1]. While standard cryptocurrencies like 
Bitcoin are "fungible"—meaning every coin is identical and interchangeable—NFTs 
are **unique** and not interchangeable with one another [1, 2]. This technology 
allows for the first time true "digital ownership," creating a verifiable way to
prove who owns a specific digital file [1, 3].

For investors, NFTs matter because they enable the **tokenization** of various 
assets, potentially making traditionally illiquid items more accessible and 
tradeable on global markets [3]. While the **Ethereum blockchain** was the first
major platform to implement NFTs, the technology has spread rapidly [1]. In 
early 2023, the industry reached a new milestone when the Bitcoin network began 
supporting its own version of NFTs, known as **ordinals** [4]. This expansion 
reflects a broader trend of conventional financial actors adopting blockchain 
technology to improve operational efficiency [3].

To understand how this works, consider the role of **smart contracts**, which 
are the computer programs that automatically execute and document actions on the
blockchain [5, 6]. When an investor buys an NFT, a smart contract records that 
transaction on the public ledger, providing a **transparent and permanent 
record** of the transfer [7, 8]. However, a key pitfall to remember is that 
these smart contracts are generally **not legally binding agreements** in a 
traditional court of law; they are simply automated transactions of digital 
tokens [9].

The NFT market is characterized by **extreme volatility** and significant 
security risks [10, 11]. Investors must be vigilant against **fraud and scams**,
such as "rug pulls" where developers promote a project and then vanish with the 
invested capital [12]. A concrete example of these dangers occurred in December 
2021, when the **Monkey Kingdom** NFT project lost approximately **$1.3 
million** in cryptocurrency due to a phishing link used by a hacker [13]. 
Furthermore, some business leaders, including Bill Gates, have cautioned that 
these assets are often based on the **"greater fool theory,"** where profits 
depend solely on finding someone else to pay a higher price [14, 15].

Your **practical takeaway** today is to view NFTs as a high-risk "satellite" 
component of your broader **asset allocation** rather than a core holding [4]. 
To maintain a proper **margin of safety**, always follow the classic investing 
proverb: "**Don't put all your eggs in one basket**" [16]. If you choose to 
participate in this market, keep your exposure small—many institutional leaders 
suggest a disciplined allocation of **no more than 2%** to digital assets—and 
prioritize the security of your **private keys**, as losing them means losing 
your investment forever [4, 16, 17].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"NFTs & Digital Ownership\"?",
    "back": "Non-fungible tokens explained — what they actually are, what they aren't, and their investment reality. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does NFTs & Digital matter to investors?",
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
    "label": "NFTs &",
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
    "question": "Which statement best describes the core purpose of understanding \"NFTs & Digital Ownership\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"NFTs & Digital Ownership\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
