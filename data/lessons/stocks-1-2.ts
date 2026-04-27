import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'stocks-1-2',
  courseId: 'stocks-1',
  pathId: 'stocks',
  order: 2,
  title: "How Stock Exchanges Work",
  duration: '5 min',
  description: "Go behind the scenes of the NYSE and NASDAQ — how trades actually happen, who facilitates them, and what \"market hours\" really means.",
  videoScript: "The New York Stock Exchange sits at 11 Wall Street in lower Manhattan, and has been the center of American capitalism since 1817. But how does it actually work?\n\nThe NYSE is an auction market. In the old days, traders physically gathered on the floor, shouting and using hand signals to match buy and sell orders. Today, while a physical floor remains (mostly for ceremonial openings and closings), the vast majority of NYSE trades are electronic.\n\nThe NASDAQ — founded in 1971 as the world's first electronic stock exchange — has no trading floor at all. It's entirely virtual. Tech companies like Apple, Microsoft, Google, and Amazon all list on NASDAQ.\n\nWhat happens when you place a trade:\n\nMarket orders are routed electronically through the exchange's matching engine, which finds the best available price in milliseconds. A buy order matches with the lowest available sell order (the \"ask\"). A sell order matches with the highest available buy order (the \"bid\").\n\nDesignated Market Makers (DMMs) on the NYSE are firms assigned to specific stocks. They're required to maintain orderly markets — stepping in to buy or sell when there's an imbalance of orders. They receive the bid-ask spread as compensation.\n\nPre-market and after-hours trading: The official trading day is 9:30 AM to 4:00 PM ET. But electronic trading (via ECNs — Electronic Communication Networks) allows trading from 4:00 AM to 8:00 PM ET. Lower volume, wider spreads, more volatility. Major news often breaks outside market hours, causing large pre-market or after-hours moves.\n\nCircuit breakers: The SEC implemented market-wide circuit breakers after the 1987 crash. If the S&P 500 falls 7% in a day, trading halts for 15 minutes. 13% decline = another 15-minute halt. 20% decline = market closes for the day. Individual stocks also have circuit breakers — trading pauses if a stock moves 10%+ in 5 minutes.\n\nThe IPO (Initial Public Offering): When a company first goes public, it lists on an exchange. Investment banks (Goldman Sachs, Morgan Stanley) underwrite the IPO — they buy all shares from the company and sell them to institutional investors. The IPO price is set based on investor demand during a \"roadshow.\" On day 1, shares begin trading on the exchange.\n\nMarket cap determines which index: S&P 500 requires $15.8B+ market cap. NYSE and NASDAQ have different listing requirements (financial standards, governance rules). Companies can be delisted if they fall below requirements.",
  flashcards: [
    {
        "id": "fc1",
        "front": "What is the difference between NYSE and NASDAQ?",
        "back": "NYSE: founded 1792, physical trading floor, auction market, mostly traditional/financial companies. NASDAQ: founded 1971, electronic-only, dealer market, home to most tech companies (Apple, Google, Microsoft)."
    },
    {
        "id": "fc2",
        "front": "What is a Designated Market Maker (DMM)?",
        "back": "A firm assigned to specific NYSE stocks. Required to maintain orderly markets by buying/selling when there's order imbalance. Compensated by the bid-ask spread. Replaced the old \"specialists.\""
    },
    {
        "id": "fc3",
        "front": "What are pre-market and after-hours trading?",
        "back": "Trading outside regular 9:30-4:00 ET hours. Pre-market: 4:00 AM-9:30 AM. After-hours: 4:00-8:00 PM. Characteristics: lower volume, wider spreads, higher volatility, fewer participants. Not recommended for beginners."
    },
    {
        "id": "fc4",
        "front": "What are market circuit breakers?",
        "back": "Automatic trading halts triggered by large market declines. S&P 500: -7% = 15 min halt, -13% = 15 min halt, -20% = market closes. Implemented post-1987 crash to prevent panic-driven selloffs."
    },
    {
        "id": "fc5",
        "front": "What is an IPO?",
        "back": "Initial Public Offering. When a private company sells shares to the public for the first time. Investment banks underwrite (buy then resell) the shares. IPO price set based on investor demand during a roadshow. Company receives proceeds."
    },
    {
        "id": "fc6",
        "front": "What is an ECN (Electronic Communication Network)?",
        "back": "Electronic trading system connecting buyers and sellers directly, outside traditional exchanges. Enables pre-market and after-hours trading. Examples: ARCA, BATS. Most modern trading is ECN-based."
    },
    {
        "id": "fc7",
        "front": "What are the S&P 500 listing requirements?",
        "back": "Market cap $15.8B+, US company, listed on NYSE or NASDAQ, profitable last quarter AND cumulatively over last 4 quarters, positive GAAP earnings. Companies are added/removed as they meet or fail criteria."
    },
    {
        "id": "fc8",
        "front": "What happens on a stock's first trading day (IPO)?",
        "back": "Opening price is often different from IPO price. Supply/demand on the open market sets the price. \"Pop\" = stock opens above IPO price (demand exceeded supply). \"Bust\" = opens below IPO price."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "exchange",
        "label": "Stock Exchange",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "nyse",
        "label": "NYSE (Auction)",
        "type": "definition",
        "x": 150,
        "y": 100
    },
    {
        "id": "nasdaq",
        "label": "NASDAQ (Electronic)",
        "type": "definition",
        "x": 450,
        "y": 100
    },
    {
        "id": "order",
        "label": "Order Matching",
        "type": "mechanism",
        "x": 300,
        "y": 80
    },
    {
        "id": "dmm",
        "label": "Market Makers",
        "type": "mechanism",
        "x": 150,
        "y": 300
    },
    {
        "id": "ipo",
        "label": "IPO Process",
        "type": "mechanism",
        "x": 450,
        "y": 300
    },
    {
        "id": "circuit",
        "label": "Circuit Breakers",
        "type": "tool",
        "x": 300,
        "y": 380
    },
    {
        "id": "hours",
        "label": "Trading Hours",
        "type": "definition",
        "x": 550,
        "y": 200
    }
],
    edges: [
    {
        "from": "exchange",
        "to": "nyse"
    },
    {
        "from": "exchange",
        "to": "nasdaq"
    },
    {
        "from": "order",
        "to": "exchange",
        "label": "happens on"
    },
    {
        "from": "dmm",
        "to": "exchange",
        "label": "supports"
    },
    {
        "from": "ipo",
        "to": "exchange",
        "label": "lists on"
    },
    {
        "from": "circuit",
        "to": "exchange",
        "label": "protects"
    },
    {
        "from": "hours",
        "to": "exchange",
        "label": "defines"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "What distinguishes the NASDAQ from the NYSE?",
        "options": [
            {
                "id": "a",
                "text": "NASDAQ handles larger companies"
            },
            {
                "id": "b",
                "text": "NASDAQ is entirely electronic with no physical trading floor"
            },
            {
                "id": "c",
                "text": "NYSE lists more tech companies"
            },
            {
                "id": "d",
                "text": "They operate at different times"
            }
        ],
        "correctId": "b",
        "explanation": "NASDAQ, founded in 1971, is the world's first fully electronic exchange. No trading floor. NYSE has a physical floor (though mostly ceremonial today). NASDAQ is home to most major tech companies."
    },
    {
        "id": "q2",
        "question": "A market circuit breaker is triggered when:",
        "options": [
            {
                "id": "a",
                "text": "A specific stock moves more than 5%"
            },
            {
                "id": "b",
                "text": "The Dow Jones falls 500 points"
            },
            {
                "id": "c",
                "text": "The S&P 500 falls 7%, halting trading for 15 minutes"
            },
            {
                "id": "d",
                "text": "Trading volume exceeds daily average"
            }
        ],
        "correctId": "c",
        "explanation": "S&P 500 circuit breakers: -7% = 15-min halt, -13% = 15-min halt, -20% = close for the day. Designed to prevent panic-driven cascading selloffs."
    },
    {
        "id": "q3",
        "question": "Who actually receives the money from a company's IPO?",
        "options": [
            {
                "id": "a",
                "text": "Investors who buy shares on day 1"
            },
            {
                "id": "b",
                "text": "The company going public"
            },
            {
                "id": "c",
                "text": "The underwriting investment banks"
            },
            {
                "id": "d",
                "text": "The NYSE or NASDAQ exchange"
            }
        ],
        "correctId": "b",
        "explanation": "The company receives proceeds from the IPO (primary market). After listing, stock trades in the secondary market between investors — the company doesn't receive any of those subsequent transaction proceeds."
    },
    {
        "id": "q4",
        "question": "Pre-market trading (before 9:30 AM ET) typically features:",
        "options": [
            {
                "id": "a",
                "text": "Higher volume and tighter spreads"
            },
            {
                "id": "b",
                "text": "Lower volume, wider spreads, and higher volatility"
            },
            {
                "id": "c",
                "text": "Only institutional investors are allowed"
            },
            {
                "id": "d",
                "text": "Better price execution for retail investors"
            }
        ],
        "correctId": "b",
        "explanation": "Pre-market has lower liquidity — fewer participants mean wider bid-ask spreads and more price volatility. A single large order can move the price significantly. Not ideal for beginners."
    },
    {
        "id": "q5",
        "question": "A Designated Market Maker (DMM) on the NYSE is responsible for:",
        "options": [
            {
                "id": "a",
                "text": "Setting the daily opening price based on economic data"
            },
            {
                "id": "b",
                "text": "Maintaining orderly markets by buying/selling when there's order imbalance"
            },
            {
                "id": "c",
                "text": "Auditing company financial statements"
            },
            {
                "id": "d",
                "text": "Managing index composition"
            }
        ],
        "correctId": "b",
        "explanation": "DMMs are assigned to specific stocks and must maintain orderly markets. When there's a large imbalance (too many buyers, not enough sellers), the DMM steps in, providing liquidity. Compensated by the bid-ask spread."
    }
],
};

export default lesson;
