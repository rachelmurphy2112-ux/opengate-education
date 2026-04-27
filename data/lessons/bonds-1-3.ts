import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'bonds-1-3',
  courseId: 'bonds-1',
  pathId: 'bonds',
  order: 3,
  title: "Understanding Yield & Coupon Rates",
  duration: '5 min',
  description: "The difference between what a bond promises and what it actually delivers — yield vs coupon explained.",
  videoScript: `Answer:
Welcome to our lesson on **Understanding Yield and Coupon Rates**, a fundamental
concept for anyone looking to master fixed-income investing. When you buy a 
bond, you are essentially lending money to an issuer—like a government or a 
corporation—in exchange for regular interest payments and the return of your 
original investment [1, 2]. The **coupon rate** is the fixed annual interest 
rate the issuer promises to pay based on the bond's **face value** (the 
principal) [1, 3]. For example, a bond with a $1,000 face value and a **5% 
coupon rate** will pay you exactly **$50 per year**, typically in two $25 
installments every six months [1, 4, 5].

While the coupon rate is usually set in stone when the bond is issued, the 
**yield** is the actual rate of return you earn based on the price you paid for 
the bond in the secondary market [4, 6]. This distinction matters because bond 
prices fluctuate daily based on changing market interest rates and the credit 
quality of the issuer [7, 8]. If you buy a bond at its original face value 
(known as "at par"), your yield and coupon rate will be identical [9, 10]. 
However, if the market price of the bond changes, the **current 
yield**—calculated by dividing the annual interest payment by the current market
price—will also shift [6, 11].

To see how this works in practice, imagine you own that same **$1,000 bond with 
a 5% coupon** ($50/year). If general market interest rates suddenly rise to 6%, 
your 5% bond becomes less attractive to new investors who can get higher returns
elsewhere [12, 13]. To find a buyer, you might have to sell your bond at a 
**discount**, perhaps for **$900** [9, 14]. The new investor who buys it for 
$900 still receives the same $50 annual payment, but their **current yield** is 
now **5.56%** ($50 ÷ $900) [6, 11]. This illustrates the most important rule in 
the bond market: **bond prices and yields move in opposite directions** [13, 
15].

A major pitfall for many investors is confusing **current yield** with **Yield 
to Maturity (YTM)**. While current yield only measures the annual interest 
income, YTM is a more comprehensive figure that accounts for the present value 
of all future interest payments plus the capital gain or loss you realize when 
the bond is eventually redeemed at its full face value [6]. If you bought that 
$1,000 bond at a $900 discount, your YTM would be higher than your current yield
because it includes the $100 profit you'll make when the issuer pays you the 
full $1,000 at maturity [6, 8]. You must also be aware of **interest rate 
risk**, as rising rates can significantly decrease the market value of your 
existing bond holdings [12, 13].

Your **practical takeaway** today is to always evaluate a bond based on its 
**Yield to Maturity** rather than its coupon rate alone. A high coupon rate can 
be misleading if the bond is trading at a steep **premium** (above face value), 
as the loss of principal at maturity could result in a lower total return than 
expected [6, 8, 9]. Think of the coupon as the "contracted payment" and the 
yield as your "realized return." By focusing on yield, you can better compare 
different fixed-income options and build a portfolio that provides a steady 
income stream and a **margin of safety** for your long-term goals [13, 16, 17].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Understanding Yield & Coupon Rates\"?",
    "back": "The difference between what a bond promises and what it actually delivers — yield vs coupon explained. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Understanding Yield & matter to investors?",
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
    "label": "Understanding Yield",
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
    "question": "Which statement best describes the core purpose of understanding \"Understanding Yield & Coupon Rates\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Understanding Yield & Coupon Rates\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
