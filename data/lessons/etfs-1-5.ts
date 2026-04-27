import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-1-5',
  courseId: 'etfs-1',
  pathId: 'etfs',
  order: 5,
  title: "Expense Ratios & Why They Matter",
  duration: '5 min',
  description: "The silent return killer — how even tiny annual fees compound into massive losses over decades.",
  videoScript: `Answer:
Welcome to our lesson on **Expense Ratios**, the critical numbers that determine
how much of your investment returns you actually get to keep. An expense ratio 
is the annual fee charged by an investment fund—such as a mutual fund or 
exchange-traded fund (ETF)—expressed as a percentage of your total investment 
value [1, 2]. These fees cover the "internal plumbing" of the fund, including 
administrative costs, record-keeping, and the salaries of the professional 
managers who oversee the portfolio [1, 3]. Essentially, the expense ratio is the
**price of admission** for accessing a diversified basket of securities in a 
single transaction [4-6].

Understanding expense ratios is vital because even tiny differences in fees can 
significantly erode your wealth over time. This happens because fees act as a 
**cumulative drag** on your performance; every dollar paid to a fund manager is 
a dollar that isn't sitting in your account to benefit from the power of 
**compound interest** [7, 8]. Industry pioneers like John Bogle have 
demonstrated that low cost is one of the most reliable predictors of a fund’s 
future success, with the lowest-cost funds consistently outperforming their 
high-cost peers after accounting for expenses [6, 9]. 

To see how this works in practice, imagine you invest in two different funds 
that both achieve a **10% annual return** before expenses [8]. Fund A is a 
typical actively managed large-cap mutual fund with an expense ratio of 
**1.15%**, while Fund B is a low-cost U.S. large company index fund charging 
just **0.10%** [8]. After fees, your net return from Fund A is **8.85%**, but 
Fund B leaves you with **9.9%** [8]. While a 1.05% difference might seem small, 
if the market only returned 1%, the high-fee fund would actually realize a 
**0.15% loss** for you, while the low-cost fund would still net a **0.9% gain** 
[8].

A major pitfall for many investors is unknowingly holding "**retail**" share 
classes of mutual funds, which can charge significantly more than 
"**institutional**" shares for the exact same underlying assets [1]. You should 
also be cautious of specialized or "thematic" ETFs focusing on niche trends like
robotics or e-commerce, as these frequently carry much higher expense ratios 
than broad-market funds [2, 5]. Beyond the expense ratio, you must also consider
**turnover risk**; funds that trade stocks frequently incur higher internal 
transaction costs and can trigger **capital gains taxes** for you, even if you 
don't sell your own shares [10, 11].

Your **practical takeaway** today is to prioritize low-cost **Index ETFs** as 
the "core" of your long-term portfolio [2, 12, 13]. Many broad-based index ETFs 
offer annual expense ratios as low as **0.02%**, allowing you to capture the 
growth of the entire economy at a fraction of the cost of active management [2, 
8]. Before making any investment, always use the fund issuer’s website to verify
the expense ratio and ensure you aren't paying a premium for performance that 
rarely beats the market averages [2, 8, 14]. Building your wealth on a 
foundation of low-cost funds provides a vital **margin of safety** for your 
financial future.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Expense Ratios & Why They Matter\"?",
    "back": "The silent return killer — how even tiny annual fees compound into massive losses over decades. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Expense Ratios & matter to investors?",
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
    "label": "Expense Ratios",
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
    "question": "Which statement best describes the core purpose of understanding \"Expense Ratios & Why They Matter\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Expense Ratios & Why They Matter\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
