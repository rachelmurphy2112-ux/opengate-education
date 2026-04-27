import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-2-2',
  courseId: 'foundations-2',
  pathId: 'foundations',
  order: 2,
  title: "Risk vs. Reward Explained",
  duration: '6 min',
  description: "Understand the fundamental trade-off at the heart of every investment decision — and how to find the right balance for your situation.",
  videoScript: `Answer:
Welcome to our lesson on **Risk vs. Reward Explained**, the fundamental 
trade-off that sits at the heart of every financial decision you will ever make.
In the world of finance, "risk" is typically defined as **volatility**, which is
measured by the variance or standard deviation of an asset's returns [1, 2]. 
**Modern Portfolio Theory (MPT)** teaches that investors are generally 
risk-averse, meaning they will only accept a higher level of uncertainty if they
are compensated by higher expected returns [3, 4]. This relationship is not just
about picking winners; it is about understanding how each asset contributes to 
the health and predictability of your **overall portfolio** [1, 5].

Understanding this trade-off matters because it is the engine that drives your 
**asset allocation** strategy. Investors demand a **risk premium**—an extra 
return to compensate them for the possibility that a future payment might not 
actually materialize [6]. For example, high-yield "junk bonds" must offer 
significantly higher interest rates than "risk-free" U.S. Treasury bills to 
attract buyers because they carry a much higher **credit risk** [7, 8]. Finding 
the proper balance ensures you can achieve your long-term goals while carrying a
manageable "burden" during market declines, preventing the common pitfall of 
**panic selling** during a recession [9, 10].

To see how this works with a concrete example, let’s compare two different 
approaches during the **2000–2002 bear market**. An aggressive investor with a 
portfolio of **80% stocks and 20% bonds** saw their wealth plummet by **34.35%**
after adjusting for inflation [9]. Meanwhile, a conservative investor holding 
only **20% stocks and 80% bonds** actually realized a **positive return of 
6.29%** during that same turbulent period [9]. While the aggressive portfolio 
might offer a higher potential reward over forty years, the "risk" was the 
massive short-term decline that could have derailed the investor's financial 
security if they needed the cash [10].

However, you must be aware of the "silent" risks that often go unnoticed, 
primarily **inflation**. Inflation is a general increase in the price of goods 
and services that results in a **reduction of purchasing power** for your money 
[11, 12]. If your investments earn a 5% nominal return in a year where inflation
is also 5%, your **real return is zero**, and you haven't actually grown your 
wealth [11-13]. Furthermore, many investors fall for the "**fallacy of time 
diversification**," assuming that a long time horizon eliminates risk [14, 15]. 
In reality, while the standard deviation of *annualized* returns may drop over 
time, the standard deviation of your **total return** actually increases the 
longer you stay in the market, leading to more uncertainty about your final 
balance [15].

Your **practical takeaway** today is to utilize **diversification** to manage 
the risk-reward relationship, a strategy often called the "only free lunch" in 
the investment game [16, 17]. By holding a combination of assets that do not 
move in perfect synchrony—such as broad stock index funds, bond ETFs, and 
perhaps a small "satellite" of alternative assets—you can lower your overall 
portfolio variance without necessarily sacrificing your expected return [5, 
17-19]. Always respect the classic investing proverb: "**Don't put all your eggs
in one basket**" [20]. By maintaining a disciplined allocation and a proper 
**margin of safety**, you can participate in global economic growth while 
protecting your principal from the failure of any single company or industry 
[20, 21].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is the risk-return trade-off?",
        "back": "Higher potential returns require accepting higher risk. No legitimate investment offers high returns with low risk. This is the fundamental law of investing."
    },
    {
        "id": "fc2",
        "front": "What are the main types of investment risk?",
        "back": "1. Market risk (prices fall)\n2. Inflation risk (returns don't beat inflation)\n3. Liquidity risk (can't sell when needed)\n4. Concentration risk (too much in one holding)\n5. Credit risk (borrower defaults)"
    },
    {
        "id": "fc3",
        "front": "What is \"volatility\" in investing?",
        "back": "The degree to which an investment's price fluctuates up and down. High volatility = large swings. Measured by standard deviation. Stocks are more volatile than bonds."
    },
    {
        "id": "fc4",
        "front": "What factors determine your appropriate risk level?",
        "back": "1. Time horizon (longer = more risk okay)\n2. Emotional risk tolerance (can you hold through a 40% drop?)\n3. Financial cushion (emergency fund, stable income, no high-interest debt)"
    },
    {
        "id": "fc5",
        "front": "What is \"compensated risk\" vs \"uncompensated risk\"?",
        "back": "Compensated: risks that earn higher expected returns (market risk, small-cap risk). Uncompensated: risks with no extra expected return (concentration in one stock, company-specific risk). Diversification eliminates uncompensated risk."
    },
    {
        "id": "fc6",
        "front": "What is the efficient frontier?",
        "back": "The set of optimal portfolios that offer the highest expected return for a given level of risk. Being \"on the frontier\" means you're not taking unnecessary risk for your return level."
    },
    {
        "id": "fc7",
        "front": "What is standard deviation in investing?",
        "back": "A statistical measure of how much returns vary from their average. If a stock averages 10% with a 20% standard deviation, about 68% of annual returns fall between -10% and +30%."
    },
    {
        "id": "fc8",
        "front": "What is a typical age-based stock/bond allocation?",
        "back": "Rule of thumb: 110 minus your age = stock percentage. Age 30: 80% stocks/20% bonds. Age 60: 50% stocks/50% bonds. Shift conservative as retirement approaches."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "risk",
        "label": "Risk vs Reward",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "low",
        "label": "Low Risk Assets",
        "type": "definition",
        "x": 100,
        "y": 300
    },
    {
        "id": "high",
        "label": "High Risk Assets",
        "type": "definition",
        "x": 500,
        "y": 300
    },
    {
        "id": "bonds",
        "label": "Bonds",
        "type": "definition",
        "x": 100,
        "y": 400
    },
    {
        "id": "stocks",
        "label": "Stocks",
        "type": "definition",
        "x": 500,
        "y": 400
    },
    {
        "id": "time",
        "label": "Time Horizon",
        "type": "mechanism",
        "x": 200,
        "y": 100
    },
    {
        "id": "tolerance",
        "label": "Risk Tolerance",
        "type": "mechanism",
        "x": 400,
        "y": 100
    },
    {
        "id": "frontier",
        "label": "Efficient Frontier",
        "type": "tool",
        "x": 300,
        "y": 380
    }
],
    edges: [
    {
        "from": "risk",
        "to": "low",
        "label": "lower"
    },
    {
        "from": "risk",
        "to": "high",
        "label": "higher"
    },
    {
        "from": "low",
        "to": "bonds"
    },
    {
        "from": "high",
        "to": "stocks"
    },
    {
        "from": "time",
        "to": "risk",
        "label": "determines"
    },
    {
        "from": "tolerance",
        "to": "risk",
        "label": "determines"
    },
    {
        "from": "risk",
        "to": "frontier",
        "label": "optimized by"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "What does the risk-return trade-off mean?",
        "options": [
            {
                "id": "a",
                "text": "All investments eventually return the same amount"
            },
            {
                "id": "b",
                "text": "Higher potential returns require accepting higher risk"
            },
            {
                "id": "c",
                "text": "Risk-free investments always outperform"
            },
            {
                "id": "d",
                "text": "Past returns guarantee future results"
            }
        ],
        "correctId": "b",
        "explanation": "This is the fundamental law of investing. There is no free lunch — higher expected returns require accepting more risk (volatility, potential loss)."
    },
    {
        "id": "q2",
        "question": "A 28-year-old with 35 years until retirement should generally:",
        "options": [
            {
                "id": "a",
                "text": "Hold mostly bonds for safety"
            },
            {
                "id": "b",
                "text": "Keep everything in cash"
            },
            {
                "id": "c",
                "text": "Hold a high percentage of stocks to benefit from long compounding"
            },
            {
                "id": "d",
                "text": "Split equally between stocks and bonds"
            }
        ],
        "correctId": "c",
        "explanation": "Long time horizons allow investors to ride out market volatility. With 35 years, a young investor can hold mostly stocks (~80-90%), knowing short-term drops will recover."
    },
    {
        "id": "q3",
        "question": "What is \"uncompensated risk\"?",
        "options": [
            {
                "id": "a",
                "text": "Risk that earns extra returns"
            },
            {
                "id": "b",
                "text": "Risk you take on without expected extra return, like concentrating in one stock"
            },
            {
                "id": "c",
                "text": "Risk from low-rated bonds"
            },
            {
                "id": "d",
                "text": "Risk from international investments"
            }
        ],
        "correctId": "b",
        "explanation": "Uncompensated risk earns no extra expected return. Owning 100% of one stock is highly risky, but you're not paid extra for that concentration risk vs owning a diversified index."
    },
    {
        "id": "q4",
        "question": "Which investment combination is on the risk-return spectrum?",
        "options": [
            {
                "id": "a",
                "text": "Low risk, high return guaranteed"
            },
            {
                "id": "b",
                "text": "Treasury bonds lower risk/return than stocks"
            },
            {
                "id": "c",
                "text": "Savings accounts higher return than stocks"
            },
            {
                "id": "d",
                "text": "All assets carry the same risk"
            }
        ],
        "correctId": "b",
        "explanation": "Treasury bonds are lower risk (government-backed) and lower return (~3-4%) than stocks (higher risk, historically ~10%). This is the risk-return spectrum in action."
    },
    {
        "id": "q5",
        "question": "What does \"volatility\" measure?",
        "options": [
            {
                "id": "a",
                "text": "Total return over time"
            },
            {
                "id": "b",
                "text": "How often dividends are paid"
            },
            {
                "id": "c",
                "text": "How much an investment's price fluctuates"
            },
            {
                "id": "d",
                "text": "The correlation between two assets"
            }
        ],
        "correctId": "c",
        "explanation": "Volatility measures price fluctuation — how much an asset's value swings up and down. High volatility doesn't mean permanent loss; it means more bumps on the journey."
    }
],
};

export default lesson;
