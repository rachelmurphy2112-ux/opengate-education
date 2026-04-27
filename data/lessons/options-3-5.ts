import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-3-5',
  courseId: 'options-3',
  pathId: 'options',
  order: 5,
  title: "Straddles & Strangles",
  duration: '5 min',
  description: "Profit from big moves in either direction — how to trade volatility itself rather than direction.",
  videoScript: `Answer:
Welcome to our lesson on **Straddles and Strangles**, the ultimate "volatility 
bets" in the options market. These strategies are specialized contracts used 
when an investor expects a stock to move significantly but is uncertain about 
the direction of that movement [1, 2]. A **straddle** involves buying (or 
selling) both a **call option** and a **put option** with the same **strike 
price** and **expiration date** [1, 2]. A **strangle** is a similar variation 
where the call and put are constructed with *different* strike prices, which 
typically reduces the initial cost of the trade but changes the risk profile [1,
2].

Understanding these strategies matters because they allow you to profit from 
**market uncertainty** rather than picking a "winner" or "loser." While most 
investors focus on whether a security will rise or fall, straddle and strangle 
traders focus on whether the market is *underestimating* how large a price swing
is coming. By holding both a call (the right to buy) and a put (the right to 
sell), you are effectively "long volatility," meaning you can realize **capital 
appreciation** if the stock either rockets higher or plummets lower, provided 
the move is large enough to overcome the **premiums** paid for both contracts 
[1, 2].

To see how a **long straddle** works in practice, imagine Stock XYZ is trading 
at **$50 per share** just before a highly anticipated earnings announcement. You
buy one $50 call for a **$2.00 premium** and one $50 put for a **$2.00 premium**
[1, 3, 4]. Since a single standard option contract represents **100 shares**, 
your total cash outlay is **$400** ($4.00 total premium x 100) [1, 5]. To reach 
the **break-even point**, XYZ must move more than $4 in either direction—meaning
it must close above $54 or below $46. If the stock jumps to **$60** after the 
news, your call is worth $10 per share while the put expires worthless; after 
subtracting your $4 initial cost, you realize a **$600 profit** per straddle.

The **strangle** is a lower-cost variant used to play the same idea. With XYZ at
$50, you might buy a **$55 call** for $0.50 and a **$45 put** for $0.50. Your 
total cost is only **$100** ($1.00 total premium x 100), which is much cheaper 
than the straddle [1, 2]. This "reduces the net debit of the trade," but the 
trade-off is that you need a much larger move to be profitable [1, 2]. In this 
case, XYZ would have to move past **$56** or **$44** just to break even. This 
makes strangles a common tool for investors who expect an extreme "outlier" 
event but want to limit their initial investment.

However, you must respect the **significant risks and pitfalls** inherent in 
these strategies. The primary enemy is **time decay (Theta)**. Options are 
**"wasting assets,"** meaning they lose value every single day as they approach 
their expiration date [1, 6]. If the stock price remains stagnant and stays near
your strike prices, the value of both your call and put will shrink toward zero,
potentially resulting in a **100% loss** of your paid premium [1, 4]. 
Furthermore, if you are on the opposite side—selling a straddle—you are betting 
that the stock *won't* move, which exposes you to **large or even unlimited 
losses** if a major price spike occurs [1, 2, 7].

Your **practical takeaway** today is to view straddles and strangles as 
**tactical "satellite" tools** rather than a core long-term strategy. They are 
most effective during high-probability events, such as earnings reports or major
regulatory decisions, where the "internal plumbing" of the market expects a 
quiet reaction but you anticipate a "breakout" [1, 8]. Before trading, always 
verify your **approval level** with your brokerage and ensure these complex 
derivatives align with your overall **asset allocation** and **risk tolerance** 
[1, 9, 10]. By respecting the expiration clock and maintaining a **margin of 
safety**, you can use volatility to your advantage [11].

**Sources:**
* [1] Option (finance) - Wikipedia (General Definitions, Straddle/Strangle 
Mechanics, Contract Size)
* [9] Asset allocation - Wikipedia (Strategic Framework)
* [11] Value investing - Wikipedia (Margin of Safety)

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Straddles & Strangles\"?",
    "back": "Profit from big moves in either direction — how to trade volatility itself rather than direction. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Straddles & Strangles matter to investors?",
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
    "label": "Straddles &",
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
    "question": "Which statement best describes the core purpose of understanding \"Straddles & Strangles\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Straddles & Strangles\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
