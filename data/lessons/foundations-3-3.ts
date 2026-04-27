import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-3-3',
  courseId: 'foundations-3',
  pathId: 'foundations',
  order: 3,
  title: "Types of Investment Accounts",
  duration: '5 min',
  description: "Taxable, tax-deferred, tax-free — the type of account you hold investments in can be worth as much as the investments themselves.",
  videoScript: `One of the most important structural decisions you'll make as an investor isn't which stocks to pick — it's which type of account to hold your investments in. The account wrapper around your investments can dramatically affect how much of your gains you actually keep after taxes.

There are three main categories of investment accounts. First, taxable brokerage accounts: these are the most flexible — you can put in any amount, withdraw at any time, and invest in almost anything. The tradeoff is that you pay taxes on dividends as you receive them and on capital gains when you sell. If you sell a stock after holding it less than a year, gains are taxed as ordinary income, potentially at rates up to 37%. Hold for over a year and you get the long-term capital gains rate of 0%, 15%, or 20% depending on your income.

Second, tax-deferred accounts like Traditional IRAs and 401(k)s: you contribute pre-tax dollars, your money grows without being taxed each year, and you pay taxes only when you withdraw in retirement. If you're in a high tax bracket now and expect to be in a lower one in retirement, this structure saves you real money. The contribution limits are $7,000 per year for IRAs in 2024 and $23,000 for 401(k)s.

Third, tax-free accounts like Roth IRAs and Roth 401(k)s: you contribute after-tax dollars, but all growth and qualified withdrawals are completely tax-free. A 25-year-old who puts $7,000 into a Roth IRA today and earns 8% annually will have roughly $218,000 at age 65 — and owes zero taxes on that growth. The Roth is particularly powerful for young investors who expect their income and tax bracket to rise over time.

The practical rule of thumb: if you're in a low tax bracket now, prioritize Roth accounts. If you're in a high bracket, prioritize traditional pre-tax accounts to reduce today's tax bill. And always max out any employer 401(k) match first — that's an instant 50–100% return on your money, which no investment can consistently beat.`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What are the three types of investment accounts by tax treatment?",
        "back": "1. Taxable (regular brokerage): after-tax, pay taxes on gains/dividends annually\n2. Tax-deferred (Traditional 401k/IRA): pre-tax, pay taxes on withdrawal\n3. Tax-free (Roth 401k/IRA): after-tax in, tax-free growth and withdrawal"
    },
    {
        "id": "fc2",
        "front": "What is the difference between Traditional and Roth accounts?",
        "back": "Traditional: pre-tax contributions (tax break now), pay taxes on withdrawal. Roth: after-tax contributions (no break now), tax-free withdrawal. Traditional = tax deferral. Roth = tax elimination."
    },
    {
        "id": "fc3",
        "front": "What is capital gains tax?",
        "back": "Tax on profit from selling investments. Short-term (under 1 year): taxed at ordinary income rates (up to 37%). Long-term (over 1 year): 0%, 15%, or 20% based on income. A key reason to hold investments 1+ year."
    },
    {
        "id": "fc4",
        "front": "What are the 2024 401k and IRA contribution limits?",
        "back": "401k: $23,000/year ($30,500 if 50+). IRA (Traditional or Roth): $7,000/year ($8,000 if 50+). These are per-person limits. Married couples can contribute to both their own accounts."
    },
    {
        "id": "fc5",
        "front": "What is the HSA \"triple tax advantage\"?",
        "back": "1. Contributions are pre-tax (reduce taxable income)\n2. Growth is tax-free\n3. Withdrawals for medical expenses are tax-free\nAlso: after 65, can withdraw for anything (taxed as ordinary income, like Traditional IRA)"
    },
    {
        "id": "fc6",
        "front": "What is \"asset location\"?",
        "back": "Placing different asset types in the most tax-efficient accounts: Put bonds, REITs (tax-inefficient) in tax-advantaged accounts. Put index funds (tax-efficient) in taxable accounts. Reduces your total tax bill."
    },
    {
        "id": "fc7",
        "front": "What is the Roth IRA income limit?",
        "back": "2024: Single filers phase out at $146k-$161k MAGI. Married filing jointly: $230k-$240k. Above limit, you cannot contribute directly. \"Backdoor Roth\" is a legal strategy for higher earners."
    },
    {
        "id": "fc8",
        "front": "What is a required minimum distribution (RMD)?",
        "back": "Required annual withdrawals from tax-deferred accounts (Traditional 401k, IRA) starting at age 73. Roth IRAs have NO RMDs during the owner's lifetime. RMDs force taxable withdrawals in retirement."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "accounts",
        "label": "Account Types",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "taxable",
        "label": "Taxable Brokerage",
        "type": "definition",
        "x": 100,
        "y": 100
    },
    {
        "id": "deferred",
        "label": "Tax-Deferred (Trad)",
        "type": "definition",
        "x": 300,
        "y": 80
    },
    {
        "id": "free",
        "label": "Tax-Free (Roth)",
        "type": "definition",
        "x": 500,
        "y": 100
    },
    {
        "id": "hsa",
        "label": "HSA Triple Tax",
        "type": "tool",
        "x": 300,
        "y": 380
    },
    {
        "id": "location",
        "label": "Asset Location",
        "type": "strategy",
        "x": 500,
        "y": 300
    },
    {
        "id": "cg",
        "label": "Capital Gains Tax",
        "type": "mechanism",
        "x": 100,
        "y": 300
    }
],
    edges: [
    {
        "from": "accounts",
        "to": "taxable"
    },
    {
        "from": "accounts",
        "to": "deferred"
    },
    {
        "from": "accounts",
        "to": "free"
    },
    {
        "from": "hsa",
        "to": "accounts",
        "label": "hybrid"
    },
    {
        "from": "location",
        "to": "accounts",
        "label": "optimizes"
    },
    {
        "from": "cg",
        "to": "taxable",
        "label": "applies to"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "You invest in a Roth IRA for 30 years and it grows from $50,000 to $400,000. When you withdraw in retirement, you pay:",
        "options": [
            {
                "id": "a",
                "text": "Tax on the full $400,000"
            },
            {
                "id": "b",
                "text": "Tax on only the $350,000 gain"
            },
            {
                "id": "c",
                "text": "0% — qualified Roth withdrawals are tax-free"
            },
            {
                "id": "d",
                "text": "15% capital gains tax"
            }
        ],
        "correctId": "c",
        "explanation": "Roth IRA qualified withdrawals are completely tax-free. You paid taxes on the $50,000 when you earned it, but all $350,000 of growth is yours with no tax."
    },
    {
        "id": "q2",
        "question": "You're in a 32% tax bracket now and expect to be in the 22% bracket in retirement. Which account makes more sense?",
        "options": [
            {
                "id": "a",
                "text": "Roth IRA (tax-free growth)"
            },
            {
                "id": "b",
                "text": "Traditional IRA (pre-tax, pay lower rate later)"
            },
            {
                "id": "c",
                "text": "Taxable brokerage"
            },
            {
                "id": "d",
                "text": "HSA"
            }
        ],
        "correctId": "b",
        "explanation": "Pay taxes when withdrawn at 22% (lower) instead of contributing after the 32% rate. Tax-deferred makes sense when your current rate exceeds your expected future rate."
    },
    {
        "id": "q3",
        "question": "What is the maximum you can contribute to a 401k in 2024 (under age 50)?",
        "options": [
            {
                "id": "a",
                "text": "$7,000"
            },
            {
                "id": "b",
                "text": "$15,500"
            },
            {
                "id": "c",
                "text": "$23,000"
            },
            {
                "id": "d",
                "text": "$69,000"
            }
        ],
        "correctId": "c",
        "explanation": "2024 employee 401k contribution limit: $23,000. The $69,000 figure is the total limit including employer contributions. IRA limit is $7,000."
    },
    {
        "id": "q4",
        "question": "Which asset is best placed in a tax-advantaged account (not taxable)?",
        "options": [
            {
                "id": "a",
                "text": "S&P 500 index fund"
            },
            {
                "id": "b",
                "text": "A bond fund paying high annual interest"
            },
            {
                "id": "c",
                "text": "A single stock held for 30 years"
            },
            {
                "id": "d",
                "text": "Municipal bonds"
            }
        ],
        "correctId": "b",
        "explanation": "Bonds generate interest income taxed at ordinary rates every year — tax-inefficient. Placing them in a 401k or IRA defers or eliminates that annual tax. Index funds have minimal taxable events."
    },
    {
        "id": "q5",
        "question": "The HSA is uniquely powerful because:",
        "options": [
            {
                "id": "a",
                "text": "No contribution limits"
            },
            {
                "id": "b",
                "text": "Money rolls over year to year"
            },
            {
                "id": "c",
                "text": "It has triple tax advantage and can function as retirement account after 65"
            },
            {
                "id": "d",
                "text": "It can be used for any expense tax-free"
            }
        ],
        "correctId": "c",
        "explanation": "HSA: pre-tax contributions, tax-free growth, tax-free medical withdrawals. After 65: withdraw for anything (only ordinary income tax, like Traditional IRA). It's a stealth retirement account."
    }
],
};

export default lesson;
