import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'stocks-2-2',
  courseId: 'stocks-2',
  pathId: 'stocks',
  order: 2,
  title: "Reading a Balance Sheet",
  duration: '6 min',
  description: "Understand assets, liabilities, and equity — the snapshot of what a company owns and owes at any moment.",
  videoScript: `Answer:
Welcome to our lesson on **Reading a Balance Sheet**, a cornerstone of 
**fundamental analysis**. This process involves studying a business's financial 
statements—specifically its assets, liabilities, and earnings—to determine its 
overall health and intrinsic value [1, 2]. While some investors only look at 
stock price trends, reading a balance sheet allows you to see the "why" behind 
the numbers [3]. It is essentially a snapshot in time that tells you exactly 
what a company owns versus what it owes [1].

Understanding the balance sheet matters because it reveals a company's 
**financial leverage**, or how much debt is being used to finance the firm [4]. 
Managers often have strong incentives to boost earnings per share to drive up 
stock prices, and one way they do this is by leveraging their balance sheet [5, 
6]. By taking on more debt, a company can sometimes achieve higher earnings 
growth and a better P/E ratio, making the stock look more attractive to the 
market [6]. However, as an investor, you must ensure this debt isn't putting the
company at risk of a "wipe-out" [6, 7].

To see how this works, let’s look at a concrete example. Imagine "Company X" has
**$100 million in total assets** and **$40 million in total liabilities**, 
leaving **$60 million in shareholder equity** [4]. To check its short-term 
stability, you would look at the **current ratio**, which is current assets 
divided by current liabilities [4]. If Company X has $20 million in cash-ready 
assets and $10 million in upcoming bills, its current ratio is 2.0, suggesting 
it is well-positioned to meet its obligations [4]. You should also check the 
**debt-to-equity ratio**; in this case, $40 million in debt against $60 million 
in equity gives a ratio of 0.67, a common metric for evaluating financial 
stability [4].

One of the key risks to watch for is "slush fund accounting," where management 
tries to **smooth earnings** by hiding excess profits in good years to cover 
losses in bad ones [6]. This can make a balance sheet look artificially 
consistent [6]. Additionally, be aware that traditional **book value**—the value
of assets as recorded on the balance sheet—is most useful for tangible assets 
[8]. In service or tech sectors, intangible assets like patents and brands 
aren't easily quantified, which can make a company look "expensive" on paper 
even if it is fundamentally strong [8].

A more advanced, modern approach is moving toward an **Integrated Bottom Line**,
which combines traditional financial reporting with environmental and social 
performance into one comprehensive balance sheet [9, 10]. This helps investors 
identify long-term risks and opportunities that standard accounting might miss 
[9]. For instance, a company might have a strong traditional balance sheet but 
carry massive "hidden" liabilities related to its environmental impact, which 
could lead to future regulatory costs or litigation [9].

Your practical takeaway today is to always calculate the **Return on Capital 
Employed (ROCE)** [4]. This ratio is found by taking the company's earnings 
(EBIT) and dividing them by the "capital employed"—which is all current and 
non-current assets minus operating liabilities [4]. This tells you how 
efficiently a company is using its real capital to generate profit, regardless 
of whether that capital came from debt or equity [4]. Consistently high ROCE is 
a hallmark of a high-quality business, providing the **margin of safety** that 
value investors look for before putting their money at risk [11, 12].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Reading a Balance Sheet\"?",
    "back": "Understand assets, liabilities, and equity — the snapshot of what a company owns and owes at any moment. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Reading a Balance matter to investors?",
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
    "label": "Reading a",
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
    "question": "Which statement best describes the core purpose of understanding \"Reading a Balance Sheet\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Reading a Balance Sheet\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
