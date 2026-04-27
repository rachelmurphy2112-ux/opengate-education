import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-2-6',
  courseId: 'foundations-2',
  pathId: 'foundations',
  order: 6,
  title: "How Brokerages Work",
  duration: '5 min',
  description: "Understand the infrastructure that connects you to the market — brokers, custodians, clearing houses, and how your trades actually execute.",
  videoScript: `Answer:
Welcome to our lesson on **How Brokerages Work**, the essential gateway between 
individual investors and the global financial markets. A stock brokerage is a 
specialized firm that acts as an **intermediary**, arranging the transfer of 
securities like stocks, bonds, and ETFs from a seller to a buyer [1]. This 
matters to you because most trades must be executed through a broker listed with
a stock exchange; they provide the infrastructure for **price discovery** and 
liquidity, allowing you to trade assets almost instantly at transparent prices 
[1, 2]. Whether you choose a full-service broker for personalized advice or a 
discount broker to minimize costs, these firms provide the "internal plumbing" 
that connects your savings to productive businesses [1, 3].

To understand how this works in practice, consider the process of placing a 
**limit order**, where you specify the maximum price you are willing to pay for 
a security [4, 5]. For example, if you want to buy 100 shares of a company with 
a market price of $20, your broker finds a counterparty willing to sell at that 
price to complete the transaction [1, 6]. If you decide to buy "on margin," you 
might put up **$1,000** of your own capital to purchase **$2,000** worth of 
stock, borrowing the remaining 50% from the brokerage [7]. The firm then holds 
these shares as **collateral** to guarantee you can repay the loan, typically 
charging an interest rate between **8% and 10%** on the borrowed funds [7].

While many modern platforms offer low-commission trading, you must remain 
vigilant about the **cumulative drag of fees** and transaction costs [3, 8]. 
Imagine you have $500 available to invest every two weeks, but your broker 
charges a **$20 transaction fee**; that 4% cost is significantly higher than the
expected bi-weekly return of a standard 6% annual investment [9]. In this 
scenario, it would be mathematically superior to wait ten weeks and invest 
$2,500 at once to reduce the brokerage fee to just **0.8%** of the total [9]. 
Furthermore, full-service brokerages charge a premium for research-based advice,
while discount brokers offer lower fees but require you to conduct your own 
fundamental analysis [1, 3].

Investors must also respect the **significant risks** inherent in these 
professional relationships. One major pitfall is the **principal-agent 
problem**, where a manager or broker may not work exclusively in your best 
interest if their incentives are tied to high-turnover trading [10]. 
Additionally, if you trade on margin and your share price drops below the firm's
requirement—typically 50% of the account value—the broker has the right to sell 
your collateral immediately to recoup their loan [7]. This can turn a temporary 
market fluctuation into a **permanent loss of capital** [11]. You should also be
cautious of specialized "thematic" products on these platforms, which often 
carry much higher expense ratios than broad-market funds [12, 13].

Your **practical takeaway** today is to utilize low-cost discount brokerages to 
maximize the power of **compound interest** over your investing horizon [1, 14].
Use your brokerage account to build a "core" portfolio of broad-based index 
ETFs, which can offer annual expense ratios as low as **0.02%** [12, 13]. If you
are focused on long-term growth, utilize **dividend reinvestment plans (DRIPs)**
to automatically buy more shares with your earnings, often without incurring 
additional commissions [15]. By minimizing friction and avoiding excessive 
leverage, you maintain a vital **margin of safety**, ensuring that more of your 
money stays in your account to work for your financial future [16, 17].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is a brokerage?",
        "back": "A licensed firm that executes securities transactions for clients. Routes your buy/sell orders to exchanges or market makers. Types: full-service (advice + high cost), discount (low cost, self-directed), online (mobile, zero commission)."
    },
    {
        "id": "fc2",
        "front": "What is \"Payment for Order Flow\" (PFOF)?",
        "back": "Revenue model where brokers (Robinhood) route your orders to market makers (Citadel) who pay for that order flow. Market maker profits from the bid-ask spread. You may get slightly worse execution. How \"free\" trading is funded."
    },
    {
        "id": "fc3",
        "front": "What is T+2 settlement?",
        "back": "Trade Date plus 2 business days. When you buy stock today, ownership officially transfers 2 business days later. Important for: cash availability after selling, tax year timing, short selling."
    },
    {
        "id": "fc4",
        "front": "What is SIPC insurance?",
        "back": "Securities Investor Protection Corporation. Insures brokerage accounts up to $500,000 ($250k cash) against broker failure (not market losses). Like FDIC but for brokerage accounts, not bank accounts."
    },
    {
        "id": "fc5",
        "front": "What is a margin account?",
        "back": "A brokerage account that lets you borrow money to buy more securities. Amplifies both gains and losses. If a $10,000 investment falls 50%, a margin investor with 2:1 leverage loses their entire $5,000 equity."
    },
    {
        "id": "fc6",
        "front": "What is the DTCC?",
        "back": "Depository Trust & Clearing Corporation. The central clearing house for virtually all US securities transactions. Ensures both buyers and sellers fulfill obligations. Processes $2+ quadrillion in securities annually."
    },
    {
        "id": "fc7",
        "front": "What is the difference between a cash account and a margin account?",
        "back": "Cash account: you can only buy with money you actually have. Margin account: you can borrow from the broker (up to 50% of purchase price under Regulation T). Margin adds risk and carries interest charges."
    },
    {
        "id": "fc8",
        "front": "What should you look for in a brokerage?",
        "back": "$0 commissions, SIPC membership, access to low-cost index funds/ETFs, $0 account minimum, good mobile app, strong customer service, educational resources. Top choices: Fidelity, Schwab, Vanguard."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "broker",
        "label": "Brokerage",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "exchange",
        "label": "Exchange/Market Maker",
        "type": "mechanism",
        "x": 500,
        "y": 200
    },
    {
        "id": "cash",
        "label": "Cash Account",
        "type": "definition",
        "x": 100,
        "y": 100
    },
    {
        "id": "margin",
        "label": "Margin Account",
        "type": "risk",
        "x": 100,
        "y": 300
    },
    {
        "id": "sipc",
        "label": "SIPC Insurance",
        "type": "tool",
        "x": 300,
        "y": 350
    },
    {
        "id": "dtcc",
        "label": "DTCC Clearing",
        "type": "mechanism",
        "x": 500,
        "y": 350
    },
    {
        "id": "pfof",
        "label": "Payment for Order Flow",
        "type": "mechanism",
        "x": 300,
        "y": 80
    },
    {
        "id": "settlement",
        "label": "T+2 Settlement",
        "type": "mechanism",
        "x": 500,
        "y": 80
    }
],
    edges: [
    {
        "from": "broker",
        "to": "exchange",
        "label": "routes orders"
    },
    {
        "from": "cash",
        "to": "broker",
        "label": "account type"
    },
    {
        "from": "margin",
        "to": "broker",
        "label": "account type"
    },
    {
        "from": "sipc",
        "to": "broker",
        "label": "insures"
    },
    {
        "from": "dtcc",
        "to": "exchange",
        "label": "clears"
    },
    {
        "from": "pfof",
        "to": "broker",
        "label": "revenue source"
    },
    {
        "from": "settlement",
        "to": "exchange",
        "label": "timing"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "When you click \"buy\" in a brokerage app, the order is:",
        "options": [
            {
                "id": "a",
                "text": "Sent directly to the company whose stock you're buying"
            },
            {
                "id": "b",
                "text": "Routed to an exchange or market maker to match with a seller"
            },
            {
                "id": "c",
                "text": "Held by your broker until end of day"
            },
            {
                "id": "d",
                "text": "Sent to the Federal Reserve for approval"
            }
        ],
        "correctId": "b",
        "explanation": "Your brokerage routes the order to an exchange (NYSE/NASDAQ) or market maker. The order is matched with someone selling the same stock. Settlement occurs T+2 (two business days later)."
    },
    {
        "id": "q2",
        "question": "What does SIPC insurance protect against?",
        "options": [
            {
                "id": "a",
                "text": "Market losses on your investments"
            },
            {
                "id": "b",
                "text": "Broker bankruptcy — your securities and cash up to $500,000"
            },
            {
                "id": "c",
                "text": "Investment fraud by companies"
            },
            {
                "id": "d",
                "text": "Losses from bad investment advice"
            }
        ],
        "correctId": "b",
        "explanation": "SIPC protects against broker failure — if your broker goes bankrupt, SIPC covers up to $500,000 ($250k cash). It does NOT protect against market losses — if your stock falls 50%, SIPC doesn't help."
    },
    {
        "id": "q3",
        "question": "What is the risk of using a margin account?",
        "options": [
            {
                "id": "a",
                "text": "Higher commissions"
            },
            {
                "id": "b",
                "text": "Losses are amplified — you can lose more than you invested"
            },
            {
                "id": "c",
                "text": "You can only buy 10 stocks at a time"
            },
            {
                "id": "d",
                "text": "Margin accounts have lower SIPC coverage"
            }
        ],
        "correctId": "b",
        "explanation": "Margin amplifies both gains and losses. If you borrow 50% to buy $20,000 of stock (only $10,000 of your money) and it drops 50%, you've lost your entire $10,000 plus owe interest on the borrowed money."
    },
    {
        "id": "q4",
        "question": "Payment for Order Flow means:",
        "options": [
            {
                "id": "a",
                "text": "You pay your broker per order"
            },
            {
                "id": "b",
                "text": "Market makers pay your broker for the right to execute your trades"
            },
            {
                "id": "c",
                "text": "Payments are made in foreign currency"
            },
            {
                "id": "d",
                "text": "Your order is paid for by your employer"
            }
        ],
        "correctId": "b",
        "explanation": "PFOF: market makers (like Citadel) pay brokers (like Robinhood) for routing orders their way. The market maker profits from the bid-ask spread. This is how zero-commission brokers make money."
    },
    {
        "id": "q5",
        "question": "T+2 settlement means:",
        "options": [
            {
                "id": "a",
                "text": "You must place 2 trades per week"
            },
            {
                "id": "b",
                "text": "Trade date + 2 business days for official ownership transfer"
            },
            {
                "id": "c",
                "text": "You can only trade twice per day"
            },
            {
                "id": "d",
                "text": "Brokerage takes 2% of every trade"
            }
        ],
        "correctId": "b",
        "explanation": "T+2 means trades settle (official ownership transfers) 2 business days after the trade date. Important for knowing when cash from a sale is available and for tax-year timing."
    }
],
};

export default lesson;
