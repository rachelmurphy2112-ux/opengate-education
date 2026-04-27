import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-2-5',
  courseId: 'crypto-2',
  pathId: 'crypto',
  order: 5,
  title: "Crypto Taxes: What You Need to Know",
  duration: '5 min',
  description: "The IRS treats crypto as property — every trade is a taxable event. How to stay compliant.",
  videoScript: `Answer:
Welcome to our lesson on **Crypto Taxes**, an essential topic for anyone 
navigating the digital asset frontier. In the United States, the Internal 
Revenue Service (IRS) does not treat cryptocurrency as a traditional currency; 
instead, it is classified as **property** [1]. This means that for tax purposes,
digital assets are considered commodities subject to **capital gains tax** [1, 
2]. Whether you are trading tokens on an exchange or using them to purchase 
goods, the IRS views these as financial assets that must be accounted for 
according to their fair market value [3].

Understanding these rules matters because the U.S. government has significantly 
increased its oversight to prevent **tax evasion** within the unregulated global
economy [4, 5]. As of May 2021, the Department of the Treasury requires any 
transfer worth **$10,000 or more** to be reported to the IRS [4]. Because 
blockchain analysis provides a transparent, permanent record of network 
activity, regulators have powerful tools to identify individuals who fail to 
comply with reporting requirements [6, 7].

To see how this works in practice, let’s look at a concrete example. Imagine you
purchased **$5,000 worth of Bitcoin** and its value increased to **$8,000**. If 
you sell or trade that Bitcoin after only six months, the **$3,000 profit** is a
**short-term capital gain**, which is taxed at your ordinary income rate [8, 9].
However, if you hold that same Bitcoin for **more than one year** before 
realizing the gain, it is taxed at **long-term capital gains** rates, which are 
historically lower and can even be **0%** for those in lower income brackets [9,
10].

A major pitfall for many investors is the **technical complexity** of tracking 
transactions across decentralized platforms where there is no central authority 
to provide tax documents [11, 12]. Because blockchain transactions are 
**irreversible**, an error in calculating your **cost basis**—the original value
of the asset—can lead to permanent reporting mistakes [13, 14]. Additionally, if
you lose your **private key** or a hard drive containing your records, you may 
face a "permanent capital loss" that is difficult to document for a tax 
deduction [13, 15].

Your **practical takeaway** today is to maintain meticulous, real-time records 
of every digital transaction, including the date, the price in U.S. dollars at 
the time of the trade, and any **transaction fees** paid [14, 16]. You can also 
utilize **tax-loss harvesting**, selling underperforming assets at a loss to 
offset gains elsewhere and reduce your total tax liability [17, 18]. To maintain
a **margin of safety**, many institutional leaders suggest keeping your crypto 
exposure as a small "satellite" component—often around **2% of your total 
portfolio**—to ensure that the volatility and tax complexities of digital assets
do not derail your long-term financial goals [19, 20].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Crypto Taxes: What You Need to Know\"?",
    "back": "The IRS treats crypto as property — every trade is a taxable event. How to stay compliant. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Crypto Taxes: What matter to investors?",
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
    "label": "Crypto Taxes:",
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
    "question": "Which statement best describes the core purpose of understanding \"Crypto Taxes: What You Need to Know\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Crypto Taxes: What You Need to Know\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
