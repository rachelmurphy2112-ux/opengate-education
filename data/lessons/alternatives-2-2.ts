import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'alternatives-2-2',
  courseId: 'alternatives-2',
  pathId: 'alternatives',
  order: 2,
  title: "What Is Venture Capital?",
  duration: '5 min',
  description: "Funding the next Google or Amazon at the seed stage — the highest risk, highest reward alternative.",
  videoScript: `Answer:
Welcome to our lesson on **Venture Capital (VC)**, a dynamic subcategory of the 
private equity world. [1, 2] While traditional private equity strategies often 
focus on mature companies, venture capital targets less mature businesses, such 
as seed-stage startups or firms in their early-stage development. [2] These 
companies generally lack stable revenue streams or proven track records, so they
rely on venture capital to provide the **working capital** necessary to finance 
expansion, develop new technologies, or launch innovative marketing concepts. 
[2, 3]

For investors, venture capital matters because it offers the potential for 
**outsized growth** that public equity markets rarely provide. [4, 5] By 
allocating capital to VC funds, large institutional investors—such as pension 
funds, which account for over one-third of all capital in the asset class—seek 
risk-adjusted returns that can significantly exceed traditional stock and bond 
holdings. [5, 6] Adding a small allocation of venture capital to a broad **asset
allocation** can add value by narrowing the range of possible outcomes for a 
long-term portfolio. [5]

To understand how this works, we must look at the relationship between the 
investment manager (the General Partner) and the institutional investors 
(Limited Partners). [7] The manager raises a fund to pursue a specific startup 
strategy over a typical **4-to-7-year horizon**. [7] Consider the historic 
real-world example of the American Research and Development Corporation (ARDC). 
In 1957, they made a **$70,000 investment** in a fledgling firm called Digital 
Equipment Corporation (DEC). [8] By the time DEC reached its initial public 
offering in 1968, that initial stake was valued at over **$355 million**—a 
return of more than 5,000 times the original investment. [8]

However, venture capital carries **extreme risks and unique pitfalls**. Venture 
funding is inherently expensive for companies because investors demand high 
returns to compensate for the significant danger that a new product or 
technology may fail to gain traction. [4, 9] Furthermore, VC is a highly 
**illiquid asset class**; your money is typically "locked up" for eight years or
more, and there is no public exchange where you can easily sell your interest. 
[10, 11] It is also worth noting that in some recent periods, venture capital 
funds have actually produced lower returns for investors than more mature 
private equity buyout funds. [4]

Your **practical takeaway** today is that most individual investors access this 
space **indirectly**. [12] Because direct startup investing requires immense 
resources and expertise, many choose to invest through a **fund of funds**, 
which provides exposure to a large number of different venture vehicles. [12, 
13] In the United States, these opportunities are often restricted to 
"accredited investors," typically requiring a net worth of at least **$1 
million** or an annual income of **$200,000**. [14] Treat venture capital as a 
long-term commitment designed to provide a margin of safety and enhanced returns
for a highly sophisticated portfolio. [7, 10]

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"What Is Venture Capital?\"?",
    "back": "Funding the next Google or Amazon at the seed stage — the highest risk, highest reward alternative. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does What Is Venture matter to investors?",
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
    "label": "What Is",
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
    "question": "Which statement best describes the core purpose of understanding \"What Is Venture Capital?\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"What Is Venture Capital?\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
