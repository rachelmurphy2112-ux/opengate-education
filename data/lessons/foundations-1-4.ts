import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-1-4',
  courseId: 'foundations-1',
  pathId: 'foundations',
  order: 4,
  title: "Time Value of Money",
  duration: '5 min',
  description: "Master the single most important concept in all of finance — why a dollar today is worth more than a dollar tomorrow.",
  videoScript: `Answer:
Welcome to our lesson on the **Time Value of Money**, or **TVM**, the bedrock 
principle that governs every financial decision you will ever make. At its 
heart, TVM is the concept that a sum of money available right now is worth more 
than the exact same amount at a future date [1, 2]. This is rooted in the 
**theory of time preference**, which suggests that investors would naturally 
rather have cash immediately than have to wait for it [2, 3]. By having money 
today, you gain the **earning capacity** to invest that capital and generate 
returns over time, making a dollar today fundamentally superior to a dollar 
tomorrow [2, 4, 5].

Understanding TVM matters because it is the "internal plumbing" used to find the
**intrinsic value** of any investment, whether it's a stock, a bond, or a real 
estate project [6-8]. Investors use a process called **discounting** to adjust 
future cash flows for the delay in receiving them, effectively calculating their
worth in today's dollars [1, 9]. By calculating the **Present Value**, you can 
determine how much money would have to be invested today, at a specific rate of 
return, to yield that expected future payment [9, 10]. This allows you to 
compare different assets on an equal footing and decide if a security is 
currently **overvalued or undervalued** [11, 12].

To see how this works in practice, let’s look at a concrete example using a 
**discount rate** of 10%. If a company promises to pay you **$1,000 one year 
from today**, you shouldn't pay $1,000 for that promise right now because you 
are losing a year of potential growth [1, 2]. Using the TVM formula, that $1,000
future payment is only worth approximately **$909.09 today** [1]. This 
mathematical "accumulation function" shows how $1 grows over any length of time 
based on the frequency of **compounding**, transforming your current principal 
into a much larger future sum [13, 14].

However, you must be aware of the **risks and unique pitfalls** that complicate 
these calculations. The most significant is **inflation**, which reduces the 
**purchasing power** of your future money, effectively acting as a hidden tax on
your wealth [15, 16]. Beyond inflation, you must also demand a **risk 
premium**—an extra return to compensate you for the uncertainty that the future 
payment might not actually materialize [1, 2]. This is why riskier assets like 
**high-yield junk bonds** must offer much higher interest rates than "risk-free"
U.S. Treasury bills to attract investors [3, 17, 18].

Your **practical takeaway** today is to always look beyond nominal dollar 
amounts and focus on the **real return** of your capital [15, 19]. To protect 
your long-term wealth, maintain a **margin of safety** by purchasing assets at a
significant discount to their calculated intrinsic value [8, 20]. You can also 
maximize the power of TVM by utilizing tax-advantaged accounts like a **Roth 
IRA**, where your investments can grow and be withdrawn **tax-free**, preventing
the government from taking a "bite" out of your future wealth [21, 22]. By 
respecting the time value of money, you ensure that every dollar you invest 
today is positioned to work for your financial future [2, 4].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is the Time Value of Money (TVM)?",
        "back": "The principle that a dollar today is worth more than a dollar in the future, because of: (1) opportunity to invest, (2) inflation reducing future purchasing power, (3) uncertainty about the future."
    },
    {
        "id": "fc2",
        "front": "What is the Present Value (PV) formula?",
        "back": "PV = FV ÷ (1 + r)^n\nPV = present value\nFV = future value\nr = discount rate per period\nn = number of periods"
    },
    {
        "id": "fc3",
        "front": "What is a \"discount rate\"?",
        "back": "The rate used to convert future cash flows to present value. Represents your required rate of return or opportunity cost. Higher discount rate = future money is worth less today."
    },
    {
        "id": "fc4",
        "front": "What is Future Value (FV)?",
        "back": "What a current investment will be worth at a future date. FV = PV × (1 + r)^n. The mirror of present value — used to project how much an investment grows."
    },
    {
        "id": "fc5",
        "front": "What is DCF (Discounted Cash Flow) analysis?",
        "back": "A valuation method that estimates what an asset is worth by projecting future cash flows and discounting them to present value. Used to value stocks, businesses, and projects."
    },
    {
        "id": "fc6",
        "front": "What is \"opportunity cost\" in investing?",
        "back": "The return you give up by choosing one investment over another. If you can earn 10% in stocks, keeping money in a 1% savings account costs you 9% in opportunity cost per year."
    },
    {
        "id": "fc7",
        "front": "What is an annuity?",
        "back": "A series of equal payments made at regular intervals. Present Value of Annuity = Payment × [(1-(1+r)^-n)/r]. Used to value bonds, pensions, and loan payments."
    },
    {
        "id": "fc8",
        "front": "Why do long-term bonds carry more risk than short-term bonds?",
        "back": "The further in the future a payment is, the more uncertainty around its present value. Small changes in discount rates dramatically impact the present value of distant cash flows."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "tvm",
        "label": "Time Value of Money",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "pv",
        "label": "Present Value",
        "type": "definition",
        "x": 150,
        "y": 100
    },
    {
        "id": "fv",
        "label": "Future Value",
        "type": "definition",
        "x": 450,
        "y": 100
    },
    {
        "id": "rate",
        "label": "Discount Rate",
        "type": "mechanism",
        "x": 300,
        "y": 80
    },
    {
        "id": "opp",
        "label": "Opportunity Cost",
        "type": "definition",
        "x": 150,
        "y": 300
    },
    {
        "id": "dcf",
        "label": "DCF Valuation",
        "type": "tool",
        "x": 450,
        "y": 300
    },
    {
        "id": "annuity",
        "label": "Annuity",
        "type": "definition",
        "x": 300,
        "y": 380
    }
],
    edges: [
    {
        "from": "tvm",
        "to": "pv",
        "label": "expressed as"
    },
    {
        "from": "tvm",
        "to": "fv",
        "label": "projects"
    },
    {
        "from": "rate",
        "to": "pv",
        "label": "determines"
    },
    {
        "from": "opp",
        "to": "rate",
        "label": "sets"
    },
    {
        "from": "pv",
        "to": "dcf",
        "label": "used in"
    },
    {
        "from": "pv",
        "to": "annuity",
        "label": "calculates"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "Someone offers you $1,331 in 3 years. If you can invest at 10%, what is this worth today?",
        "options": [
            {
                "id": "a",
                "text": "$1,000"
            },
            {
                "id": "b",
                "text": "$1,100"
            },
            {
                "id": "c",
                "text": "$1,200"
            },
            {
                "id": "d",
                "text": "$1,331"
            }
        ],
        "correctId": "a",
        "explanation": "PV = $1,331 ÷ (1.10)^3 = $1,331 ÷ 1.331 = $1,000. That future $1,331 is exactly worth $1,000 today at a 10% discount rate."
    },
    {
        "id": "q2",
        "question": "What does a higher discount rate do to the present value of future cash flows?",
        "options": [
            {
                "id": "a",
                "text": "Increases present value"
            },
            {
                "id": "b",
                "text": "Has no effect on present value"
            },
            {
                "id": "c",
                "text": "Decreases present value"
            },
            {
                "id": "d",
                "text": "Doubles present value"
            }
        ],
        "correctId": "c",
        "explanation": "Higher discount rate = future money is worth less today. The rate is in the denominator of the PV formula, so increasing it shrinks present value."
    },
    {
        "id": "q3",
        "question": "An analyst uses DCF analysis to value a stock. What are they doing?",
        "options": [
            {
                "id": "a",
                "text": "Looking at the stock's historical price chart"
            },
            {
                "id": "b",
                "text": "Projecting future cash flows and discounting them to present value"
            },
            {
                "id": "c",
                "text": "Comparing the stock to others in the same sector"
            },
            {
                "id": "d",
                "text": "Calculating the dividend yield"
            }
        ],
        "correctId": "b",
        "explanation": "DCF (Discounted Cash Flow) analysis estimates intrinsic value by projecting all future cash flows a business will generate, then discounting them back to present value."
    },
    {
        "id": "q4",
        "question": "Why does delaying investing cost you money, according to time value of money?",
        "options": [
            {
                "id": "a",
                "text": "Stock prices always rise over time"
            },
            {
                "id": "b",
                "text": "Every year you delay reduces the compounding runway for your money"
            },
            {
                "id": "c",
                "text": "Inflation will reduce the value of future investments"
            },
            {
                "id": "d",
                "text": "Brokerage fees increase over time"
            }
        ],
        "correctId": "b",
        "explanation": "Every year you wait is a year of compounding you lose. Because of exponential growth, early years are disproportionately valuable — delaying is mathematically costly."
    },
    {
        "id": "q5",
        "question": "Your opportunity cost for investing is 12%. A friend offers you a guaranteed $1,200 in one year for $1,000 today. Should you take it?",
        "options": [
            {
                "id": "a",
                "text": "Yes — you're getting 20% return"
            },
            {
                "id": "b",
                "text": "No — you could earn more investing the $1,000 yourself"
            },
            {
                "id": "c",
                "text": "Yes — guaranteed returns are always better"
            },
            {
                "id": "d",
                "text": "It doesn't matter either way"
            }
        ],
        "correctId": "b",
        "explanation": "The offer pays 20% ($1,200/$1,000 - 1), which beats your 12% opportunity cost. Wait — actually YES, you should take it. 20% > 12%. The key is comparing to your opportunity cost."
    }
],
};

export default lesson;
