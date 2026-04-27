import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-3-4',
  courseId: 'foundations-3',
  pathId: 'foundations',
  order: 4,
  title: "How to Choose a Brokerage",
  duration: '5 min',
  description: "Your brokerage is your financial home base. Choosing well saves money and headaches for decades.",
  videoScript: `Answer:
Welcome to our lesson on **How to Choose a Brokerage**, the essential gateway 
between individual investors and the global financial markets [1]. A stock 
brokerage is a specialized firm that acts as an **intermediary**, arranging the 
transfer of securities like stocks, bonds, and ETFs from a seller to a buyer 
[1]. This matters to you because most trades must be executed through a broker 
listed with a stock exchange; they provide the infrastructure for **price 
discovery and liquidity**, allowing you to trade assets almost instantly at 
transparent prices [1]. Whether you choose a **full-service broker** for 
personalized advice or a **discount broker** to minimize costs, these firms 
provide the "internal plumbing" that connects your savings to productive 
businesses [1, 2].

To understand how this works in practice, consider the process of placing a 
**limit order**, where you specify the maximum price you are willing to pay for 
a security [1]. For example, if you want to buy 100 shares of a company with a 
market price of $20, your broker finds a counterparty willing to sell at that 
price to complete the transaction [1]. If you decide to buy **"on margin,"** you
might put up **$1,000** of your own capital to purchase **$2,000** worth of 
stock, borrowing the remaining 50% from the brokerage [3]. The firm then holds 
these shares as **collateral** to guarantee you can repay the loan, typically 
charging an interest rate between **8% and 10%** on the borrowed funds [3].

While many modern platforms offer low-commission trading, you must remain 
vigilant about the **cumulative drag of fees** and transaction costs [4, 5]. 
Imagine you have $500 available to invest every two weeks, but your broker 
charges a **$20 transaction fee**; that 4% cost is significantly higher than the
expected bi-weekly return of a standard 6% annual investment [6]. In this 
scenario, it would be mathematically superior to wait ten weeks and invest 
$2,500 at once to reduce the brokerage fee to just **0.8%** of the total [6]. 
Furthermore, full-service brokerages charge a premium for research-based advice,
while discount brokers offer lower fees but require you to conduct your own 
**fundamental analysis** [1, 2].

Investors must also respect the **significant risks** inherent in these 
professional relationships [1]. One major pitfall is the **principal-agent 
problem**, where a manager or broker may not work exclusively in your best 
interest if their incentives are tied to high-turnover trading [7]. 
Additionally, if you trade on margin and your share price drops below the firm's
requirement—typically **50% of the account value**—the broker has the right to 
sell your collateral immediately to recoup their loan [3]. This can turn a 
temporary market fluctuation into a **permanent loss of capital** [3, 8]. You 
should also be cautious of specialized "thematic" products on these platforms, 
which often carry much higher expense ratios than broad-market funds [9].

Your **practical takeaway** today is to utilize low-cost discount brokerages to 
maximize the power of **compound interest** over your investing horizon [2, 4]. 
Use your brokerage account to build a "core" portfolio of broad-based index 
ETFs, which can offer annual expense ratios as low as **0.02%** [9]. If you are 
focused on long-term growth, utilize **dividend reinvestment plans (DRIPs)** to 
automatically buy more shares with your earnings, often without incurring 
additional commissions [10]. By minimizing friction and avoiding excessive 
leverage, you maintain a vital **margin of safety**, ensuring that more of your 
money stays in your account to work for your financial future [11, 12].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What are the must-have features in a brokerage?",
        "back": "$0 commissions, SIPC insurance, $0 account minimum, fractional shares, wide investment selection (US stocks/ETFs/bonds). These should all be non-negotiable minimums in 2024."
    },
    {
        "id": "fc2",
        "front": "What is Fidelity known for?",
        "back": "Best all-around broker for most investors. Zero commissions, fractional shares, zero-expense-ratio index funds (FZROX/FZILX), excellent customer service, no account minimum, strong educational resources."
    },
    {
        "id": "fc3",
        "front": "What is Vanguard known for?",
        "back": "Pioneer of index fund investing (Jack Bogle founded Vanguard). Known for ultra-low expense ratios (VTI: 0.03%). Less polished interface. Owned by its own funds (no outside shareholders) — aligns interests with investors."
    },
    {
        "id": "fc4",
        "front": "What is \"payment for order flow\" and why does it matter?",
        "back": "Brokers route orders to market makers who pay for that flow. You may get slightly worse execution prices. Robinhood uses this model. Fidelity/Schwab have moved away from it for some orders. Not illegal but worth understanding."
    },
    {
        "id": "fc5",
        "front": "What are fractional shares?",
        "back": "The ability to buy a fraction of one share. Allows investing in expensive stocks with any dollar amount. Example: $50 into Amazon at $180/share = 0.28 shares. Available at Fidelity, Schwab, and others."
    },
    {
        "id": "fc6",
        "front": "Why should you avoid a financial advisor charging 1% AUM?",
        "back": "1% of assets annually. On $500k = $5,000/year. On $1M = $10,000/year. Over 20 years of compounding, this fee reduces your final balance by 20%+. For simple index investing, you don't need paid advice."
    },
    {
        "id": "fc7",
        "front": "What is SIPC insurance and how does it differ from FDIC?",
        "back": "SIPC: brokerage accounts, up to $500k if broker fails. FDIC: bank accounts, up to $250k per institution if bank fails. Neither protects against market losses — only institution failure."
    },
    {
        "id": "fc8",
        "front": "Can you have multiple brokerages?",
        "back": "Yes, but usually not necessary. One broker for IRA + one for 401k (employer-chosen) is common. More accounts means more complexity. Consolidating at one broker (like Fidelity) simplifies management."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "broker",
        "label": "Choosing a Broker",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "fee",
        "label": "$0 Commissions",
        "type": "tool",
        "x": 100,
        "y": 100
    },
    {
        "id": "sipc",
        "label": "SIPC Insurance",
        "type": "tool",
        "x": 300,
        "y": 80
    },
    {
        "id": "fidelity",
        "label": "Fidelity",
        "type": "definition",
        "x": 500,
        "y": 100
    },
    {
        "id": "vanguard",
        "label": "Vanguard",
        "type": "definition",
        "x": 500,
        "y": 200
    },
    {
        "id": "schwab",
        "label": "Schwab",
        "type": "definition",
        "x": 500,
        "y": 300
    },
    {
        "id": "avoid",
        "label": "What to Avoid",
        "type": "risk",
        "x": 150,
        "y": 330
    },
    {
        "id": "fractional",
        "label": "Fractional Shares",
        "type": "tool",
        "x": 300,
        "y": 350
    }
],
    edges: [
    {
        "from": "broker",
        "to": "fee"
    },
    {
        "from": "broker",
        "to": "sipc"
    },
    {
        "from": "broker",
        "to": "fidelity",
        "label": "top choice"
    },
    {
        "from": "broker",
        "to": "vanguard"
    },
    {
        "from": "broker",
        "to": "schwab"
    },
    {
        "from": "avoid",
        "to": "broker",
        "label": "not these"
    },
    {
        "from": "fractional",
        "to": "broker",
        "label": "feature of"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "Which of the following is a must-have feature when choosing a brokerage in 2024?",
        "options": [
            {
                "id": "a",
                "text": "High interest rates on cash balances"
            },
            {
                "id": "b",
                "text": "$0 per-trade commissions on stocks and ETFs"
            },
            {
                "id": "c",
                "text": "A physical branch location nearby"
            },
            {
                "id": "d",
                "text": "Free financial advice"
            }
        ],
        "correctId": "b",
        "explanation": "$0 commissions are now standard. Any broker charging per-trade commissions for basic stocks/ETFs is overcharging. This is a must-have baseline requirement."
    },
    {
        "id": "q2",
        "question": "Fidelity is generally recommended for most investors primarily because:",
        "options": [
            {
                "id": "a",
                "text": "They only offer stocks, making it simple"
            },
            {
                "id": "b",
                "text": "Zero commissions, fractional shares, zero-expense-ratio index funds, excellent service, no minimum"
            },
            {
                "id": "c",
                "text": "They were founded in 1946"
            },
            {
                "id": "d",
                "text": "They have the most TV commercials"
            }
        ],
        "correctId": "b",
        "explanation": "Fidelity combines all the must-haves: $0 commissions, fractional shares, access to their own zero-expense-ratio index funds (FZROX/FZILX), great customer service, and $0 account minimum."
    },
    {
        "id": "q3",
        "question": "A financial advisor charging 1% of AUM manages your $400,000 portfolio. What do you pay annually?",
        "options": [
            {
                "id": "a",
                "text": "$400"
            },
            {
                "id": "b",
                "text": "$1,000"
            },
            {
                "id": "c",
                "text": "$4,000"
            },
            {
                "id": "d",
                "text": "$40,000"
            }
        ],
        "correctId": "c",
        "explanation": "1% × $400,000 = $4,000/year. This compounds — over 20 years at 8% growth, that fee difference reduces your final balance by over $200,000 versus a zero-cost index fund approach."
    },
    {
        "id": "q4",
        "question": "Fractional shares allow you to:",
        "options": [
            {
                "id": "a",
                "text": "Buy partial ownership in private companies"
            },
            {
                "id": "b",
                "text": "Invest any dollar amount in expensive stocks"
            },
            {
                "id": "c",
                "text": "Trade outside market hours"
            },
            {
                "id": "d",
                "text": "Buy bonds and stocks together"
            }
        ],
        "correctId": "b",
        "explanation": "Fractional shares let you buy a piece of a share. $100 in Amazon at $180/share = 0.56 shares. Makes expensive stocks accessible to any investor regardless of budget."
    },
    {
        "id": "q5",
        "question": "SIPC insurance protects you if:",
        "options": [
            {
                "id": "a",
                "text": "Your portfolio loses 50% in a market crash"
            },
            {
                "id": "b",
                "text": "The company you invested in goes bankrupt"
            },
            {
                "id": "c",
                "text": "Your brokerage firm fails and can't return your assets"
            },
            {
                "id": "d",
                "text": "You make bad investment decisions"
            }
        ],
        "correctId": "c",
        "explanation": "SIPC covers up to $500k if your BROKER fails (goes bankrupt or is fraudulent). It does NOT protect against market losses, company bankruptcies, or bad decisions."
    }
],
};

export default lesson;
