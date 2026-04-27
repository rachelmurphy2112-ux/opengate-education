import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-1-4',
  courseId: 'portfolio-1',
  pathId: 'portfolio',
  order: 4,
  title: "Building Your First Diversified Portfolio",
  duration: '5 min',
  description: "A step-by-step guide to constructing a globally diversified portfolio from scratch.",
  videoScript: `Answer:
Welcome to our lesson on **Building Your First Diversified Portfolio**, where we
explore the strategic process of allocating capital to reduce your exposure to 
any one particular asset or risk [1]. Diversification is famously described in 
finance as **"the only free lunch,"** because it allows you to reduce overall 
portfolio volatility without necessarily sacrificing your expected returns [1, 
2]. At its core, this matters because it shifts your focus from the high-risk 
game of picking individual "winner" stocks to managing the characteristics of 
your entire portfolio [3]. By following the age-old proverb and **not putting 
all your eggs in one basket**, you ensure that the failure of a single company 
doesn't lead to a catastrophic loss of your total wealth [4].

To see how this works in practice, let’s look at a concrete example using a 
**60/40 allocation**—placing 60% of your capital in stocks for growth and 40% in
bonds for stability [5, 6]. Imagine you have **$10,000** to invest; instead of 
gambling it all on one tech firm, you use your framework to allocate $6,000 to a
broad-market **index fund** (like one tracking the S&P 500) and $4,000 to a bond
ETF [7, 8]. Historical data from the **2000–2002 bear market** proves the value 
of this balance: while an aggressive portfolio of 80% stocks plummeted by 
**34.35%** after adjusting for inflation, a more conservative 20/80 portfolio 
actually realized a **positive return of 6.29%** [5]. This mix acts as a 
financial shock absorber, allowing you to carry the "burden" of a declining 
market without the urge to **panic sell** [5, 9].

The reason this strategy is so effective is that it helps eliminate **specific 
risk** (also known as idiosyncratic or unique risk) associated with individual 
companies [10]. When you hold a variety of assets that don't move in perfect 
lockstep, their unique price movements tend to offset each other, smoothing out 
your long-term results [1, 10]. However, a major pitfall is assuming 
diversification is a perfect shield; it cannot protect you against **systematic 
risk**, which is the "market risk" common to the entire economy [10, 11]. During
a widespread global decline, such as a major liquidity crisis, even a 
diversified portfolio of stocks will lose value because the underlying 
macroeconomic factors affect all businesses simultaneously [10, 12].

Investors must also be wary of the **"silent wealth killer"** known as 
**inflation**, which reduces the purchasing power of your money over time [13, 
14]. If your portfolio is *too* diversified into low-risk cash or bonds, you 
might not earn enough to keep up with rising prices [15]. Furthermore, you 
should avoid the **"fallacy of time diversification"**—the mistaken belief that 
a long time horizon automatically makes stocks safer [16]. While annualized 
returns may look smoother over decades, the standard deviation of your **total 
return** actually increases the longer you stay in the market, meaning the 
uncertainty of your final account balance is higher than you might expect [16].

Your **practical takeaway** today is to establish a disciplined "core" using 
low-cost **index funds or ETFs**, which provide instant diversification across 
hundreds or even thousands of companies [7, 17]. Many broad-market ETFs offer 
annual **expense ratios as low as 0.02%**, ensuring that more of your money 
stays in your account to benefit from **compound interest** [18, 19]. Once your 
target allocation is set, commit to **periodic rebalancing** to bring your 
assets back to their original percentages if one sector grows too large [20, 
21]. By automating your investments through **dollar-cost averaging**, you 
maintain the fiscal discipline needed to survive market cycles and reach your 
long-term financial goals [22, 23].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Building Your First Diversified Portfolio\"?",
    "back": "A step-by-step guide to constructing a globally diversified portfolio from scratch. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Building Your First matter to investors?",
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
    "label": "Building Your",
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
    "question": "Which statement best describes the core purpose of understanding \"Building Your First Diversified Portfolio\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Building Your First Diversified Portfolio\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
