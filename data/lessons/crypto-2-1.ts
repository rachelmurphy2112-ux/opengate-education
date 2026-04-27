import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-2-1',
  courseId: 'crypto-2',
  pathId: 'crypto',
  order: 1,
  title: "Crypto Exchanges: CEX vs. DEX",
  duration: '5 min',
  description: "Centralized vs decentralized exchanges — how each works and the trade-offs between them.",
  videoScript: `Answer:
Welcome to our lesson on **Crypto Exchanges: CEX vs. DEX**, where we explore the
two primary ways investors navigate the digital asset marketplace. A 
**Centralized Exchange (CEX)** acts as a traditional intermediary, similar to a 
bank or stock brokerage, overseeing the security and transfer of assets [1, 2]. 
In contrast, a **Decentralized Exchange (DEX)** is an alternative ecosystem that
uses smart contracts on a programmable blockchain to allow for direct 
peer-to-peer transactions without a central authority [2, 3]. Understanding the 
difference is vital because the total value locked in these decentralized 
protocols reached a massive peak of **$178 billion** in late 2021, representing 
a fundamental shift in global finance [4].

For investors, the choice between a CEX and a DEX matters because it dictates 
your level of **control and privacy**. CEXs often provide better user 
experiences and higher liquidity, but they require users to comply with Know 
Your Customer (KYC) and Anti-Money Laundering (AML) regulations [5]. DEXs, 
however, prioritize **accessibility**, allowing anyone with a digital wallet to 
trade globally without needing a centralized administrator to approve their 
identity [2, 5]. Furthermore, while traditional stock markets have fixed trading
hours, both types of crypto exchanges operate **24 hours a day, seven days a 
week** [6].

To understand how a DEX works in practice, consider the example of **Uniswap**. 
Instead of a central order book, Uniswap uses an **Automated Market Maker 
(AMM)** model where users are paid to form "liquidity pools" [7]. If you 
contribute tokens to these pools, you receive a percentage of the fees collected
from other traders swapping assets, a process known as "liquidity mining" or 
"yield farming" [7, 8]. This model has gained significant traction; as of 
mid-2025, weekly trading volume on DEXs averaged approximately **$18.6 
billion**, with over 9.7 million unique wallets interacting with these protocols
[9].

However, centralized exchanges carry a major pitfall known as **custodial 
risk**. Because the exchange holds your private keys, your investment is 
vulnerable if the platform faces bankruptcy or a security breach [10]. A 
concrete historical example is **Mt. Gox**, which was once the world's largest 
exchange before it collapsed in 2014 after losing nearly **750,000 
Bitcoins**—about 7% of all Bitcoins in existence at the time—to hackers [11]. 
More recently, the 2022 bankruptcy of **FTX**, a firm once valued at **$18 
billion**, served as a stark reminder that even large-scale centralized entities
can fail [10].

Decentralized exchanges have their own **unique risks**, primarily involving 
technical complexity and fraud. Because blockchain transactions are 
**irreversible**, an incorrect trade or a hack of your private key means your 
funds are likely lost forever [12]. Additionally, the sector is prone to **"rug 
pulls,"** where developers promote a project to attract capital and then vanish 
with the money; in 2021, DeFi-related incidents accounted for **half of all 
cryptocurrency crime** [13]. Investors providing liquidity also face 
**impermanent loss** if the value ratio of the tokens they have deposited shifts
significantly [9].

Your **practical takeaway** today is to balance convenience with a strict 
**margin of safety**. While CEXs are excellent for initial purchases, avoid 
leaving large amounts of capital on any exchange for long periods. Instead, 
utilize **cold storage**—keeping your private keys offline—to protect your 
assets from cyber-thieves [14, 15]. Treat digital assets as a high-risk 
"satellite" of your broader **asset allocation**; many institutional leaders, 
including those at **BlackRock**, suggest that interested investors consider a 
disciplined allocation of no more than **2% of their total portfolio** to this 
space [16, 17]. Always follow the classic investing proverb: "**Don't put all 
your eggs in one basket**" [18].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Crypto Exchanges: CEX vs. DEX\"?",
    "back": "Centralized vs decentralized exchanges — how each works and the trade-offs between them. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Crypto Exchanges: CEX matter to investors?",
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
    "label": "Crypto Exchanges:",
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
    "question": "Which statement best describes the core purpose of understanding \"Crypto Exchanges: CEX vs. DEX\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Crypto Exchanges: CEX vs. DEX\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
