import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'alternatives-3-3',
  courseId: 'alternatives-3',
  pathId: 'alternatives',
  order: 3,
  title: "Peer-to-Peer Lending",
  duration: '4 min',
  description: "Lending to individuals and businesses through online platforms — yields, defaults, and platform risk.",
  videoScript: `Answer:
Welcome to our lesson on **Peer-to-Peer (P2P) Lending**, a transformative shift 
in how we think about credit and interest. In its most modern form, often found 
within **Decentralized Finance (DeFi)**, P2P lending uses smart contracts on a 
blockchain to allow individuals to lend or borrow funds directly from one 
another [1]. This matters to investors because it removes the need for 
traditional intermediaries like banks or brokerages, potentially offering 
**higher interest rates** than typical savings-like accounts [1]. By operating 
on public, permissionless blockchains, these platforms provide global 
accessibility to financial services without the need for a centralized authority
[2, 3].

To understand how this works, we look at **liquidity pools**. Instead of 
matching one lender to one borrower manually, lenders deposit their digital 
assets—such as **stablecoins** like USDC or USDS—into a collective pool [4]. 
Borrowers can then take loans from this pool by providing their own assets as 
collateral [4]. The entire process is managed by **smart contracts**, which are 
computer programs that automatically execute the terms of the agreement, such as
adjusting interest rates based on the immediate supply and demand for the asset 
[1, 4].

Let’s look at a concrete example using specific numbers. Imagine you have 
**$1,000 in a stablecoin** that you want to put to work. You deposit this 
capital into a lending protocol like **Aave** [4]. If the protocol is seeing 
high demand from borrowers, it might offer an annual percentage yield (APY) that
significantly exceeds traditional bank rates [1, 5]. *Note: While current APY 
numbers vary, the sources highlight that these platforms can reach massive 
scale, with DeFi collateral peaking at **$178 billion** in late 2021 [6].* Your 
$1,000 earns interest incrementally, and because you can often reinvest those 
earnings, you benefit from a digital version of **compound interest** [5, 7].

However, P2P and DeFi lending carry **significant risks and unique pitfalls** 
that every investor must consider. Unlike a traditional bank account, these 
assets generally have **no government guarantee** [1, 8]. One of the most common
dangers is **coding errors or hacks**, which have historically resulted in the 
loss of millions of dollars in customer funds [1, 9]. Furthermore, if you 
provide liquidity to certain trading pairs, you may experience **impermanent 
loss** if the value ratio of your tokens shifts significantly [10]. There is 
also the risk of "rug pulls," where developers promote a project and then 
disappear with the invested capital [11].

Your **practical takeaway** today is to treat P2P lending as a specialized 
"satellite" component of your overall **asset allocation** [12, 13]. Because of 
the high technical and regulatory risks, you should never invest more into these
protocols than you are prepared to lose [9]. Before committing capital, research
a protocol’s **Total Value Locked (TVL)** to gauge its stability and look for 
platforms that have undergone multiple third-party security audits [14]. Always 
follow the classic investing proverb: "**Don't put all your eggs in one 
basket**" [13]. Diversifying your lending across different established platforms
can provide the **margin of safety** necessary for long-term success [15].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Peer-to-Peer Lending\"?",
    "back": "Lending to individuals and businesses through online platforms — yields, defaults, and platform risk. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Peer-to-Peer Lending matter to investors?",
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
    "label": "Peer-to-Peer Lending",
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
    "question": "Which statement best describes the core purpose of understanding \"Peer-to-Peer Lending\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Peer-to-Peer Lending\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
