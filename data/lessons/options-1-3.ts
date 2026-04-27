import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-1-3',
  courseId: 'options-1',
  pathId: 'options',
  order: 3,
  title: "Strike Price, Expiration & Premiums",
  duration: '5 min',
  description: "The three variables that define every options contract and determine its price.",
  videoScript: `Answer:
Welcome to our lesson on the "internal plumbing" of the options market: **Strike
Price, Expiration, and Premiums**. These three components define every option 
contract, whether you are dealing with a **call** (the right to buy) or a 
**put** (the right to sell) [1-3]. In the United States, a single standard 
option contract typically represents **100 shares** of the underlying security 
[4]. Think of these parts as the "at what price, until when, and for how much" 
of your trade: the **strike price** is the fixed rate at which the transaction 
will occur, the **expiration** is the final date the holder can exercise those 
rights, and the **premium** is the total price paid by the buyer to the seller 
for the contract [2, 5-7].

Understanding these terms matters because they dictate your potential for 
**capital appreciation** or loss. Unlike owning a stock outright, options are 
**derivatives**, meaning their value is derived from the price movement of an 
underlying asset relative to your chosen strike price [8-10]. The relationship 
between the current market price and the strike price—known as 
**moneyness**—determines if your contract has **intrinsic value** [11, 12]. By 
strategically selecting your strike and expiration, you can **speculate** on 
short-term trends or **hedge** a portfolio against downturns with a defined 
maximum loss: the cost of the premium [7, 13].

To see how this works in practice, imagine Stock XYZ is currently trading at 
**$48 per share**. You might buy a **call option** with a **strike price of 
$50** that expires in **99 days**, paying a **premium of $1.89** per share—or 
**$189 total** for one contract [14]. Because the market price ($48) is below 
your strike ($50), this option is "out of the money" and has zero intrinsic 
value today [12, 14]. However, it still possesses **time value**, representing 
the market's expectation that XYZ could climb above $50 before the **expiration 
date** [12]. If XYZ rises to **$60** before the deadline, you can exercise your 
right to buy the shares at $50 and immediately sell them at the $60 market 
price, yielding a profit of $10 per share minus your initial $1.89 premium [15].

However, options carry **significant risks**, primarily because they are 
"wasting assets" subject to **time decay**. As the expiration date approaches, 
the time value of the option shrinks, and if the stock price does not reach the 
strike price in time, the holder will **forfeit the entire premium** paid to the
issuer [6, 16, 17]. Investors must also be wary of **pin risk**, a scenario 
where the stock closes exactly at the strike price on the final day of trading, 
leaving the investor uncertain if their position will be exercised [18]. 
Furthermore, while a buyer’s loss is limited to the premium, a seller (or 
writer) of a "naked" call faces **unlimited potential losses** if the stock 
price skyrockets [19].

Your **practical takeaway** today is to utilize the "Greeks"—mathematical hedge 
parameters like Delta and Theta—to estimate how changes in price and time will 
affect your contract’s value [20]. Before trading, verify your **approval 
level** with your brokerage, as most firms restrict high-risk strategies to 
experienced investors with sufficient net worth [21]. For those seeking a more 
conservative entry, many intermediate investors utilize the **covered call** 
strategy, selling calls against stocks they already own to generate extra income
from premiums [22-24]. By respecting the expiration clock and maintaining a 
**margin of safety**, you can use these tools to enhance your overall **asset 
allocation** [25, 26].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Strike Price, Expiration & Premiums\"?",
    "back": "The three variables that define every options contract and determine its price. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Strike Price, Expiration matter to investors?",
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
    "label": "Strike Price,",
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
    "question": "Which statement best describes the core purpose of understanding \"Strike Price, Expiration & Premiums\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Strike Price, Expiration & Premiums\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
