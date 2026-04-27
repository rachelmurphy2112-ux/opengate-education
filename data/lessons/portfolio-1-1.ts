import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-1-1',
  courseId: 'portfolio-1',
  pathId: 'portfolio',
  order: 1,
  title: "What Is Asset Allocation?",
  duration: '5 min',
  description: "The single most important decision in investing — how to divide your portfolio across asset classes.",
  videoScript: `Answer:
**Asset allocation** is the implementation of an investment strategy that 
attempts to balance risk versus reward by adjusting the percentage of each asset
class in your portfolio according to your risk tolerance and goals [1]. It 
focuses on the characteristics of the **overall portfolio** rather than 
individual security selection [1, 2]. This process is vital because research 
suggests that asset allocation is an important factor in determining the 
long-term returns of an investment portfolio [3, 4]. Because different assets 
perform differently across various market cycles, a diverse mix provides the 
**"only free lunch"** in investing: reduced risk without necessarily sacrificing
expected returns [3, 5].

To see how this works in practice, consider the **2000–2002 bear market** where 
asset allocation dictated the "burden" an investor had to carry [4, 6]. An 
aggressive portfolio composed of **80% stocks and 20% bonds** plummeted by 
**34.35%** after adjusting for inflation [6]. Meanwhile, a conservative 
portfolio of **20% stocks and 80% bonds** actually realized a **positive return 
of 6.29%** during that same period [6]. This illustrates how the **time value of
money** and your specific deadline dictate the ratio of growth-oriented stocks 
versus stability-oriented bonds you should own [7, 8].

Investors typically choose between several strategies, such as **Strategic Asset
Allocation**, which creates a fixed asset mix for the long-term, or **Tactical 
Asset Allocation**, where you actively shift into sectors showing more potential
for gains [9, 10]. Another popular approach is the **Core-Satellite** model, 
which keeps the majority of your capital in a broad strategic "core" while 
applying active tactical strategies to a smaller "satellite" portion [11]. 
Regardless of the method, the goal is to align your **asset allocation** with 
your personal risk-return profile, ensuring you don't take on more volatility 
than you can emotionally or financially withstand [1, 2].

However, you must remain vigilant about **key risks and pitfalls**, primarily 
the "silent wealth killer" of **inflation** [12, 13]. Inflation reduces the 
**purchasing power** of your money over time, meaning if your allocation is too 
conservative, you may not earn enough to keep up with rising prices [14]. 
Another major pitfall is **behavioral bias**, where investors decide they want 
more risk after a market rally or less risk after a decline, often leading to 
"panic selling" at the worst possible time [6, 15]. Additionally, frequent 
rebalancing and maintaining a highly complex portfolio can lead to **substantial
costs and fees**, which may act as a cumulative drag on your total returns [15, 
16].

Your **practical takeaway** today is to establish a disciplined "core" using 
low-cost **index funds or ETFs**, which provide instant diversification across 
hundreds of companies [17-19]. For example, broad-market index funds can offer 
annual expense ratios as low as **0.02%**, maximizing the power of **compound 
interest** over your investing horizon [20, 21]. Once your target allocation is 
set, document it and commit to **periodic rebalancing** to bring your assets 
back to their original percentages [16, 19]. By maintaining this system, you 
ensure that you aren't just an investor during "bull markets," but a strategist 
with the **margin of safety** to withstand the global economy's inevitable 
cycles [6, 22].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"What Is Asset Allocation?\"?",
    "back": "The single most important decision in investing — how to divide your portfolio across asset classes. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does What Is Asset matter to investors?",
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
    "label": "What Is",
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
    "question": "Which statement best describes the core purpose of understanding \"What Is Asset Allocation?\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"What Is Asset Allocation?\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
