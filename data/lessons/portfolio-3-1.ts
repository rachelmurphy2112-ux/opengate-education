import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-3-1',
  courseId: 'portfolio-3',
  pathId: 'portfolio',
  order: 1,
  title: "Modern Portfolio Theory (MPT)",
  duration: '6 min',
  description: "Harry Markowitz's Nobel Prize-winning framework for building optimal portfolios.",
  videoScript: `Answer:
Welcome to our lesson on **Modern Portfolio Theory (MPT)**, a revolutionary 
mathematical framework first introduced by economist **Harry Markowitz** in 1952
[1, 2]. At its core, MPT—also known as **mean-variance analysis**—is the 
strategy of assembling a portfolio of assets to maximize **expected return** for
a specific level of **risk** [1]. This matters for you as an investor because it
fundamentally changed how we view individual stocks; rather than looking at a 
security's risk in isolation, MPT teaches us to evaluate how that asset 
contributes to the **overall portfolio's** stability [1]. By using **variance or
standard deviation** as a measure of risk, investors can mathematically 
determine the most efficient way to grow their wealth [1].

The magic of MPT lies in **diversification**, famously called the "only free 
lunch" in investing [1, 3]. It works by combining assets that are not 
**perfectly positively correlated**—meaning they do not always move in the same 
direction at the same time [4]. When you hold a mix of uncorrelated assets, 
their unique price swings tend to offset each other, which reduces the total 
**volatility** of your wealth [4, 5]. Markowitz proved that as long as your 
assets have a **correlation coefficient** less than 1.0, you can achieve a 
"diversification benefit" that lowers your risk without necessarily sacrificing 
your potential gains [6, 7].

To see MPT in action, let’s look at a concrete example from the **2000–2002 bear
market** [8]. An investor with an aggressive portfolio of **80% stocks and 20% 
bonds** saw their value plummet by **34.35%** after adjusting for inflation [8].
However, a more diversified, conservative investor holding **20% stocks and 80% 
bonds**—balancing growth with the stability of fixed income—actually realized a 
**positive return of 6.29%** during that same crisis [8]. This illustrates how 
different asset classes can be plotted to find a **global minimum variance 
portfolio**, which acts as a financial shock absorber [9, 10].

In the world of MPT, every possible combination of risky assets can be plotted 
on a graph to find the **Efficient Frontier**, often called the **"Markowitz 
Bullet"** [7, 9]. Portfolios on this upper edge provide the best possible return
for their specific risk level [9]. By diversifying across the frontier, you 
effectively eliminate **specific risk** (idiosyncratic risk) unique to one 
company, but you are still exposed to **systematic risk**—the "market risk" 
common to the entire economy that no amount of diversification can avoid [11, 
12]. Professional management aims to optimize your exposure to rewarded 
systematic factors while neutralizing unrewarded idiosyncratic noise [12].

Despite its dominance, MPT has significant **risks and pitfalls** you must 
understand. Critics point out that the theory relies heavily on **historical 
data** to predict future volatility, which often fails during new or extreme 
market circumstances [13]. Furthermore, MPT assumes that returns follow a 
**Gaussian (normal) distribution**, which may not account for "black swan" 
events or highly skewed market crashes like the one in 1987 [14, 15]. If you 
rely solely on these mathematical models without considering the structural 
reasons for a decline, you may face a **permanent loss of capital** during a 
systemic liquidity crisis [16, 17].

Your **practical takeaway** today is to use MPT as a guide for your **asset 
allocation** rather than a crystal ball. Start by establishing a disciplined 
"core" of low-cost **index funds or ETFs** that provide instant exposure to 
hundreds of uncorrelated companies [18, 19]. Periodically **rebalance** your 
portfolio to ensure your asset weights still reflect your personal **risk 
tolerance** and life stage [17, 20]. By focusing on the characteristics of your 
**overall portfolio** rather than chasing individual "winner" stocks, you can 
navigate market cycles with the discipline of a professional strategist [1, 20].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Modern Portfolio Theory (MPT)\"?",
    "back": "Harry Markowitz's Nobel Prize-winning framework for building optimal portfolios. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Modern Portfolio Theory matter to investors?",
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
    "label": "Modern Portfolio",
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
    "question": "Which statement best describes the core purpose of understanding \"Modern Portfolio Theory (MPT)\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Modern Portfolio Theory (MPT)\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
