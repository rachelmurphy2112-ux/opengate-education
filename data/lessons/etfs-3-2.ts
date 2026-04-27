import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-3-2',
  courseId: 'etfs-3',
  pathId: 'etfs',
  order: 2,
  title: "Factor Investing (Value, Growth, Momentum, Quality)",
  duration: '6 min',
  description: "Academic factors that have historically driven excess returns — and how to capture them with ETFs.",
  videoScript: `Answer:
Welcome to our lesson on **Factor Investing**, a targeted approach that sits 
between broad passive indexing and active stock picking [1, 2]. **Factors** are 
specific characteristics or "drivers" that help explain why certain groups of 
securities tend to provide higher returns over the long term [1, 3]. In today’s 
market, you can find **Exchange-Traded Funds (ETFs)** that focus on various 
factors, including **Value** (underpriced stocks), **Growth** (fast-growing 
companies), **Momentum** (stocks with strong price trends), and **Quality** 
(financially healthy firms) [1, 4, 5]. By understanding these factors, you can 
move beyond simple market-cap weighting and tailor your portfolio to specific 
economic drivers [6, 7].

This matters to investors because factor-based strategies have historically 
demonstrated the ability to **outperform the broader market** when tracked over 
long periods [8]. For example, academic research, such as the **Fama–French 
three-factor model**, suggests that factors like company size and value can 
explain a significant portion of a portfolio's return [3]. Instead of paying 
high fees for an active manager to guess which individual stocks will win, 
factor investing allows you to "buy the characteristic" using low-cost index 
funds [9, 10]. This approach leverages the **efficient-market hypothesis**, 
which argues that it is difficult to consistently pick winners, but identifies 
systematic ways to capture excess returns through broad rules-based categories 
[10, 11].

To see how this works in practice, let’s look at the **Value factor**. Value 
investing involves buying securities that appear underpriced based on 
**fundamental analysis**, such as those with a **low price-to-earnings (P/E) 
ratio** or a low price-to-book ratio [12, 13]. For instance, if Stock A is 
trading at $24 with earnings of $3 per share, it has a **P/E ratio of 8**, which
might suggest it is a "bargain" compared to the market average [14]. In 
contrast, a **Growth factor** strategy would target companies like technology 
startups that may have very high P/E ratios because investors expect their 
earnings to grow at a much faster rate than the market average in the future [4,
15].

Another powerful combination is **Quality and Value**, a strategy famously 
mastered by **Warren Buffett and Charlie Munger** [16]. While traditional value 
focuses on what is statistically cheap, the Quality factor prioritizes companies
with **steady profits, low debt, and sustainable competitive advantages** [13, 
16]. Buffett transitioned from buying "fair companies at a great price" to 
buying "**great companies at a fair price**," emphasizing that growth is always 
a component in the calculation of true intrinsic value [16, 17]. Today, many 
"enhanced" index ETFs use computer algorithms to screen for these high-quality 
traits automatically, offering investors sophisticated management with annual 
**expense ratios as low as 0.10%** [2, 18].

However, factor investing carries **significant risks and pitfalls** that you 
must respect. Factors can go through long periods of **underperformance**; for 
instance, value stocks famously lagged behind growth stocks during the late 
1990s technology boom [19]. You also face **concentration risk**, where a 
factor-based index might become heavily weighted in a single industry, 
increasing your overall volatility [20]. Additionally, because these funds must 
periodically "rebalance" to stay true to their factor rules, they are vulnerable
to **"index front running"** [21, 22]. This legal practice by algorithmic 
traders is estimated to cost S&P 500 index fund investors between **21 and 28 
basis points** in lost potential returns every year [22].

Your **practical takeaway** today is to utilize factor-based ETFs as "satellite"
positions to complement a diversified "core" of broad-market index funds [23, 
24]. By adding a small "tilt" toward factors like Value or Quality, you can 
potentially **narrow the range of possible outcomes** for your wealth over time 
without the extreme risk of picking individual stocks [25, 26]. Always remember 
the classic investing proverb: "**Don't put all your eggs in one basket**" [27].
Use factor investing to diversify your economic exposure, but ensure your total 
**asset allocation** remains aligned with your personal risk tolerance and 
long-term financial goals [25, 28].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Factor Investing (Value, Growth, Momentum, Quality)\"?",
    "back": "Academic factors that have historically driven excess returns — and how to capture them with ETFs. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Factor Investing (Value, matter to investors?",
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
    "label": "Factor Investing",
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
    "question": "Which statement best describes the core purpose of understanding \"Factor Investing (Value, Growth, Momentum, Quality)\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Factor Investing (Value, Growth, Momentum, Quality)\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
