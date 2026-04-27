import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-3-1',
  courseId: 'foundations-3',
  pathId: 'foundations',
  order: 1,
  title: "Setting Your Investment Goals",
  duration: '5 min',
  description: "Investing without goals is like driving without a destination. Learn to set SMART financial goals that shape your entire strategy.",
  videoScript: `Answer:
Welcome to our lesson on **Setting Your Investment Goals**, the essential first 
step in building a resilient financial future. Investment goals represent the 
specific financial objectives you aim to achieve, such as funding a retirement, 
purchasing a home, or paying for a child's education [1, 2]. These goals serve 
as the foundation for your **asset allocation**, which is the implementation of 
a strategy that balances risk versus reward by adjusting the percentage of 
stocks, bonds, and cash in your portfolio [1]. Without clearly defined goals, it
is impossible to determine your necessary time frame or your true **risk 
tolerance** [1, 3].

Understanding why goal setting matters is vital because it provides the 
discipline needed to withstand market volatility [4, 5]. When you have a 
specific target, you can leverage the "eighth wonder of the world"—**compound 
interest**—to turn modest, regular contributions into significant wealth over 
decades [6]. Research indicates that asset allocation, driven by your goals, is 
a primary factor in determining the long-term returns of your portfolio [7]. By 
defining what you want and when you need it, you move away from short-term 
speculation and toward a systematic process for achieving financial independence
[8, 9].

To see how this works in practice, let’s look at a concrete example. Imagine an 
investor whose goal is to build a retirement fund over a **40-year horizon**. By
investing **$500 per month** into a diversified stock market portfolio achieving
a 10% annual return, they would end up with an ending balance of over **$2.5 
million** [10]. However, if that same investor had a short-term goal, such as a 
house down payment in only three years, their strategy would shift dramatically 
toward low-risk assets to protect their principal [5]. This illustrates how the 
**time value of money** and your specific deadline dictate every individual 
security you choose to own [6, 11].

The "internal plumbing" of goal setting relies on the relationship between time 
and risk identified in **Modern Portfolio Theory** [12]. Generally, younger 
investors with long-term goals are advised to hold a higher percentage of stocks
for growth, while those nearing their objective should shift toward the 
stability of **bonds** [5, 13]. This transition helps narrow the range of 
possible outcomes for your wealth as you get closer to needing the cash [14]. 
Utilizing tax-advantaged accounts like a **401(k)** or a **Roth IRA** can 
further accelerate your progress by allowing your investments to compound 
without the immediate drag of income taxes [15, 16].

However, investors must remain vigilant about **key risks and pitfalls**, 
primarily the "silent killer" of **inflation** [17]. Inflation reduces the 
**purchasing power** of your money over time, meaning that a dollar saved today 
will buy fewer goods and services in the future [17]. Another major pitfall is 
the "**panic sell**," where investors without a clear goal-based plan abandon 
their strategy during a market decline, effectively turning a temporary dip into
a **permanent loss of capital** [4]. Failing to account for investment fees can 
also act as a cumulative drag, potentially costing you hundreds of thousands of 
dollars in lost interest over a long horizon [18].

Your **practical takeaway** today is to clearly document your investment goals 
with specific timelines and dollar amounts. Once these are set, prioritize a 
diversified "core" of low-cost **index funds** or ETFs that match your time 
horizon and risk tolerance [19, 20]. Always remember the classic investing 
proverb: "**Don't put all your eggs in one basket**" [21]. By maintaining a 
disciplined asset allocation and a proper **margin of safety**, you ensure that 
your financial scoreboard continues to move toward long-term security [21, 22].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is a SMART financial goal?",
        "back": "Specific (defined target), Measurable (exact number), Achievable (realistic given income), Relevant (matters to you), Time-bound (deadline). Vague goals produce vague results."
    },
    {
        "id": "fc2",
        "front": "What investments are appropriate for short-term goals (under 3 years)?",
        "back": "High-yield savings accounts, money market funds, short-term Treasury bills, CDs. NOT stocks — too much volatility risk for short timelines. Capital preservation over growth."
    },
    {
        "id": "fc3",
        "front": "What is the financial priority order?",
        "back": "1. Emergency fund\n2. High-interest debt\n3. 401k to match\n4. Roth IRA/HSA\n5. Max 401k\n6. Taxable account"
    },
    {
        "id": "fc4",
        "front": "What is a \"bucket strategy\" for goal investing?",
        "back": "Separating savings into distinct buckets, each with its own goal, time horizon, and asset allocation. Emergency fund bucket, short-term bucket, medium-term bucket, long-term/retirement bucket."
    },
    {
        "id": "fc5",
        "front": "How do you calculate the monthly savings needed for a goal?",
        "back": "Use FV formula backwards. With target amount, years, and expected return, you can calculate required monthly contribution. Online calculators or financial calculator: PV=0, FV=target, N=months, I=monthly rate, solve for PMT."
    },
    {
        "id": "fc6",
        "front": "What time horizon requires conservative investments vs aggressive?",
        "back": "Under 3 years: conservative (savings, short bonds). 3-7 years: balanced. 10+ years: aggressive (mostly stocks). Rule: the shorter the timeline, the less volatility you can afford."
    },
    {
        "id": "fc7",
        "front": "Why shouldn't you mix investment goals?",
        "back": "Different goals need different risk levels and time horizons. Mixing them means either too much risk for short goals or too little for long goals. Separate accounts help maintain discipline."
    },
    {
        "id": "fc8",
        "front": "What is the 4% retirement rule for goal-setting?",
        "back": "To determine retirement target: multiply desired annual spending by 25. Want $80k/year? Need $2M. At 4% annual withdrawal from the portfolio, money lasts 30+ years historically."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "goals",
        "label": "Investment Goals",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "short",
        "label": "Short-Term (<3yr)",
        "type": "definition",
        "x": 100,
        "y": 100
    },
    {
        "id": "med",
        "label": "Medium-Term (3-10yr)",
        "type": "definition",
        "x": 300,
        "y": 80
    },
    {
        "id": "long",
        "label": "Long-Term (10yr+)",
        "type": "definition",
        "x": 500,
        "y": 100
    },
    {
        "id": "smart",
        "label": "SMART Framework",
        "type": "tool",
        "x": 300,
        "y": 340
    },
    {
        "id": "buckets",
        "label": "Bucket Strategy",
        "type": "strategy",
        "x": 150,
        "y": 320
    },
    {
        "id": "priority",
        "label": "Priority Order",
        "type": "strategy",
        "x": 450,
        "y": 300
    }
],
    edges: [
    {
        "from": "goals",
        "to": "short"
    },
    {
        "from": "goals",
        "to": "med"
    },
    {
        "from": "goals",
        "to": "long"
    },
    {
        "from": "smart",
        "to": "goals",
        "label": "defines"
    },
    {
        "from": "buckets",
        "to": "goals",
        "label": "organizes"
    },
    {
        "from": "priority",
        "to": "goals",
        "label": "sequences"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "For a vacation you're taking in 18 months, where should you keep the money?",
        "options": [
            {
                "id": "a",
                "text": "S&P 500 index fund"
            },
            {
                "id": "b",
                "text": "High-yield savings account or short-term CD"
            },
            {
                "id": "c",
                "text": "Emerging market ETF"
            },
            {
                "id": "d",
                "text": "Cryptocurrency"
            }
        ],
        "correctId": "b",
        "explanation": "Short-term goals (under 3 years) need capital preservation, not growth. A market drop could wipe out your vacation fund. Use HYSA, money market, or short-term CDs."
    },
    {
        "id": "q2",
        "question": "A SMART retirement goal would be:",
        "options": [
            {
                "id": "a",
                "text": "I want to retire someday with enough money"
            },
            {
                "id": "b",
                "text": "Invest $1,340/month to reach $2.5M by age 65 for $100k/year spending"
            },
            {
                "id": "c",
                "text": "Save more money each year"
            },
            {
                "id": "d",
                "text": "Retire when the market is good"
            }
        ],
        "correctId": "b",
        "explanation": "SMART = Specific ($2.5M target), Measurable (monthly amount), Achievable (calculated), Relevant (retirement spending defined), Time-bound (age 65)."
    },
    {
        "id": "q3",
        "question": "What should you prioritize before maxing your 401k?",
        "options": [
            {
                "id": "a",
                "text": "Getting 401k employer match first"
            },
            {
                "id": "b",
                "text": "Buying your first stock"
            },
            {
                "id": "c",
                "text": "Maxing an HSA"
            },
            {
                "id": "d",
                "text": "International travel fund"
            }
        ],
        "correctId": "a",
        "explanation": "The employer match is literally free money — 50-100% instant return. Always contribute at least enough to capture the full match before any other investment."
    },
    {
        "id": "q4",
        "question": "You have a 7-year goal (home down payment). What allocation makes sense?",
        "options": [
            {
                "id": "a",
                "text": "100% stocks for maximum growth"
            },
            {
                "id": "b",
                "text": "100% bonds for safety"
            },
            {
                "id": "c",
                "text": "Mix of stocks and bonds, shifting conservative as you approach the goal"
            },
            {
                "id": "d",
                "text": "Only cash"
            }
        ],
        "correctId": "c",
        "explanation": "7 years is medium-term. A mixed approach (maybe 50-60% stocks, 40-50% bonds) captures some growth while managing volatility. Shift more conservative in the final 2-3 years."
    },
    {
        "id": "q5",
        "question": "Working backwards from a $1M goal in 20 years at 8% return, approximately how much must you invest monthly?",
        "options": [
            {
                "id": "a",
                "text": "~$1,700"
            },
            {
                "id": "b",
                "text": "~$500"
            },
            {
                "id": "c",
                "text": "~$3,000"
            },
            {
                "id": "d",
                "text": "~$100"
            }
        ],
        "correctId": "a",
        "explanation": "FV = $1M, r = 0.08/12 monthly, n = 240 months, PV = 0. PMT ≈ $1,700/month. This is why starting early and having a specific number matters — you can plan exactly."
    }
],
};

export default lesson;
