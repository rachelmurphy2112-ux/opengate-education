import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-2-3',
  courseId: 'portfolio-2',
  pathId: 'portfolio',
  order: 3,
  title: "Dollar-Cost Averaging in Practice",
  duration: '4 min',
  description: "The mechanics of automated investing — how to set it up and let it run.",
  videoScript: `Answer:
Welcome to our lesson on **Dollar-Cost Averaging (DCA)**, a term coined by the 
legendary Benjamin Graham in his 1949 classic, *The Intelligent Investor* [1]. 
Simply put, DCA is an investment strategy where you commit to investing the 
**same fixed dollar amount** into a particular security—like a stock or an index
fund—at regular intervals, such as every month or every quarter [1]. Because the
number of shares you can buy for a fixed amount of money varies inversely with 
their price, this technique naturally leads to you buying **more shares when 
prices are low** and fewer when they are expensive [2].

Why does this matter for investors? Primarily, DCA is a tool for **fiscal 
discipline** and **risk management** [2]. It essentially removes the emotional 
"burden" of trying to time the market—the stressful and often unsuccessful 
attempt to guess when prices have hit their lowest point [2, 3]. By following a 
"clockwork" schedule where decisions are unnecessary, you can ignore short-term 
market noise and focus on a long-term horizon, which helps prevent the **"panic 
sell"** or the irrational urge to over-invest during a market peak [2, 3].

To see how this works in practice, let’s look at a concrete, long-term example. 
If an individual invested **$500 per month** into the stock market for **40 
years** at an average annual return rate of **10%**, they would end up with a 
balance of **over $2.5 million** [4]. This results from the "cost average 
effect": your fixed $500 might buy 10 shares when the price is $50, but if the 
market dips to $25 the next month, your $500 automatically buys 20 shares. Over 
time, this "harmonic mean" of purchase prices is mathematically guaranteed to 
result in a **lower average cost per share** than if you had purchased a fixed 
number of shares at the same intervals [5, 6].

However, you must be wary of **significant risks and pitfalls**, specifically 
the **"transaction cost drag."** If your brokerage charges a flat fee of **$20 
per transaction** and you only have $500 to invest every fortnight, that **4% 
cost** is likely higher than your expected return for that period [7, 8]. In 
this situation, it would be more efficient to adjust your interval to every 10 
weeks, reducing the brokerage drag to just 0.8% [8]. Additionally, don’t confuse
DCA with a strategy for a "windfall"; research from Vanguard suggests that if 
you have a large lump sum (like an inheritance) immediately available, investing
it all at once outperforms a delayed "systematic plan" two-thirds of the time 
because the market tends to trend upward [9, 10].

Your **practical takeaway** today is to automate your wealth-building by 
aligning your investments with your income cycle, such as through **regular 
payroll deductions** into a workplace **401(k) plan** [7, 11, 12]. This "set it 
and forget it" approach ensures consistency through every market cycle. To 
maximize your ending balance, pair this strategy with low-cost **index funds or 
ETFs**, which can offer annual expense ratios as low as **0.02%** and often have
no transaction fees, ensuring that the bulk of your capital is working for you 
rather than paying for administrative overhead [13, 14].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Dollar-Cost Averaging in Practice\"?",
    "back": "The mechanics of automated investing — how to set it up and let it run. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Dollar-Cost Averaging in matter to investors?",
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
    "label": "Dollar-Cost Averaging",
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
    "question": "Which statement best describes the core purpose of understanding \"Dollar-Cost Averaging in Practice\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Dollar-Cost Averaging in Practice\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
