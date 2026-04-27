import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-2-5',
  courseId: 'options-2',
  pathId: 'options',
  order: 5,
  title: "Vertical Spreads",
  duration: '6 min',
  description: "Bull call spreads and bear put spreads — reduce cost and risk while defining maximum profit and loss.",
  videoScript: `Answer:
Welcome to our lesson on **Vertical Spreads**, a core strategy in the options 
market used to trade directional views with strictly defined risk [1]. A 
vertical spread is a strategy where an investor simultaneously buys and sells 
two options of the same type—either two calls or two puts—on the same underlying
security and with the same expiration date [1, 2]. The "vertical" name comes 
from how these trades appear on an **options chain**, where they involve 
different **strike prices** listed in a vertical column [3]. By combining these 
two positions, you are essentially trading the difference between the two 
strikes rather than simply owning a single option outright [1, 4].

Understanding vertical spreads matters for investors because they act as a 
precision tool for **risk management** [5, 6]. While buying a single **long 
call** offers high leverage, it also carries the risk of a 100% loss of the 
**premium** paid if the stock does not move significantly [7, 8]. Vertical 
spreads mitigate this by selling one option to help pay for the one you 
purchased, which lowers your total cost and shifts your **break-even point** to 
a more favorable level [8, 9]. This approach allows you to participate in 
potential **capital appreciation** while capping your **maximum downside risk** 
at the initial cost of the trade [7, 10].

To see how this works in practice, let’s look at a concrete example of a **Bull 
Call Spread** on **Stock XYZ**, which is currently trading at **$48 per share** 
[9]. Imagine you believe the stock will rise, so you buy one call option with a 
**$45 strike price** for a **$4.00 premium** and simultaneously sell a call with
a **$50 strike price** for a **$1.50 premium** [4, 9]. Because each standard 
contract represents **100 shares**, your total net cost—and your absolute 
maximum possible loss—is **$2.50 per share**, or **$250 total** for the spread 
[2, 11]. If XYZ reaches **$55** at expiration, your $45 call is worth $10 per 
share, but your obligation to the $50 call limits your gain to $5.00 per share; 
after subtracting your $2.50 initial cost, you realize a **$2.50 per share 
profit** [4, 9].

However, you must be aware of the **key risks and pitfalls** inherent in these 
multi-leg trades. The most significant trade-off is that your profit potential 
is strictly capped; no matter how high Stock XYZ rockets, you cannot profit 
beyond the width of the strikes minus your initial cost [6, 12]. Furthermore, 
options are **wasting assets** subject to **time decay**, meaning that if the 
stock remains stagnant, the value of your spread will gradually shrink toward 
zero as the **expiration date** approaches [8, 13]. Investors must also be wary 
of **pin risk**, a scenario where the stock price closes exactly at one of your 
strike prices on the final day of trading, leaving you uncertain if your 
position will be **exercised** or assigned [14].

Your **practical takeaway** today is to utilize vertical spreads as a tool for 
disciplined **asset allocation** when you have a moderate directional bias [10, 
15]. Because spreads require significantly less capital than buying 100 shares 
of stock outright, they can be an efficient "satellite" strategy to enhance your
**total net return** [16-18]. Before you begin, always verify your **approval 
level** with your brokerage, as multi-leg strategies often require more 
documented experience than simple stock buying [19]. By focusing on spreads with
high liquidity and maintaining a proper **margin of safety**, you can navigate 
market fluctuations without risking a **permanent loss of capital** [10, 20, 
21].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Vertical Spreads\"?",
    "back": "Bull call spreads and bear put spreads — reduce cost and risk while defining maximum profit and loss. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Vertical Spreads matter to investors?",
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
    "label": "Vertical Spreads",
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
    "question": "Which statement best describes the core purpose of understanding \"Vertical Spreads\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Vertical Spreads\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
