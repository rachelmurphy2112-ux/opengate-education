import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'realestate-1-3',
  courseId: 'realestate-1',
  pathId: 'realestate',
  order: 3,
  title: "Key Real Estate Metrics",
  duration: '6 min',
  description: "Cap rate, NOI, cash-on-cash return, GRM — the numbers every real estate investor must know.",
  videoScript: `Answer:
Welcome to our lesson on **Key Real Estate Metrics**, the specialized tools used
to evaluate **Real Estate Investment Trusts (REITs)** and physical property 
investments. In traditional stock investing, we often look at Earnings Per Share
(EPS), but real estate accounting is unique due to non-cash charges like 
**depreciation**. Because buildings do not necessarily lose value every year 
like a piece of machinery, real estate investors rely on specific 
metrics—primarily **Funds From Operations (FFO)**, **Adjusted Funds From 
Operations (AFFO)**, and **Net Asset Value (NAV)**—to measure the true financial
health of their holdings [1, 2].

Why do these metrics matter? They reveal the **payout capacity** and the 
underlying value of an asset beyond what a simple balance sheet might show. 
Standard accounting requires companies to depreciate real estate, which 
artificially lowers their reported "net income." However, because real estate 
often **appreciates** in value over the long term, **FFO** provides a more 
accurate picture of cash flow by adding back depreciation and subtracting any 
one-off gains or losses from property sales [2, 3]. Understanding these numbers 
allows you to see past the "accounting noise" and determine if a REIT's dividend
yield is truly sustainable or if it is a **value trap** [4, 5].

Let’s look at a concrete example using a hypothetical residential REIT. Imagine 
this REIT has a **share price of $50** and reports a net income that looks low 
due to high depreciation on its apartment complexes. However, its **FFO is $4.00
per share**. By dividing the price by FFO, we get a "Price-to-FFO" multiple of 
**12.5x**, which allows us to compare its valuation to other REITs in the sector
[2, 6]. Furthermore, if the company’s **Net Asset Value (NAV)**—the estimated 
market value of all its properties minus its total debt—is **$55 per share**, 
the stock is currently trading at a **9% discount** to its underlying assets, 
potentially offering an attractive **margin of safety** [2, 7].

However, you must be aware of **key risks and pitfalls**, especially regarding 
**interest rate sensitivity** and **distribution traps**. When interest rates 
rise, REIT dividends often look less attractive compared to high-quality bonds, 
which can cause investors to sell their shares and drive prices down [3, 5]. A 
major pitfall for beginners is the "yield trap" often found in **non-traded 
REITs**, where a company might pay a high dividend that actually exceeds its 
FFO. In these cases, the REIT may be using **offering proceeds or borrowings** 
to fund the payout, which reduces the value of your shares over time and creates
significant **conflicts of interest** for management [4, 8].

Your **practical takeaway** today is to always verify the **sustainability of 
the income stream** by checking the **payout ratio** relative to FFO or AFFO. 
Because U.S. law requires REITs to distribute at least **90% of their taxable 
income** to shareholders, they often have limited cash for "internal growth" and
must manage their debt carefully [5, 9]. Before committing capital, use **NAV** 
as a yardstick to ensure you aren't overpaying for the buildings themselves, and
prioritize "blue-chip" REITs with a solid history of growth and manageable 
**loan-to-value (LTV)** ratios [6, 10]. By using these metrics to anchor your 
**fundamental analysis**, you can effectively include real estate as a resilient
"satellite" in your broader **asset allocation** [2, 11].

**Sources:**
* Real estate investment trust - Wikipedia [1-3, 5, 9]
* Real Estate Investment Trusts (REITs) | Investor.gov [4, 8]
* Price–earnings ratio - Wikipedia [6]
* Value investing - Wikipedia [7]
* Stocks - FAQs | Investor.gov [10]
* Asset allocation - Wikipedia [11]

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Key Real Estate Metrics\"?",
    "back": "Cap rate, NOI, cash-on-cash return, GRM — the numbers every real estate investor must know. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Key Real Estate matter to investors?",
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
    "label": "Key Real",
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
    "question": "Which statement best describes the core purpose of understanding \"Key Real Estate Metrics\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Key Real Estate Metrics\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
