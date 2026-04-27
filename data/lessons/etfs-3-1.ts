import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'etfs-3-1',
  courseId: 'etfs-3',
  pathId: 'etfs',
  order: 1,
  title: "Sector & Thematic ETFs",
  duration: '5 min',
  description: "Target specific industries or themes — the opportunities and the risks of concentrated ETFs.",
  videoScript: `Answer:
Welcome to our lesson on **Sector and Thematic ETFs**, the specialized tools 
that allow you to target specific slices of the global economy. While 
broad-market funds like those tracking the S&P 500 cover hundreds of diverse 
companies, a **Sector ETF** focuses exclusively on one industry, such as 
technology, financials, or healthcare [1]. **Thematic ETFs** take this a step 
further by grouping companies around a specific trend or innovation, such as 
robotics, electric vehicles, cloud computing, or renewable energy, regardless of
which traditional industry they belong to [1]. These funds provide a strategic 
middle ground: they offer more **diversification** than owning an individual 
stock, yet far more precision than a total market fund [1].

For investors, these specialized funds matter because they allow you to 
capitalize on **fundamental analysis** or macroeconomic trends without the high 
risk of picking individual "winning" companies [1, 2]. If you believe a specific
area of the economy is poised for growth—such as the "gig economy" or 
e-commerce—you can invest in a basket of related securities rather than gambling
on a single startup [1]. This approach aligns with the principle that it is 
difficult for most active investors to outperform an index consistently; by 
using a sector or thematic index fund, you can "buy the trend" in a low-effort 
way [3].

To see how this works in practice, consider the **"Sector Spiders"** introduced 
by State Street Global Advisors in 1998 [4]. These ETFs divided the S&P 500 into
separate funds for each major industry sector, allowing investors to trade an 
entire industry as easily as a single stock [4]. Most of these funds use 
**passive management** to replicate the performance of a specific index, often 
using **market-capitalization weighting** where they hold larger amounts of 
giant firms and smaller amounts of minor players [1, 5]. For example, a 
technology sector fund might invest 100% of its assets proportionately to match 
the rules of a specific tech index, a process known as **replication** [6, 7].

However, precision comes with **unique risks and higher costs**. While a 
broad-based U.S. large-company index fund might charge an **annual expense ratio
as low as 0.10% or even 0.02%**, funds focusing on a niche can be significantly 
more expensive [8, 9]. Beyond fees, these funds often suffer from 
**concentration risk**, where a high percentage of the fund is tied up in just a
few giant companies, which can lead to increased volatility and investment risk 
[10]. Additionally, because these funds must periodically rebalance their 
holdings, they are vulnerable to **"index front running,"** a legal practice 
where algorithmic traders anticipate large trades, which is estimated to cost 
S&P 500 index fund investors between **21 and 28 basis points** every year in 
lost returns [11].

Your **practical takeaway** today is to use sector and thematic ETFs as 
"satellite" positions to complement a diversified "core." Following a 
**core-satellite asset allocation** strategy means keeping the majority of your 
wealth in broad, low-cost index funds while using specialized ETFs to target 
growth in areas you have researched [12, 13]. Before investing, always check the
fund issuer’s website to verify the daily portfolio composition and ensure you 
aren't unknowingly over-concentrated in one or two stocks [8]. By limiting these
higher-cost, specialized funds to a small portion of your wealth, you maintain a
**margin of safety** for your core wealth while still participating in the 
future of economic innovation [12, 14].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Sector & Thematic ETFs\"?",
    "back": "Target specific industries or themes — the opportunities and the risks of concentrated ETFs. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Sector & Thematic matter to investors?",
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
    "label": "Sector &",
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
    "question": "Which statement best describes the core purpose of understanding \"Sector & Thematic ETFs\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Sector & Thematic ETFs\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
