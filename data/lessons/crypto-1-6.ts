import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-1-6',
  courseId: 'crypto-1',
  pathId: 'crypto',
  order: 6,
  title: "How to Buy & Store Crypto Safely",
  duration: '5 min',
  description: "Exchanges, wallets, seed phrases, and security — everything you need to own crypto without losing it.",
  videoScript: `Answer:
Welcome to our lesson on **How to Buy and Store Crypto Safely**, an essential 
guide to navigating the technological frontier of digital assets. 
**Cryptocurrency** is a type of digital asset that uses a distributed ledger, or
**blockchain**, to enable secure, peer-to-peer transactions without a central 
authority like a bank [1, 2]. This asset matters to investors because it has 
evolved into a distinct asset class that achieved a total market capitalization 
of over **$2 trillion** by the end of 2021 [3, 4]. Its institutional 
significance was cemented when major firms like **MicroStrategy and Tesla** 
began holding hundreds of millions of dollars in Bitcoin as treasury reserve 
assets [5, 6].

To begin your journey, you must first understand how to acquire these assets. 
Most investors use a **cryptocurrency exchange**, which allows you to trade 
conventional fiat money for digital tokens [7]. In January 2024, accessibility 
reached a milestone with the launch of **11 spot Bitcoin ETFs**, allowing 
investors to gain direct exposure to the asset on American stock exchanges with 
the same **market liquidity** as a traditional stock [8]. Alternatively, 
mainstream platforms like **PayPal and Venmo** now support the buying and 
selling of major cryptocurrencies directly within their apps [5, 9].

Once you own crypto, the most critical decision is **storage**. Unlike a bank 
account, your ownership is proven by a **private key**, which is stored in a 
digital or physical "wallet" [10]. Investors typically choose between **"hot 
wallets"**—which are connected to the internet for convenience but are 
susceptible to hacks—and **"cold storage"** [11]. Cold storage involves keeping 
your private keys entirely offline using specialized hardware devices or paper 
printouts, providing a vital layer of protection against cyber-thieves [11, 12].

A concrete example of the importance of secure storage is the cautionary tale of
a user in 2013 who accidentally discarded a hard drive containing the private 
key to **7,500 Bitcoins**—a loss valued at **$7.5 million** at the time and 
significantly more today [13, 14]. Because blockchain transactions are 
**irreversible**, there is no customer support to call if you lose your key or 
send funds to the wrong address [11, 15]. Furthermore, if you leave your assets 
on an exchange, you face "custodial risk," as seen in the 2014 bankruptcy of 
**Mt. Gox**, which lost nearly 7% of all Bitcoins in existence to hackers [16].

You must also be prepared for **extreme volatility and unique pitfalls**. 
Cryptocurrency prices can swing violently; for instance, in a single week in May
2022, **Bitcoin lost 20% of its value and Ethereum lost 26%** [4]. Beyond market
fluctuations, the sector is prone to crime, with an estimated **$8.6 billion** 
worth of cryptocurrency laundered by criminals in 2021 alone [17]. Investors 
must also beware of **"rug pulls,"** where developers promote a project and then
disappear with the invested capital [18].

Your **practical takeaway** today is to view cryptocurrency as a high-risk 
"satellite" component of your **asset allocation**. To provide a **margin of 
safety**, many institutional experts, including leaders at **BlackRock**, 
suggest that interested investors consider a disciplined allocation of no more 
than **2% of their total portfolio** to digital assets [8, 14]. Always follow 
the classic investing proverb: **"Don't put all your eggs in one basket"** [19].
Use cold storage for long-term holdings, and only invest capital that you are 
prepared to lose in the pursuit of this emerging technology.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"How to Buy & Store Crypto Safely\"?",
    "back": "Exchanges, wallets, seed phrases, and security — everything you need to own crypto without losing it. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does How to Buy matter to investors?",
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
    "label": "How to",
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
    "question": "Which statement best describes the core purpose of understanding \"How to Buy & Store Crypto Safely\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"How to Buy & Store Crypto Safely\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
