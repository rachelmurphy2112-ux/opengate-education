import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-1-2',
  courseId: 'foundations-1',
  pathId: 'foundations',
  order: 2,
  title: "Inflation: The Silent Wealth Killer",
  duration: '6 min',
  description: "Discover how inflation quietly erodes your purchasing power and why understanding it is critical to every investing decision you make.",
  videoScript: `Answer:
Welcome to our lesson on **Inflation: The Silent Wealth Killer**. In the world 
of economics, inflation is an increase in the average price of goods and 
services over time [1, 2]. While it’s often discussed in the news, for an 
investor, its true meaning is found in the **reduction of purchasing power** 
[1]. When the general price level rises, each unit of currency you own buys 
fewer goods and services than it did yesterday, effectively acting as a **hidden
tax** on your cash holdings [1, 3].

Understanding this matters because inflation is the ultimate benchmark for your 
investment success. If your portfolio earns a 5% return during a year when 
inflation is also 5%, your **real return** is effectively zero—you haven't 
actually increased your ability to buy things [4]. High or unpredictable 
inflation is particularly dangerous because it creates market inefficiencies, 
erodes corporate profit margins, and makes it difficult for both households and 
businesses to make sound long-term financial plans [5, 6].

To see how this works in practice, let’s look at specific numbers. In the U.S., 
the Consumer Price Index (CPI) rose from 202.416 in January 2007 to 211.080 by 
January 2008, representing a **4.28% annual inflation rate** [7]. History shows 
that sudden influxes of money or assets can trigger these shifts; in **1324**, 
King Mansa Musa gave away so much gold in Cairo that he depressed the price of 
gold and reduced its purchasing power for over a decade [8, 9]. Today, the 
**Federal Reserve** attempts to manage this by targeting a stable **2% inflation
rate**, which they believe is most consistent with price stability and maximum 
employment [6, 10].

A common pitfall for investors is relying too heavily on "official" inflation 
figures without understanding their limitations. Due to the **substitution 
effect**, official indexes might underestimate your personal costs because they 
assume you will switch to cheaper alternatives when prices for specific items 
spike [11]. Conversely, many people **overestimate inflation** because they tend
to focus on frequent price hikes in "common" items while ignoring price drops in
durable goods [12]. During periods of rapid inflation, a major risk is 
**hoarding**, where consumers begin buying up durables out of fear of future 
price hikes, which can lead to genuine shortages [13, 14].

Your **practical takeaway** today is that holding too much cash over the long 
term is a guaranteed way to lose wealth. To maintain a **margin of safety**, you
should consider an **asset allocation** that includes physical assets or 
equities, which have the potential to appreciate in value as prices rise [5, 
15]. For more direct protection, you can utilize **inflation-indexed bonds**, 
such as **TIPS** in the United States, which adjust your principal and interest 
payments based on changes in the Consumer Price Index [16, 17]. By diversifying 
your holdings, you ensure that your total financial security remains intact even
as the value of currency fluctuates [15].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is inflation?",
        "back": "The general increase in prices over time, which reduces the purchasing power of money. If inflation is 3%, $100 today buys what $97 bought a year ago."
    },
    {
        "id": "fc2",
        "front": "What is the Consumer Price Index (CPI)?",
        "back": "The Federal Reserve's primary tool for measuring inflation. It tracks the average price change of a basket of common goods and services over time."
    },
    {
        "id": "fc3",
        "front": "What is the \"Rule of 72\" for inflation?",
        "back": "Divide 72 by the inflation rate to find how many years it takes for prices to double. At 3% inflation: 72 ÷ 3 = 24 years for prices to double."
    },
    {
        "id": "fc4",
        "front": "What is \"real return\" vs \"nominal return\"?",
        "back": "Nominal return = stated investment return. Real return = nominal return minus inflation. If a bond returns 4% and inflation is 3%, the real return is only 1%."
    },
    {
        "id": "fc5",
        "front": "What are TIPS?",
        "back": "Treasury Inflation-Protected Securities. US government bonds whose principal adjusts with inflation (CPI). Provide a guaranteed real return above inflation."
    },
    {
        "id": "fc6",
        "front": "What causes inflation?",
        "back": "Two main causes: (1) Demand-pull: too much money chasing too few goods. (2) Cost-push: rising production costs (like oil prices) that increase the cost of everything."
    },
    {
        "id": "fc7",
        "front": "What is deflation?",
        "back": "The opposite of inflation — a general decrease in prices. While it sounds beneficial, deflation signals economic trouble: people stop spending expecting lower prices, causing a downward spiral."
    },
    {
        "id": "fc8",
        "front": "What is the Federal Reserve's inflation target?",
        "back": "2% annual inflation. The Fed uses interest rate policy to keep inflation near this target — raising rates to cool inflation, cutting rates to stimulate the economy."
    },
    {
        "id": "fc9",
        "front": "How does inflation affect savings accounts?",
        "back": "If a savings account earns 0.5% but inflation is 3%, the real return is -2.5%. Your nominal balance grows but your purchasing power shrinks every year."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "inflation",
        "label": "Inflation",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "cpi",
        "label": "CPI Measure",
        "type": "mechanism",
        "x": 150,
        "y": 100
    },
    {
        "id": "causes",
        "label": "Causes",
        "type": "mechanism",
        "x": 450,
        "y": 100
    },
    {
        "id": "demand",
        "label": "Demand-Pull",
        "type": "mechanism",
        "x": 550,
        "y": 50
    },
    {
        "id": "cost",
        "label": "Cost-Push",
        "type": "mechanism",
        "x": 550,
        "y": 150
    },
    {
        "id": "purchasing",
        "label": "Purchasing Power",
        "type": "definition",
        "x": 150,
        "y": 300
    },
    {
        "id": "real",
        "label": "Real Return",
        "type": "definition",
        "x": 300,
        "y": 340
    },
    {
        "id": "tips",
        "label": "TIPS (Protection)",
        "type": "strategy",
        "x": 450,
        "y": 300
    },
    {
        "id": "invest",
        "label": "Invest to Beat It",
        "type": "strategy",
        "x": 300,
        "y": 420
    }
],
    edges: [
    {
        "from": "inflation",
        "to": "cpi",
        "label": "measured by"
    },
    {
        "from": "inflation",
        "to": "causes",
        "label": "driven by"
    },
    {
        "from": "causes",
        "to": "demand"
    },
    {
        "from": "causes",
        "to": "cost"
    },
    {
        "from": "inflation",
        "to": "purchasing",
        "label": "erodes"
    },
    {
        "from": "purchasing",
        "to": "real",
        "label": "determines"
    },
    {
        "from": "tips",
        "to": "inflation",
        "label": "hedges"
    },
    {
        "from": "real",
        "to": "invest",
        "label": "reason to"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "If inflation is 4% and your savings account earns 1%, what is your real return?",
        "options": [
            {
                "id": "a",
                "text": "+5%"
            },
            {
                "id": "b",
                "text": "+3%"
            },
            {
                "id": "c",
                "text": "-3%"
            },
            {
                "id": "d",
                "text": "0%"
            }
        ],
        "correctId": "c",
        "explanation": "Real return = nominal return - inflation = 1% - 4% = -3%. Your purchasing power is shrinking even though your nominal balance grows."
    },
    {
        "id": "q2",
        "question": "Using the Rule of 72, how long does it take prices to double at 6% inflation?",
        "options": [
            {
                "id": "a",
                "text": "6 years"
            },
            {
                "id": "b",
                "text": "12 years"
            },
            {
                "id": "c",
                "text": "18 years"
            },
            {
                "id": "d",
                "text": "72 years"
            }
        ],
        "correctId": "b",
        "explanation": "72 ÷ 6 = 12 years. The Rule of 72 is a quick mental math shortcut for estimating doubling time."
    },
    {
        "id": "q3",
        "question": "What is the Federal Reserve's target inflation rate?",
        "options": [
            {
                "id": "a",
                "text": "0%"
            },
            {
                "id": "b",
                "text": "1%"
            },
            {
                "id": "c",
                "text": "2%"
            },
            {
                "id": "d",
                "text": "5%"
            }
        ],
        "correctId": "c",
        "explanation": "The Fed targets 2% annual inflation — low enough to preserve purchasing power but high enough to avoid deflation and support economic growth."
    },
    {
        "id": "q4",
        "question": "What does \"demand-pull inflation\" mean?",
        "options": [
            {
                "id": "a",
                "text": "Prices rise because production costs increase"
            },
            {
                "id": "b",
                "text": "Too much money chasing too few goods drives prices up"
            },
            {
                "id": "c",
                "text": "Consumer demand for luxury goods increases"
            },
            {
                "id": "d",
                "text": "Government pulls money from the economy"
            }
        ],
        "correctId": "b",
        "explanation": "Demand-pull inflation occurs when demand exceeds supply — too much money competing for the same goods pushes prices higher."
    },
    {
        "id": "q5",
        "question": "Which of the following assets is specifically designed to protect against inflation?",
        "options": [
            {
                "id": "a",
                "text": "Regular Treasury bonds"
            },
            {
                "id": "b",
                "text": "Savings accounts"
            },
            {
                "id": "c",
                "text": "TIPS (Treasury Inflation-Protected Securities)"
            },
            {
                "id": "d",
                "text": "Certificates of Deposit"
            }
        ],
        "correctId": "c",
        "explanation": "TIPS are explicitly designed for inflation protection — their principal adjusts with CPI, so the real return is guaranteed above inflation."
    }
],
};

export default lesson;
