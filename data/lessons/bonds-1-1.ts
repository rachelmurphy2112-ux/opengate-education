import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'bonds-1-1',
  courseId: 'bonds-1',
  pathId: 'bonds',
  order: 1,
  title: "What Is a Bond?",
  duration: '5 min',
  description: "The fundamental mechanics of a bond — how loans become tradeable securities and generate income.",
  videoScript: "A bond is simply a loan — but packaged as a tradeable security. When a company or government needs to borrow money, instead of going to a single bank for a loan, they issue bonds to thousands of investors. Each investor lends a piece of the total.\n\nHere's how it works: A company (say, Apple) needs $1 billion. They issue 1 million bonds, each with a $1,000 face value (also called par value). Each bond pays 4% annual interest ($40/year, paid semi-annually as $20 every 6 months). After 10 years, Apple repays the $1,000 principal.\n\nThe investor: You buy a $1,000 Apple bond. For 10 years, you receive $40/year in interest (the coupon). At the end of 10 years, Apple pays you back your $1,000. Total return: $400 in interest + $1,000 principal = $1,400.\n\nKey bond vocabulary:\nFace Value / Par Value: The principal amount. Usually $1,000 for corporate bonds, $100 for Treasury bonds.\nCoupon Rate: Annual interest rate as a percentage of face value. A $1,000 bond with 4% coupon pays $40/year.\nMaturity Date: When the issuer repays principal. Short-term: under 2 years. Medium: 2-10 years. Long-term: 10-30+ years.\nYield: The actual return you earn based on current market price (which may differ from face value).\n\nWhy bonds exist: Companies and governments borrow rather than issuing equity (stock) when they want to raise capital without diluting ownership. The US government issues Treasury bonds constantly — there are over $27 trillion in US Treasuries outstanding.\n\nThe bond market is larger than the stock market globally. Yet most individual investors know far less about it. Understanding bonds gives you access to an asset class that reduces portfolio volatility and generates predictable income.",
  flashcards: [
  {
    "id": "fc1",
    "front": "What is a bond?",
    "back": "A debt instrument — a loan packaged as a tradeable security. The issuer (company or government) borrows money from bondholders, pays regular interest (coupon), and repays principal at maturity."
  },
  {
    "id": "fc2",
    "front": "What is par value (face value)?",
    "back": "The principal amount the issuer will repay at maturity. Typically $1,000 for corporate bonds, $100 for Treasury bonds. Bond price is quoted as a percentage of par: 100 = par, 95 = $950, 105 = $1,050."
  },
  {
    "id": "fc3",
    "front": "What is a coupon rate?",
    "back": "The annual interest rate paid on a bond's face value. A $1,000 bond with a 5% coupon pays $50/year (usually $25 every 6 months). Fixed for the bond's life (for fixed-rate bonds)."
  },
  {
    "id": "fc4",
    "front": "What is bond maturity?",
    "back": "The date the issuer repays principal. Short-term: <2 years (T-bills). Medium-term: 2-10 years (T-notes). Long-term: 10-30+ years (T-bonds, long corporates). Longer maturity = more interest rate risk."
  },
  {
    "id": "fc5",
    "front": "What is the difference between yield and coupon rate?",
    "back": "Coupon: fixed interest rate on face value. Yield: actual return based on current market price. If a $1,000 5% coupon bond trades at $900, yield > 5% (you get $50/$900 = 5.56%). Price and yield move inversely."
  },
  {
    "id": "fc6",
    "front": "What is an indenture?",
    "back": "The legal contract between bond issuer and holders. Specifies: interest rate, payment dates, maturity, any collateral, covenants (restrictions on issuer), call provisions. Read before investing in corporate bonds."
  },
  {
    "id": "fc7",
    "front": "What is a callable bond?",
    "back": "A bond the issuer can redeem before maturity (call). Companies call bonds when interest rates fall — they refinance at lower rates, just like a homeowner refinancing a mortgage. Bad for investors (reinvestment risk)."
  },
  {
    "id": "fc8",
    "front": "How large is the bond market vs stock market?",
    "back": "The global bond market (~$130 trillion) is larger than the global equity market (~$110 trillion). US Treasury market alone exceeds $27 trillion. Bonds are the largest single asset class in the world."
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
    "question": "Which statement best describes the core purpose of understanding \"What Is a Bond?\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"What Is a Bond?\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
