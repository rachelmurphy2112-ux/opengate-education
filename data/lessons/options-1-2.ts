import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-1-2',
  courseId: 'options-1',
  pathId: 'options',
  order: 2,
  title: "Calls vs. Puts Explained",
  duration: '5 min',
  description: "The two types of options contracts — when each profits and how to think about them intuitively.",
  videoScript: `Answer:
Welcome to our lesson on **Calls vs. Puts Explained**, where we demystify the 
specialized contracts that allow investors to navigate market volatility with 
precision. An **option** is a financial contract that gives the holder the 
right, but not the obligation, to buy or sell an underlying asset at a specified
**strike price** on or before a certain date [1]. These contracts are split into
two primary categories: **call options**, which grant the right to buy, and 
**put options**, which grant the right to sell [2, 3]. In the United States, a 
single standard option contract typically represents **100 shares** of the 
underlying security [4].

Understanding options is vital because they offer a powerful way to either 
**speculate** on the future direction of prices or **hedge** a portfolio against
unexpected downturns [4, 5]. For example, an investor who believes a stock's 
price will rise might purchase a call instead of buying the stock outright, 
while someone fearing a decline might buy a **protective put** as a form of 
insurance [6, 7]. Because the buyer pays a **premium** to the seller for these 
rights, the maximum loss for an option purchaser is limited to the cost of that 
premium [6, 8].

To see how this works in practice, imagine Stock XYZ is currently trading at 
**$48 per share**. You might buy a **call option** with a strike price of 
**$50** by paying a premium of, say, **$1.89** per share, or **$189** for one 
contract [9, 10]. If the stock price later rises to **$60**, you can exercise 
your right to buy the shares at the discounted $50 rate and immediately sell 
them at the $60 market price [11]. Conversely, if you expect the stock to fall, 
you could buy a **put option** with a strike price of **$100** for a **$10 
premium**; in this case, you only reach the **break-even point** if the stock 
falls below **$90** [12].

However, options carry **significant risks** that require careful management. 
The most common pitfall is the total loss of your investment if the contract 
reaches its **expiration date** while "out-of-the-money," meaning the stock 
price never reached a level that made the option worth exercising [6, 12]. 
Furthermore, option values behave non-linearly, fluctuating based on complex 
factors like **market volatility** and the rapid decay of time value as 
expiration approaches [13, 14]. Traders must also be wary of **pin risk**, a 
scenario where the stock price closes exactly at the strike price on the final 
day of trading, leaving the investor uncertain if their position will be 
exercised [15].

Your **practical takeaway** today is to view options as "satellite" tactical 
tools rather than a core long-term strategy. Before you begin trading, verify 
your **approval level** with your brokerage, as most firms restrict high-risk 
strategies like "naked" calls to experienced traders with high net worth [16]. 
For a more conservative entry, many intermediate investors utilize the **covered
call** strategy, where they sell calls against stocks they already own to 
generate extra income from the premiums [17, 18]. By respecting the complexity 
of these instruments and maintaining a **margin of safety**, you can use options
to enhance your overall **asset allocation** [7, 18].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Calls vs. Puts Explained\"?",
    "back": "The two types of options contracts — when each profits and how to think about them intuitively. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Calls vs. Puts matter to investors?",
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
    "label": "Calls vs.",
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
    "question": "Which statement best describes the core purpose of understanding \"Calls vs. Puts Explained\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Calls vs. Puts Explained\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
