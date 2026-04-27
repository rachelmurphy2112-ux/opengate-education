import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-2-2',
  courseId: 'etfs-2',
  pathId: 'etfs',
  order: 2,
  title: "Core ETFs Every Investor Should Know",
  duration: '5 min',
  description: "VTI, VOO, VXUS, BND — the handful of ETFs that can build a complete, world-class portfolio.",
  videoScript: `Answer:
Welcome to our lesson on **Core ETFs Every Investor Should Know**, the versatile
building blocks that have transformed modern portfolio management. An 
**exchange-traded fund (ETF)** is a type of investment fund that holds a 
collection of financial assets, such as stocks or bonds, and is bought and sold 
on stock exchanges just like an individual stock [1]. This structure matters to 
investors because it provides the **broad diversification** of a mutual fund 
combined with the **continuous pricing and market liquidity** of a public equity
[1, 2]. As of early 2026, the U.S. market for equity ETFs has grown to over 
**$10.2 trillion**, reflecting their massive popularity among both retail and 
institutional investors [3].

The primary reason to include "core" ETFs in your strategy is their 
**cost-efficiency and simplicity**. Many broad-based index ETFs offer annual 
**expense ratios as low as 0.02%**, allowing you to capture the growth of an 
entire market segment for just a few cents per hundred dollars invested [4]. 
Because most core ETFs are **index funds**, they use passive management to 
replicate the performance of a specific benchmark rather than paying expensive 
managers to pick individual "winners" [1, 5]. This approach is supported by 
academic research, which consistently finds that most active stock-pickers 
underperform their relevant index after factoring in fees and taxes [5].

To see how this works in practice, let’s look at the most famous core example: 
the **SPDR S&P 500 ETF (ticker: SPY)**. Introduced in 1993 as the first U.S. 
ETF, SPY holds the **500 largest publicly traded companies** in America [6]. 
When you buy a single share of SPY, you are instantly diversifying your money 
across the entire U.S. large-cap economy, from technology giants to industrial 
leaders [1, 6]. If you wanted to build this same portfolio manually, you would 
have to execute 500 separate trades, incurring massive commissions and 
management headaches; with an ETF, you achieve this **instant diversification** 
in one click [1, 2].

Beyond large-cap stocks, "core" holdings typically include **Total Stock Market 
ETFs** (like VTI), which own every publicly traded stock in the U.S., and **Bond
ETFs** (like LQD), which provide exposure to hundreds of corporate or government
debts [7]. These funds act as the foundation of your **asset allocation**, 
helping to narrow the range of possible outcomes for your wealth over time [8, 
9]. By combining a broad stock ETF with a bond ETF, you follow the classic 
investing proverb: "**don't put all your eggs in one basket**," providing a 
vital **margin of safety** for your principal [9, 10].

However, investors must remain vigilant about **key risks and pitfalls**. While 
core index ETFs are generally stable, some specialized funds use "synthetic" 
replication—employing derivatives like swaps rather than owning the actual 
underlying assets—which introduces **counterparty risk** if the contract 
provider fails [11]. You should also be wary of **tracking error**, the "jitter"
where a fund’s actual performance deviates slightly from its target index due to
internal costs [11]. Furthermore, avoid confusing core ETFs with **leveraged or 
inverse ETFs**, which use financial engineering to amplify returns and are 
subject to high volatility and "volatility tax," making them unsuitable for 
long-term holding [12].

Your **practical takeaway** today is to use low-cost, broad-market index ETFs as
the **"core" of your long-term portfolio**. Aim to have the majority of your 
assets in these high-liquidity, transparent vehicles to capture global market 
growth while keeping your management costs near zero [1, 4]. Before you invest, 
always verify the **expense ratio** on the issuer’s website and ensure the fund 
matches your personal **risk tolerance** [4, 13]. Building your wealth on a 
foundation of core ETFs allows you to participate in the long-term success of 
the economy without the stress of trying to outguess the market [5, 9].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Core ETFs Every Investor Should Know\"?",
    "back": "VTI, VOO, VXUS, BND — the handful of ETFs that can build a complete, world-class portfolio. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Core ETFs Every matter to investors?",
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
    "label": "Core ETFs",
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
    "question": "Which statement best describes the core purpose of understanding \"Core ETFs Every Investor Should Know\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Core ETFs Every Investor Should Know\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
