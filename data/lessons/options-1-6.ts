import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-1-6',
  courseId: 'options-1',
  pathId: 'options',
  order: 6,
  title: "Reading an Options Chain",
  duration: '5 min',
  description: "Navigate the options chain with confidence — strikes, expirations, bid/ask, open interest, volume.",
  videoScript: `Answer:
Welcome to our lesson on **Reading an Options Chain**, the primary "menu" where 
traders find every available contract for a security. An options chain is a 
standardized matrix that lists all available **call** and **put** options for an
underlying asset, organized by their **strike prices** and **expiration dates** 
[1-3]. Think of it as the internal plumbing of the derivatives market; it 
provides a real-time snapshot of the **premium**—the price you pay—for the right
to buy or sell 100 shares of stock [2, 4]. For anyone moving beyond basic stock 
buying, the options chain is the essential dashboard for executing precise 
**hedging** or speculative strategies [1, 5].

This matters for investors because the options chain serves as the hub for 
**price discovery** and liquidity analysis [3]. By observing the **volume** (the
number of contracts traded that day) and **open interest** (the total number of 
active contracts currently held), you can gauge how easily you can enter or exit
a position without being "gouged" by a wide **bid-ask spread** [3, 6]. 
Furthermore, the chain reveals the market’s collective expectation of future 
**volatility**, which is a critical input for models like **Black-Scholes** used
to determine a contract's theoretical value [7, 8].

To understand how it works, imagine looking at the chain for Stock XYZ, which is
currently trading at **$48 per share**. You will typically see **Calls** listed 
on the left and **Puts** on the right, with **Strike Prices** running down the 
center column [2]. If you look at a **$50 Call** expiring in **99 days**, you 
might see a **Bid price** of $1.85 and an **Ask price** of $1.89—the latter 
being what you’d pay for the contract [9, 10]. Because each contract represents 
**100 shares**, that $1.89 premium means your actual cash outlay is **$189 
total** [2, 4].

As you move deeper into the chain, you will encounter the **"Greeks,"** 
mathematical parameters that help you manage risk [9]. For example, **Delta** 
will tell you how much your $189 investment will change for every $1 move in the
underlying stock, while **Theta** represents **time decay**—the daily amount 
your option's value shrinks as it approaches its **expiration date** [11, 12]. 
Monitoring these numbers on the chain allows you to maintain a **delta-neutral 
portfolio** or a specific risk profile that aligns with your overall **asset 
allocation** [13, 14].

However, you must be aware of **significant risks and pitfalls** when reading 
the chain. A common trap for beginners is ignoring low **open interest**, which 
can lead to "liquidity risk" where you cannot sell your option at a fair price 
[3, 15]. Another danger is **pin risk**, a scenario where the stock price closes
exactly at your strike price on expiration day, leaving you uncertain if your 
contract will be **exercised** or not [16]. Finally, remember that options are 
**"wasting assets"**; if the stock price doesn't reach the strike level in time,
the entire premium you paid on the chain will be forfeited [17, 18].

Your **practical takeaway** today is to always check the **liquidity** of a 
contract before clicking "buy." High volume and thousands of active contracts in
the **open interest** column are signs of a healthy market with narrow bid-ask 
spreads [3]. Before trading, verify your **approval level** with your brokerage 
to ensure you are cleared for the specific strategies you see on the chain [19].
By using the options chain as a tactical "satellite" tool to complement your 
core holdings, you can manage **volatility** while maintaining a proper **margin
of safety** for your long-term wealth [5, 19].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Reading an Options Chain\"?",
    "back": "Navigate the options chain with confidence — strikes, expirations, bid/ask, open interest, volume. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Reading an Options matter to investors?",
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
    "label": "Reading an",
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
    "question": "Which statement best describes the core purpose of understanding \"Reading an Options Chain\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Reading an Options Chain\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
