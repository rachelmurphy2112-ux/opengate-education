import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'bonds-2-5',
  courseId: 'bonds-2',
  pathId: 'bonds',
  order: 5,
  title: "TIPS & Inflation Protection",
  duration: '5 min',
  description: "Treasury Inflation-Protected Securities — the only bond that guarantees a real return above inflation.",
  videoScript: `Answer:
Welcome to our lesson on **TIPS and Inflation Protection**, a critical strategy 
for defending your wealth against the eroding power of rising prices. 
**Inflation** is defined as a general increase in the average price of goods and
services, which corresponds to a reduction in the **purchasing power** of your 
money [1]. To help investors combat this, the U.S. Department of the Treasury 
issues **Treasury Inflation-Protected Securities (TIPS)**, which are specialized
notes and bonds designed to keep pace with the cost of living [2].

Understanding TIPS matters because traditional fixed-rate bonds carry 
significant **inflation risk**, where the real value of your interest payments 
and principal declines as prices across the economy rise [3, 4]. Because the 
price of goods fluctuates due to various factors like supply shocks or changes 
in the money supply, stagnant cash assets often lose their worth over long 
periods [5, 6]. By indexing your investment to the **Consumer Price Index 
(CPI)**, TIPS ensure that your investment's value is adjusted to reflect the 
actual economic environment [2, 7].

To see how this works, let’s look at a concrete numerical example. Imagine you 
purchase a **$1,000 TIPS bond** with a fixed annual coupon rate of **2%** [2]. 
If the CPI increases by **3%** over the first year, your bond's **principal 
value** is adjusted upward to **$1,030** to account for that inflation [2, 7]. 
Because your 2% interest is calculated based on the *adjusted* principal, your 
next interest payment will also be higher, effectively giving you a "raise" as 
the cost of living increases [2, 7].

However, investing in TIPS involves **key risks and pitfalls** that you must 
consider. Like all bonds, TIPS are subject to **interest rate risk**, meaning 
their market price will decrease if general interest rates in the economy rise 
[3, 8]. Additionally, if the economy experiences **deflation**—a general 
decrease in price levels—the principal value of your TIPS can be adjusted 
downward, although the government guarantees you will receive at least your 
original face value if you hold the bond to maturity [1, 2, 9]. It is also 
important to note that the fixed interest rate offered on TIPS is typically 
lower than that of standard Treasury bonds because you are receiving the added 
benefit of inflation protection [7].

Your **practical takeaway** today is to use TIPS as a specialized tool for 
**capital preservation** within your broader **asset allocation** [9, 10]. 
Adding these "inflation-indexed" assets to a traditional portfolio of stocks and
bonds can help **narrow the range of possible outcomes** for your wealth, 
especially during periods of economic uncertainty [11]. As the classic investing
proverb suggests, "**don't put all your eggs in one basket**" [12]. By 
diversifying into TIPS, you provide your portfolio with a **margin of safety** 
that ensures your long-term goals aren't derailed by the unpredictable rise of 
global prices [13].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"TIPS & Inflation Protection\"?",
    "back": "Treasury Inflation-Protected Securities — the only bond that guarantees a real return above inflation. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does TIPS & Inflation matter to investors?",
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
    "label": "TIPS &",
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
    "question": "Which statement best describes the core purpose of understanding \"TIPS & Inflation Protection\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"TIPS & Inflation Protection\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
