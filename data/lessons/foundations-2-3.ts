import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-2-3',
  courseId: 'foundations-2',
  pathId: 'foundations',
  order: 3,
  title: "The Major Asset Classes",
  duration: '6 min',
  description: "Survey the complete universe of investable assets — stocks, bonds, real estate, commodities, and alternatives — and understand what role each plays.",
  videoScript: `Every investor needs to understand the major asset classes — the broad categories of investments that behave differently from each other and form the building blocks of every portfolio. Think of asset classes the way a chef thinks about food groups: you need to understand what each one does before you can cook a balanced meal.

The five major asset classes are equities (stocks), fixed income (bonds), cash and cash equivalents, real assets like real estate and commodities, and alternatives like private equity and hedge funds. Each one has a different risk-return profile. Stocks have historically returned around 10% per year on average but can drop 30–50% in a bad year. Investment-grade bonds return 3–5% but are far more stable. Cash earns almost nothing but never loses nominal value.

Here's why this matters practically: in 2022, stocks fell roughly 18% while bonds fell 13% — both down simultaneously, which surprised many investors who thought bonds would protect them. But over the prior 40 years, stocks and bonds had been negatively correlated — when one fell, the other often rose. Understanding that correlations between asset classes can shift, especially in inflationary environments, is what separates sophisticated investors from casual ones.

Real assets — real estate, gold, oil, farmland — tend to hold value during inflation because their prices rise with the cost of everything else. That's why financial advisors often recommend holding 5–15% of a portfolio in real assets as an inflation hedge. Alternatives like private equity can offer higher returns but lock up your money for years and carry high minimum investments, making them more suitable for institutional or high-net-worth investors.

The practical takeaway: your job as an investor is not to pick the single best asset class but to combine them intelligently. A diversified portfolio across multiple uncorrelated asset classes smooths out your ride, reduces catastrophic loss risk, and often produces better risk-adjusted returns than concentrating in any single category. As you learn more about each asset class in this course, keep coming back to this big picture — it's the map that makes all the individual lessons make sense.`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is an \"asset class\"?",
        "back": "A group of investments that share similar characteristics, regulations, and market behaviors. The major classes: stocks, bonds, cash, real estate, commodities, alternatives."
    },
    {
        "id": "fc2",
        "front": "What makes stocks different from bonds?",
        "back": "Stocks = ownership. Bonds = loans. Stocks have unlimited upside (profit sharing) and high volatility. Bonds have capped return (fixed interest) and lower volatility. Stocks outperform bonds over the long run."
    },
    {
        "id": "fc3",
        "front": "What is a REIT?",
        "back": "Real Estate Investment Trust. A company that owns income-producing real estate, traded on stock exchanges. Lets you invest in real estate without buying property. Required to pay out 90% of income as dividends."
    },
    {
        "id": "fc4",
        "front": "Why do investors hold commodities?",
        "back": "Diversification and inflation hedging. Gold often rises during crises and high inflation. Energy/agricultural commodities track different economic forces than stocks. Low long-term return but valuable portfolio diversifier."
    },
    {
        "id": "fc5",
        "front": "What is \"correlation\" in portfolio construction?",
        "back": "How closely two assets move together. Correlation of +1 = move identically. 0 = no relationship. -1 = move exactly opposite. Low/negative correlation between assets reduces portfolio volatility."
    },
    {
        "id": "fc6",
        "front": "What is the \"60/40 portfolio\"?",
        "back": "60% stocks, 40% bonds. Classic balanced portfolio. Stocks provide growth; bonds cushion crashes. Has historically returned ~8%/year with lower volatility than 100% stocks. Some argue bonds now play this role less effectively with low yields."
    },
    {
        "id": "fc7",
        "front": "What are \"alternative investments\"?",
        "back": "Assets outside traditional stocks, bonds, and cash: private equity, hedge funds, venture capital, art, wine, farmland, cryptocurrency. Often uncorrelated to public markets. Generally requires high minimums or accredited investor status."
    },
    {
        "id": "fc8",
        "front": "What is an \"accredited investor\"?",
        "back": "SEC definition: individual earning $200k+/year (or $300k+ with spouse) or with $1M+ net worth excluding primary home. Required status for many private investments (hedge funds, VC, private equity)."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "classes",
        "label": "Asset Classes",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "stocks",
        "label": "Stocks",
        "type": "definition",
        "x": 100,
        "y": 100
    },
    {
        "id": "bonds",
        "label": "Bonds",
        "type": "definition",
        "x": 250,
        "y": 80
    },
    {
        "id": "cash",
        "label": "Cash",
        "type": "definition",
        "x": 400,
        "y": 80
    },
    {
        "id": "realestate",
        "label": "Real Estate",
        "type": "definition",
        "x": 500,
        "y": 150
    },
    {
        "id": "commodities",
        "label": "Commodities",
        "type": "definition",
        "x": 150,
        "y": 300
    },
    {
        "id": "alternatives",
        "label": "Alternatives",
        "type": "definition",
        "x": 450,
        "y": 300
    },
    {
        "id": "correlation",
        "label": "Correlation",
        "type": "mechanism",
        "x": 300,
        "y": 380
    }
],
    edges: [
    {
        "from": "classes",
        "to": "stocks"
    },
    {
        "from": "classes",
        "to": "bonds"
    },
    {
        "from": "classes",
        "to": "cash"
    },
    {
        "from": "classes",
        "to": "realestate"
    },
    {
        "from": "classes",
        "to": "commodities"
    },
    {
        "from": "classes",
        "to": "alternatives"
    },
    {
        "from": "correlation",
        "to": "classes",
        "label": "diversifies"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "What distinguishes a stock from a bond?",
        "options": [
            {
                "id": "a",
                "text": "Stocks pay fixed interest; bonds offer ownership"
            },
            {
                "id": "b",
                "text": "Stocks represent ownership; bonds represent loans"
            },
            {
                "id": "c",
                "text": "Bonds are riskier than stocks"
            },
            {
                "id": "d",
                "text": "Stocks are issued by governments; bonds by companies"
            }
        ],
        "correctId": "b",
        "explanation": "Stocks give you ownership (equity) in a company. Bonds make you a creditor — you lend money and receive fixed interest payments. Stocks have higher risk/return than bonds historically."
    },
    {
        "id": "q2",
        "question": "What is a REIT?",
        "options": [
            {
                "id": "a",
                "text": "A government real estate program"
            },
            {
                "id": "b",
                "text": "A company that owns income-producing real estate, traded on stock exchanges"
            },
            {
                "id": "c",
                "text": "A type of mortgage"
            },
            {
                "id": "d",
                "text": "A real estate futures contract"
            }
        ],
        "correctId": "b",
        "explanation": "REITs (Real Estate Investment Trusts) let you invest in real estate through the stock market. They own properties, collect rent, and must distribute 90%+ of income to shareholders as dividends."
    },
    {
        "id": "q3",
        "question": "Two assets with a correlation of -1 would:",
        "options": [
            {
                "id": "a",
                "text": "Always move in the same direction"
            },
            {
                "id": "b",
                "text": "Be completely unrelated"
            },
            {
                "id": "c",
                "text": "Move in exactly opposite directions"
            },
            {
                "id": "d",
                "text": "Both lose value in crashes"
            }
        ],
        "correctId": "c",
        "explanation": "Correlation of -1 means perfectly inverse — when one goes up, the other goes down by the same amount. Assets with low/negative correlation are valuable diversifiers."
    },
    {
        "id": "q4",
        "question": "Why is cash NOT an investment for long-term goals?",
        "options": [
            {
                "id": "a",
                "text": "Cash is too risky"
            },
            {
                "id": "b",
                "text": "Cash returns are typically below inflation, destroying real purchasing power"
            },
            {
                "id": "c",
                "text": "Banks can lose your cash"
            },
            {
                "id": "d",
                "text": "Cash doesn't compound"
            }
        ],
        "correctId": "b",
        "explanation": "Cash yields ~0.5-2%, while inflation runs ~2-3%. Long-term, cash loses real purchasing power. Cash is for emergency funds and short-term needs, not long-term wealth building."
    },
    {
        "id": "q5",
        "question": "What role do bonds play in a 60/40 portfolio?",
        "options": [
            {
                "id": "a",
                "text": "Provide the majority of long-term growth"
            },
            {
                "id": "b",
                "text": "Cushion against stock market declines through lower correlation"
            },
            {
                "id": "c",
                "text": "Generate tax advantages"
            },
            {
                "id": "d",
                "text": "Protect against inflation"
            }
        ],
        "correctId": "b",
        "explanation": "Bonds tend to rise when stocks fall (negative to low correlation). In a 60/40 portfolio, the 40% bonds cushion the crash, reducing overall portfolio volatility."
    }
],
};

export default lesson;
