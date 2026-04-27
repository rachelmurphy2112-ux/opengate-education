import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'bonds-1-5',
  courseId: 'bonds-1',
  pathId: 'bonds',
  order: 5,
  title: "Credit Ratings & Default Risk",
  duration: '5 min',
  description: "How agencies rate creditworthiness, what the ratings mean, and how to assess default risk.",
  videoScript: `Answer:
Welcome to our lesson on **Credit Ratings and Default Risk**, two of the most 
critical factors to understand before lending your money to a corporation or 
government. **Credit quality** refers to the probability that a bond issuer will
fulfill its promise to pay interest and return your principal on schedule [1]. 
Professional rating agencies, such as **Standard & Poor's and Moody's**, 
evaluate these issuers and assign them grades [2]. These ratings essentially 
quantify **default risk**—the danger that the borrower will fail to make timely 
payments, leaving investors in a lurch [3].

Understanding these ratings matters because they directly dictate the **yield** 
you receive. Generally, the lower the credit rating, the higher the interest 
rate an issuer must offer to compensate you for the increased risk [1, 4]. Bonds
are broadly divided into two categories: **investment-grade**, which have higher
ratings and lower risk, and **high-yield** (also known as **junk bonds**), which
carry lower ratings and significant default risk but offer much higher coupons 
[1, 4, 5]. If an agency unexpectedly downgrades an issuer, the market price of 
its existing bonds will typically fall sharply, even if the company hasn't 
defaulted yet [2, 3].

To see how this works in a real-world crisis, consider the bankruptcy of the 
telecommunications giant **Worldcom** in 2004. While bondholders are "creditors"
and have a higher priority for repayment than stockholders (who are "owners"), 
there is no guarantee that enough money will remain to pay them back in full 
[6-8]. In the Worldcom case, the company's bondholders eventually received only 
**35.7 cents on the dollar** [9]. This illustrates that while you have legal 
protection as a creditor, a default can still result in a permanent loss of over
60% of your initial capital [7, 9].

A major pitfall for modern investors is underestimating the risk in companies 
with high **financial leverage**. Recent research has shown that businesses 
backed by large **private equity** firms, which often use significant debt to 
finance acquisitions, are **twice as likely to default** compared to those 
without such backing [10]. Furthermore, don't assume that government bonds are 
entirely "risk-free"; while U.S. Treasuries are backed by the "full faith and 
credit" of the government, many other nations have repeatedly defaulted on their
debt, leading to massive losses for international investors [5, 11].

Your **practical takeaway** today is to use credit ratings as a guide for 
**diversification**, rather than a guarantee of safety. As the classic investing
proverb suggests, "**don't put all your eggs in one basket**" [12]. By spreading
your fixed-income capital across a variety of issuers—including treasuries, 
municipal bonds, and investment-grade corporates—you ensure that a single 
default won't "wipe out" your entire portfolio [3, 13]. For most individual 
investors, the most efficient way to manage this is through a **bond ETF or 
mutual fund**, which provides instant exposure to hundreds of different 
securities, significantly narrowing your range of possible outcomes [13-15].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Credit Ratings & Default Risk\"?",
    "back": "How agencies rate creditworthiness, what the ratings mean, and how to assess default risk. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Credit Ratings & matter to investors?",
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
    "label": "Credit Ratings",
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
    "question": "Which statement best describes the core purpose of understanding \"Credit Ratings & Default Risk\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Credit Ratings & Default Risk\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
