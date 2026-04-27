import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-3-2',
  courseId: 'foundations-3',
  pathId: 'foundations',
  order: 2,
  title: "Emergency Fund First — Then Invest",
  duration: '5 min',
  description: "Why every financial advisor starts with the same advice — and how to build the foundation that makes investing possible.",
  videoScript: `Answer:
Welcome to our lesson on **Emergency Fund First — Then Invest**, the most 
critical prerequisite for anyone looking to build a sustainable financial 
future. An **emergency fund** is a dedicated pool of highly liquid **cash or 
cash equivalents**, such as a savings account or a money market fund, set aside 
to cover unexpected life events [1, 2]. While **investing** is the process of 
purchasing assets like stocks or bonds with the expectation of generating a 
long-term profit, an emergency fund is strictly for protection [3, 4]. Think of 
it as your financial "shock absorber" that ensures you never have to interrupt 
your long-term wealth building due to a short-term crisis.

For an investor, this fund matters because **market fluctuations** are a 
mathematical certainty. Historically, large company stocks have lost money on 
average about **one out of every three years** [5]. Without a cash buffer, an 
unexpected job loss or medical bill during a market downturn could force you to 
**"panic sell"** your investments [6]. Selling during a retreat—like the **May 
2022 decline** where major assets plummeted—effectively turns a temporary dip 
into a **permanent loss of capital** [5, 7]. By keeping your "rainy day" savings
separate, you maintain the discipline to stay invested, allowing the **"eighth 
wonder of the world"**—compound interest—the time it needs to work [2, 8].

To see how this works, imagine you have monthly expenses of **$3,000**. A 
standard recommendation is to hold **three to six months** of expenses, meaning 
a fund of **$9,000 to $18,000** [2]. If you skip this step and invest that 
entire sum into a volatile asset like **Bitcoin**, you risk being caught in a 
liquidity trap. If an emergency occurs during a period like June 2022, when 
Bitcoin fell below $20,000, you would be forced to sell your position at a 
massive loss just to pay for a car repair or a home insurance deductible [9, 
10]. Conversely, if that money were in a liquid savings account, your 
**purchasing power** for that specific emergency remains stable regardless of 
what the stock market is doing [11, 12].

However, there are **key risks and pitfalls** to consider even with a "safe" 
fund. The primary threat is **inflation**, often called the "silent wealth 
killer" [11]. Because cash in a savings account typically earns a very low 
interest rate, its real value is eroded over time as the general price level for
goods and services rises [11, 12]. Furthermore, many investors fall for the trap
of **illiquidity** by thinking a high **net worth** on paper—such as equity in a
primary residence or a **non-traded REIT**—is the same as an emergency fund [13,
14]. In reality, these assets are difficult to sell quickly and cannot reliably 
provide cash on a moment's notice [13].

Another common mistake is relying on a **401(k) or traditional IRA** for 
emergencies. Withdrawing from these accounts before age **59½** typically 
triggers a **10% excise tax penalty** on top of ordinary income taxes [15, 16]. 
While the Internal Revenue Code does allow for **"hardship withdrawals"** for 
unreimbursed medical expenses or to prevent eviction, these should be a last 
resort because they permanently remove money from your tax-advantaged 
compounding engine [16, 17]. Even using a **Roth IRA** as an emergency fund has 
its limits; while you can withdraw your principal contributions tax-free at any 
time, you cannot "put back" that contribution room once the year has passed, 
potentially sacrificing decades of tax-free growth [18, 19].

Your **practical takeaway** today is to "figure out your finances" by 
prioritizing liquidity before seeking **capital appreciation** [2, 4]. Establish
your three-to-six-month cash buffer first to provide a vital **margin of 
safety** for your life [20]. Once this foundation is secure, you can then move 
into a disciplined **asset allocation** strategy, utilizing low-cost **index 
funds or ETFs** to capture global economic growth [21, 22]. By respecting this 
order of operations, you ensure that you aren't just an investor during the 
"bull markets," but someone who can withstand the inevitable cycles of the 
global economy [23, 24].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is an emergency fund?",
        "back": "3-6 months of essential living expenses in liquid savings (HYSA or money market). It's insurance against being forced to sell investments at a loss during a financial emergency. NOT an investment."
    },
    {
        "id": "fc2",
        "front": "What expenses count in the emergency fund calculation?",
        "back": "Essential expenses only: rent/mortgage, utilities, food, insurance, minimum debt payments. NOT: dining out, subscriptions, entertainment. Essential = what you must pay to survive and keep your home."
    },
    {
        "id": "fc3",
        "front": "Where should an emergency fund be kept?",
        "back": "High-yield savings account (HYSA) — liquid, accessible, FDIC insured up to $250k. NOT stocks, bonds, or investments. During an emergency, you need full value immediately, without market timing risk."
    },
    {
        "id": "fc4",
        "front": "When should you access your emergency fund?",
        "back": "Only for genuine emergencies: job loss, medical emergency, major unexpected home/car repair. NOT vacations, sales, or planned expenses. If you use it, replenish immediately."
    },
    {
        "id": "fc5",
        "front": "Why does an emergency fund make you a better investor?",
        "back": "Eliminates the need to sell investments during emergencies (often at market lows). Removes financial stress that causes panic selling. Research shows it leads to significantly better long-term investment decisions."
    },
    {
        "id": "fc6",
        "front": "What is a \"high-yield savings account\" (HYSA)?",
        "back": "Online savings account offering 10-50x higher interest rates than traditional banks. As of 2024: 4-5% APY vs 0.01-0.1% at big banks. FDIC insured. Examples: Ally, Marcus, Discover Bank."
    },
    {
        "id": "fc7",
        "front": "How is an emergency fund different from a rainy day fund?",
        "back": "Emergency fund: 3-6 months expenses for true emergencies (job loss, medical). Rainy day fund: smaller, for irregular but expected expenses (car maintenance, annual insurance, gifts). Both are separate from investing."
    },
    {
        "id": "fc8",
        "front": "What's the order: build emergency fund or invest for retirement?",
        "back": "Build emergency fund first. Exception: if employer matches 401k contributions, contribute enough to capture the full match first (instant 50-100% return) THEN build emergency fund. The match beats even an emergency fund."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "ef",
        "label": "Emergency Fund",
        "type": "strategy",
        "x": 300,
        "y": 200
    },
    {
        "id": "hysa",
        "label": "HYSA Location",
        "type": "tool",
        "x": 150,
        "y": 100
    },
    {
        "id": "months",
        "label": "3-6 Months Expenses",
        "type": "definition",
        "x": 450,
        "y": 100
    },
    {
        "id": "essential",
        "label": "Essential Expenses",
        "type": "definition",
        "x": 550,
        "y": 200
    },
    {
        "id": "protect",
        "label": "Protects Investments",
        "type": "mechanism",
        "x": 150,
        "y": 300
    },
    {
        "id": "invest",
        "label": "Then Invest",
        "type": "strategy",
        "x": 450,
        "y": 300
    },
    {
        "id": "psych",
        "label": "Psychological Safety",
        "type": "mechanism",
        "x": 300,
        "y": 380
    }
],
    edges: [
    {
        "from": "ef",
        "to": "hysa",
        "label": "kept in"
    },
    {
        "from": "ef",
        "to": "months"
    },
    {
        "from": "months",
        "to": "essential",
        "label": "of"
    },
    {
        "from": "ef",
        "to": "protect",
        "label": "enables"
    },
    {
        "from": "protect",
        "to": "invest"
    },
    {
        "from": "ef",
        "to": "psych",
        "label": "provides"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "Why should you build an emergency fund BEFORE investing?",
        "options": [
            {
                "id": "a",
                "text": "Emergency funds earn more than stocks"
            },
            {
                "id": "b",
                "text": "To avoid being forced to sell investments at a loss during a financial crisis"
            },
            {
                "id": "c",
                "text": "The government requires it"
            },
            {
                "id": "d",
                "text": "Emergency funds are tax-deductible"
            }
        ],
        "correctId": "b",
        "explanation": "Without an emergency fund, a job loss or medical crisis forces you to sell investments — possibly at a 30-50% loss during a market downturn. The emergency fund prevents this catastrophic scenario."
    },
    {
        "id": "q2",
        "question": "Where should your emergency fund be held?",
        "options": [
            {
                "id": "a",
                "text": "S&P 500 index fund for maximum growth"
            },
            {
                "id": "b",
                "text": "Under your mattress"
            },
            {
                "id": "c",
                "text": "High-yield savings account (HYSA)"
            },
            {
                "id": "d",
                "text": "Cryptocurrency for inflation protection"
            }
        ],
        "correctId": "c",
        "explanation": "HYSA: liquid (can access in 1-2 days), FDIC insured, earning 4-5% (2024). During an emergency, you need full value immediately — not subject to market timing."
    },
    {
        "id": "q3",
        "question": "You earn $5,000/month. Essential expenses are $3,200. How large should your emergency fund be?",
        "options": [
            {
                "id": "a",
                "text": "$5,000-$10,000"
            },
            {
                "id": "b",
                "text": "$9,600-$19,200"
            },
            {
                "id": "c",
                "text": "$15,000-$30,000"
            },
            {
                "id": "d",
                "text": "$3,200"
            }
        ],
        "correctId": "b",
        "explanation": "Emergency fund = 3-6 months of ESSENTIAL expenses. 3 × $3,200 = $9,600. 6 × $3,200 = $19,200. Use essential expenses, not total income."
    },
    {
        "id": "q4",
        "question": "One exception to \"build emergency fund before investing\" is:",
        "options": [
            {
                "id": "a",
                "text": "When stocks are at all-time highs"
            },
            {
                "id": "b",
                "text": "Contributing enough to your 401k to capture the full employer match"
            },
            {
                "id": "c",
                "text": "When interest rates are low"
            },
            {
                "id": "d",
                "text": "Never — always build emergency fund first"
            }
        ],
        "correctId": "b",
        "explanation": "The 401k employer match is an instant 50-100% return. This beats everything. Get the full match first, then build the emergency fund while putting minimum other investing on hold."
    },
    {
        "id": "q5",
        "question": "Which is NOT a legitimate reason to use your emergency fund?",
        "options": [
            {
                "id": "a",
                "text": "Lost your job and need 2 months of rent"
            },
            {
                "id": "b",
                "text": "Medical emergency not covered by insurance"
            },
            {
                "id": "c",
                "text": "60% off sale on electronics you've been wanting"
            },
            {
                "id": "d",
                "text": "Car broke down and needs $1,800 in repairs"
            }
        ],
        "correctId": "c",
        "explanation": "A sale is not an emergency — it's a want. Emergency funds are for unplanned, unavoidable financial shocks: job loss, medical emergencies, major repairs. Not for purchases, however discounted."
    }
],
};

export default lesson;
