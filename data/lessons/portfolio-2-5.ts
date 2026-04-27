import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-2-5',
  courseId: 'portfolio-2',
  pathId: 'portfolio',
  order: 5,
  title: "Benchmarking Your Performance",
  duration: '5 min',
  description: "How to measure whether your portfolio is actually doing well — and the right benchmarks to use.",
  videoScript: `Answer:
Welcome to our lesson on **Benchmarking Your Performance**, the essential 
process of measuring your portfolio’s "success" by comparing it to a relevant 
market standard. A benchmark is typically a broad-market index, like the S&P 
500, that serves as a yardstick to help you understand your **performance 
attribution** [1]. This matters because financial markets are a "loser's game" 
for many; academic research consistently finds that the vast majority of active 
investors and stock pickers **underperform their relevant index** after 
accounting for fees and taxes [2, 3]. Without a benchmark, you cannot tell if 
your gains are due to your specific strategy or simply the result of a broad 
market rally that "lifted all boats."

To understand how this works, let’s look at a concrete example using different 
**asset allocations** during a crisis. Imagine it is the **2000–2002 bear 
market**. An aggressive investor with a portfolio of **80% stocks and 20% 
bonds** would have seen their wealth plummet by **34.35%** after adjusting for 
inflation [4]. In this scenario, if your personal portfolio only fell by 20%, 
you didn't just "lose money"—you actually significantly outperformed your 
benchmark. Conversely, in a bull market where the S&P 500 returns 15%, but your 
hand-picked tech stocks only return 10%, you have underperformed a simple, 
low-cost **index fund** [2, 5].

However, you must be aware of **significant risks and pitfalls** when choosing a
yardstick. The most common error is using the wrong benchmark, such as comparing
a diversified bond portfolio to a volatile tech index. You must also account for
**tracking error**, the "jitter" or difference between a fund’s performance and 
its target index caused by complex "internal plumbing" or high **transaction 
costs** [6, 7]. Furthermore, be wary of **survivorship bias** in professional 
data; reports often only show funds that were successful enough to stay in 
business, which can make the benchmark for "average" performance look 
artificially high [8, 9]. Finally, never ignore the **"silent wealth killer" of 
inflation**, which can leave you with a positive nominal return that still 
results in a loss of actual **purchasing power** [10, 11].

Your **practical takeaway** today is to establish a disciplined "core" for your 
portfolio using low-cost **index funds or ETFs**, which provide instant 
diversification for a fraction of the cost of active management [12, 13]. Many 
broad-market ETFs now offer annual **expense ratios as low as 0.02%**, creating 
a very high hurdle for any active strategy to clear [5, 14]. Use these low-cost 
leaders as your baseline: if your active "satellite" trades aren't consistently 
beating the index over a **long-term horizon of 10 to 15 years**, it is often 
more efficient to simple "buy the market" [15, 16]. By benchmarking with rigor, 
you maintain the fiscal discipline needed to build and protect long-term wealth 
[17].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Benchmarking Your Performance\"?",
    "back": "How to measure whether your portfolio is actually doing well — and the right benchmarks to use. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Benchmarking Your Performance matter to investors?",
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
    "label": "Benchmarking Your",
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
    "question": "Which statement best describes the core purpose of understanding \"Benchmarking Your Performance\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Benchmarking Your Performance\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
