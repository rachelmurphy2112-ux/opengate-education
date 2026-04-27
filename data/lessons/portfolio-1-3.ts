import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-1-3',
  courseId: 'portfolio-1',
  pathId: 'portfolio',
  order: 3,
  title: "Correlation & Why It Matters",
  duration: '5 min',
  description: "The mathematical magic of diversification — why two risky assets combined can be less risky than either alone.",
  videoScript: `Answer:
Welcome to our lesson on **Correlation & Why It Matters**, the mathematical glue
that holds a professional investment portfolio together. **Correlation** is a 
measure of how two assets move in relation to each other, expressed by a 
coefficient ($\\rho$) ranging from **-1.0 to +1.0** [1, 2]. A correlation of 
**+1.0** means assets move in perfect lockstep, while **-1.0** means they move 
in perfectly opposite directions [3]. If two assets have a correlation of **0**,
they are completely independent of one another [3]. In the world of investing, 
understanding these relationships is the key to moving beyond simple stock 
picking and into the realm of true **risk management** [2, 4].

For an investor, correlation matters because it is the fundamental requirement 
for **diversification**, often called the **"only free lunch"** in finance [3, 
5]. By combining assets that are not perfectly positively correlated, you can 
reduce the overall **volatility** of your portfolio without necessarily 
sacrificing your expected returns [6, 7]. Modern Portfolio Theory suggests that 
a mix of uncorrelated assets—such as a blend of domestic stocks, corporate 
bonds, and treasury bonds—realizes more predictable returns over the long run 
[8, 9]. This is because the variance of a diversified portfolio depends more on 
how these assets move together (their **covariance**) than on the risk of any 
single security [2].

To see how this works in practice, let’s look at the relationship between 
**Stocks and Bonds** during a real-world crisis. During the **2000–2002 bear 
market**, an aggressive portfolio composed of **80% stocks and 20% bonds** 
plummeted by **34.35%** after adjusting for inflation [10]. However, because 
high-quality bonds often have a low or even negative correlation with stocks 
during downturns, a conservative portfolio of **20% stocks and 80% bonds** 
actually realized a **positive return of 6.29%** during that same period [10, 
11]. This gap illustrates how holding assets with **"opposed risks"** can act as
a financial shock absorber, preventing a temporary market dip from turning into 
a **permanent loss of capital** [11, 12].

However, there are **key risks and pitfalls** to relying purely on historical 
correlation. The primary danger is that correlations are not static; they can 
shift dramatically during a systemic economic collapse [13, 14]. In a major 
liquidity crisis, assets that normally move independently often begin to fall in
unison as investors **"panic sell"** everything to raise cash, causing 
correlations to spike toward **+1.0** and rendering diversification less 
effective [15, 16]. Furthermore, many fall for the **"fallacy of time 
diversification,"** wrongly assuming that a long time horizon will automatically
cancel out these risks, when in reality, the uncertainty of your **total 
return** actually increases the longer you stay in the market [17, 18].

Your **practical takeaway** today is to build a "core" of broad-market **index 
funds or ETFs** and intentionally pair them with **uncorrelated asset classes** 
[19, 20]. Don't just buy different stocks in the same industry; diversify across
company sizes, geographic regions, and asset types like real estate or fixed 
income to ensure you aren't putting all your **"eggs in one basket"** [21, 22]. 
Once your target allocation is set, commit to **periodic rebalancing** to bring 
your assets back to their original percentages if one side of the portfolio 
grows too large [14, 23]. By respecting the power of correlation, you ensure 
your portfolio is built to withstand the inevitable cycles of the global 
financial ecosystem.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Correlation & Why It Matters\"?",
    "back": "The mathematical magic of diversification — why two risky assets combined can be less risky than either alone. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Correlation & Why matter to investors?",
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
    "label": "Correlation &",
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
    "question": "Which statement best describes the core purpose of understanding \"Correlation & Why It Matters\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Correlation & Why It Matters\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
