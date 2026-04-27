import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-1-5',
  courseId: 'portfolio-1',
  pathId: 'portfolio',
  order: 5,
  title: "Age-Based Allocation Rules",
  duration: '4 min',
  description: "Rules of thumb for adjusting your stock/bond split as you move through different life stages.",
  videoScript: `Answer:
Welcome to our lesson on **Age-Based Allocation Rules**, a strategic framework 
for managing your portfolio’s risk as you move through different stages of your 
life. **Asset allocation** is the implementation of an investment strategy that 
attempts to balance risk versus reward by adjusting the percentage of different 
asset classes—like stocks, bonds, and cash—in your portfolio [1]. Age-based 
rules matter because they align your "time horizon" (how long you have until you
need the money) with your ability to recover from market volatility [1, 2]. 
While younger investors can typically wait 15 years or more for a recovery, 
those nearing retirement often lack the time to weather a significant crash and 
must shift their focus to capital preservation [2, 3].

To see how this works in practice, let’s compare two different age-based stances
during the **2000–2002 bear market**. Imagine an aggressive 25-year-old investor
with an **80% stock and 20% bond** portfolio; they would have seen their wealth 
plummet by **34.35%** after adjusting for inflation [4]. In contrast, a 
65-year-old investor on the brink of retirement with a conservative **20% stock 
and 80% bond** allocation would have actually realized a **positive return of 
6.29%** during that same crisis [4]. By following the rule of reducing stock 
exposure as they aged, the older investor successfully traded potential growth 
for the certainty of a fixed income stream and protection from a permanent loss 
of capital [5, 6].

Many investors automate this evolution through **Target Date Funds**, which are 
mutual funds or ETFs designed to follow preset rules for shifting investments 
over time [7, 8]. These funds are popular because they mitigate the burden of 
choosing and updating individual assets, which can be complex for those who are 
not experts in finance [7]. As your retirement date approaches, the fund’s 
"glide path" automatically shifts capital from growth-oriented equities into 
income-producing bonds [3, 7]. This ensures that your portfolio becomes more 
stable as your deadline nears, helping you avoid the urge to **panic sell** 
during a temporary market downturn [4, 9].

However, you must remain vigilant about **key risks and pitfalls**, starting 
with **inflation**. Known as the "silent wealth killer," inflation reduces your 
**purchasing power** over time [10, 11]. If an age-based rule makes your 
portfolio too conservative too early, you may not earn enough interest to keep 
up with rising prices [10]. Furthermore, many investors fall for the **"fallacy 
of time diversification,"** wrongly assuming that a long time horizon 
automatically cancels out risk [12, 13]. In reality, while annualized returns 
may look smoother over decades, the uncertainty of your **total return** (the 
actual final balance of your account) actually increases the longer you stay in 
the market [13].

Your **practical takeaway** today is to establish a disciplined "core" that 
matches your current life stage. If you prefer simplicity, utilize a low-cost 
Target Date Fund for your 401(k) or IRA to manage your risk transition 
automatically [7, 14]. If you prefer a "hands-on" approach, build your portfolio
using broad-market **index funds**—some of which offer annual expense ratios as 
low as **0.02%**—and commit to **periodic rebalancing** to bring your assets 
back to their target percentages [15-17]. By respecting your time horizon and 
maintaining a proper **margin of safety**, you can use age-based rules to build 
long-term wealth that survives every cycle of the global economy [4, 18].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Age-Based Allocation Rules\"?",
    "back": "Rules of thumb for adjusting your stock/bond split as you move through different life stages. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Age-Based Allocation Rules matter to investors?",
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
    "label": "Age-Based Allocation",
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
    "question": "Which statement best describes the core purpose of understanding \"Age-Based Allocation Rules\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Age-Based Allocation Rules\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
