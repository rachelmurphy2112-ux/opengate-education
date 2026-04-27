import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'bonds-2-4',
  courseId: 'bonds-2',
  pathId: 'bonds',
  order: 4,
  title: "High-Yield Bonds: Risk vs. Reward",
  duration: '5 min',
  description: "Junk bonds, fallen angels, and high-yield ETFs — the higher-risk, higher-return corner of fixed income.",
  videoScript: `Answer:
Welcome to our lesson on **High-Yield Bonds: Risk vs. Reward**, where we explore
the higher-octane side of the fixed-income market. In the world of finance, a 
**high-yield bond**—often colloquially called a **"junk bond"**—is a debt 
security rated below investment grade by credit rating agencies like Standard & 
Poor's or Moody's [1-3]. While a bond is essentially an **IOU** where you lend 
money to an issuer in exchange for interest, high-yield issuers are considered 
riskier because there is greater uncertainty regarding their ability to make 
scheduled payments or redeem the bond at maturity [2, 4]. Because of this 
increased "credit risk," these issuers must offer significantly **higher 
interest rates** to attract investors [1, 3].

For investors, high-yield bonds matter because they offer a **predictable income
stream** that can significantly outperform safer government or investment-grade 
corporate bonds [3, 5]. Historically, adding high-yield debt to a traditional 
asset mix of stocks and cash has been shown to **add value** and help diversify 
a portfolio [6, 7]. This asset class became a major force in the 1980s, when 
firms like **Drexel Burnham Lambert** used junk bonds to finance massive 
corporate takeovers and leveraged buyouts, allowing smaller or less financially 
stable companies to access the capital they needed to grow or restructure [8].

To understand how this works, consider a concrete example. Imagine an 
established, "investment-grade" utility company issues a bond with a **4% coupon
rate**. Meanwhile, a smaller tech startup or a company undergoing a major 
turnaround might issue a high-yield bond with an **8% coupon** to compensate you
for the extra risk [3]. If you invest $10,000, the utility pays you $400 a year,
while the high-yield bond pays **$800 a year**. This "yield spread" is the 
reward for stepping down in credit quality. However, you must be prepared for 
**market price volatility**; if the issuer's credit rating is downgraded, the 
market price of your bond will likely fall sharply, even if they haven't missed 
a payment yet [9].

The primary pitfall of high-yield investing is **default risk**—the danger that 
the company fails to pay you back. While bondholders are "creditors" and have a 
higher priority for repayment than stockholders during bankruptcy, there is **no
guarantee** you will get your full principal back [9-11]. For a real-world 
example, look at the 2004 bankruptcy of the telecommunications giant 
**Worldcom**. After a massive scandal, its bondholders were ultimately paid only
**35.7 cents on the dollar** [12]. Furthermore, modern research indicates that 
companies backed by large **private equity** firms, which often use high-yield 
debt for financing, are **twice as likely to default** as those without such 
backing [13].

Your **practical takeaway** today is to view high-yield bonds not as a 
replacement for safe "core" bonds, but as a specialized tool for 
**diversification**. As the classic proverb suggests, "**don't put all your eggs
in one basket**" [14]. For most individual investors, the best way to access 
this market while managing risk is through a **bond ETF or mutual fund** [15, 
16]. These funds own a broad basket of hundreds of different high-yield 
securities, ensuring that a single bankruptcy like Worldcom’s won't "wipe out" 
your entire investment. Use high-yield debt to boost your income, but always 
maintain a **margin of safety** by keeping it as a smaller, "satellite" 
component of your overall asset allocation.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"High-Yield Bonds: Risk vs. Reward\"?",
    "back": "Junk bonds, fallen angels, and high-yield ETFs — the higher-risk, higher-return corner of fixed income. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does High-Yield Bonds: Risk matter to investors?",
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
    "label": "High-Yield Bonds:",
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
    "question": "Which statement best describes the core purpose of understanding \"High-Yield Bonds: Risk vs. Reward\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"High-Yield Bonds: Risk vs. Reward\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
