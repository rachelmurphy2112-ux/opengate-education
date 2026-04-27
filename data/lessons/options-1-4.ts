import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-1-4',
  courseId: 'options-1',
  pathId: 'options',
  order: 4,
  title: "In the Money, At the Money, Out of the Money",
  duration: '4 min',
  description: "The language of options — understanding moneyness and what it means for intrinsic vs time value.",
  videoScript: `Answer:
Welcome to our lesson on **moneyness**, the "internal plumbing" that describes 
the relationship between a stock’s current market price and an option's **strike
price** [1, 2]. Understanding whether an option is **In the Money**, **At the 
Money**, or **Out of the Money** is vital because it determines if your contract
has **intrinsic value**—the actual profit built into the contract if it were 
exercised today [2, 3]. While a contract's total **premium** is influenced by 
many factors, moneyness is the primary driver of whether your investment will 
ultimately result in **capital appreciation** or a total loss of the premium 
paid [3, 4].

For investors, these terms represent different levels of risk and reward. An 
option is **In the Money (ITM)** when it has intrinsic value; for a **call 
option**, this means the market price is higher than the strike price, while for
a **put option**, it means the market price is lower [2, 3]. An option is **At 
the Money (ATM)** when the market price is exactly or very close to the strike 
price [5]. Finally, an option is **Out of the Money (OTM)** when it has **zero 
intrinsic value** and consists entirely of **time value**, representing the 
market's hope that the stock will move past the strike price before the 
**expiration date** [3, 6].

To see this in practice, imagine Stock XYZ is currently trading at **$48 per 
share** [6]. If you buy a **call option** with a **strike price of $45**, your 
option is **In the Money** because you have the right to buy shares for $3 less 
than their current market value, giving the contract $3 of intrinsic value [3]. 
A call with a **$48 strike** would be **At the Money** [5]. However, if you 
chose a call with a **$50 strike**, it is **Out of the Money**; it currently 
makes no sense to exercise the right to buy at $50 when you can buy it in the 
open market for $48 [3, 6].

The math flips for **put options**, which grant the right to sell [4]. With XYZ 
at **$48**, a put with a **$50 strike** is **In the Money** because you can sell
the stock for $2 more than its market price [3]. A put with a **$45 strike** 
would be **Out of the Money** because selling at $45 when the market offers $48 
would result in an immediate loss [3]. Because OTM options are cheaper to 
purchase, they are often used for **speculation**, but they carry a much higher 
probability of expiring worthless [4, 6].

The primary pitfall of moneyness is the **"volatility tax" of time decay**. 
Options are **wasting assets**; as the expiration date approaches, the **time 
value** of OTM and ATM options rapidly shrinks [6, 7]. If a stock does not move 
far enough to push an OTM option into the money, the holder will **forfeit the 
entire premium** paid to the issuer [3, 6]. Investors must also be wary of **pin
risk**, where the stock price closes exactly at the strike price on the final 
day of trading, leaving the investor uncertain if their position will be 
exercised [5].

Your **practical takeaway** today is to match your "moneyness" selection to your
specific **asset allocation** goals. If you are seeking a more conservative 
entry with a higher probability of success, look toward **In the Money** 
options, which behave more like the underlying stock [8, 9]. If you are looking 
to **hedge** or speculate with a smaller amount of capital, **Out of the Money**
options offer high leverage but a much higher risk of a **100% loss** [3, 6]. 
Always verify your **approval level** with your brokerage before trading, as 
many high-risk options strategies are restricted to experienced investors [10].

**Sources:**
*   [11] Option (finance) - Wikipedia (General Definition)
*   [3, 4, 8] Option (finance) - Wikipedia (Application and Intrinsic Value)
*   [1, 2, 7, 12] Option (finance) - Wikipedia (Valuation and Moneyness)
*   [6, 9] Option (finance) - Wikipedia (Price Example and Greeks)
*   [5, 10] Option (finance) - Wikipedia (Pin Risk and Approval Levels)

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"In the Money, At the Money, Out of the Money\"?",
    "back": "The language of options — understanding moneyness and what it means for intrinsic vs time value. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does In the Money, matter to investors?",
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
    "label": "In the",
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
    "question": "Which statement best describes the core purpose of understanding \"In the Money, At the Money, Out of the Money\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"In the Money, At the Money, Out of the Money\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
