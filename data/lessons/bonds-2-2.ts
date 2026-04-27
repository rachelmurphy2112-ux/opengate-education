import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'bonds-2-2',
  courseId: 'bonds-2',
  pathId: 'bonds',
  order: 2,
  title: "Duration & Interest Rate Risk",
  duration: '6 min',
  description: "The key metric for measuring a bond's sensitivity to rate changes — and how to use it.",
  videoScript: `Answer:
Welcome to our lesson on **Duration and Interest Rate Risk**, the most critical 
relationship to understand when investing in the fixed-income market. At its 
core, **interest rate risk** is the danger that a bond’s market price will 
decrease when generally prevailing interest rates rise [1, 2]. This occurs 
because bond prices and interest rates move in opposite directions: when rates 
go up, new bonds enter the market with higher interest payments, making your 
older, lower-paying bond less attractive to buyers [2, 3]. To find a buyer in 
this environment, you would likely have to sell your bond at a **discount**—a 
price below its original face value [2].

To manage this seesaw effect, investors use a specialized metric called 
**duration**, which is the primary tool for quantifying a bond's price 
sensitivity to interest rate changes [4, 5]. While it is often confused with 
"time to maturity," duration actually measures **variance** in price; it 
essentially acts as a yardstick telling you how much a bond's value will swing 
for every 1% change in market interest rates [4, 6]. Generally, bonds with 
longer terms to maturity carry higher durations, meaning they suffer from 
significantly **lower predictability** and higher day-to-day volatility than 
short-term instruments [4, 7].

To see how this works with a concrete example, imagine you own a corporate bond 
with a **duration of 7 years**. If the Federal Reserve or the broader market 
causes interest rates to rise by just **1%**, the market price of your bond is 
expected to drop by approximately **7%** [2, 4]. Conversely, if rates were to 
fall by 1%, your bond's price would likely rise by about 7%. This sensitivity is
why **long-term bonds** are considered much riskier than short-term bills; a 
sudden spike in rates can cause a substantial "paper loss" for a long-duration 
holder, even if the issuer is financially healthy [2, 4, 7].

Beyond the raw price swings, you must be aware of the hidden pitfall of 
**inflation risk**. Inflation is a general increase in the price of goods and 
services, which erodes the **purchasing power** of the fixed interest payments 
you receive [2, 8]. If you are locked into a 3% bond yield while inflation is 
running at 4%, your "real" interest rate is actually negative [9]. Furthermore, 
while long-term investors who hold until maturity can ignore daily price 
fluctuations, anyone who might need to "cash out" early faces a real risk of a 
**permanent capital loss** if they are forced to sell during a period of high 
rates [1, 4].

Professional managers often combat these dangers through **immunization**, a 
strategy designed to balance a portfolio's duration against future cash needs to
ensure that interest rate shifts don't derail long-term goals [4, 6]. For most 
individual investors, the most efficient way to access this risk management is 
through a **bond ETF or mutual fund**, which provides instant diversification 
across hundreds of different securities with varying durations [10, 11]. This 
helps narrow the range of possible outcomes and prevents a single interest rate 
spike from "wiping out" your gains [12, 13].

Your **practical takeaway** today is to always check the **average duration** of
your fixed-income holdings before you buy. Match the duration of your 
investments to your actual time horizon; for example, if you need your money in 
three years for a house down payment, avoid long-duration bonds that could crash
if rates rise before you're ready to sell [2, 4]. By aligning your duration with
your goals, you create a **margin of safety** that protects your principal from 
the unpredictable swings of the interest rate market [4, 14, 15].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Duration & Interest Rate Risk\"?",
    "back": "The key metric for measuring a bond's sensitivity to rate changes — and how to use it. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Duration & Interest matter to investors?",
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
    "label": "Duration &",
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
    "question": "Which statement best describes the core purpose of understanding \"Duration & Interest Rate Risk\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Duration & Interest Rate Risk\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
