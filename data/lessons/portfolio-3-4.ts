import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-3-4',
  courseId: 'portfolio-3',
  pathId: 'portfolio',
  order: 4,
  title: "Factor Models (Fama-French)",
  duration: '6 min',
  description: "The academic research that explains stock returns beyond market risk — size, value, and beyond.",
  videoScript: `Answer:
Welcome to our lesson on **Factor Models**, specifically the **Fama–French 
three-factor model**, a powerful framework used to explain why some investment 
portfolios perform differently than the broad market. While the traditional 
Capital Asset Pricing Model (CAPM) suggests that a stock's return is primarily 
driven by its sensitivity to the overall market—measured as **Beta**—economists 
Eugene Fama and Kenneth French expanded this view in the early 1990s [1, 2]. 
They argued that Beta alone is insufficient to describe returns and introduced 
two additional "factors": **Size** (market capitalization) and **Value** 
(price-to-book ratios) [1, 3, 4]. This model effectively shifted the focus from 
picking individual "winners" to constructing portfolios based on objective 
fundamental characteristics [5].

Understanding these factors matters because they identify historical 
**"premiums"**—extra returns that investors have earned by carrying specific 
types of risk [6, 7]. Research shows that, over long horizons, **small-cap 
stocks** have historically outperformed large-cap stocks, and **value stocks** 
(those with low prices relative to their book value) have outperformed growth 
stocks [6, 7]. By using this model, professional managers can determine if a 
fund’s "outperformance" is due to genuine managerial skill (Alpha) or simply 
because the manager "loaded up" on risky small-value companies [8, 9]. This 
level of **performance attribution** allows you to see the "internal plumbing" 
of your returns more clearly [8, 10].

To see this in practice, let’s compare a standard **S&P 500 index fund** with a 
specialized **Small-Cap Value fund**. The S&P 500 is dominated by **large-cap 
blend companies**, meaning its returns are almost entirely driven by the "market
factor" [11]. In contrast, a fund designed by firms like **Dimensional Fund 
Advisors (DFA)** might intentionally "tilt" toward companies with a low market 
capitalization and high book-to-market ratios [1]. During certain market cycles,
such as the period from 1972 to 2019, specialized indices focusing on value 
characteristics have realized higher annualized returns than the broad S&P 500 
[12]. By choosing a fund with high **"factor loadings,"** you are essentially 
betting that the historical size and value premiums will continue to provide a 
**margin of safety** and higher long-term gains [6, 13].

However, you must respect the **significant risks and pitfalls** inherent in 
factor-based strategies. Factors are not a "get rich quick" scheme; they can 
experience long periods of **underperformance** [14]. For example, value stocks 
do not always beat growth stocks, as seen during the late 1990s technology boom 
when "expensive" growth companies skyrocketed while value lagged behind [14, 
15]. Additionally, relying purely on **historical data** to predict future 
premiums is a "weak link" in financial modeling, as there is no guarantee that 
past relationships will persist in an evolving global economy [16, 17]. 
Furthermore, targeting niche factors often results in **higher turnover** and 
transaction costs, which can create a "drag" on your total net return [18-20].

Your **practical takeaway** today is to utilize factor models as a tool for 
**disciplined asset allocation** rather than a crystal ball. Instead of gambling
on individual stocks, you can use low-cost **Factor ETFs** to add a "value tilt"
or "small-cap tilt" to your portfolio’s strategic core [1, 6, 21]. Many of these
funds offer annual **expense ratios as low as 0.02%**, making it affordable to 
capture these premiums over a 10-to-15-year horizon [1, 19]. By matching your 
factor exposure to your personal **risk tolerance** and committing to **periodic
rebalancing**, you can navigate market fluctuations with the precision of a 
professional strategist [22, 23].

**Sources:**
* Index fund - Wikipedia [1]
* Capital asset pricing model - Wikipedia [2]
* Value investing - Wikipedia [4-7, 9, 14, 24]
* Asset allocation - Wikipedia [16, 22, 25]
* Exchange-traded fund - Wikipedia [19, 21]
* Real estate investment trust - Wikipedia [12]
* Portfolio (finance) - Wikipedia [8]

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Factor Models (Fama-French)\"?",
    "back": "The academic research that explains stock returns beyond market risk — size, value, and beyond. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Factor Models (Fama-French) matter to investors?",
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
    "label": "Factor Models",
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
    "question": "Which statement best describes the core purpose of understanding \"Factor Models (Fama-French)\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Factor Models (Fama-French)\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
