import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'portfolio-1-2',
  courseId: 'portfolio-1',
  pathId: 'portfolio',
  order: 2,
  title: "The Risk-Return Spectrum",
  duration: '5 min',
  description: "Every asset's position on the risk-return spectrum and how to build a portfolio that matches your needs.",
  videoScript: `Answer:
Welcome to our lesson on **The Risk-Return Spectrum**, the fundamental map that 
every investor must use to navigate the global financial markets. The 
risk-return spectrum represents the relationship between the potential 
**expected return** of an investment and the level of **risk** or volatility 
required to achieve it [1, 2]. In finance, risk is often measured by the 
**standard deviation** of returns, which tells you how much an asset's price is 
likely to swing away from its average [2, 3]. This spectrum creates a clear 
hierarchy of assets: at the low end sit highly liquid **cash equivalents** like 
money market funds; in the middle are **bonds** (fixed-income securities); and 
at the higher end are **stocks** (equities), followed by speculative assets like
**cryptocurrencies** and complex derivatives [4-6].

Understanding this spectrum is vital because it allows you to align your **asset
allocation** with your specific financial goals and personal **risk tolerance** 
[1, 7]. Without this framework, many investors mistakenly chase high returns 
without realizing they are taking on a level of volatility they cannot 
emotionally or financially withstand [8]. Research indicates that the mix of 
assets you choose is a primary factor in determining your long-term results, far
more important than picking individual "winner" stocks [9]. By acknowledging 
that higher potential rewards always require carrying a greater "burden" of 
risk, you can maintain the **discipline** needed to stay invested during 
inevitable market downturns rather than falling victim to a **"panic sell"** [8,
10, 11].

To see how this works in practice, let’s compare two different stances on the 
spectrum using real-world numbers. During the **2000–2002 bear market**, an 
aggressive investor with an **80% stock and 20% bond** portfolio saw their 
wealth plummet by **34.35%** after adjusting for inflation [8]. Conversely, a 
conservative investor on the lower end of the spectrum with **20% stocks and 80%
bonds** actually realized a **positive return of 6.29%** during that same period
[8]. More recently, the extreme end of the spectrum was highlighted in May 2022:
while the Nasdaq tech index fell 7.6%, **Bitcoin**—a high-risk digital 
asset—plunged by **20%** in a single week [6]. This illustrates how moving 
further out on the spectrum can amplify gains in a "bull market" but leads to 
much steeper losses when conditions turn [6, 12].

However, investors must remain vigilant about **key risks and pitfalls**, 
starting with the "silent killer" of **inflation**. If you stay too far at the 
low-risk end of the spectrum in cash, inflation reduces your **purchasing 
power**, meaning your money buys fewer goods and services over time [13, 14]. 
You must also distinguish between **specific risk**, which can be eliminated 
through **diversification**, and **systematic risk**, which is the "market risk"
inherent in the entire economy that no amount of diversification can avoid [15, 
16]. Furthermore, many fall for the **"fallacy of time diversification,"** 
wrongly assuming that a long time horizon automatically makes stocks safer, when
in reality, the uncertainty of your **total return** actually increases the 
longer you stay in the market [17].

Your **practical takeaway** today is to build a portfolio that sits on the 
**"efficient frontier,"** a collection of assets that offers the highest 
possible return for your specific level of risk [3, 18]. You can achieve this by
utilizing the **"only free lunch"** in finance: diversification [9, 19]. Instead
of gambling on a single point on the spectrum, combine uncorrelated assets—like 
a **"core"** of low-cost **index funds** or ETFs—to reduce your overall 
volatility without necessarily sacrificing your expected returns [5, 20, 21]. By
documenting your goals and committing to **periodic rebalancing**, you ensure 
that your portfolio remains properly positioned on the spectrum to meet your 
long-term financial needs [1, 20].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"The Risk-Return Spectrum\"?",
    "back": "Every asset's position on the risk-return spectrum and how to build a portfolio that matches your needs. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does The Risk-Return Spectrum matter to investors?",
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
    "label": "The Risk-Return",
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
    "question": "Which statement best describes the core purpose of understanding \"The Risk-Return Spectrum\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"The Risk-Return Spectrum\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
