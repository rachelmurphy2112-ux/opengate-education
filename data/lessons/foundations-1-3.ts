import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-1-3',
  courseId: 'foundations-1',
  pathId: 'foundations',
  order: 3,
  title: "Compound Interest: The Eighth Wonder",
  duration: '6 min',
  description: "Albert Einstein reportedly called compound interest the eighth wonder of the world. See exactly why — and how to harness it.",
  videoScript: `Answer:
Welcome to our lesson on **Compound Interest**, famously dubbed the "eighth 
wonder of the world." At its heart, compound interest is interest accumulated 
from a principal sum and the previously accumulated interest [1]. Unlike simple 
interest, which only pays on the original amount, compounding is the result of 
**reinvesting your earnings** so they can generate returns of their own [1, 2]. 
This fundamental mechanism of finance transforms your money from a static pool 
into a self-propelling engine of growth [1].

Understanding this concept is vital because it is the primary driver of 
long-term wealth creation. Over long horizons, the effects are staggering; for 
instance, if an individual invested **$500 per month** into the stock market for
40 years at a 10% annual return rate, they would end up with an ending balance 
of over **$2.5 million** [3]. Even a 15% return on an initial $10,000 investment
can grow into a massive sum over four decades if left untouched [4]. The 
exponential nature of compounding explains why starting early is the single most
effective move an investor can make [5, 6].

To see how this works in practice, let’s look at how a **$1,000 investment** 
behaves with 20% annual interest compounded at different frequencies [7]. If 
interest is added only once a year, your money grows steadily, but if that 
interest is capitalized monthly or even daily, the **effective annual rate** 
becomes significantly higher because your interest starts earning its own 
interest much sooner [2, 8]. This mathematical phenomenon is often simplified by
the "**Rule of 72**," a tool developed centuries ago which states that dividing 
72 by your interest rate gives you the approximate number of years it will take 
for your investment to double [5].

However, compounding is a double-edged sword, and you must be aware of its 
"silent killers." First, **expense ratios and fees** act as a cumulative drag on
your performance; a seemingly small 1.05% difference in fees can cost you 
hundreds of thousands of dollars in lost interest over several decades [9, 10]. 
Second, **inflation** also compounds, acting like a hidden tax that erodes the 
real purchasing power of your wealth over time [11, 12]. Finally, many investors
fall for the "**fallacy of time diversification**," assuming that long time 
horizons cancel out all bad returns, whereas the standard deviation of your 
total return actually increases the longer you stay in the market [13, 14].

Your **practical takeaway** today is to leverage the power of compounding while 
minimizing the friction that slows it down. Prioritize low-cost index funds or 
ETFs with expense ratios as low as **0.02%** to ensure more of your returns stay
in your account to compound [9, 15]. Utilize tax-advantaged accounts like a 
**Roth IRA** or a **401(k)**, where your investments can grow and be withdrawn 
**tax-free**, preventing the government from taking a "bite" out of your 
compounding engine [16, 17]. By starting today and maintaining a disciplined 
**asset allocation**, you give yourself the best chance to let the eighth wonder
of the world work for your financial future [6, 18].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is compound interest?",
        "back": "Earning interest on both your original principal AND on previously accumulated interest. Your returns generate their own returns — creating exponential, not linear, growth."
    },
    {
        "id": "fc2",
        "front": "What is the compound interest formula?",
        "back": "FV = PV × (1 + r)^n\nFV = Future Value\nPV = Present Value (starting amount)\nr = annual interest rate (as decimal)\nn = number of years"
    },
    {
        "id": "fc3",
        "front": "What is the \"Rule of 72\" for investing?",
        "back": "Divide 72 by your annual return to find how many years it takes to double your money. At 8%: 72 ÷ 8 = 9 years to double. At 12%: 6 years."
    },
    {
        "id": "fc4",
        "front": "Why does starting early matter so much?",
        "back": "Each year of compounding multiplies ALL previous gains. The first 10 years matter more than the last 10 because early gains compound the longest. Time is the most powerful variable."
    },
    {
        "id": "fc5",
        "front": "What is the difference between simple and compound interest?",
        "back": "Simple: earn interest only on principal. $1,000 at 10% = $100/year forever. Compound: earn interest on principal + accumulated interest. Returns grow exponentially."
    },
    {
        "id": "fc6",
        "front": "How does compounding frequency affect returns?",
        "back": "More frequent compounding = higher effective return. Annual 10% compounded monthly = 10.47% effective rate. Daily compounding = 10.52%. Effect is small but adds up over decades."
    },
    {
        "id": "fc7",
        "front": "What is the \"time value of money\"?",
        "back": "A dollar today is worth more than a dollar in the future, because today's dollar can be invested and grow. A dollar in 10 years is worth less in today's terms (discounted value)."
    },
    {
        "id": "fc8",
        "front": "How does compounding work against you with debt?",
        "back": "Credit card debt at 20% compounds just like investments. $5,000 unpaid for 10 years at 20% = $30,959. Pay off high-interest debt before investing."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "compound",
        "label": "Compound Interest",
        "type": "mechanism",
        "x": 300,
        "y": 200
    },
    {
        "id": "principal",
        "label": "Principal",
        "type": "definition",
        "x": 150,
        "y": 100
    },
    {
        "id": "returns",
        "label": "Returns on Returns",
        "type": "mechanism",
        "x": 450,
        "y": 100
    },
    {
        "id": "time",
        "label": "Time (Years)",
        "type": "definition",
        "x": 150,
        "y": 300
    },
    {
        "id": "rate",
        "label": "Rate of Return",
        "type": "definition",
        "x": 450,
        "y": 300
    },
    {
        "id": "rule72",
        "label": "Rule of 72",
        "type": "tool",
        "x": 300,
        "y": 380
    },
    {
        "id": "growth",
        "label": "Exponential Growth",
        "type": "mechanism",
        "x": 300,
        "y": 100
    },
    {
        "id": "debt",
        "label": "Debt Risk",
        "type": "risk",
        "x": 550,
        "y": 200
    }
],
    edges: [
    {
        "from": "compound",
        "to": "principal",
        "label": "starts with"
    },
    {
        "from": "compound",
        "to": "returns",
        "label": "generates"
    },
    {
        "from": "returns",
        "to": "growth",
        "label": "creates"
    },
    {
        "from": "time",
        "to": "compound",
        "label": "amplifies"
    },
    {
        "from": "rate",
        "to": "compound",
        "label": "drives"
    },
    {
        "from": "compound",
        "to": "rule72",
        "label": "estimated by"
    },
    {
        "from": "compound",
        "to": "debt",
        "label": "works against you"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "You invest $5,000 at 10% per year. Using the Rule of 72, approximately when does it double?",
        "options": [
            {
                "id": "a",
                "text": "5 years"
            },
            {
                "id": "b",
                "text": "7.2 years"
            },
            {
                "id": "c",
                "text": "10 years"
            },
            {
                "id": "d",
                "text": "14.4 years"
            }
        ],
        "correctId": "b",
        "explanation": "72 ÷ 10 = 7.2 years. The Rule of 72 is a quick way to estimate doubling time without a calculator."
    },
    {
        "id": "q2",
        "question": "Person A invests $5,000 at age 25 and never adds more. Person B invests $5,000 at age 35. At age 65 (10% annual return), how does Person A compare?",
        "options": [
            {
                "id": "a",
                "text": "Person A has roughly the same amount"
            },
            {
                "id": "b",
                "text": "Person A has roughly twice as much"
            },
            {
                "id": "c",
                "text": "Person A has roughly 2.6x as much"
            },
            {
                "id": "d",
                "text": "Person A has 10x as much"
            }
        ],
        "correctId": "c",
        "explanation": "Person A: $5,000 × (1.10)^40 ≈ $226,296. Person B: $5,000 × (1.10)^30 ≈ $87,247. About 2.6x more. Ten extra years of compounding is extraordinarily powerful."
    },
    {
        "id": "q3",
        "question": "Which best describes the difference between compound and simple interest?",
        "options": [
            {
                "id": "a",
                "text": "Simple interest grows faster in the short term"
            },
            {
                "id": "b",
                "text": "Compound interest earns returns on previously earned returns"
            },
            {
                "id": "c",
                "text": "They produce identical results over long periods"
            },
            {
                "id": "d",
                "text": "Simple interest is better for investors"
            }
        ],
        "correctId": "b",
        "explanation": "Compound interest earns returns on BOTH original principal AND accumulated gains. This creates exponential growth — the gap vs simple interest widens dramatically over time."
    },
    {
        "id": "q4",
        "question": "At 10% annual return, how much does $10,000 grow to in 30 years?",
        "options": [
            {
                "id": "a",
                "text": "$40,000"
            },
            {
                "id": "b",
                "text": "$100,000"
            },
            {
                "id": "c",
                "text": "$174,494"
            },
            {
                "id": "d",
                "text": "$300,000"
            }
        ],
        "correctId": "c",
        "explanation": "$10,000 × (1.10)^30 = $174,494. You invested $10,000 and earned over $164,000 — nearly 17x your original investment — without adding a single dollar."
    },
    {
        "id": "q5",
        "question": "Why is compound interest dangerous when it applies to debt?",
        "options": [
            {
                "id": "a",
                "text": "Banks can change your interest rate at any time"
            },
            {
                "id": "b",
                "text": "The unpaid balance grows exponentially, making debt much harder to repay over time"
            },
            {
                "id": "c",
                "text": "Debt interest is taxed at higher rates"
            },
            {
                "id": "d",
                "text": "Compound interest on debt is illegal"
            }
        ],
        "correctId": "b",
        "explanation": "Just like investments, debt compounds exponentially. A $5,000 credit card balance at 20% becomes $30,959 after 30 years unpaid. Pay off high-interest debt first."
    }
],
};

export default lesson;
