import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-2-1',
  courseId: 'options-2',
  pathId: 'options',
  order: 1,
  title: "Covered Calls: Generate Income on Stocks You Own",
  duration: '6 min',
  description: "The most conservative options strategy — sell calls against shares you own to generate monthly income.",
  videoScript: `Answer:
Welcome to our lesson on **Covered Calls**, a popular strategy used by investors
to generate extra income from stocks they already own. A **covered call** is a 
financial transaction where the holder of a security sells (or "writes") a call 
option against their underlying shares [1]. It is called "covered" because the 
seller already owns the 100 shares required to fulfill the contract if the buyer
chooses to exercise their right to buy [1, 2]. For many, this matters because it
transforms a standard stock position into a "short implied volatility" strategy,
allowing you to collect an immediate **premium** that acts as a cash yield [1, 
3].

To understand how this works, let’s look at a concrete example using **Stock 
XYZ**, which is currently trading at **$48 per share** [4]. If you own 100 
shares, you can sell one call option with a **strike price of $50** [5]. In 
exchange for giving someone else the right to buy your shares at $50, you might 
receive a premium of **$1.89 per share**, or **$189 total** for the contract [4,
5]. If the stock stays below $50 until the **expiration date**, the option 
expires worthless, and you keep both your shares and the $189 [6, 7].

This strategy is generally considered conservative because the premium you 
receive provides a small "cushion" against minor price declines [1, 8]. If the 
market for your stock is sideways or slightly sluggish, the covered call allows 
you to earn a profit that exceeds what you would have made from the stock alone 
[9]. In fact, professional benchmarks like the **CBOE S&P 500 BuyWrite Index 
(BXM)** track this exact approach to demonstrate how "buy-writing" can stabilize
returns over time [10].

However, the primary pitfall is the **limited upside potential** [1]. If Stock 
XYZ suddenly rockets to **$60 per share**, you are still legally obligated to 
sell your shares at the **$50 strike price** [11]. In this scenario, you would 
miss out on $10 per share of additional gains, effectively trading away your 
"moonshot" profits for the guaranteed income of the premium [10]. Furthermore, 
while the premium offers a tiny bit of protection, it does not prevent a 
**permanent loss of capital** if the underlying stock's price crashes 
significantly [12].

Your **practical takeaway** today is to utilize covered calls as an 
income-generation tool for stocks you are comfortable holding long-term but 
expect to remain stagnant in the short term [9]. To maintain a proper **margin 
of safety**, always select strike prices at a level where you would be genuinely
happy to sell and realize a profit [13, 14]. By integrating this tactical 
"satellite" move into your broader **asset allocation**, you can enhance your 
portfolio's yield while staying aligned with your overall **investment goals** 
[15, 16].

**Sources:**
* [1] Covered option - Wikipedia (Definition and mechanics)
* [8] Covered option - Wikipedia (Conservative nature)
* [3] Covered option - Wikipedia (Volatility strategy)
* [9] Covered option - Wikipedia (Market conditions)
* [6] Option (finance) - Wikipedia (Premium as income)
* [2] Option (finance) - Wikipedia (Contract size)
* [5] Option (finance) - Wikipedia (Strike and premium example)
* [7] Option (finance) - Wikipedia (Expiration)
* [11] Option (finance) - Wikipedia (Writer obligation)
* [10] Option (finance) - Wikipedia (Limited upside and BXM)
* [17] Option (finance) - Wikipedia (Hedging limits)
* [4] Option (finance) - Wikipedia (Specific price example)
* [13] Value investing - Wikipedia (Margin of safety)
* [14] Value investing - Wikipedia (Burry's application)
* [15, 16] Asset allocation - Wikipedia (Strategy and goals)
* [12] Stocks - FAQs | Investor.gov (Risk of loss)

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Covered Calls: Generate Income on Stocks You Own\"?",
    "back": "The most conservative options strategy — sell calls against shares you own to generate monthly income. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Covered Calls: Generate matter to investors?",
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
    "label": "Covered Calls:",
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
    "question": "Which statement best describes the core purpose of understanding \"Covered Calls: Generate Income on Stocks You Own\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Covered Calls: Generate Income on Stocks You Own\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
