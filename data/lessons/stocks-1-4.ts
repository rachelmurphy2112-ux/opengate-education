import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'stocks-1-4',
  courseId: 'stocks-1',
  pathId: 'stocks',
  order: 4,
  title: "Market Cap: Small, Mid, Large",
  duration: '5 min',
  description: "The most important classification system for stocks — and how each segment behaves, risks, and rewards differently.",
  videoScript: "When investors talk about stocks, one of the first questions they ask is: what size company is this? Market capitalization — the total market value of a company — creates a taxonomy that explains a lot about how a stock will behave.\n\nMarket cap = share price × shares outstanding.\n\nThe categories:\n\nMega-Cap ($200 billion+): Apple (~$3T), Microsoft (~$3T), Google (~$2T), Amazon (~$1.8T), Nvidia (~$3T). These are the largest corporations in human history. They dominate their industries, have massive cash reserves, and are in essentially every index fund. Safer (won't go bankrupt easily) but limited upside (hard to double or triple). High analyst coverage means fewer mispricings.\n\nLarge-Cap ($10 billion - $200 billion): Established, well-known companies. Johnson & Johnson, Nike, Starbucks, Visa. Typically profitable, pay dividends, lower volatility than smaller companies. These form the bulk of most stock portfolios.\n\nMid-Cap ($2 billion - $10 billion): The \"sweet spot\" many analysts recommend. Large enough to be established, small enough to have meaningful growth runway. Companies like Chipotle were mid-cap before becoming giants. Often less analyst coverage = more opportunities to find undervalued stocks.\n\nSmall-Cap ($300 million - $2 billion): Younger, smaller companies with higher growth potential — and higher risk. Less liquidity, more analyst neglect, higher failure rate, but also higher returns historically. The Russell 2000 index tracks small-caps. Often more sensitive to economic conditions.\n\nMicro-Cap (under $300 million): Very small, often thinly traded companies. High risk of fraud, business failure, and price manipulation. Requires extensive research. Not appropriate for beginners. Often called \"penny stocks\" when very cheap (under $5/share).\n\nHistorical return patterns:\n- Large-cap US stocks (S&P 500): ~10% annual return\n- Small-cap US stocks (Russell 2000): ~12-13% historically\n- International large-cap: ~8-9%\n- Emerging markets: ~10-11% (higher volatility)\n\nThe small-cap premium: Eugene Fama and Kenneth French demonstrated academically that small-cap stocks have historically outperformed large-caps over time. The explanation: they're riskier, less liquid, and less covered — you get compensated for taking on those risks.\n\nPractical implications for your portfolio: Most index funds are market-cap weighted, meaning they hold more large-caps. To capture the small-cap premium, you'd add a small-cap ETF (VB, IJR) separately. But more complexity isn't always better — the total market fund captures all caps in appropriate weights.",
  flashcards: [
    {
        "id": "fc1",
        "front": "What is market capitalization?",
        "back": "Share price × shares outstanding. Total market value of all company shares. Categories: Mega ($200B+), Large ($10-200B), Mid ($2-10B), Small ($300M-$2B), Micro (<$300M)."
    },
    {
        "id": "fc2",
        "front": "What are the characteristics of mega-cap stocks?",
        "back": "Largest companies ($200B+ market cap): Apple, Microsoft, Google, Amazon. Characteristics: stable, widely covered, lower volatility, slower growth, often pay dividends. In virtually every index fund."
    },
    {
        "id": "fc3",
        "front": "Why do small-cap stocks tend to outperform over time?",
        "back": "The \"small-cap premium\": small-caps are riskier (more failures), less liquid, and less covered by analysts. Investors demand extra return for these risks. Fama-French three-factor model quantifies this premium."
    },
    {
        "id": "fc4",
        "front": "What is the Russell 2000?",
        "back": "The leading US small-cap index, tracking ~2,000 small-cap stocks. Represents ~8% of total US stock market cap. More volatile than S&P 500 but historically higher long-run returns. Tracked by IWM ETF."
    },
    {
        "id": "fc5",
        "front": "What is the \"mid-cap sweet spot\"?",
        "back": "Mid-cap stocks ($2-10B) are often considered the sweet spot: established enough to survive, small enough to grow significantly. Less analyst coverage than large-caps = more mispricing opportunities."
    },
    {
        "id": "fc6",
        "front": "What are \"penny stocks\"?",
        "back": "Stocks priced under $5/share, typically micro-cap companies. Very risky: high failure rates, low liquidity, wide bid-ask spreads, common targets for pump-and-dump fraud. Not appropriate for most investors."
    },
    {
        "id": "fc7",
        "front": "What is a \"market-cap weighted\" index?",
        "back": "An index where each company's weight equals its share of total market cap. S&P 500: Apple at ~7% because it's the largest by market cap. Larger companies have more influence on the index's performance."
    },
    {
        "id": "fc8",
        "front": "What is the Fama-French Three-Factor Model?",
        "back": "Academic model explaining stock returns using: (1) market risk, (2) size factor (small outperforms large), (3) value factor (cheap outperforms expensive). Revolutionized understanding of stock returns."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "mktcap",
        "label": "Market Capitalization",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "mega",
        "label": "Mega-Cap ($200B+)",
        "type": "definition",
        "x": 100,
        "y": 80
    },
    {
        "id": "large",
        "label": "Large-Cap ($10-200B)",
        "type": "definition",
        "x": 250,
        "y": 50
    },
    {
        "id": "mid",
        "label": "Mid-Cap ($2-10B)",
        "type": "definition",
        "x": 400,
        "y": 50
    },
    {
        "id": "small",
        "label": "Small-Cap ($300M-2B)",
        "type": "definition",
        "x": 530,
        "y": 80
    },
    {
        "id": "micro",
        "label": "Micro-Cap (<$300M)",
        "type": "risk",
        "x": 580,
        "y": 200
    },
    {
        "id": "premium",
        "label": "Small-Cap Premium",
        "type": "mechanism",
        "x": 400,
        "y": 350
    },
    {
        "id": "russell",
        "label": "Russell 2000",
        "type": "tool",
        "x": 530,
        "y": 330
    }
],
    edges: [
    {
        "from": "mktcap",
        "to": "mega"
    },
    {
        "from": "mktcap",
        "to": "large"
    },
    {
        "from": "mktcap",
        "to": "mid"
    },
    {
        "from": "mktcap",
        "to": "small"
    },
    {
        "from": "mktcap",
        "to": "micro"
    },
    {
        "from": "small",
        "to": "premium",
        "label": "generates"
    },
    {
        "from": "russell",
        "to": "small",
        "label": "tracks"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "Apple has a market cap of $3 trillion and 15 billion shares. What is its approximate share price?",
        "options": [
            {
                "id": "a",
                "text": "$200"
            },
            {
                "id": "b",
                "text": "$300"
            },
            {
                "id": "c",
                "text": "$500"
            },
            {
                "id": "d",
                "text": "$2,000"
            }
        ],
        "correctId": "a",
        "explanation": "Market cap = price × shares. $3T ÷ 15B shares = $200 per share. Market cap is just the aggregate value of all shares."
    },
    {
        "id": "q2",
        "question": "Which company type is most likely to be a mid-cap stock?",
        "options": [
            {
                "id": "a",
                "text": "Apple or Microsoft"
            },
            {
                "id": "b",
                "text": "A well-established company with $5 billion market cap and growing"
            },
            {
                "id": "c",
                "text": "A startup just after IPO"
            },
            {
                "id": "d",
                "text": "A micro-cap pharmaceutical company"
            }
        ],
        "correctId": "b",
        "explanation": "Mid-cap = $2-10B market cap. Established but not giant. A $5B company fits perfectly — profitable enough to survive, small enough to have significant growth potential. Classic mid-cap characteristics."
    },
    {
        "id": "q3",
        "question": "The \"small-cap premium\" means small-cap stocks have historically:",
        "options": [
            {
                "id": "a",
                "text": "Been less volatile than large-caps"
            },
            {
                "id": "b",
                "text": "Outperformed large-caps over long periods due to higher risk compensation"
            },
            {
                "id": "c",
                "text": "Been safer for retirement portfolios"
            },
            {
                "id": "d",
                "text": "Always risen when large-caps fall"
            }
        ],
        "correctId": "b",
        "explanation": "Small-caps have historically outperformed large-caps over the long run (Fama-French research). The premium compensates for higher risk, lower liquidity, and less analyst coverage."
    },
    {
        "id": "q4",
        "question": "The S&P 500 is \"market-cap weighted.\" This means:",
        "options": [
            {
                "id": "a",
                "text": "All 500 stocks have equal weight (0.2% each)"
            },
            {
                "id": "b",
                "text": "Larger companies (by market cap) have larger weights in the index"
            },
            {
                "id": "c",
                "text": "The index includes only stocks above a certain cap"
            }
        ],
        "correctId": "b",
        "explanation": "Market-cap weighting means Apple (the largest company) is ~7% of the S&P 500, while smaller S&P stocks are <0.1%. The index performance is more influenced by the giant companies."
    },
    {
        "id": "q5",
        "question": "Why might a mid-cap stock offer better return opportunities than a mega-cap?",
        "options": [
            {
                "id": "a",
                "text": "Mid-caps pay higher dividends"
            },
            {
                "id": "b",
                "text": "Less analyst coverage means more potential for mispricing and undiscovered value"
            },
            {
                "id": "c",
                "text": "Mid-caps are more stable"
            },
            {
                "id": "d",
                "text": "They have zero risk of bankruptcy"
            }
        ],
        "correctId": "b",
        "explanation": "Large-cap stocks have dozens of analysts covering them — hard to find edge. Mid-caps with less coverage have more potential for mispricing. Combined with growth potential, this creates the \"mid-cap sweet spot.\""
    }
],
};

export default lesson;
