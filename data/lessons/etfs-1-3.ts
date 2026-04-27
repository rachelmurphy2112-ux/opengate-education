import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-1-3',
  courseId: 'etfs-1',
  pathId: 'etfs',
  order: 3,
  title: "ETFs vs. Mutual Funds vs. Index Funds",
  duration: '5 min',
  description: "Three similar-sounding products with important differences — which belongs in your portfolio.",
  videoScript: `Answer:
Welcome to our lesson on **ETFs, Mutual Funds, and Index Funds**, where we clear
up the most common confusion in the investing world. To start, think of **Mutual
Funds** and **Exchange-Traded Funds (ETFs)** as the "vehicles" you use to drive 
toward your financial goals [1, 2]. An **Index Fund**, meanwhile, is a "driving 
style" or strategy that these vehicles can use to track a specific basket of 
assets, like the **S&P 500** [3, 4]. While Mutual Funds are generally priced 
only once a day after the market closes, ETFs are **bought and sold on stock 
exchanges** just like individual stocks, offering continuous pricing and higher 
**market liquidity** throughout the trading day [3, 5, 6].

This distinction matters because of the massive impact of **fees and 
performance** on your long-term wealth. Most mutual funds are **actively 
managed**, meaning a manager tries to pick "winners," but academic research 
consistently finds that these professionals often underperform their benchmarks 
after accounting for fees and taxes [2, 7]. The cost gap is striking: while a 
typical active large-cap mutual fund might have an **expense ratio of 1.15%**, a
U.S. large company index fund often costs as little as **0.10%** [7]. Over time,
these small differences can mean thousands of dollars more in your pocket due to
lower turnover and the avoidance of high management salaries [8, 9].

To see how this works in practice, let’s look at a concrete example using an 
**S&P 500 Index Fund**. If you invest in this fund, it will hold the 500 largest
U.S. companies proportionately to their **market capitalization** [10, 11]. If 
you choose the **ETF version** (such as ticker SPY), you can buy it at 10:00 AM 
for the current market price [6, 12]. If you choose the **Mutual Fund version**,
you won't know your exact purchase price until it is calculated at 4:00 PM 
Eastern Time [6]. Both provide instant **diversification** across the entire 
American economy, but the ETF allows for more precise control using **limit 
orders** or even buying on **margin** [3, 13, 14].

One of the biggest hidden advantages of the ETF structure is **tax efficiency**.
When other investors sell their shares in a mutual fund, the manager might be 
forced to sell internal securities to raise cash, triggering **capital gains 
taxes** for every shareholder in the fund, even those who didn't sell [15]. In 
contrast, ETFs use a unique **arbitrage mechanism** involving "authorized 
participants" who create or redeem shares "in kind," meaning internal taxes are 
rarely triggered [13, 16, 17]. As an ETF investor, you generally only realize 
capital gains taxes when *you* decide to sell your own shares for a profit [13, 
17].

However, there are **risks and pitfalls** to respect. Because many popular 
indices are market-cap weighted, your index fund may become **heavily 
concentrated** in a few giant companies, which can reduce your diversity and 
increase volatility [14]. Additionally, index funds are vulnerable to **"index 
front running,"** where algorithmic traders use fast technology to anticipate 
the fund's rebalancing trades [18]. This legal practice is estimated to cost S&P
500 index fund investors between **21 and 28 basis points** every year [18]. You
must also watch for **tracking error**, the "jitter" where your fund’s actual 
performance deviates slightly from the index it is attempting to mirror [8, 19].

Your **practical takeaway** today is to use low-cost **Index ETFs** as the 
"core" of your **asset allocation** to achieve instant diversification at the 
lowest possible cost [3, 20]. By holding broad-market funds, you follow the 
classic investing proverb: "**don't put all your eggs in one basket**" [20, 21].
Combining a broad-based stock index fund with a bond index fund provides a 
**margin of safety** that protects your principal from the failure of any single
company while ensuring you capture the long-term growth of the global economy 
[14, 22].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"ETFs vs. Mutual Funds vs. Index Funds\"?",
    "back": "Three similar-sounding products with important differences — which belongs in your portfolio. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does ETFs vs. Mutual matter to investors?",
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
    "label": "ETFs vs.",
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
    "question": "Which statement best describes the core purpose of understanding \"ETFs vs. Mutual Funds vs. Index Funds\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"ETFs vs. Mutual Funds vs. Index Funds\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
