import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-3-3',
  courseId: 'portfolio-3',
  pathId: 'portfolio',
  order: 3,
  title: "Sharpe Ratio, Sortino Ratio & Risk Metrics",
  duration: '5 min',
  description: "Measure risk-adjusted performance — the metrics that reveal whether returns justify the risk taken.",
  videoScript: `Answer:
Welcome to our lesson on **Sharpe Ratio, Sortino Ratio, and Risk Metrics**, the 
mathematical yardsticks used to determine if your investment gains are truly 
worth the "burden" of the risk you are carrying [1]. In the world of finance, 
simple returns can be deceiving; a 20% gain isn't impressive if it required a 
level of volatility that nearly led to a total loss of capital [2, 3]. These 
metrics allow investors to view their performance through the lens of 
**risk-adjusted returns**, ensuring that their strategy sits on the **"efficient
frontier"**—the optimal balance where you receive the highest possible reward 
for every unit of risk you accept [4, 5].

The **Sharpe Ratio** is the most widely recognized of these tools, calculated by
taking the **expected return** of a portfolio, subtracting the **risk-free 
rate** (such as the yield on short-term US Treasury bills), and dividing that 
result by the portfolio's **standard deviation**, which serves as the primary 
measure of risk [6, 7]. This single number reveals how much "excess return" you 
are earning for the uncertainty you endure [8]. However, the Sharpe ratio has a 
notable quirk: it is a **symmetric measure**, meaning it treats abnormally high 
returns as just as "risky" as abnormally low ones [9]. This is where the 
**Sortino Ratio** steps in; it is designed to reflect the psychological reality 
of **loss aversion**, focusing specifically on **downside risk**—the "bad 
volatility" that results in actual losses—while ignoring the "good volatility" 
of upside gains [9].

To see how these metrics work in practice, imagine two different stances during 
a market cycle. Portfolio A is an aggressive **80/20 mix** that returns **12%**,
but with a high standard deviation (volatility) of **20%**. Portfolio B is a 
conservative **20/80 mix** that returns **8%** with a much lower standard 
deviation of only **5%**. If the risk-free rate is **3%**, Portfolio A has a 
Sharpe Ratio of **0.45** (9% excess return / 20% risk), while Portfolio B has a 
far superior Sharpe Ratio of **1.0** (5% excess return / 5% risk). Even though 
Portfolio A has a higher total return, Portfolio B is the more **efficient** 
investment because it provides more "bang for your buck" per unit of risk 
carried [10]. This was clearly demonstrated in the **2000–2002 bear market**, 
where aggressive portfolios plummeted **34.35%** while conservative ones 
actually gained **6.29%** [2].

However, you must be wary of the **significant risks and pitfalls** inherent in 
these mathematical models. A primary weakness is that these metrics rely heavily
on **historical data** to predict future volatility, which often fails during 
unprecedented "black swan" events or systemic liquidity crises [11, 12]. 
Furthermore, many traditional risk metrics assume that market returns follow a 
**Gaussian (normal) distribution**, which can ignore the reality of "fat-tailed"
risks where extreme crashes happen more often than the math suggests [12, 13]. 
Relying solely on a high historical Sharpe ratio without considering the 
**structural reasons** for market movements can lead to a **permanent loss of 
capital** if the underlying environment shifts [14, 15].

Your **practical takeaway** today is to utilize these ratios as filters for your
**asset allocation** rather than as a crystal ball. When comparing mutual funds 
or ETFs, don't just look for the highest percentage gain; look for the one that 
has historically achieved its returns with the least amount of "jitter" or 
**tracking error** [16, 17]. Use low-cost **index funds** as your benchmark, as 
they provide broad diversification for annual fees as low as **0.02%**, making 
them a highly efficient "core" for any risk-conscious portfolio [18, 19]. By 
matching your **risk metrics** to your true emotional **risk tolerance** and 
maintaining a proper **margin of safety**, you can build a portfolio that 
survives through every cycle of the global economy [20, 21].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Sharpe Ratio, Sortino Ratio & Risk Metrics\"?",
    "back": "Measure risk-adjusted performance — the metrics that reveal whether returns justify the risk taken. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Sharpe Ratio, Sortino matter to investors?",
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
    "label": "Sharpe Ratio,",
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
    "question": "Which statement best describes the core purpose of understanding \"Sharpe Ratio, Sortino Ratio & Risk Metrics\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Sharpe Ratio, Sortino Ratio & Risk Metrics\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
