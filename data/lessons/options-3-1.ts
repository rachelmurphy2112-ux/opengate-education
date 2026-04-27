import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-3-1',
  courseId: 'options-3',
  pathId: 'options',
  order: 1,
  title: "Delta: Price Sensitivity",
  duration: '5 min',
  description: "The most important Greek — how much your option's value changes with each $1 move in the stock.",
  videoScript: `Answer:
Welcome to our lesson on **Delta**, the essential measure of **price 
sensitivity** in the options market. Delta is one of the mathematical parameters
known as "the Greeks," which are derived from valuation models like 
Black-Scholes to help investors predict how a contract's value will react to 
market shifts [1, 2]. Specifically, Delta measures the expected change in an 
option’s theoretical value for every **$1.00 move** in the underlying stock's 
price [2, 3]. For investors, understanding Delta is like knowing the 
"horsepower" of your option—it reveals how much directional "kick" you get from 
a move in the stock.

Understanding Delta matters because it allows for precise **risk management** 
and tactical **asset allocation** [1, 3]. For example, Delta can be viewed as 
the "share equivalent" of an option contract. If you hold a call option with a 
Delta of 0.50, that contract (which typically represents **100 shares**) will 
behave similarly to owning 50 shares of the actual stock for small price 
movements [4, 5]. This insight is vital for traders who wish to create a 
**delta-neutral portfolio**, where they offset their options with a specific 
number of shares to hedge against small losses from price fluctuations [5].

To see Delta in practice, let’s look at a concrete example using **Stock XYZ**, 
which is currently trading at **$48 per share** [6]. Imagine you buy a call 
option with a **$50 strike price** and a calculated Delta of **0.439** [6, 7]. 
If Stock XYZ rises by **$0.50** the next day to $48.50, you can estimate the 
increase in your option's value by multiplying the price move by the Delta 
($0.50 x 0.439), suggesting an increase of approximately **$0.22 per share** 
[7]. Because one standard contract covers 100 shares, this single $0.50 stock 
move results in a **$22 profit** for your contract [4, 7].

However, you must respect the **key risks and pitfalls** inherent in these 
calculations. Delta is not a static number; it is subject to **non-linear 
changes**, meaning the price sensitivity itself shifts as the stock price moves 
[8]. This is measured by another Greek called **Gamma**, which tracks the rate 
of change in Delta [2, 7]. Furthermore, focusing only on Delta can be dangerous 
because it ignores other "silent killers" of option value, such as **Theta (time
decay)**—the daily shrinkage of an option's value as it approaches 
expiration—and **Kappa (volatility sensitivity)** [2, 7]. 

Your **practical takeaway** today is to utilize Delta as a tool for matching 
your "share exposure" to your true **risk tolerance**. Before executing a trade,
check the options chain for the Delta of your chosen strike to ensure you aren't
carrying a larger "burden" than you intended [6]. If your goal is to hedge a 
position, remember that you can form a protected stance by shorting a quantity 
of shares equal to your total Delta [5]. By respecting these mathematical hedge 
parameters and maintaining a proper **margin of safety**, you can use Delta to 
navigate market volatility with the precision of a professional strategist [2, 
9].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Delta: Price Sensitivity\"?",
    "back": "The most important Greek — how much your option's value changes with each $1 move in the stock. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Delta: Price Sensitivity matter to investors?",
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
    "label": "Delta: Price",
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
    "question": "Which statement best describes the core purpose of understanding \"Delta: Price Sensitivity\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Delta: Price Sensitivity\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
