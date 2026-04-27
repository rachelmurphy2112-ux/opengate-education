import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-3-2',
  courseId: 'options-3',
  pathId: 'options',
  order: 2,
  title: "Theta: Time Decay",
  duration: '5 min',
  description: "Options lose value every day — understand how theta erodes premium and how to be on the right side.",
  videoScript: `Answer:
Welcome to our lesson on **Theta**, the measurement of **time decay** and the 
"silent engine" of the options market. In the world of finance, options are 
known as **"wasting assets,"** meaning they have a finite lifespan that ends on 
their **expiration date** [1, 2]. Theta is one of the mathematical parameters 
known as "the Greeks," which are derived from valuation models like 
**Black-Scholes** to help investors predict how a contract's value will change 
[3]. Specifically, Theta ($\\theta$) measures the sensitivity of an option’s 
price to the passage of time, representing the amount of value a contract loses 
every single day [4-6].

Understanding Theta matters because it defines the **"price of admission"** for 
being an option holder. The total value of an option is decomposed into two 
parts: **intrinsic value** and **time value** [7]. Time value represents the 
market's expectation that the underlying stock could move past the **strike 
price** before the deadline [1, 7]. As each day passes and that window of 
opportunity shrinks, Theta quantifies the "leakage" of this time value [5, 8]. 
For an investor, knowing your Theta is essential for **risk management**, as it 
reveals how much the market is charging you just to stay in the trade [3].

To see how this works in practice, let’s look at a concrete example using 
**Stock XYZ**, which is currently trading at **$48 per share** [9]. Imagine you 
buy a **call option** with a **$50 strike price** that expires in **99 days**, 
paying a **theoretical value of $1.89** (or $189 total for the contract) [9]. 
The calculated Theta for this specific contract is **-0.022** [8]. This means 
that even if the stock price and volatility remain perfectly flat, your option 
will lose approximately **$0.022 per share**—or $2.20 per contract—by the very 
next day simply because the "clock" ticked forward [8, 10].

However, you must be aware of the **key risks and pitfalls** associated with 
time decay. Theta is not a static number; it is **non-linear**, meaning the rate
of decay typically accelerates as the option approaches its expiration date [2, 
10]. A major pitfall for beginners is buying "cheap" **out-of-the-money** 
options with very little time remaining, only to watch the entire **premium** 
evaporate even if the stock moves slightly in the right direction [2]. If the 
stock price does not reach the strike price before the deadline, the holder will
**forfeit the entire amount** paid for the contract [1].

Your **practical takeaway** today is to align your "Theta stance" with your 
overall **asset allocation** and market outlook. If you are an option buyer, you
are "long" volatility but "short" time, meaning the clock is your enemy; you 
must ensure your predicted price move happens fast enough to outrun the decay 
[5]. Conversely, if you are an option seller—such as in a **covered call** 
strategy—Theta is your friend, as you are essentially "earning" that daily decay
as income [11]. Always verify your **approval level** with your brokerage before
engaging in these strategies and maintain a proper **margin of safety** to 
protect your principal from sudden market shifts [11, 12].

**Sources:**
* Option (finance) - Wikipedia [4], [1], [11], [7], [3], [9], [8], [10], [5], 
[6], [2], [12]

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Theta: Time Decay\"?",
    "back": "Options lose value every day — understand how theta erodes premium and how to be on the right side. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Theta: Time Decay matter to investors?",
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
    "label": "Theta: Time",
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
    "question": "Which statement best describes the core purpose of understanding \"Theta: Time Decay\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Theta: Time Decay\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
