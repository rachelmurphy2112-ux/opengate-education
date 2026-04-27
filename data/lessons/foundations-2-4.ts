import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-2-4',
  courseId: 'foundations-2',
  pathId: 'foundations',
  order: 4,
  title: "How Financial Markets Work",
  duration: '6 min',
  description: "See behind the scenes of stock markets, bond markets, and exchanges — how prices are actually set and transactions occur.",
  videoScript: `Answer:
Welcome to our lesson on **How Financial Markets Work**, the massive global 
ecosystem where capital is raised and traded. At its foundation, a financial 
market is a marketplace for buying and selling financial assets such as 
**stocks, bonds, currencies, and derivatives** [1-3]. These markets are 
generally divided into **primary markets**, where companies first issue new 
securities to raise money, and **secondary markets**, where investors trade 
those existing holdings among themselves on public exchanges [4-6]. Whether it 
is the New York Stock Exchange or an over-the-counter dealer network, these 
markets provide the "internal plumbing" that keeps the global economy moving [7,
8].

Understanding how these markets function matters because they are the primary 
engines for building long-term wealth. For companies, markets provide a way to 
**raise capital** to launch new products or expand facilities without having to 
rely solely on their own cash flow [9, 10]. For you as an investor, these 
markets offer a mechanism for **price discovery** and the opportunity to 
participate in economic growth through **capital appreciation**—when your assets
rise in value—and **income streams**, such as dividends from stocks or coupon 
payments from bonds [11-13].

To see this in practice, let’s look at a concrete example of **share price 
determination**. At any given moment, the price of an equity is strictly a 
result of **supply and demand** [14]. Imagine a company with 4 million shares 
outstanding trading at a closing price of $20; its **market capitalization** 
would be $80 million [15]. If new positive information emerges and prospective 
buyers outnumber sellers, the price will rise as investors "vote" with their 
money [16, 17]. This movement continues until the market reaches a state of 
**equilibrium**, where the price accurately reflects the collective evaluation 
of all known information [18, 19].

In modern markets, much of this trading happens through **Exchange-Traded Funds 
(ETFs)**, which provide a window into how "market plumbing" maintains stability.
Unlike traditional mutual funds that price once a day, ETFs are **priced 
continuously** throughout the trading day [20, 21]. To ensure the ETF's market 
price doesn't deviate too far from the value of its underlying assets, large 
firms called **Authorized Participants** use a unique **arbitrage mechanism** 
[22]. If investor demand for an ETF pushes its price too high, these 
participants buy the underlying stocks, exchange them for new ETF shares, and 
sell those shares to the public to bring the price back in line with the fund's 
**Net Asset Value** [22, 23].

However, investors must respect the **risks and pitfalls** inherent in these 
systems. The **Efficient Market Hypothesis (EMH)** suggests that because 
competition is so effective, all known information is rapidly reflected in 
prices, making it famously difficult to "beat the market" consistently [24, 25].
Markets can also be driven by **behavioral finance** issues, where irrational 
human emotions like fear or greed lead to the **"greater fool theory"**—bidding 
up assets beyond any rational fundamental value in the hope that someone else 
will pay even more [26]. Furthermore, while diversification can protect against 
the failure of a single company, it cannot prevent losses during a widespread 
**market decline** [27, 28].

Your **practical takeaway** today is to view financial markets as a tool for 
**asset allocation** rather than a place for short-term gambling. To maintain a 
proper **margin of safety**, you must follow the classic investing proverb: 
"**don't put all your eggs in one basket**" [29, 30]. For most retail investors,
the most reliable path to success is to "buy the market" using **low-cost index 
funds** that track broad benchmarks like the S&P 500 [31, 32]. By focusing on 
long-term participation and minimizing fees, you ensure that the "eighth wonder 
of the world"—**compound interest**—has the time and space to work for your 
financial future [33, 34].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is a financial market?",
        "back": "A venue (physical or electronic) where buyers and sellers trade financial assets. Sets prices through supply and demand. NYSE (physical), NASDAQ (electronic) are the two major US stock exchanges."
    },
    {
        "id": "fc2",
        "front": "How are stock prices determined?",
        "back": "Through real-time supply and demand. More buyers than sellers → price rises. More sellers than buyers → price falls. Price represents the current consensus of what buyers and sellers think the stock is worth."
    },
    {
        "id": "fc3",
        "front": "What is the bid-ask spread?",
        "back": "Bid = highest price a buyer will pay. Ask = lowest price a seller will accept. Spread = ask - bid = market maker's profit for providing liquidity. Tighter on liquid stocks, wider on illiquid ones."
    },
    {
        "id": "fc4",
        "front": "What is a market maker?",
        "back": "A firm that continuously posts bid and ask prices, ready to buy or sell at any time. Provides liquidity so you can trade whenever you want. Makes money on the bid-ask spread."
    },
    {
        "id": "fc5",
        "front": "What is the difference between primary and secondary markets?",
        "back": "Primary: where securities are first sold (IPO, bond offering) — company receives money. Secondary: where investors trade existing securities among themselves — company gets none of this money."
    },
    {
        "id": "fc6",
        "front": "What is an index like the S&P 500?",
        "back": "A benchmark measuring performance of a group of stocks. S&P 500: 500 largest US companies by market cap. Dow Jones: 30 large companies. NASDAQ: all NASDAQ stocks. Indices don't include all stocks."
    },
    {
        "id": "fc7",
        "front": "What is a \"market order\" vs a \"limit order\"?",
        "back": "Market order: execute immediately at current market price (fast but you get whatever the price is). Limit order: execute only at your specified price or better (you control price, but may not fill)."
    },
    {
        "id": "fc8",
        "front": "What is the Efficient Market Hypothesis (EMH)?",
        "back": "Theory that all public information is already reflected in stock prices. If true, you can't consistently beat the market using research. Explains why most active fund managers underperform index funds."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "market",
        "label": "Financial Market",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "exchange",
        "label": "Exchange (NYSE/NASDAQ)",
        "type": "definition",
        "x": 150,
        "y": 100
    },
    {
        "id": "price",
        "label": "Price Discovery",
        "type": "mechanism",
        "x": 450,
        "y": 100
    },
    {
        "id": "mm",
        "label": "Market Makers",
        "type": "mechanism",
        "x": 150,
        "y": 300
    },
    {
        "id": "primary",
        "label": "Primary Market",
        "type": "definition",
        "x": 450,
        "y": 300
    },
    {
        "id": "secondary",
        "label": "Secondary Market",
        "type": "definition",
        "x": 550,
        "y": 200
    },
    {
        "id": "index",
        "label": "Market Index",
        "type": "tool",
        "x": 300,
        "y": 380
    },
    {
        "id": "orders",
        "label": "Orders",
        "type": "mechanism",
        "x": 80,
        "y": 200
    }
],
    edges: [
    {
        "from": "market",
        "to": "exchange",
        "label": "runs on"
    },
    {
        "from": "market",
        "to": "price",
        "label": "enables"
    },
    {
        "from": "mm",
        "to": "market",
        "label": "provide liquidity"
    },
    {
        "from": "primary",
        "to": "secondary",
        "label": "flows to"
    },
    {
        "from": "index",
        "to": "market",
        "label": "measures"
    },
    {
        "from": "orders",
        "to": "price",
        "label": "set"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "When you buy Apple stock on the NYSE today, who receives your money?",
        "options": [
            {
                "id": "a",
                "text": "Apple (the company)"
            },
            {
                "id": "b",
                "text": "The NYSE exchange"
            },
            {
                "id": "c",
                "text": "The investor who sold you the shares"
            },
            {
                "id": "d",
                "text": "The US government"
            }
        ],
        "correctId": "c",
        "explanation": "In the secondary market (NYSE), you buy from another investor — not from Apple. Apple only received money when it went public (IPO) in 1980."
    },
    {
        "id": "q2",
        "question": "A stock has a bid of $49.95 and an ask of $50.05. What is the spread?",
        "options": [
            {
                "id": "a",
                "text": "$49.95"
            },
            {
                "id": "b",
                "text": "$50.05"
            },
            {
                "id": "c",
                "text": "$0.10"
            },
            {
                "id": "d",
                "text": "$100.00"
            }
        ],
        "correctId": "c",
        "explanation": "Spread = ask - bid = $50.05 - $49.95 = $0.10. This $0.10 per share is the market maker's revenue for providing liquidity on this stock."
    },
    {
        "id": "q3",
        "question": "The S&P 500 \"being up 1.5%\" means:",
        "options": [
            {
                "id": "a",
                "text": "All 500 stocks rose by exactly 1.5%"
            },
            {
                "id": "b",
                "text": "The index measuring 500 large US companies rose 1.5% on average"
            },
            {
                "id": "c",
                "text": "The NYSE saw 1.5% more trades than yesterday"
            },
            {
                "id": "d",
                "text": "1.5% of S&P stocks hit all-time highs"
            }
        ],
        "correctId": "b",
        "explanation": "The S&P 500 is a weighted index of 500 large US companies. Up 1.5% means the overall market cap of those 500 companies increased 1.5% on average."
    },
    {
        "id": "q4",
        "question": "What is the advantage of a limit order over a market order?",
        "options": [
            {
                "id": "a",
                "text": "Limit orders always execute immediately"
            },
            {
                "id": "b",
                "text": "Limit orders give you price control — you only buy/sell at your specified price or better"
            },
            {
                "id": "c",
                "text": "Limit orders are free; market orders have fees"
            },
            {
                "id": "d",
                "text": "Limit orders work after market hours"
            }
        ],
        "correctId": "b",
        "explanation": "With a limit order, you specify the maximum price to pay (buy) or minimum price to accept (sell). You get price certainty but may not get filled if the market doesn't reach your price."
    },
    {
        "id": "q5",
        "question": "The Efficient Market Hypothesis suggests:",
        "options": [
            {
                "id": "a",
                "text": "Markets always crash every 10 years"
            },
            {
                "id": "b",
                "text": "Stock prices fully reflect all available public information"
            },
            {
                "id": "c",
                "text": "Active managers always beat the market"
            },
            {
                "id": "d",
                "text": "You should buy stocks when markets are efficient"
            }
        ],
        "correctId": "b",
        "explanation": "EMH says all public information is already priced in, making it difficult to consistently beat the market. This is why low-cost index funds outperform most actively managed funds."
    }
],
};

export default lesson;
