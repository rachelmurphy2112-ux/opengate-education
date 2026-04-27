import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'bonds-2-1',
  courseId: 'bonds-2',
  pathId: 'bonds',
  order: 1,
  title: "Building a Bond Ladder",
  duration: '5 min',
  description: "A systematic way to manage interest rate risk and ensure steady income from fixed-income investments.",
  videoScript: `Answer:
Welcome to our lesson on **Building a Bond Ladder**, a powerful strategy used to
manage the relationship between **interest rates and bond prices** while 
maintaining a steady flow of income. A bond ladder is a portfolio of individual 
bonds with **staggered maturity dates**, meaning the bonds come due at different
intervals over several years [1, 2]. This approach is conceptually similar to a 
**serial bond**, which is a single issue that matures in installments over time 
[2]. By spreading out your investment across different time horizons, you avoid 
the risk of locking all your capital into a single interest rate that might 
become unattractive if market rates rise in the future [3, 4].

This strategy matters because it provides a **predictable income stream** and 
acts as a primary tool for **capital preservation** [4, 5]. In a typical bond 
investment, if you need to sell before the bond "matures" (comes due), you are 
exposed to **interest rate risk**: if market rates have risen, your bond's price
will fall, and you may have to sell it at a **discount** [4]. A ladder mitigates
this because you always have a portion of your portfolio nearing its maturity 
date, at which point the issuer is obligated to return your **full original 
principal** (face value) regardless of current market fluctuations [5, 6].

To see how this works, imagine you have **$50,000** to invest in a low-risk 
environment. Instead of buying one 5-year bond, you divide your capital into 
five equal "rungs" of **$10,000 each**. You purchase one bond maturing in 1 
year, one in 2 years, and so on, up to 5 years [1, 2]. If these are **U.S. 
Treasuries** or high-quality **corporate bonds**, you will receive a fixed 
**coupon** (interest payment), typically every six months [7, 8]. When the 
1-year bond matures, you receive your $10,000 principal back and "roll" it into 
a new 5-year bond at the *current* market rate. This process repeats every year,
ensuring your money is constantly working at current interest levels while 
maintaining **market liquidity** [4, 9].

However, even a well-constructed ladder carries **risks and pitfalls**. The most
significant is **credit risk**, the danger that an issuer might fail to make 
payments and default on the bond [4, 10]. This is particularly true for 
**high-yield or "junk" bonds**, which offer higher coupons but carry a much 
greater risk of permanent capital loss [11, 12]. You must also watch for **call 
risk**, where an issuer might choose to retire a bond early if interest rates 
decline, forcing you to reinvest your money at a lower, less profitable rate [4,
13]. Finally, **inflation risk** remains a threat; if the cost of living rises 
faster than your fixed coupon rate, your "real" purchasing power will decline 
over time [4, 14].

Your **practical takeaway** today is to use a bond ladder as a specialized 
component of your overall **asset allocation** to provide a margin of safety 
[15, 16]. To minimize risk, follow the classic investing proverb: "**don't put 
all your eggs in one basket**" [17]. You can achieve this by **diversifying** 
your ladder across different types of issuers, such as combining the safety of 
U.S. Treasuries with the tax-exempt benefits of **municipal bonds** or the 
higher yields of investment-grade corporates [4, 12]. For most retail investors,
the simplest way to execute this strategy is through **bond ETFs** that target 
specific maturity ranges, allowing you to build a ladder with the same ease as 
buying a stock [18, 19].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Building a Bond Ladder\"?",
    "back": "A systematic way to manage interest rate risk and ensure steady income from fixed-income investments. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Building a Bond matter to investors?",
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
    "label": "Building a",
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
    "question": "Which statement best describes the core purpose of understanding \"Building a Bond Ladder\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Building a Bond Ladder\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
