import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-3-2',
  courseId: 'portfolio-3',
  pathId: 'portfolio',
  order: 2,
  title: "Efficient Frontier & Optimal Portfolios",
  duration: '6 min',
  description: "The set of portfolios that maximize return for each risk level — and how to find your optimal point.",
  videoScript: `Answer:
Welcome to our lesson on the **Efficient Frontier and Optimal Portfolios**, the 
mathematical peak of Modern Portfolio Theory (MPT). The Efficient Frontier is a 
collection of "Pareto-optimal" portfolios—meaning they are assembled to offer 
the **highest possible expected return** for a specific level of risk, or the 
lowest risk for a given level of return [1, 2]. When we plot every possible 
combination of risky assets on a graph, the left boundary forms a hyperbolic 
shape often called the **"Markowitz Bullet"** [3, 4]. Any portfolio sitting on 
the upper edge of this curve is considered "efficient," while the vertex 
represents the **Global Minimum Variance Portfolio**, the combination with the 
absolute lowest volatility [4].

Understanding this frontier matters because it fundamentally changes how you 
view risk. Rather than evaluating a stock's volatility in isolation, you look at
how that asset contributes to your **overall portfolio's stability** [2]. By 
combining assets that are not perfectly correlated—meaning they don't move in 
lockstep—you can reduce your total risk without necessarily sacrificing your 
potential gains [5, 6]. This reduction in volatility is famously described by 
economists as the **"only free lunch"** in the investment game [6, 7].

To see how this works in practice, let’s look at two different stances on the 
frontier during the **2000–2002 bear market**. An aggressive investor holding an
**80% stock and 20% bond** portfolio saw their wealth plummet by **34.35%** 
after adjusting for inflation [8]. However, a conservative investor positioned 
near the lower end of the frontier with a **20/80 mix** actually realized a 
**positive return of 6.29%** during that same crisis [8]. By introducing a 
"risk-free asset," such as **US Treasury bills**, the frontier transforms into a
straight **Capital Allocation Line (CAL)** [9, 10]. This line is tangent to the 
Markowitz bullet at the "Tangency Portfolio"—the specific mix of risky assets 
that offers the highest reward per unit of risk, known as the **Sharpe ratio** 
[10, 11].

However, you must be aware of the **significant risks and pitfalls** of relying 
purely on these mathematical models. A primary "weak link" is that MPT relies 
heavily on **historical data** to predict future volatility and correlation, 
which can shift dramatically during a systemic collapse [12, 13]. Furthermore, 
the theory assumes that market returns follow a **Gaussian (normal) 
distribution**, which often fails to account for "black swan" events or the 
extreme market crashes seen in 1987 and 2008 [14, 15]. If you rely solely on 
these Platonic models without considering the structural reasons for a decline, 
you may face a **permanent loss of capital** when correlations suddenly spike 
toward 1.0 [6, 12].

Your **practical takeaway** today is to utilize the Efficient Frontier as a 
strategic map for **asset allocation** rather than a rigid rulebook. Most 
individual investors can approximate an optimal portfolio by establishing a 
disciplined "core" of low-cost **index funds or ETFs**, which provide the broad 
diversification of the "market portfolio" for annual fees as low as **0.02%** 
[16-18]. Once you have determined where you want to sit on the risk-return 
spectrum, document your target percentages and commit to **periodic 
rebalancing** [19, 20]. By focusing on your total portfolio characteristics 
rather than chasing individual "winners," you can maintain the margin of safety 
needed to survive any economic cycle [8, 21].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Efficient Frontier & Optimal Portfolios\"?",
    "back": "The set of portfolios that maximize return for each risk level — and how to find your optimal point. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Efficient Frontier & matter to investors?",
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
    "label": "Efficient Frontier",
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
    "question": "Which statement best describes the core purpose of understanding \"Efficient Frontier & Optimal Portfolios\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Efficient Frontier & Optimal Portfolios\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
