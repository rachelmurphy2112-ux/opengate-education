import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'stocks-1-3',
  courseId: 'stocks-1',
  pathId: 'stocks',
  order: 3,
  title: "How to Read a Stock Ticker",
  duration: '4 min',
  description: "The information packed into a stock ticker — decoded. Stop feeling confused by the stream of symbols and numbers scrolling across financial channels.",
  videoScript: "Walk into any financial news show and you'll see a stream of symbols scrolling across the bottom of the screen. Each one is a stock ticker — a compressed snapshot of what's happening with a publicly traded company.\n\nLet's decode it.\n\nTicker Symbol: 1-5 letters that uniquely identify a company on an exchange. Apple = AAPL. Google's parent Alphabet = GOOGL. Amazon = AMZN. Tesla = TSLA. NYSE tickers tend to be 1-3 letters (IBM, GE). NASDAQ tickers are usually 4-5 letters (MSFT, NVDA).\n\nPrice: The most recent trade price per share. This is the last price at which a transaction occurred. During trading hours, this updates in real-time. After hours, it shows the closing price.\n\nChange: The dollar amount the stock has moved from yesterday's closing price. If Apple closed at $185 yesterday and is at $187.50 today, the change is +$2.50.\n\nPercentage Change: The change as a percentage. +$2.50 on a $185 base = +1.35%. This is usually color-coded: green = up, red = down. More useful than dollar change for comparison.\n\nVolume: Number of shares traded so far today (or total for closed market). High volume days signal important news or investor interest. Unusual volume often precedes or accompanies major price moves.\n\nDay's Range: The high and low prices the stock reached during the current trading day. Shows the intraday volatility.\n\n52-Week Range: The highest and lowest prices the stock traded at over the past 52 weeks. Context for where current price sits: near a 52-week high (momentum) or 52-week low (potential value or danger)?\n\nMarket Cap: Price × Shares Outstanding. The total market value of the company. $100 stock × 10 billion shares = $1 trillion market cap (roughly Apple's). Used to classify companies: mega-cap ($200B+), large-cap ($10-200B), mid-cap ($2-10B), small-cap ($300M-$2B), micro-cap (under $300M).\n\nP/E Ratio: Price-to-Earnings. Share price divided by annual earnings per share. A stock at $100 with $5 in annual earnings per share has a P/E of 20. Tells you how many dollars you're paying for each dollar of earnings. Higher = more expensive / more growth expected.\n\nDividend Yield: Annual dividend per share / current price. A $2 annual dividend on a $50 stock = 4% yield. Companies that don't pay dividends show \"N/A\" or \"--\".",
  flashcards: [
    {
        "id": "fc1",
        "front": "What is a stock ticker symbol?",
        "back": "A unique 1-5 letter code identifying a company on an exchange. NYSE: typically 1-3 letters (IBM, JPM). NASDAQ: typically 4-5 letters (AAPL, MSFT, AMZN). Set when company first lists."
    },
    {
        "id": "fc2",
        "front": "What does \"volume\" tell you on a stock ticker?",
        "back": "Total shares traded in a session (or so far today). High volume = significant investor interest, often tied to news. Unusually high volume often confirms price moves are meaningful. Low volume = price moves less reliable."
    },
    {
        "id": "fc3",
        "front": "What is market capitalization?",
        "back": "Stock price × shares outstanding = total market value. Apple: ~$3T. Classified: mega ($200B+), large ($10-200B), mid ($2-10B), small ($300M-$2B), micro (<$300M). Used for index inclusion and risk assessment."
    },
    {
        "id": "fc4",
        "front": "What is the P/E ratio?",
        "back": "Price-to-Earnings. Share price ÷ annual earnings per share. P/E of 20 = paying $20 for every $1 of annual earnings. Higher P/E = more expensive or higher growth expected. Compare within same industry."
    },
    {
        "id": "fc5",
        "front": "What does the 52-week range tell you?",
        "back": "The high and low prices over the past year. Context: Is the stock near its high (momentum or overvalued?) or near its low (value opportunity or falling knife?). Important for gauging where in the cycle the stock sits."
    },
    {
        "id": "fc6",
        "front": "What is dividend yield on a stock ticker?",
        "back": "Annual dividend per share ÷ current stock price. A $3 dividend on a $60 stock = 5% yield. Higher yield can indicate value or (if very high) potential dividend cut risk. Not shown for non-dividend payers."
    },
    {
        "id": "fc7",
        "front": "What's the difference between \"price\" and \"change\" on a ticker?",
        "back": "Price: the most recent trade price (or last closing price). Change: difference from yesterday's close (shown as $ and %). Positive change (green) = up from yesterday. Negative (red) = down."
    },
    {
        "id": "fc8",
        "front": "What is \"bid\" vs \"ask\" vs \"last\" price?",
        "back": "Bid: highest price a buyer will pay right now. Ask: lowest price a seller will accept. Last: most recent trade price. For liquid stocks, bid and ask are very close. \"Last\" is what the ticker usually displays."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "ticker",
        "label": "Stock Ticker",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "symbol",
        "label": "Ticker Symbol",
        "type": "definition",
        "x": 100,
        "y": 100
    },
    {
        "id": "price",
        "label": "Price & Change",
        "type": "definition",
        "x": 300,
        "y": 80
    },
    {
        "id": "volume",
        "label": "Volume",
        "type": "definition",
        "x": 500,
        "y": 100
    },
    {
        "id": "mktcap",
        "label": "Market Cap",
        "type": "definition",
        "x": 150,
        "y": 320
    },
    {
        "id": "pe",
        "label": "P/E Ratio",
        "type": "definition",
        "x": 350,
        "y": 340
    },
    {
        "id": "yield",
        "label": "Dividend Yield",
        "type": "definition",
        "x": 500,
        "y": 250
    },
    {
        "id": "range52",
        "label": "52-Week Range",
        "type": "definition",
        "x": 300,
        "y": 380
    }
],
    edges: [
    {
        "from": "ticker",
        "to": "symbol"
    },
    {
        "from": "ticker",
        "to": "price"
    },
    {
        "from": "ticker",
        "to": "volume"
    },
    {
        "from": "ticker",
        "to": "mktcap"
    },
    {
        "from": "ticker",
        "to": "pe"
    },
    {
        "from": "ticker",
        "to": "yield"
    },
    {
        "from": "ticker",
        "to": "range52"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "What does a ticker symbol with 4-5 letters (like AAPL or MSFT) indicate?",
        "options": [
            {
                "id": "a",
                "text": "The company has a very long name"
            },
            {
                "id": "b",
                "text": "It trades on NASDAQ (vs NYSE's 1-3 letter symbols)"
            },
            {
                "id": "c",
                "text": "It's a foreign company"
            },
            {
                "id": "d",
                "text": "It pays dividends"
            }
        ],
        "correctId": "b",
        "explanation": "NASDAQ tickers are typically 4-5 letters (AAPL, MSFT, AMZN, TSLA). NYSE tickers are often 1-3 letters (IBM, GE, JPM). This is a general convention, with some exceptions."
    },
    {
        "id": "q2",
        "question": "A stock shows \"+$3.75 (+2.1%)\". What does this mean?",
        "options": [
            {
                "id": "a",
                "text": "The stock is trading at $3.75"
            },
            {
                "id": "b",
                "text": "The stock rose $3.75 (2.1%) from yesterday's close"
            },
            {
                "id": "c",
                "text": "The stock will open 2.1% higher tomorrow"
            },
            {
                "id": "d",
                "text": "The stock's 52-week high is 2.1% away"
            }
        ],
        "correctId": "b",
        "explanation": "The +$3.75 is the dollar change from yesterday's closing price. The +2.1% is that change as a percentage. Both show the same information differently."
    },
    {
        "id": "q3",
        "question": "Tesla has a stock price of $250 and 3.2 billion shares outstanding. What is its market cap?",
        "options": [
            {
                "id": "a",
                "text": "$250 million"
            },
            {
                "id": "b",
                "text": "$800 billion"
            },
            {
                "id": "c",
                "text": "$3.2 trillion"
            },
            {
                "id": "d",
                "text": "$250 billion"
            }
        ],
        "correctId": "b",
        "explanation": "Market cap = $250 × 3.2 billion = $800 billion. This makes Tesla a mega-cap company (over $200B). Market cap represents what the entire company is worth at current share prices."
    },
    {
        "id": "q4",
        "question": "A P/E ratio of 40 compared to an industry average P/E of 20 suggests:",
        "options": [
            {
                "id": "a",
                "text": "The stock is definitely overvalued"
            },
            {
                "id": "b",
                "text": "Investors expect significantly higher growth from this company"
            },
            {
                "id": "c",
                "text": "The stock pays no dividends"
            },
            {
                "id": "d",
                "text": "The stock has a higher dividend yield"
            }
        ],
        "correctId": "b",
        "explanation": "P/E of 40 vs industry 20 means investors are paying twice as much per dollar of earnings. This typically means the market expects higher future growth. Whether it's justified depends on actual growth prospects."
    },
    {
        "id": "q5",
        "question": "Unusually high trading volume on a stock usually indicates:",
        "options": [
            {
                "id": "a",
                "text": "The stock is about to split"
            },
            {
                "id": "b",
                "text": "Significant news or investor interest that confirms price moves are meaningful"
            },
            {
                "id": "c",
                "text": "Low market cap"
            },
            {
                "id": "d",
                "text": "The stock is paying a dividend tomorrow"
            }
        ],
        "correctId": "b",
        "explanation": "High volume = many investors reacting to something (earnings, news, analyst upgrade). Volume confirms or denies price moves. A stock up 5% on high volume is more significant than up 5% on low volume."
    }
],
};

export default lesson;
