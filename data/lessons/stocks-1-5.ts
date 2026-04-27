import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'stocks-1-5',
  courseId: 'stocks-1',
  pathId: 'stocks',
  order: 5,
  title: "How Stocks Are Priced",
  duration: '6 min',
  description: "Why is a stock worth what it is? Understand the forces — fundamental and psychological — that drive stock prices.",
  videoScript: "If you ask 100 investors what determines a stock's price, you'll get 100 different answers. They're all partially right. Stock pricing is a complex mix of rational analysis and human psychology.\n\nAt the deepest level, a stock is worth the present value of all future cash flows it will generate. This is the Discounted Cash Flow (DCF) principle. A stock is worth nothing more and nothing less than the sum of all future profits, discounted back to today's dollars.\n\nIn practice, nobody can perfectly forecast a company's future cash flows. So markets use shortcuts — metrics and comparisons that proxy for underlying value.\n\nKey valuation metrics:\n\nP/E (Price-to-Earnings): The most watched metric. How many dollars are you paying for each dollar of annual earnings? S&P 500 average P/E historically ~15-20x. Tech growth stocks: 30-60x. Utility stocks: 10-15x. Higher P/E = more growth expected. Lower P/E = value territory or slow growth.\n\nP/S (Price-to-Sales): Price divided by revenue per share. Used for unprofitable growth companies (can't use P/E). A startup with $1B revenue and $5B market cap has P/S = 5x.\n\nEV/EBITDA: Enterprise Value divided by Earnings Before Interest, Taxes, Depreciation, Amortization. Used for acquisitions and comparing leveraged companies. More complete than P/E because it accounts for debt.\n\nPEG (Price-to-Earnings-to-Growth): P/E divided by expected earnings growth rate. A P/E of 40 with 40% growth = PEG of 1. Lower PEG = better value relative to growth. PEG under 1 often considered attractive.\n\nBut valuation is only half the story. Markets aren't purely rational. Sentiment drives stocks in the short term.\n\nThe \"Animal Spirits\" (Keynes's term): Investor psychology moves stocks as much as fundamentals in the short term. Fear and greed. Panic selling. FOMO buying. Narrative-driven momentum.\n\nCatalysts: Events that \"unlock\" value or change the story: earnings beats, new products, management changes, macro shifts. Stock prices often move before earnings — based on expectations.\n\nThe most important pricing insight: In the short term, stocks trade on sentiment and expectations. In the long term, they converge on fundamental value. This gap is what value investors exploit — they buy when sentiment is irrationally negative, wait for fundamentals to reassert themselves.\n\nGraham's \"Mr. Market\": Benjamin Graham's metaphor. Imagine a partner (Mr. Market) who offers to buy or sell your shares at a different price every day, based on his mood. Sometimes his offers are rational. Sometimes irrational. You don't have to accept his price — but occasionally his irrationality creates a great deal. The long-term investor treats market prices as information, not orders.",
  flashcards: [
    {
        "id": "fc1",
        "front": "What fundamentally determines a stock's value?",
        "back": "The present value of all future cash flows the business will generate, discounted at an appropriate rate. Everything else (P/E ratios, sentiment, momentum) is a proxy for estimating this underlying value."
    },
    {
        "id": "fc2",
        "front": "What is the P/E ratio and what does it tell you?",
        "back": "Price ÷ Earnings Per Share. How much you pay per dollar of earnings. S&P 500 average: ~15-20x. High P/E = high growth expected or overvalued. Low P/E = value territory or slow growth. Compare within sectors."
    },
    {
        "id": "fc3",
        "front": "What is the PEG ratio?",
        "back": "Price/Earnings divided by Growth rate. Adjusts P/E for expected growth. PEG of 1 = fairly valued relative to growth. PEG under 1 = potentially undervalued. PEG over 2 = potentially overpriced vs growth."
    },
    {
        "id": "fc4",
        "front": "What are \"animal spirits\" in markets?",
        "back": "Keynes's term for the psychological forces (fear, greed, panic, euphoria) that drive short-term market movements beyond rational analysis. Short-term: emotion dominates. Long-term: fundamentals win."
    },
    {
        "id": "fc5",
        "front": "What is Benjamin Graham's \"Mr. Market\" metaphor?",
        "back": "Mr. Market is an irrational partner offering to buy/sell stocks at different prices daily based on his mood. You're not obligated to accept. When he's irrationally fearful (crash), he's offering deals. When euphoric (bubble), he's overpaying."
    },
    {
        "id": "fc6",
        "front": "What is EV/EBITDA?",
        "back": "Enterprise Value (market cap + debt - cash) ÷ EBITDA. Better than P/E for comparing companies with different debt levels. Used extensively in M&A. Average S&P 500 EV/EBITDA: ~12-15x."
    },
    {
        "id": "fc7",
        "front": "What drives stock prices in the short term vs long term?",
        "back": "Short term: sentiment, expectations, news, psychology, \"animal spirits.\" Long term: underlying business fundamentals (earnings growth, cash flow, competitive position). Eventually fundamentals dominate."
    },
    {
        "id": "fc8",
        "front": "What is a \"catalyst\" in stock investing?",
        "back": "An event that changes investor perception of a stock's value: earnings beat, new product, CEO change, market share gain, regulatory approval. Catalysts unlock value by making fundamentals visible to the market."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "price",
        "label": "Stock Pricing",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "dcf",
        "label": "DCF Value",
        "type": "mechanism",
        "x": 150,
        "y": 100
    },
    {
        "id": "metrics",
        "label": "Valuation Metrics",
        "type": "tool",
        "x": 450,
        "y": 100
    },
    {
        "id": "pe",
        "label": "P/E Ratio",
        "type": "tool",
        "x": 350,
        "y": 60
    },
    {
        "id": "peg",
        "label": "PEG Ratio",
        "type": "tool",
        "x": 500,
        "y": 50
    },
    {
        "id": "sentiment",
        "label": "Market Sentiment",
        "type": "mechanism",
        "x": 150,
        "y": 320
    },
    {
        "id": "mrmarket",
        "label": "Mr. Market",
        "type": "definition",
        "x": 300,
        "y": 400
    },
    {
        "id": "catalyst",
        "label": "Catalysts",
        "type": "mechanism",
        "x": 480,
        "y": 280
    }
],
    edges: [
    {
        "from": "price",
        "to": "dcf",
        "label": "fundamentally"
    },
    {
        "from": "price",
        "to": "metrics",
        "label": "measured by"
    },
    {
        "from": "metrics",
        "to": "pe"
    },
    {
        "from": "metrics",
        "to": "peg"
    },
    {
        "from": "sentiment",
        "to": "price",
        "label": "short-term"
    },
    {
        "from": "mrmarket",
        "to": "sentiment",
        "label": "illustrates"
    },
    {
        "from": "catalyst",
        "to": "price",
        "label": "moves"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "At its most fundamental level, a stock is worth:",
        "options": [
            {
                "id": "a",
                "text": "Whatever someone will pay for it today"
            },
            {
                "id": "b",
                "text": "The present value of all future cash flows the business will generate"
            },
            {
                "id": "c",
                "text": "Its book value (assets minus liabilities)"
            },
            {
                "id": "d",
                "text": "A fixed multiple of current earnings"
            }
        ],
        "correctId": "b",
        "explanation": "DCF: intrinsic value = all future cash flows discounted to present value. Everything else (P/E, sentiment) is an approximation of this fundamental truth. This is why long-term earnings matter most."
    },
    {
        "id": "q2",
        "question": "A stock with P/E of 45 vs industry average P/E of 20 suggests:",
        "options": [
            {
                "id": "a",
                "text": "The company is definitely overvalued"
            },
            {
                "id": "b",
                "text": "Investors expect significantly higher growth from this company"
            },
            {
                "id": "c",
                "text": "The stock pays high dividends"
            },
            {
                "id": "d",
                "text": "The company has high debt"
            }
        ],
        "correctId": "b",
        "explanation": "High P/E vs peers = market expects higher future earnings growth. It could be justified (high-growth tech company) or unjustified (overvaluation). You need to compare P/E vs expected growth."
    },
    {
        "id": "q3",
        "question": "What does a PEG ratio below 1 indicate?",
        "options": [
            {
                "id": "a",
                "text": "The stock is guaranteed to outperform"
            },
            {
                "id": "b",
                "text": "The stock may be undervalued relative to its growth rate"
            },
            {
                "id": "c",
                "text": "The stock pays no dividends"
            },
            {
                "id": "d",
                "text": "Growth is negative"
            }
        ],
        "correctId": "b",
        "explanation": "PEG = P/E ÷ growth rate. PEG <1 suggests the stock is cheap relative to its growth trajectory. A P/E of 20 with 30% growth = PEG of 0.67 — potentially a bargain."
    },
    {
        "id": "q4",
        "question": "Benjamin Graham's \"Mr. Market\" analogy teaches investors to:",
        "options": [
            {
                "id": "a",
                "text": "Follow the market's daily price signals precisely"
            },
            {
                "id": "b",
                "text": "Buy when everyone else is buying (momentum)"
            },
            {
                "id": "c",
                "text": "Treat market prices as information, not commands — and buy when Mr. Market is irrationally fearful"
            },
            {
                "id": "d",
                "text": "Avoid stocks entirely during downturns"
            }
        ],
        "correctId": "c",
        "explanation": "Graham's point: Mr. Market is often irrational. When he's panicking (crash, selling good companies cheaply), rational investors buy. When he's euphoric (bubble, overpaying), rational investors sell or wait."
    },
    {
        "id": "q5",
        "question": "A stock's short-term price is driven primarily by:",
        "options": [
            {
                "id": "a",
                "text": "Precise fundamental analysis by institutional analysts"
            },
            {
                "id": "b",
                "text": "Sentiment, expectations, and psychological factors including fear and greed"
            },
            {
                "id": "c",
                "text": "The company's quarterly dividend"
            },
            {
                "id": "d",
                "text": "Annual earnings reports"
            }
        ],
        "correctId": "b",
        "explanation": "In the short term, psychology and expectations dominate stock prices. In the long term, fundamentals prevail. This disconnect creates opportunities for patient investors who wait for emotion-driven mispricings."
    }
],
};

export default lesson;
