import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-3-3',
  courseId: 'etfs-3',
  pathId: 'etfs',
  order: 3,
  title: "Smart Beta & Factor ETFs",
  duration: '5 min',
  description: "The middle ground between pure passive and active — rules-based strategies that target known factors.",
  videoScript: `Answer:
Welcome to our lesson on **Smart Beta and Factor ETFs**, the "middle ground" of 
modern portfolio management. While traditional index funds track markets based 
on **market capitalization**—meaning they own more of the biggest 
companies—**Factor ETFs** use a rules-based approach to select stocks based on 
specific characteristics or "factors" [1, 2]. These factors include **Value** 
(underpriced stocks), **Quality** (stable earnings and low debt), **Momentum** 
(stocks with strong price trends), and **Low Volatility** [1, 3]. **Smart Beta**
refers to the strategy of using these non-traditional indexing methods to 
potentially improve returns or reduce risk while maintaining the low cost and 
transparency of an exchange-traded fund [1, 4, 5].

This matters to investors because factor investing provides systematic access to
the **drivers of long-term returns** identified by financial academics. For 
instance, the **Fama–French three-factor model** demonstrates that factors like 
company size and value can explain a significant portion of a portfolio's return
[6]. By using these ETFs, you can move beyond simple market-cap weighting and 
tilt your portfolio toward traits that have historically rewarded patient 
investors [1, 6]. As of early 2026, the U.S. market for equity ETFs reached a 
massive **$10.2 trillion**, with a growing segment dedicated to these "enhanced"
or "quantitative" indexing strategies [5, 7, 8].

To understand how it works, compare a standard **S&P 500 fund** to a **Value 
Factor ETF**. In the S&P 500, a tech giant might make up a large percentage of 
the fund simply because of its massive size [9]. In contrast, a Value Factor ETF
would prioritize companies that appear underpriced based on **fundamental 
analysis**, such as those with a **low price-to-earnings (P/E) ratio** [8, 10]. 
For example, if Stock A is trading at $24 with earnings of $3 per share, it has 
a **P/E ratio of 8**, making it a likely candidate for a value-weighted index 
even if it isn't one of the largest firms in the world [11]. These indexes, 
often developed by firms like **Dimensional Fund Advisors**, use computer 
algorithms to screen for these traits automatically [6, 12, 13].

However, you must be aware of **significant risks and pitfalls**. Factors can go
through long cycles of **underperformance**; for instance, value stocks famously
lagged growth stocks during the technology boom of the late 1990s [14]. 
Additionally, Factor ETFs typically carry **higher expense ratios** than 
broad-market index funds, which can charge as little as **0.02%** [15, 16]. You 
also face **concentration risk**, as rules-based filters might leave you 
over-exposed to a single industry, increasing your overall volatility [17]. 
Finally, these funds are vulnerable to **"index front running,"** where 
algorithmic traders anticipate the fund's rebalancing trades—a legal practice 
estimated to cost S&P 500 index fund investors between **21 and 28 basis 
points** every year [18].

Your **practical takeaway** today is to use factor-based ETFs as "satellite" 
positions to complement a diversified **"core"** of broad-market index funds [1,
19]. By adding a small "tilt" toward factors like Quality or Value, you follow 
the classic investing proverb: "**Don't put all your eggs in one basket**" [20, 
21]. This approach allows you to capture specific economic drivers while 
maintaining a **margin of safety** for your primary wealth [22]. Before 
investing, always check the fund issuer’s website to verify the **expense 
ratio** and ensure the specific factor rules align with your **asset 
allocation** and long-term financial goals [15, 23, 24].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Smart Beta & Factor ETFs\"?",
    "back": "The middle ground between pure passive and active — rules-based strategies that target known factors. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Smart Beta & matter to investors?",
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
    "label": "Smart Beta",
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
    "question": "Which statement best describes the core purpose of understanding \"Smart Beta & Factor ETFs\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Smart Beta & Factor ETFs\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
