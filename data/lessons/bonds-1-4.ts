import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'bonds-1-4',
  courseId: 'bonds-1',
  pathId: 'bonds',
  order: 4,
  title: "Bond Prices vs. Interest Rates",
  duration: '5 min',
  description: "The most important inverse relationship in finance — why bond prices fall when interest rates rise.",
  videoScript: `Answer:
Welcome to our lesson on **Bond Prices vs. Interest Rates**, one of the most 
fundamental relationships in the financial world [1]. A bond is essentially a 
debt security or an "IOU" where you, the investor, lend money to an issuer—such 
as a government, municipality, or corporation—in exchange for regular interest 
payments, known as the **coupon** [2, 3]. While the coupon rate is often fixed 
for the life of the bond, the actual market value of that bond fluctuates every 
single day in the secondary market [4, 5]. Understanding this relationship is 
the key to mastering "fixed-income" investing and protecting your capital [6, 
7].

Why does this relationship matter so much? It all comes down to **interest rate 
risk** [7, 8]. If you hold a bond until its maturity date, you typically receive
your full original principal back, but if you need to sell it early, the price 
you receive will depend on the current interest rate environment [2, 7, 8]. For 
many investors, bonds act as a "margin of safety" or a tool to offset more 
volatile stock holdings, so knowing when and why your bond's value might drop is
crucial for effective **asset allocation** [6, 9, 10].

The most important rule to remember is that **bond prices and interest rates 
move in opposite directions** [7, 8, 11]. When general market interest rates 
rise, the price of existing bonds falls [7, 11]. This happens because new bonds 
are being issued with higher coupons, making your older, lower-paying bond less 
attractive to buyers [7, 8]. To compete with these new, higher-yielding options,
the price of your bond must decrease—selling at a **discount**—until its overall
return, or **yield**, is competitive with current market rates [8, 12].

To see how this works, let’s look at a concrete example. Imagine you purchased a
**$1,000 corporate bond** with a **5% annual coupon**, which pays you **$50 in 
interest every year** [4, 13, 14]. If general market interest rates suddenly 
jump to **6%**, new investors can get $60 a year for that same $1,000 investment
[7, 8]. If you tried to sell your 5% bond, no one would pay the full $1,000 for 
it [8]. You might have to drop your price to **$900** to find a buyer [8, 12]. 
At that $900 price, the $50 interest payment now represents a **current yield of
5.56%** ($50 ÷ $900), bringing its return closer to the new 6% market standard 
[15, 16].

Beyond interest rate shifts, you must be aware of other **risks and pitfalls**, 
particularly **inflation** [7, 17]. Inflation reduces the "real" purchasing 
power of the fixed interest payments you receive over time [7, 18]. If you are 
earning 3% on a bond while inflation is at 4%, your "real" interest rate is 
actually negative, meaning you are losing purchasing power [19]. Additionally, 
watch out for **call risk**, where an issuer might choose to retire a bond early
if interest rates drop, forcing you to reinvest your money at a lower rate [7, 
20].

Your **practical takeaway** today is to use bonds as a tool for 
**diversification** and risk management [10, 21]. Because bond prices often move
differently than stock prices, adding them to your portfolio can narrow the 
range of possible outcomes and provide a steady income stream [6, 22, 23]. For 
most individual investors, the simplest way to manage these risks is through a 
**bond ETF or mutual fund**, which provides instant ownership of hundreds of 
different securities in a single transaction [24, 25]. Always follow the classic
investing proverb: "**Don't put all your eggs in one basket**" [26].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Bond Prices vs. Interest Rates\"?",
    "back": "The most important inverse relationship in finance — why bond prices fall when interest rates rise. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Bond Prices vs. matter to investors?",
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
    "label": "Bond Prices",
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
    "question": "Which statement best describes the core purpose of understanding \"Bond Prices vs. Interest Rates\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Bond Prices vs. Interest Rates\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
