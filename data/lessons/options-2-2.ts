import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-2-2',
  courseId: 'options-2',
  pathId: 'options',
  order: 2,
  title: "Protective Puts: Portfolio Insurance",
  duration: '5 min',
  description: "Buy the right to sell at a guaranteed price — how to hedge your portfolio against crashes.",
  videoScript: `Answer:
Welcome to our lesson on **Protective Puts**, a strategy often referred to as 
"portfolio insurance." A protective put is a financial transaction where an 
investor who owns a stock—or has just purchased a long position—simultaneously 
buys a **put option** on that same security [1]. This contract grants you the 
right, but not the legal obligation, to sell your shares at a specific **strike 
price** on or before a set **expiration date** [2, 3]. By combining the stock 
with the put, you have essentially purchased an insurance policy that protects 
your capital from a major market crash [1].

This strategy matters for investors because it allows you to participate in a 
stock's **upside potential** while strictly defining your **maximum downside 
risk** [1]. During periods of extreme market fluctuations, many beginner 
investors fall victim to the "panic sell," turning a temporary dip into a 
permanent loss of capital. A protective put provides a "floor" for your 
investment, ensuring that no matter how far the stock price falls, you have a 
guaranteed exit price [1]. This peace of mind helps you maintain the discipline 
needed for long-term wealth building.

To see how this works in practice, let’s look at a concrete example using 
**Stock XYZ**. Imagine you own **100 shares** of XYZ, which is currently trading
at **$48 per share** [4]. To protect your position, you buy one put option 
contract with a **strike price of $45** expiring in three months [4, 5]. If this
"insurance" costs you a **premium of $2.00 per share** (or $200 total for the 
contract), you have now locked in your exit strategy [4, 6]. Because each 
contract represents 100 shares, you are fully covered [5].

The math of this "floor" is straightforward: your maximum loss is now capped. 
Even if Stock XYZ plummeted to **$10** due to a catastrophic event, your put 
option allows you to exercise your right to sell at **$45** [4, 7]. Your total 
loss would be limited to the $3.00 difference between the current price ($48) 
and the strike ($45), plus the $2.00 premium you paid—a total maximum loss of 
**$5.00 per share** [1]. Conversely, if the stock rockets to **$60**, you simply
let the put expire worthless; you keep your shares and enjoy the profit, minus 
the $2.00 you spent on the premium [1, 4].

However, you must be aware of the **key risks and pitfalls**. The primary cost 
of this strategy is the "drag" on your portfolio's performance. The premium you 
pay for the put is a non-refundable expense; if the stock price remains stable 
or rises, that premium is **forfeited to the option writer** [4, 8]. Options are
also **wasting assets**, meaning their time value decays every single day as 
they approach expiration [9]. If you buy protection too frequently, the 
cumulative cost of these premiums can significantly erode your long-term returns
[1].

Your **practical takeaway** today is to view protective puts as a **tactical 
satellite tool** rather than a permanent requirement for every stock you own 
[1]. They are most useful during high-risk windows, such as a major earnings 
announcement or a period of global economic uncertainty. To maintain a proper 
**margin of safety**, only purchase puts when the cost of the "insurance" is 
reasonable relative to the value of the assets you are protecting. By using puts
selectively, you can hedge your risks while keeping your portfolio positioned 
for long-term growth [1].

**Sources:**
* Option (finance) - Wikipedia [2-9]
* Covered option - Wikipedia [1]

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Protective Puts: Portfolio Insurance\"?",
    "back": "Buy the right to sell at a guaranteed price — how to hedge your portfolio against crashes. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Protective Puts: Portfolio matter to investors?",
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
    "label": "Protective Puts:",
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
    "question": "Which statement best describes the core purpose of understanding \"Protective Puts: Portfolio Insurance\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Protective Puts: Portfolio Insurance\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
