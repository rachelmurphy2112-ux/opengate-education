import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-3-6',
  courseId: 'options-3',
  pathId: 'options',
  order: 6,
  title: "Iron Condors & Butterfly Spreads",
  duration: '6 min',
  description: "Advanced multi-leg strategies that profit when a stock stays in a range — the risk-defined income play.",
  videoScript: `Answer:
Welcome to our lesson on **Iron Condors and Butterfly Spreads**, the precision 
tools of the options market designed for "market neutral" environments. While 
many strategies bet on a stock going up or down, these multi-leg trades allow 
you to profit when a security stays within a specific price range. A **butterfly
spread** is constructed using three different strike prices: for example, buying
one "outside" call, selling two "middle" calls, and buying another "outside" 
call [1]. The **Iron Condor** is a related strategy that combines a bull put 
spread and a bear call spread to create a "profit zone" between two middle 
strikes [2, 3]. Understanding these matters because they allow you to engineer a
specific risk profile that can generate income during periods of low volatility 
[1].

To see a **butterfly spread** in action, imagine Stock XYZ is trading at **$50 
per share**. You might buy one $45 call, sell two $50 calls, and buy one $55 
call [1]. Because each standard contract in the U.S. represents **100 shares**, 
this trade involves four contracts total [4]. This strategy is most profitable 
if the stock price is exactly at the middle strike of **$50** on the 
**expiration date** [1]. Because you are selling two options to help pay for the
two you bought, the net cost (or "debit") of the trade is typically very low, 
which strictly defines your **maximum downside risk** to the initial amount paid
[5].

The **Iron Condor** is a slightly more flexible variant. Instead of aiming for 
one exact price, it creates a wider "plateau" of profit. For example, with XYZ 
at $50, you could sell a $45 put and buy a $40 put, while simultaneously selling
a $55 call and buying a $60 call. As long as XYZ stays between **$45 and $55** 
through the deadline, all the options you sold will expire worthless, allowing 
you to keep the **premium** as profit [2, 6]. This strategy offers a higher 
probability of success than a butterfly spread, though it often requires a 
higher cash reserve (collateral) to cover the potential "spread" between your 
strikes.

However, you must respect the **key risks and pitfalls** inherent in these 
complex "wasting assets" [7]. The primary danger is a **price breakout**; if a 
major news event causes the stock to rocket to $70 or plummet to $30, you will 
quickly hit your maximum loss. Furthermore, these strategies are highly 
sensitive to **time decay (Theta)** and changes in **implied volatility** [8, 
9]. Investors must also be wary of **pin risk**, a scenario where the stock 
price closes exactly at one of your short strike prices on the final day of 
trading, leaving you uncertain if your position will be **exercised** or not 
[10].

Your **practical takeaway** today is to view Iron Condors and Butterfly Spreads 
as tactical "satellite" moves within your broader **asset allocation** [11]. 
They are not meant to be "set and forget" investments like a broad-market 
**index fund** [12, 13]. Instead, use them when your **fundamental analysis** 
suggests the market is overestimating future volatility [1, 14]. To maintain a 
proper **margin of safety**, always verify your **approval level** with your 
brokerage before trading, as these multi-leg strategies often require higher net
worth and documented experience [15, 16]. By using these tools to capture 
"sideways" market movement, you can diversify your sources of return beyond 
simple capital appreciation.

**Sources:**
* Option (finance) - Wikipedia [1-3]
* Option (finance) - Wikipedia [4, 5]
* Option (finance) - Wikipedia [6, 8-10, 15]
* Asset allocation - Wikipedia [11]
* Index fund - Wikipedia [12, 13]
* Fundamental analysis - Wikipedia [14]
* Value investing - Wikipedia [16]

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Iron Condors & Butterfly Spreads\"?",
    "back": "Advanced multi-leg strategies that profit when a stock stays in a range — the risk-defined income play. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Iron Condors & matter to investors?",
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
    "label": "Iron Condors",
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
    "question": "Which statement best describes the core purpose of understanding \"Iron Condors & Butterfly Spreads\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Iron Condors & Butterfly Spreads\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
