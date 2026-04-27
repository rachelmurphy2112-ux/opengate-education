import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-2-1',
  courseId: 'foundations-2',
  pathId: 'foundations',
  order: 1,
  title: "Why Investing Beats Saving",
  duration: '6 min',
  description: "The mathematical case for investing over saving — and why the gap between savers and investors grows larger every year.",
  videoScript: `Answer:
Welcome to our lesson on **Why Investing Beats Saving**, where we explore how to
turn your money from a static resource into a growth engine. While **saving** 
involves putting cash aside in low-risk accounts for short-term needs, 
**investing** is the process of purchasing assets like stocks or bonds with the 
expectation of generating a long-term profit [1, 2]. This distinction is 
critical because money held purely in cash is subject to **inflation**, the 
general increase in the price of goods and services over time [3]. Because 
inflation reduces the **purchasing power** of every dollar you own, relying 
solely on a savings account can actually be a guaranteed way to lose wealth in 
"real" terms [4-6].

Understanding this matters because inflation acts as a **hidden tax** on your 
cash holdings [4, 5]. If the general price level rises by 3% in a year but your 
savings account only pays 1% interest, you have effectively lost 2% of your 
ability to buy goods and services [7, 8]. For an investor, the goal is to grow 
capital at a rate that exceeds inflation, ensuring that your future financial 
security is protected rather than eroded [5]. This is why many successful 
investors prioritize **equities**, which historically offer the greatest 
potential for long-term **capital appreciation** [9].

To see how this works in practice, consider the power of **compound interest**, 
which is the result of reinvesting your earnings so they can generate returns of
their own [10]. For example, if an individual invests **$500 per month** into 
the stock market for 40 years and achieves a 10% annual return, they would end 
up with an ending balance of over **$2.5 million** [11]. If that same person had
simply "saved" that money in a vault without earning interest, they would have 
only $240,000—meaning the act of investing created over **$2.2 million in 
additional wealth** [11, 12]. This exponential growth explains why starting 
early is the most effective move a person can make for their financial future 
[10].

However, you must be mindful of **key risks and pitfalls**. Unlike a traditional
savings account, investments in the stock market are not government-guaranteed 
and can lose value due to **market fluctuations** [13, 14]. Large company 
stocks, for instance, have historically lost money in about one out of every 
three years [14]. A major pitfall for many is the "panic sell," where investors 
sell their holdings during a market decline, effectively turning a temporary dip
into a **permanent loss of capital** [14, 15]. Additionally, high **expense 
ratios** and management fees can act as a silent killer, significantly eroding 
your total returns over several decades [16, 17].

Your **practical takeaway** today is to utilize a disciplined **asset 
allocation** to balance the stability of saving with the growth of investing 
[18]. To maintain a proper **margin of safety**, you should always follow the 
classic investing proverb: "**Don't put all your eggs in one basket**" [19, 20].
By building a foundation of low-cost **index funds** or ETFs, you achieve 
instant **diversification** that protects your principal from the failure of any
single company [21, 22]. Start today, stay focused on the long term, and let the
"eighth wonder of the world" work for your future financial independence [10].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is the historical average return of the US stock market?",
        "back": "Approximately 10% per year (nominal), or about 7% after inflation. This is the long-run average of the S&P 500 including dividends, going back to 1926."
    },
    {
        "id": "fc2",
        "front": "What is an \"emergency fund\" and why does it matter before investing?",
        "back": "3-6 months of living expenses in liquid savings (savings account or money market). Emergency fund prevents you from selling investments during market downturns when you need cash."
    },
    {
        "id": "fc3",
        "front": "What is the risk of NOT investing?",
        "back": "Inflation risk: money in savings accounts loses real purchasing power every year. At 3% inflation, $100,000 today is worth only $74,000 in real terms in 10 years — with no investment risk taken."
    },
    {
        "id": "fc4",
        "front": "What is volatility?",
        "back": "The degree to which an investment's price fluctuates. Stocks are volatile — can drop 30-50% in bear markets. But over long periods (10+ years), higher volatility has historically produced higher returns."
    },
    {
        "id": "fc5",
        "front": "What is the equity risk premium?",
        "back": "The extra return investors expect for owning stocks vs risk-free assets (like T-bills). Historically ~5-7% per year. This premium compensates for the higher short-term volatility of stocks."
    },
    {
        "id": "fc6",
        "front": "What is dollar-cost averaging?",
        "back": "Investing a fixed amount at regular intervals (e.g., $500/month) regardless of market conditions. Automatically buys more shares when prices are low, fewer when high. Reduces timing risk."
    },
    {
        "id": "fc7",
        "front": "What is the \"long-term\" for stocks?",
        "back": "Generally 10+ years is considered long-term for stocks. Over every 10-year rolling period in US history, the stock market has been positive. Short-term (under 5 years) is risky."
    },
    {
        "id": "fc8",
        "front": "What is a \"real return\" vs nominal return for stocks?",
        "back": "Nominal return: ~10%/year for US stocks. Real return (inflation-adjusted): ~7%/year. Both matter: nominal tells you portfolio value; real tells you purchasing power growth."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "investing",
        "label": "Investing",
        "type": "strategy",
        "x": 200,
        "y": 200
    },
    {
        "id": "saving",
        "label": "Saving",
        "type": "strategy",
        "x": 450,
        "y": 200
    },
    {
        "id": "returns",
        "label": "~10%/yr Returns",
        "type": "mechanism",
        "x": 100,
        "y": 320
    },
    {
        "id": "inflation",
        "label": "Inflation Beat",
        "type": "mechanism",
        "x": 200,
        "y": 380
    },
    {
        "id": "low",
        "label": "0.5%/yr Returns",
        "type": "risk",
        "x": 500,
        "y": 320
    },
    {
        "id": "emergency",
        "label": "Emergency Fund",
        "type": "tool",
        "x": 350,
        "y": 100
    },
    {
        "id": "volatility",
        "label": "Volatility Risk",
        "type": "risk",
        "x": 80,
        "y": 120
    },
    {
        "id": "dca",
        "label": "Dollar-Cost Avg",
        "type": "tool",
        "x": 320,
        "y": 380
    }
],
    edges: [
    {
        "from": "investing",
        "to": "returns",
        "label": "earns"
    },
    {
        "from": "saving",
        "to": "low",
        "label": "earns only"
    },
    {
        "from": "investing",
        "to": "inflation",
        "label": "beats"
    },
    {
        "from": "investing",
        "to": "volatility",
        "label": "carries"
    },
    {
        "from": "emergency",
        "to": "investing",
        "label": "enables"
    },
    {
        "from": "dca",
        "to": "volatility",
        "label": "reduces impact"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "What has been the approximate historical average annual return of the US stock market?",
        "options": [
            {
                "id": "a",
                "text": "3-4%"
            },
            {
                "id": "b",
                "text": "5-6%"
            },
            {
                "id": "c",
                "text": "10%"
            },
            {
                "id": "d",
                "text": "15-20%"
            }
        ],
        "correctId": "c",
        "explanation": "The US stock market (S&P 500) has averaged approximately 10% per year (nominal) or ~7% after inflation since the 1920s. Individual years vary wildly, but the long-run average is ~10%."
    },
    {
        "id": "q2",
        "question": "Why should you build an emergency fund BEFORE investing?",
        "options": [
            {
                "id": "a",
                "text": "Emergency funds earn higher interest than stocks"
            },
            {
                "id": "b",
                "text": "To avoid selling investments at a loss during an unexpected expense"
            },
            {
                "id": "c",
                "text": "The government requires it"
            },
            {
                "id": "d",
                "text": "Emergency funds are tax-deductible"
            }
        ],
        "correctId": "b",
        "explanation": "Without an emergency fund, an unexpected expense forces you to sell investments — possibly at a loss during a market downturn. The emergency fund is a buffer that lets you hold through volatility."
    },
    {
        "id": "q3",
        "question": "What is the primary risk of keeping excess cash in a savings account instead of investing?",
        "options": [
            {
                "id": "a",
                "text": "The bank could fail"
            },
            {
                "id": "b",
                "text": "Losing purchasing power to inflation over time"
            },
            {
                "id": "c",
                "text": "Missing out on dividends"
            },
            {
                "id": "d",
                "text": "Tax penalties on savings"
            }
        ],
        "correctId": "b",
        "explanation": "Savings accounts earning 0.5% lose real purchasing power when inflation runs at 3%. The silent cost of not investing is 2-3% annual purchasing power erosion — guaranteed."
    },
    {
        "id": "q4",
        "question": "Dollar-cost averaging means:",
        "options": [
            {
                "id": "a",
                "text": "Buying stocks only when they hit a 52-week low"
            },
            {
                "id": "b",
                "text": "Averaging your cost basis across multiple brokers"
            },
            {
                "id": "c",
                "text": "Investing a fixed dollar amount at regular intervals regardless of price"
            },
            {
                "id": "d",
                "text": "Dividing your portfolio into equal dollar amounts"
            }
        ],
        "correctId": "c",
        "explanation": "Dollar-cost averaging means investing the same dollar amount (e.g., $500) every month regardless of whether the market is up or down. It automatically buys more shares when prices are low."
    },
    {
        "id": "q5",
        "question": "Over every rolling 10-year period in US stock market history, the market has:",
        "options": [
            {
                "id": "a",
                "text": "Returned exactly 10% annually"
            },
            {
                "id": "b",
                "text": "Been positive (above zero)"
            },
            {
                "id": "c",
                "text": "Beaten inflation by at least 5%"
            },
            {
                "id": "d",
                "text": "Doubled in value"
            }
        ],
        "correctId": "b",
        "explanation": "Over every rolling 10-year period in US stock market history, the S&P 500 has delivered positive returns. This doesn't guarantee the future but demonstrates why the long-term investor's mindset is rational."
    }
],
};

export default lesson;
