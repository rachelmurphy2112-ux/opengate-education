import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-2-3',
  courseId: 'options-2',
  pathId: 'options',
  order: 3,
  title: "Long Calls & Puts (Directional Bets)",
  duration: '5 min',
  description: "Use options leverage to make directional bets with defined risk — the mechanics and the math.",
  videoScript: `Answer:
Welcome to our lesson on **Long Calls and Puts**, the directional bets of the 
options world. In finance, going "long" simply means you have purchased and 
currently own a contract [1]. A **long call** gives you the right, but not the 
obligation, to buy an underlying stock at a specific **strike price**, while a 
**long put** gives you the right to sell it at a set price on or before a 
certain date [1, 2]. These are known as directional bets because you are 
essentially wagering that the stock price will move significantly in one 
direction—up for a call, or down for a put [3, 4].

For investors, these tools matter because they offer **leverage** and a strictly
defined **maximum risk** [3]. When you buy an option, the most you can ever lose
is the **premium** you paid to the seller [3, 5]. This allows you to control 100
shares of a stock for a fraction of the cost of buying the shares outright, 
potentially amplifying your returns if the market moves in your favor [3, 6]. 
Unlike owning a stock, where your risk is the total value of the shares, long 
options provide a way to speculate on price swings or **hedge** a portfolio 
against downturns with a known "price of admission" [2, 7].

To see how a **long call** works, imagine Stock XYZ is trading at **$48 per 
share** [8]. You buy one call option with a **$50 strike price** for a premium 
of **$1.89 per share**, or **$189 total** [8, 9]. Because you must overcome the 
cost of the premium, your **break-even point** is **$51.89** [10]. If XYZ 
rockets to **$60**, you can exercise your right to buy at $50 and immediately 
sell at the market rate, netting a significant profit [10]. On the flip side, if
you expect the stock to crash, a **long put** works the same way in reverse; if 
you bought a put with a **$100 strike** for a **$10 premium**, you would only 
start profiting once the stock falls below **$90** [4].

However, you must be aware of the "silent killers" of long options: **time 
decay** and **moneyness** [11, 12]. Options are **wasting assets**, meaning 
their value shrinks every single day as they approach their **expiration date** 
[11, 12]. If the stock price does not move past your strike price before that 
deadline, the option is considered **"out-of-the-money"** and will expire 
worthless, resulting in a **100% loss** of your premium [4, 5]. This is a major 
pitfall for beginners who buy cheap options with very little time remaining, 
only to watch the contract's value evaporate even if the stock moves slightly in
the right direction.

Your **practical takeaway** today is to treat long calls and puts as **tactical 
"satellite" tools** rather than the core of your portfolio. Because of the high 
risk of losing your entire investment, these positions should only represent a 
small portion of your total **asset allocation** [13]. Before you can even 
begin, you must verify your **approval level** with your brokerage, as many 
firms require documented experience and a specific net worth before allowing 
traders to engage in these leveraged strategies [13]. By matching your 
directional bets to a clear research-based thesis and respecting the expiration 
clock, you can use long options to enhance your overall market strategy.

**Sources:**
* [1] Option (finance) - Wikipedia (Definition)
* [2] Option (finance) - Wikipedia (Issuer obligations and strike)
* [5] Option (finance) - Wikipedia (Premium and expiration)
* [6] Option (finance) - Wikipedia (Standard contract size)
* [3] Option (finance) - Wikipedia (Long call mechanics and risk)
* [10] Option (finance) - Wikipedia (Call profit and break-even)
* [4] Option (finance) - Wikipedia (Long put mechanics and profit)
* [7] Option (finance) - Wikipedia (Hedge/Insurance application)
* [11] Option (finance) - Wikipedia (Option styles/Wasting assets)
* [8, 9] Option (finance) - Wikipedia (Price/Strike example numbers)
* [12] Option (finance) - Wikipedia (Greeks/Time decay)
* [13] Option (finance) - Wikipedia (Approval levels and net worth)

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Long Calls & Puts (Directional Bets)\"?",
    "back": "Use options leverage to make directional bets with defined risk — the mechanics and the math. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Long Calls & matter to investors?",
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
    "label": "Long Calls",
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
    "question": "Which statement best describes the core purpose of understanding \"Long Calls & Puts (Directional Bets)\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Long Calls & Puts (Directional Bets)\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
