import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-3-2',
  courseId: 'crypto-3',
  pathId: 'crypto',
  order: 2,
  title: "Liquidity Pools & Yield Farming",
  duration: '6 min',
  description: "How to earn yield by providing liquidity to decentralized exchanges — the mechanics and the risks.",
  videoScript: `Answer:
Welcome to our lesson on **Liquidity Pools and Yield Farming**, the high-octane 
engine driving the **Decentralized Finance (DeFi)** revolution. At its core, a 
**liquidity pool** is a crowdsourced collection of digital assets locked in a 
**smart contract** [1]. These pools serve as the foundation for **Automated 
Market Makers (AMMs)** like **Uniswap**, which allow for direct peer-to-peer 
trading without the need for a traditional intermediary like a bank or a central
exchange [1, 2]. **Yield farming**, or liquidity mining, is the active strategy 
where investors move their capital between these various pools to maximize their
total return, which can include interest, a share of trading fees, and bonus 
rewards in the form of new cryptocurrency tokens [3].

Understanding these concepts matters because they have transformed how investors
can generate cash flow from their digital assets. By acting as a "liquidity 
provider," you are essentially performing the role of a market maker, a function
historically reserved for large financial institutions. This sector saw 
explosive growth as the DeFi ecosystem matured, with total collateral levels 
across these protocols reaching a massive peak of **$178 billion** in November 
2021 [4]. For the modern investor, it offers "stacked" investment opportunities 
that can significantly outperform the interest rates found in traditional 
savings-like accounts [3, 5].

To see how this works in practice, let’s look at the model pioneered by 
**Compound Finance** in June 2020. Imagine you have idle assets and decide to 
lend them to a protocol. In exchange for providing liquidity, you receive 
regular interest payments from borrowers [3]. However, Compound added a layer of
incentive by also rewarding lenders with its own governance token, **Comp** [3].
Investors then began "farming" these rewards by shifting assets to whatever pool
offered the highest combined yield of interest plus tokens. Another concrete 
example is **Uniswap**, where you might provide an equal value of two tokens, 
such as **Ethereum (ETH) and the stablecoin USDS** [1, 6]. Whenever a trader 
uses that pool to swap tokens, they pay a small fee that is distributed 
proportionally to you and other liquidity providers [1].

Despite the potential for high returns, the "freewheeling" world of DeFi carries
**significant risks and unique pitfalls**. The most common for liquidity 
providers is **impermanent loss**, which occurs when the value ratio of your 
deposited tokens shifts significantly, potentially leaving you with less value 
than if you had simply held the assets in a private wallet [7]. You must also 
face **technical risks**; because "code is law," any **coding error or bug** in 
a smart contract can be exploited by hackers [5, 8]. In 2021 alone, **half of 
all cryptocurrency crime** was related to DeFi, often through **"rug 
pulls"**—where developers vanish with the capital—or **flash loan attacks** used
to manipulate asset prices [1, 9]. Furthermore, unlike a traditional bank, these
protocols have **no government guarantee** to protect your principal [5].

Your **practical takeaway** today is to view liquidity pools and yield farming 
as a high-risk "satellite" component of your broader **asset allocation** [10]. 
To maintain a proper **margin of safety**, many institutional leaders, including
those at **BlackRock**, suggest that interested investors consider a disciplined
allocation of no more than **2% of their total portfolio** to digital assets 
[11]. As the classic investing proverb suggests, "**don't put all your eggs in 
one basket**" [12]. Before committing capital, research a protocol's **Total 
Value Locked (TVL)** to assess its stability, use a reputable digital wallet 
like **MetaMask** for your interactions, and only invest funds that you are 
prepared to lose in the pursuit of this emerging technology [4, 13, 14].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Liquidity Pools & Yield Farming\"?",
    "back": "How to earn yield by providing liquidity to decentralized exchanges — the mechanics and the risks. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Liquidity Pools & matter to investors?",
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
    "label": "Liquidity Pools",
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
    "question": "Which statement best describes the core purpose of understanding \"Liquidity Pools & Yield Farming\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Liquidity Pools & Yield Farming\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
