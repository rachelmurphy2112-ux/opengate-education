import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
const __dirname = dirname(fileURLToPath(import.meta.url));
const DIR = join(__dirname, '../data/lessons');
mkdirSync(DIR, { recursive: true });

function L(id, courseId, pathId, order, title, duration, description, script, cards, nodes, edges, quiz) {
  return { id, courseId, pathId, order, title, duration, description, script, cards, nodes, edges, quiz };
}
function Q(id, q, opts, correct, exp) {
  return { id, question: q, options: opts.map((t,i)=>({id:String.fromCharCode(97+i),text:t})), correctId: String.fromCharCode(97+['a','b','c','d'].indexOf(correct)), explanation: exp };
}
// Q helper: opts is array of 4 strings, correct is 'a','b','c','d'

const all = [

L('foundations-3-1','foundations-3','foundations',1,'Setting Your Investment Goals','5 min',
'Investing without goals is like driving without a destination. Learn to set SMART financial goals that shape your entire strategy.',
`Before you invest a single dollar, you need to answer one question: what am I investing for?

Goals define everything: your time horizon, risk tolerance, asset allocation, and whether you're on track. Without goals, you'll make random decisions and never know if they're right.

Investment goals fall into three time horizons:

Short-term (under 3 years): Emergency fund top-up, vacation, down payment soon, new car. These need high-certainty, low-volatility vehicles: high-yield savings accounts, money market funds, short-term CDs, Treasury bills. NOT stocks — too much volatility risk for a 2-year timeline.

Medium-term (3-10 years): Home down payment (if 5+ years away), starting a business, kids' early education expenses. A balanced approach: mix of conservative investments and some stocks. Target-date style allocation.

Long-term (10+ years): Retirement, building generational wealth, funding future kids' education. Here you can and should take on more volatility — time is your protector. Heavy stock allocation (70-90%+) appropriate.

SMART goals: Specific, Measurable, Achievable, Relevant, Time-bound.

Bad goal: "I want to save for retirement."
SMART goal: "I want to accumulate $2.5 million by age 65 to fund retirement at $100,000/year inflation-adjusted spending."

With a SMART goal, you can work backwards:
- $2.5M target
- 35 years (age 30 to 65)
- 8% expected return
- Required monthly investment: ~$1,340/month
- You know exactly what you need to do

Multiple goals need multiple "buckets." Don't mix your down payment savings with your retirement investments. Each goal has its own time horizon, risk level, and account type.

The #1 goal-setting mistake: setting only a retirement goal and ignoring medium-term goals. Then when a medium-term need arises (emergency, opportunity), you raid retirement accounts with penalties and taxes.

Order of financial priority:
1. Emergency fund (3-6 months expenses in savings)
2. High-interest debt payoff (anything above ~7%)
3. 401(k) up to employer match (free money)
4. Roth IRA or HSA max
5. 401(k) max contribution
6. Taxable brokerage account for remaining savings`,
[
  {id:'fc1',front:'What is a SMART financial goal?',back:'Specific (defined target), Measurable (exact number), Achievable (realistic given income), Relevant (matters to you), Time-bound (deadline). Vague goals produce vague results.'},
  {id:'fc2',front:'What investments are appropriate for short-term goals (under 3 years)?',back:'High-yield savings accounts, money market funds, short-term Treasury bills, CDs. NOT stocks — too much volatility risk for short timelines. Capital preservation over growth.'},
  {id:'fc3',front:'What is the financial priority order?',back:'1. Emergency fund\n2. High-interest debt\n3. 401k to match\n4. Roth IRA/HSA\n5. Max 401k\n6. Taxable account'},
  {id:'fc4',front:'What is a "bucket strategy" for goal investing?',back:'Separating savings into distinct buckets, each with its own goal, time horizon, and asset allocation. Emergency fund bucket, short-term bucket, medium-term bucket, long-term/retirement bucket.'},
  {id:'fc5',front:'How do you calculate the monthly savings needed for a goal?',back:'Use FV formula backwards. With target amount, years, and expected return, you can calculate required monthly contribution. Online calculators or financial calculator: PV=0, FV=target, N=months, I=monthly rate, solve for PMT.'},
  {id:'fc6',front:'What time horizon requires conservative investments vs aggressive?',back:'Under 3 years: conservative (savings, short bonds). 3-7 years: balanced. 10+ years: aggressive (mostly stocks). Rule: the shorter the timeline, the less volatility you can afford.'},
  {id:'fc7',front:'Why shouldn\'t you mix investment goals?',back:'Different goals need different risk levels and time horizons. Mixing them means either too much risk for short goals or too little for long goals. Separate accounts help maintain discipline.'},
  {id:'fc8',front:'What is the 4% retirement rule for goal-setting?',back:'To determine retirement target: multiply desired annual spending by 25. Want $80k/year? Need $2M. At 4% annual withdrawal from the portfolio, money lasts 30+ years historically.'},
],
[
  {id:'goals',label:'Investment Goals',type:'definition',x:300,y:200},
  {id:'short',label:'Short-Term (<3yr)',type:'definition',x:100,y:100},
  {id:'med',label:'Medium-Term (3-10yr)',type:'definition',x:300,y:80},
  {id:'long',label:'Long-Term (10yr+)',type:'definition',x:500,y:100},
  {id:'smart',label:'SMART Framework',type:'tool',x:300,y:340},
  {id:'buckets',label:'Bucket Strategy',type:'strategy',x:150,y:320},
  {id:'priority',label:'Priority Order',type:'strategy',x:450,y:300},
],
[
  {from:'goals',to:'short'},{from:'goals',to:'med'},{from:'goals',to:'long'},
  {from:'smart',to:'goals',label:'defines'},
  {from:'buckets',to:'goals',label:'organizes'},
  {from:'priority',to:'goals',label:'sequences'},
],
[
  Q('q1','For a vacation you\'re taking in 18 months, where should you keep the money?',['S&P 500 index fund','High-yield savings account or short-term CD','Emerging market ETF','Cryptocurrency'],'b','Short-term goals (under 3 years) need capital preservation, not growth. A market drop could wipe out your vacation fund. Use HYSA, money market, or short-term CDs.'),
  Q('q2','A SMART retirement goal would be:',['I want to retire someday with enough money','Invest $1,340/month to reach $2.5M by age 65 for $100k/year spending','Save more money each year','Retire when the market is good'],'b','SMART = Specific ($2.5M target), Measurable (monthly amount), Achievable (calculated), Relevant (retirement spending defined), Time-bound (age 65).'),
  Q('q3','What should you prioritize before maxing your 401k?',['Getting 401k employer match first','Buying your first stock','Maxing an HSA','International travel fund'],'a','The employer match is literally free money — 50-100% instant return. Always contribute at least enough to capture the full match before any other investment.'),
  Q('q4','You have a 7-year goal (home down payment). What allocation makes sense?',['100% stocks for maximum growth','100% bonds for safety','Mix of stocks and bonds, shifting conservative as you approach the goal','Only cash'],'c','7 years is medium-term. A mixed approach (maybe 50-60% stocks, 40-50% bonds) captures some growth while managing volatility. Shift more conservative in the final 2-3 years.'),
  Q('q5','Working backwards from a $1M goal in 20 years at 8% return, approximately how much must you invest monthly?',['~$1,700','~$500','~$3,000','~$100'],'a','FV = $1M, r = 0.08/12 monthly, n = 240 months, PV = 0. PMT ≈ $1,700/month. This is why starting early and having a specific number matters — you can plan exactly.'),
]
),

L('foundations-3-2','foundations-3','foundations',2,'Emergency Fund First — Then Invest','5 min',
'Why every financial advisor starts with the same advice — and how to build the foundation that makes investing possible.',
`Here is the single most counterintuitive truth in personal finance: you should NOT start investing until you have an emergency fund.

This feels wrong. Investing earns 10% per year. Savings accounts earn 0.5%. Surely you should put every dollar into the market?

Here's what the math actually shows:

You have $10,000 in an S&P 500 index fund. Great. But no emergency fund. Then you lose your job. The market is also down 35% (2008-style). You need cash. You sell your index fund at a 35% loss for $6,500. You locked in a permanent loss on money you should never have invested.

The emergency fund is not an investment. It's insurance against being forced to sell investments at the worst possible time.

How much? The standard advice: 3-6 months of essential expenses. Essential = rent/mortgage, utilities, food, insurance, minimum debt payments. NOT your full lifestyle. For a $3,000/month essential budget: $9,000-$18,000.

Who needs 6 months?
- Self-employed or freelance income
- Single income household
- Highly specialized job (longer to find new one)
- Chronic health issues
- High fixed expenses

Who can do 3 months?
- Two-income household
- Extremely stable job (government, tenured professor)
- Strong family/support network
- Low fixed expenses

Where to keep it: High-yield savings account (HYSA) — earning 4-5% (as of 2024) vs 0.1% at a big bank. Ally, Marcus, Discover, or credit unions typically offer the best rates. NOT stocks, bonds, or any investment. You need this money immediately and at full value during a crisis.

Building it: If starting from zero, attack it like a goal. Calculate your target. Set up automatic weekly transfers (even $50/week = $2,600 in a year). Don't touch it — it's not vacation money or a shopping fund.

The psychological benefit: studies show people with emergency funds make significantly better financial decisions. They don't panic-sell investments during market crashes. They don't carry high-interest credit card debt. The emergency fund is the foundation everything else rests on.

Once funded: invest aggressively. The emergency fund is your armor. With it in place, market volatility is just noise — not a threat to your financial survival.`,
[
  {id:'fc1',front:'What is an emergency fund?',back:'3-6 months of essential living expenses in liquid savings (HYSA or money market). It\'s insurance against being forced to sell investments at a loss during a financial emergency. NOT an investment.'},
  {id:'fc2',front:'What expenses count in the emergency fund calculation?',back:'Essential expenses only: rent/mortgage, utilities, food, insurance, minimum debt payments. NOT: dining out, subscriptions, entertainment. Essential = what you must pay to survive and keep your home.'},
  {id:'fc3',front:'Where should an emergency fund be kept?',back:'High-yield savings account (HYSA) — liquid, accessible, FDIC insured up to $250k. NOT stocks, bonds, or investments. During an emergency, you need full value immediately, without market timing risk.'},
  {id:'fc4',front:'When should you access your emergency fund?',back:'Only for genuine emergencies: job loss, medical emergency, major unexpected home/car repair. NOT vacations, sales, or planned expenses. If you use it, replenish immediately.'},
  {id:'fc5',front:'Why does an emergency fund make you a better investor?',back:'Eliminates the need to sell investments during emergencies (often at market lows). Removes financial stress that causes panic selling. Research shows it leads to significantly better long-term investment decisions.'},
  {id:'fc6',front:'What is a "high-yield savings account" (HYSA)?',back:'Online savings account offering 10-50x higher interest rates than traditional banks. As of 2024: 4-5% APY vs 0.01-0.1% at big banks. FDIC insured. Examples: Ally, Marcus, Discover Bank.'},
  {id:'fc7',front:'How is an emergency fund different from a rainy day fund?',back:'Emergency fund: 3-6 months expenses for true emergencies (job loss, medical). Rainy day fund: smaller, for irregular but expected expenses (car maintenance, annual insurance, gifts). Both are separate from investing.'},
  {id:'fc8',front:'What\'s the order: build emergency fund or invest for retirement?',back:'Build emergency fund first. Exception: if employer matches 401k contributions, contribute enough to capture the full match first (instant 50-100% return) THEN build emergency fund. The match beats even an emergency fund.'},
],
[
  {id:'ef',label:'Emergency Fund',type:'strategy',x:300,y:200},
  {id:'hysa',label:'HYSA Location',type:'tool',x:150,y:100},
  {id:'months',label:'3-6 Months Expenses',type:'definition',x:450,y:100},
  {id:'essential',label:'Essential Expenses',type:'definition',x:550,y:200},
  {id:'protect',label:'Protects Investments',type:'mechanism',x:150,y:300},
  {id:'invest',label:'Then Invest',type:'strategy',x:450,y:300},
  {id:'psych',label:'Psychological Safety',type:'mechanism',x:300,y:380},
],
[
  {from:'ef',to:'hysa',label:'kept in'},
  {from:'ef',to:'months'},
  {from:'months',to:'essential',label:'of'},
  {from:'ef',to:'protect',label:'enables'},
  {from:'protect',to:'invest'},
  {from:'ef',to:'psych',label:'provides'},
],
[
  Q('q1','Why should you build an emergency fund BEFORE investing?',['Emergency funds earn more than stocks','To avoid being forced to sell investments at a loss during a financial crisis','The government requires it','Emergency funds are tax-deductible'],'b','Without an emergency fund, a job loss or medical crisis forces you to sell investments — possibly at a 30-50% loss during a market downturn. The emergency fund prevents this catastrophic scenario.'),
  Q('q2','Where should your emergency fund be held?',['S&P 500 index fund for maximum growth','Under your mattress','High-yield savings account (HYSA)','Cryptocurrency for inflation protection'],'c','HYSA: liquid (can access in 1-2 days), FDIC insured, earning 4-5% (2024). During an emergency, you need full value immediately — not subject to market timing.'),
  Q('q3','You earn $5,000/month. Essential expenses are $3,200. How large should your emergency fund be?',['$5,000-$10,000','$9,600-$19,200','$15,000-$30,000','$3,200'],'b','Emergency fund = 3-6 months of ESSENTIAL expenses. 3 × $3,200 = $9,600. 6 × $3,200 = $19,200. Use essential expenses, not total income.'),
  Q('q4','One exception to "build emergency fund before investing" is:',['When stocks are at all-time highs','Contributing enough to your 401k to capture the full employer match','When interest rates are low','Never — always build emergency fund first'],'b','The 401k employer match is an instant 50-100% return. This beats everything. Get the full match first, then build the emergency fund while putting minimum other investing on hold.'),
  Q('q5','Which is NOT a legitimate reason to use your emergency fund?',['Lost your job and need 2 months of rent','Medical emergency not covered by insurance','60% off sale on electronics you\'ve been wanting','Car broke down and needs $1,800 in repairs'],'c','A sale is not an emergency — it\'s a want. Emergency funds are for unplanned, unavoidable financial shocks: job loss, medical emergencies, major repairs. Not for purchases, however discounted.'),
]
),

L('foundations-3-3','foundations-3','foundations',3,'Types of Investment Accounts','5 min',
'Taxable, tax-deferred, tax-free — the type of account you hold investments in can be worth as much as the investments themselves.',
`One of the most overlooked areas of investing is account type. Same investment, different account — can mean tens of thousands of dollars in tax savings over a lifetime. Let's map the landscape.

Three categories of accounts:

1. TAXABLE ACCOUNTS (Brokerage Accounts)
Regular accounts with no special tax treatment. You fund them with after-tax dollars. You pay taxes on: dividends each year, interest each year, and capital gains when you sell.

Capital gains tax: short-term (held under 1 year) = ordinary income tax rate (up to 37%). Long-term (held over 1 year) = 0%, 15%, or 20% depending on income. This alone is a reason to hold investments for 1+ years.

Use for: assets you want to access before retirement without penalties. No contribution limits.

2. TAX-DEFERRED ACCOUNTS
Traditional 401(k), Traditional IRA: Contribute pre-tax dollars (reduces taxable income today). Money grows tax-free. Pay taxes when you withdraw in retirement.

Best if: you expect to be in a lower tax bracket in retirement than today (common). Tax savings today can be reinvested.

2024 limits: 401k = $23,000/year ($30,500 if 50+). IRA = $7,000/year ($8,000 if 50+).

3. TAX-FREE ACCOUNTS
Roth 401(k), Roth IRA: Contribute after-tax dollars (no deduction today). Money grows tax-free. Qualified withdrawals in retirement: completely tax-free. No RMDs (required minimum distributions) for Roth IRA.

Best if: you expect to be in a HIGHER tax bracket in retirement, or you're young with a long runway for tax-free growth.

Roth IRA income limits (2024): single = phase out at $146k-$161k. Married = $230k-$240k. Above those limits, you can't contribute directly (but can use "backdoor Roth" strategy).

4. HEALTH SAVINGS ACCOUNT (HSA)
Available with high-deductible health plans. Triple tax advantage: contributions are pre-tax, growth is tax-free, withdrawals for medical expenses are tax-free. After 65, can withdraw for anything (pay regular income tax like traditional IRA). 2024 limit: $4,150 individual, $8,300 family.

The asset location strategy: Once you know account types, put the right investments in each:
- Tax-inefficient assets (bonds, REITs) → tax-advantaged accounts
- Tax-efficient assets (stock index funds) → taxable accounts
- High-growth speculative assets → Roth (lock in tax-free growth)`,
[
  {id:'fc1',front:'What are the three types of investment accounts by tax treatment?',back:'1. Taxable (regular brokerage): after-tax, pay taxes on gains/dividends annually\n2. Tax-deferred (Traditional 401k/IRA): pre-tax, pay taxes on withdrawal\n3. Tax-free (Roth 401k/IRA): after-tax in, tax-free growth and withdrawal'},
  {id:'fc2',front:'What is the difference between Traditional and Roth accounts?',back:'Traditional: pre-tax contributions (tax break now), pay taxes on withdrawal. Roth: after-tax contributions (no break now), tax-free withdrawal. Traditional = tax deferral. Roth = tax elimination.'},
  {id:'fc3',front:'What is capital gains tax?',back:'Tax on profit from selling investments. Short-term (under 1 year): taxed at ordinary income rates (up to 37%). Long-term (over 1 year): 0%, 15%, or 20% based on income. A key reason to hold investments 1+ year.'},
  {id:'fc4',front:'What are the 2024 401k and IRA contribution limits?',back:'401k: $23,000/year ($30,500 if 50+). IRA (Traditional or Roth): $7,000/year ($8,000 if 50+). These are per-person limits. Married couples can contribute to both their own accounts.'},
  {id:'fc5',front:'What is the HSA "triple tax advantage"?',back:'1. Contributions are pre-tax (reduce taxable income)\n2. Growth is tax-free\n3. Withdrawals for medical expenses are tax-free\nAlso: after 65, can withdraw for anything (taxed as ordinary income, like Traditional IRA)'},
  {id:'fc6',front:'What is "asset location"?',back:'Placing different asset types in the most tax-efficient accounts: Put bonds, REITs (tax-inefficient) in tax-advantaged accounts. Put index funds (tax-efficient) in taxable accounts. Reduces your total tax bill.'},
  {id:'fc7',front:'What is the Roth IRA income limit?',back:'2024: Single filers phase out at $146k-$161k MAGI. Married filing jointly: $230k-$240k. Above limit, you cannot contribute directly. "Backdoor Roth" is a legal strategy for higher earners.'},
  {id:'fc8',front:'What is a required minimum distribution (RMD)?',back:'Required annual withdrawals from tax-deferred accounts (Traditional 401k, IRA) starting at age 73. Roth IRAs have NO RMDs during the owner\'s lifetime. RMDs force taxable withdrawals in retirement.'},
],
[
  {id:'accounts',label:'Account Types',type:'definition',x:300,y:200},
  {id:'taxable',label:'Taxable Brokerage',type:'definition',x:100,y:100},
  {id:'deferred',label:'Tax-Deferred (Trad)',type:'definition',x:300,y:80},
  {id:'free',label:'Tax-Free (Roth)',type:'definition',x:500,y:100},
  {id:'hsa',label:'HSA Triple Tax',type:'tool',x:300,y:380},
  {id:'location',label:'Asset Location',type:'strategy',x:500,y:300},
  {id:'cg',label:'Capital Gains Tax',type:'mechanism',x:100,y:300},
],
[
  {from:'accounts',to:'taxable'},{from:'accounts',to:'deferred'},{from:'accounts',to:'free'},
  {from:'hsa',to:'accounts',label:'hybrid'},
  {from:'location',to:'accounts',label:'optimizes'},
  {from:'cg',to:'taxable',label:'applies to'},
],
[
  Q('q1','You invest in a Roth IRA for 30 years and it grows from $50,000 to $400,000. When you withdraw in retirement, you pay:',['Tax on the full $400,000','Tax on only the $350,000 gain','0% — qualified Roth withdrawals are tax-free','15% capital gains tax'],'c','Roth IRA qualified withdrawals are completely tax-free. You paid taxes on the $50,000 when you earned it, but all $350,000 of growth is yours with no tax.'),
  Q('q2','You\'re in a 32% tax bracket now and expect to be in the 22% bracket in retirement. Which account makes more sense?',['Roth IRA (tax-free growth)','Traditional IRA (pre-tax, pay lower rate later)','Taxable brokerage','HSA'],'b','Pay taxes when withdrawn at 22% (lower) instead of contributing after the 32% rate. Tax-deferred makes sense when your current rate exceeds your expected future rate.'),
  Q('q3','What is the maximum you can contribute to a 401k in 2024 (under age 50)?',['$7,000','$15,500','$23,000','$69,000'],'c','2024 employee 401k contribution limit: $23,000. The $69,000 figure is the total limit including employer contributions. IRA limit is $7,000.'),
  Q('q4','Which asset is best placed in a tax-advantaged account (not taxable)?',['S&P 500 index fund','A bond fund paying high annual interest','A single stock held for 30 years','Municipal bonds'],'b','Bonds generate interest income taxed at ordinary rates every year — tax-inefficient. Placing them in a 401k or IRA defers or eliminates that annual tax. Index funds have minimal taxable events.'),
  Q('q5','The HSA is uniquely powerful because:',['No contribution limits','Money rolls over year to year','It has triple tax advantage and can function as retirement account after 65','It can be used for any expense tax-free'],'c','HSA: pre-tax contributions, tax-free growth, tax-free medical withdrawals. After 65: withdraw for anything (only ordinary income tax, like Traditional IRA). It\'s a stealth retirement account.'),
]
),

L('foundations-3-4','foundations-3','foundations',4,'How to Choose a Brokerage','5 min',
'Your brokerage is your financial home base. Choosing well saves money and headaches for decades.',
`Choosing a brokerage might feel overwhelming, but the decision is simpler than you think. Here's exactly what to evaluate.

MUST-HAVE criteria:

1. Zero Commissions: Every major brokerage now charges $0 per trade for stocks and ETFs. If you're looking at a broker that charges per-trade commissions on basic stocks, stop — move on.

2. SIPC Insurance: Ensures up to $500,000 in coverage if the broker goes bankrupt. Every legitimate broker is a member. Check at sipc.org.

3. No Account Minimums: Fidelity, Schwab, and Robinhood all have $0 minimums. Some mutual fund companies require $1,000+.

4. Fractional Shares: The ability to buy partial shares of expensive stocks (Amazon at $180/share vs $3,500/share for Berkshire Hathaway Class A). Fidelity and Schwab offer this.

5. Wide Investment Selection: Access to US stocks, ETFs, index funds, bonds. Check that the specific funds you want (like Vanguard's VTI or FSKAX) are available.

The top brokerages for most investors:

Fidelity: Best all-around for most people. Zero commissions, fractional shares, excellent customer service, zero-expense-ratio index funds (FZROX, FZILX), great educational resources. No account minimum. My top recommendation.

Vanguard: Pioneer of index investing. Low-cost ETFs (VTI, VXUS, BND). Less polished app but legendary low-cost funds. Better for long-term, buy-and-hold investors.

Charles Schwab: Strong all-around competitor to Fidelity. Acquired TD Ameritrade — good platform. $0 commissions, no minimum.

Robinhood: Simple interface. Best for beginners who want simple. Revenue from PFOF (payment for order flow). Limited investment types. Good starting point but outgrow it.

What to avoid:
- High-fee advisors charging 1%+ of assets annually (on $500k = $5,000/year in fees)
- Annuities sold through insurance companies disguised as "investment products"
- Brokers that pay commissions (incentivized to sell you products, not what's best for you)

Opening an account: takes 10-15 minutes online. Need: Social Security number, bank account info for funding, basic personal information. Funded with an ACH transfer from your bank (1-3 days). You can start investing within days.

One brokerage is usually enough. Tax-advantaged accounts (IRA, 401k) can be at the same broker as your taxable account. Simplicity is a feature — fewer accounts means less complexity.`,
[
  {id:'fc1',front:'What are the must-have features in a brokerage?',back:'$0 commissions, SIPC insurance, $0 account minimum, fractional shares, wide investment selection (US stocks/ETFs/bonds). These should all be non-negotiable minimums in 2024.'},
  {id:'fc2',front:'What is Fidelity known for?',back:'Best all-around broker for most investors. Zero commissions, fractional shares, zero-expense-ratio index funds (FZROX/FZILX), excellent customer service, no account minimum, strong educational resources.'},
  {id:'fc3',front:'What is Vanguard known for?',back:'Pioneer of index fund investing (Jack Bogle founded Vanguard). Known for ultra-low expense ratios (VTI: 0.03%). Less polished interface. Owned by its own funds (no outside shareholders) — aligns interests with investors.'},
  {id:'fc4',front:'What is "payment for order flow" and why does it matter?',back:'Brokers route orders to market makers who pay for that flow. You may get slightly worse execution prices. Robinhood uses this model. Fidelity/Schwab have moved away from it for some orders. Not illegal but worth understanding.'},
  {id:'fc5',front:'What are fractional shares?',back:'The ability to buy a fraction of one share. Allows investing in expensive stocks with any dollar amount. Example: $50 into Amazon at $180/share = 0.28 shares. Available at Fidelity, Schwab, and others.'},
  {id:'fc6',front:'Why should you avoid a financial advisor charging 1% AUM?',back:'1% of assets annually. On $500k = $5,000/year. On $1M = $10,000/year. Over 20 years of compounding, this fee reduces your final balance by 20%+. For simple index investing, you don\'t need paid advice.'},
  {id:'fc7',front:'What is SIPC insurance and how does it differ from FDIC?',back:'SIPC: brokerage accounts, up to $500k if broker fails. FDIC: bank accounts, up to $250k per institution if bank fails. Neither protects against market losses — only institution failure.'},
  {id:'fc8',front:'Can you have multiple brokerages?',back:'Yes, but usually not necessary. One broker for IRA + one for 401k (employer-chosen) is common. More accounts means more complexity. Consolidating at one broker (like Fidelity) simplifies management.'},
],
[
  {id:'broker',label:'Choosing a Broker',type:'definition',x:300,y:200},
  {id:'fee',label:'$0 Commissions',type:'tool',x:100,y:100},
  {id:'sipc',label:'SIPC Insurance',type:'tool',x:300,y:80},
  {id:'fidelity',label:'Fidelity',type:'definition',x:500,y:100},
  {id:'vanguard',label:'Vanguard',type:'definition',x:500,y:200},
  {id:'schwab',label:'Schwab',type:'definition',x:500,y:300},
  {id:'avoid',label:'What to Avoid',type:'risk',x:150,y:330},
  {id:'fractional',label:'Fractional Shares',type:'tool',x:300,y:350},
],
[
  {from:'broker',to:'fee'},{from:'broker',to:'sipc'},
  {from:'broker',to:'fidelity',label:'top choice'},
  {from:'broker',to:'vanguard'},{from:'broker',to:'schwab'},
  {from:'avoid',to:'broker',label:'not these'},
  {from:'fractional',to:'broker',label:'feature of'},
],
[
  Q('q1','Which of the following is a must-have feature when choosing a brokerage in 2024?',['High interest rates on cash balances','$0 per-trade commissions on stocks and ETFs','A physical branch location nearby','Free financial advice'],'b','$0 commissions are now standard. Any broker charging per-trade commissions for basic stocks/ETFs is overcharging. This is a must-have baseline requirement.'),
  Q('q2','Fidelity is generally recommended for most investors primarily because:',['They only offer stocks, making it simple','Zero commissions, fractional shares, zero-expense-ratio index funds, excellent service, no minimum','They were founded in 1946','They have the most TV commercials'],'b','Fidelity combines all the must-haves: $0 commissions, fractional shares, access to their own zero-expense-ratio index funds (FZROX/FZILX), great customer service, and $0 account minimum.'),
  Q('q3','A financial advisor charging 1% of AUM manages your $400,000 portfolio. What do you pay annually?',['$400','$1,000','$4,000','$40,000'],'c','1% × $400,000 = $4,000/year. This compounds — over 20 years at 8% growth, that fee difference reduces your final balance by over $200,000 versus a zero-cost index fund approach.'),
  Q('q4','Fractional shares allow you to:',['Buy partial ownership in private companies','Invest any dollar amount in expensive stocks','Trade outside market hours','Buy bonds and stocks together'],'b','Fractional shares let you buy a piece of a share. $100 in Amazon at $180/share = 0.56 shares. Makes expensive stocks accessible to any investor regardless of budget.'),
  Q('q5','SIPC insurance protects you if:',['Your portfolio loses 50% in a market crash','The company you invested in goes bankrupt','Your brokerage firm fails and can\'t return your assets','You make bad investment decisions'],'c','SIPC covers up to $500k if your BROKER fails (goes bankrupt or is fraudulent). It does NOT protect against market losses, company bankruptcies, or bad decisions.'),
]
),

L('foundations-3-5','foundations-3','foundations',5,'Your First Investment Decision Framework','6 min',
'A simple, repeatable framework for making your first — and every subsequent — investment decision with confidence.',
`You have an account. You have money to invest. Now what? This lesson gives you a simple decision framework that handles 90% of investing situations correctly.

The First Investment Decision Framework:

Step 1: Have you maximized tax-advantaged accounts?
Before buying anything in a taxable account, are you getting the full 401k employer match? Have you maxed your Roth IRA? These accounts give free money (match) or tax-free growth (Roth). Your first investments should go here.

Step 2: What is this money for?
- Need it in under 3 years: stay in high-yield savings. Don't invest.
- Need it in 3-10 years: balanced approach (60-80% stocks, 20-40% bonds).
- Won't need it for 10+ years: aggressive (80-100% stocks, primarily index funds).

Step 3: Choose your investment approach:
For 95% of people: total market index funds. One or two funds that own the entire US market (and optionally international). Why? Diversification, low cost, no manager risk, historically outperforms most active strategies.

The Three-Fund Portfolio (Warren Buffett endorsed this for most investors):
1. US Total Market Index Fund (Fidelity FZROX or Vanguard VTI) — US stocks
2. International Index Fund (Fidelity FZILX or Vanguard VXUS) — global diversification
3. Bond Index Fund (Vanguard BND) — stability, based on your age

Simple allocation: subtract your age from 110. That's your stock percentage. At 30: 80% stocks, 20% bonds. At 50: 60% stocks, 40% bonds.

Step 4: How much?
More important than which investments you choose is how much you invest. Automate it. Set up automatic monthly investments. The research is clear: automating contributions beats manual investing in every study.

Step 5: Stay the course.
The biggest investing mistake isn't picking the wrong stocks — it's selling during crashes. From 1928-2024, every bear market has recovered. The investors who held through crashes outperformed everyone who tried to time the market.

The single rule that beats most investors: Buy a total market index fund every month. Never sell. That's it.

Warren Buffett has been clear: for 90% of investors, a simple S&P 500 index fund will outperform almost every alternative, including him. When he dies, he's told the trustee of his estate to put 90% in S&P 500 and 10% in short-term Treasuries. You can't get a stronger endorsement than that.`,
[
  {id:'fc1',front:'What is the First Investment Decision Framework?',back:'1. Max tax-advantaged accounts first\n2. Define time horizon (under 3yr/3-10yr/10yr+)\n3. Choose investment (index funds for most)\n4. Automate contributions\n5. Stay the course through volatility'},
  {id:'fc2',front:'What is the Three-Fund Portfolio?',back:'1. US Total Market index (VTI or FZROX)\n2. International index (VXUS or FZILX)\n3. Bond index (BND or FXNAX)\nSimple, globally diversified, low-cost. Works for almost everyone.'},
  {id:'fc3',front:'What is the "age in bonds" allocation rule?',back:'Stock % = 110 minus your age. Age 25: 85% stocks, 15% bonds. Age 45: 65% stocks, 35% bonds. Age 65: 45% stocks, 55% bonds. Reduces risk as retirement approaches.'},
  {id:'fc4',front:'Why are total market index funds recommended for most investors?',back:'Instant diversification (thousands of companies), ultra-low cost (0.03-0.05% expense ratio), no manager risk, tax efficient, historically outperform most active strategies. Simple and effective.'},
  {id:'fc5',front:'What is the most important investing behavior?',back:'Automating contributions and staying the course. Studies consistently show automated investors outperform manual investors. Selling during crashes is the #1 wealth destroyer. Never sell quality index funds.'},
  {id:'fc6',front:'What are Vanguard VTI and Fidelity FZROX?',back:'US Total Market index funds. VTI (Vanguard): owns all ~4,000 US publicly traded stocks, expense ratio 0.03%. FZROX (Fidelity): similar, 0% expense ratio. Either is an excellent core portfolio holding.'},
  {id:'fc7',front:'What did Warren Buffett say about index fund investing?',back:'Buffett has repeatedly said that for most investors, a low-cost S&P 500 index fund is the best investment. His estate instructions: 90% S&P 500 index, 10% short-term Treasuries. The world\'s best investor endorses passive indexing for everyone else.'},
  {id:'fc8',front:'What is "rebalancing" and why does it matter?',back:'Returning your portfolio to target allocation after market moves change it. If stocks surge and you\'re now 85% stocks vs your 70% target, rebalance by selling some stocks, buying bonds. Typically done annually or when allocation drifts 5%+.'},
],
[
  {id:'framework',label:'Decision Framework',type:'tool',x:300,y:200},
  {id:'tax',label:'Tax-Advantaged First',type:'strategy',x:100,y:100},
  {id:'horizon',label:'Time Horizon',type:'mechanism',x:300,y:80},
  {id:'three',label:'3-Fund Portfolio',type:'strategy',x:500,y:100},
  {id:'automate',label:'Automate',type:'strategy',x:150,y:320},
  {id:'course',label:'Stay the Course',type:'strategy',x:450,y:300},
  {id:'index',label:'Index Funds',type:'tool',x:300,y:380},
],
[
  {from:'framework',to:'tax'},{from:'framework',to:'horizon'},{from:'framework',to:'three'},
  {from:'three',to:'index',label:'uses'},
  {from:'automate',to:'framework',label:'step 4'},
  {from:'course',to:'framework',label:'step 5'},
],
[
  Q('q1','What is the first step before investing in a taxable brokerage account?',['Find the best stock picks','Max out tax-advantaged accounts (401k match, Roth IRA)','Build an emergency fund','Check the market forecast'],'b','Always max tax-advantaged accounts before taxable investing. The employer match is free money (immediate 50-100% return). Roth IRA grows tax-free. These beat any taxable investment.'),
  Q('q2','You\'re 35, 30 years from retirement, investing for the long term. What allocation fits the age-minus-110 rule?',['25% stocks, 75% bonds','55% stocks, 45% bonds','75% stocks, 25% bonds','100% stocks'],'c','110 - 35 = 75% stocks, 25% bonds. Long horizon allows higher stock exposure. This would shift toward 50/50 or 40/60 as you approach retirement.'),
  Q('q3','The Three-Fund Portfolio consists of:',['Three individual stocks','US total market + international + bond index funds','Growth, value, and dividend funds','Three different brokerages'],'b','US total market (VTI/FZROX) + International (VXUS/FZILX) + Bonds (BND). Three funds, globally diversified, very low cost. Endorsed by Bogleheads and many experts.'),
  Q('q4','Research consistently shows the best investing behavior is:',['Checking your portfolio daily and rebalancing frequently','Automating monthly contributions and never selling quality index funds','Buying when markets are low and selling when high','Actively managing positions based on news'],'b','Automated investing removes emotion. Studies show automated investors significantly outperform those who manually time contributions. Never selling through volatility is the #1 wealth-building behavior.'),
  Q('q5','Warren Buffett\'s advice for his estate after he passes is:',['Buy Berkshire Hathaway stock','90% S&P 500 index fund, 10% short-term Treasuries','Hire the best active managers','Diversify across 50 individual stocks'],'b','Buffett explicitly told his estate\'s trustee: 90% S&P 500 index fund, 10% short-term government bonds. The world\'s greatest stock picker endorses passive indexing for the rest of us.'),
]
),

// ─── STOCKS PATH ───────────────────────────────────────────────────────────────
L('stocks-1-2','stocks-1','stocks',2,'How Stock Exchanges Work','5 min',
'Go behind the scenes of the NYSE and NASDAQ — how trades actually happen, who facilitates them, and what "market hours" really means.',
`The New York Stock Exchange sits at 11 Wall Street in lower Manhattan, and has been the center of American capitalism since 1817. But how does it actually work?

The NYSE is an auction market. In the old days, traders physically gathered on the floor, shouting and using hand signals to match buy and sell orders. Today, while a physical floor remains (mostly for ceremonial openings and closings), the vast majority of NYSE trades are electronic.

The NASDAQ — founded in 1971 as the world's first electronic stock exchange — has no trading floor at all. It's entirely virtual. Tech companies like Apple, Microsoft, Google, and Amazon all list on NASDAQ.

What happens when you place a trade:

Market orders are routed electronically through the exchange's matching engine, which finds the best available price in milliseconds. A buy order matches with the lowest available sell order (the "ask"). A sell order matches with the highest available buy order (the "bid").

Designated Market Makers (DMMs) on the NYSE are firms assigned to specific stocks. They're required to maintain orderly markets — stepping in to buy or sell when there's an imbalance of orders. They receive the bid-ask spread as compensation.

Pre-market and after-hours trading: The official trading day is 9:30 AM to 4:00 PM ET. But electronic trading (via ECNs — Electronic Communication Networks) allows trading from 4:00 AM to 8:00 PM ET. Lower volume, wider spreads, more volatility. Major news often breaks outside market hours, causing large pre-market or after-hours moves.

Circuit breakers: The SEC implemented market-wide circuit breakers after the 1987 crash. If the S&P 500 falls 7% in a day, trading halts for 15 minutes. 13% decline = another 15-minute halt. 20% decline = market closes for the day. Individual stocks also have circuit breakers — trading pauses if a stock moves 10%+ in 5 minutes.

The IPO (Initial Public Offering): When a company first goes public, it lists on an exchange. Investment banks (Goldman Sachs, Morgan Stanley) underwrite the IPO — they buy all shares from the company and sell them to institutional investors. The IPO price is set based on investor demand during a "roadshow." On day 1, shares begin trading on the exchange.

Market cap determines which index: S&P 500 requires $15.8B+ market cap. NYSE and NASDAQ have different listing requirements (financial standards, governance rules). Companies can be delisted if they fall below requirements.`,
[
  {id:'fc1',front:'What is the difference between NYSE and NASDAQ?',back:'NYSE: founded 1792, physical trading floor, auction market, mostly traditional/financial companies. NASDAQ: founded 1971, electronic-only, dealer market, home to most tech companies (Apple, Google, Microsoft).'},
  {id:'fc2',front:'What is a Designated Market Maker (DMM)?',back:'A firm assigned to specific NYSE stocks. Required to maintain orderly markets by buying/selling when there\'s order imbalance. Compensated by the bid-ask spread. Replaced the old "specialists."'},
  {id:'fc3',front:'What are pre-market and after-hours trading?',back:'Trading outside regular 9:30-4:00 ET hours. Pre-market: 4:00 AM-9:30 AM. After-hours: 4:00-8:00 PM. Characteristics: lower volume, wider spreads, higher volatility, fewer participants. Not recommended for beginners.'},
  {id:'fc4',front:'What are market circuit breakers?',back:'Automatic trading halts triggered by large market declines. S&P 500: -7% = 15 min halt, -13% = 15 min halt, -20% = market closes. Implemented post-1987 crash to prevent panic-driven selloffs.'},
  {id:'fc5',front:'What is an IPO?',back:'Initial Public Offering. When a private company sells shares to the public for the first time. Investment banks underwrite (buy then resell) the shares. IPO price set based on investor demand during a roadshow. Company receives proceeds.'},
  {id:'fc6',front:'What is an ECN (Electronic Communication Network)?',back:'Electronic trading system connecting buyers and sellers directly, outside traditional exchanges. Enables pre-market and after-hours trading. Examples: ARCA, BATS. Most modern trading is ECN-based.'},
  {id:'fc7',front:'What are the S&P 500 listing requirements?',back:'Market cap $15.8B+, US company, listed on NYSE or NASDAQ, profitable last quarter AND cumulatively over last 4 quarters, positive GAAP earnings. Companies are added/removed as they meet or fail criteria.'},
  {id:'fc8',front:'What happens on a stock\'s first trading day (IPO)?',back:'Opening price is often different from IPO price. Supply/demand on the open market sets the price. "Pop" = stock opens above IPO price (demand exceeded supply). "Bust" = opens below IPO price.'},
],
[
  {id:'exchange',label:'Stock Exchange',type:'definition',x:300,y:200},
  {id:'nyse',label:'NYSE (Auction)',type:'definition',x:150,y:100},
  {id:'nasdaq',label:'NASDAQ (Electronic)',type:'definition',x:450,y:100},
  {id:'order',label:'Order Matching',type:'mechanism',x:300,y:80},
  {id:'dmm',label:'Market Makers',type:'mechanism',x:150,y:300},
  {id:'ipo',label:'IPO Process',type:'mechanism',x:450,y:300},
  {id:'circuit',label:'Circuit Breakers',type:'tool',x:300,y:380},
  {id:'hours',label:'Trading Hours',type:'definition',x:550,y:200},
],
[
  {from:'exchange',to:'nyse'},{from:'exchange',to:'nasdaq'},
  {from:'order',to:'exchange',label:'happens on'},
  {from:'dmm',to:'exchange',label:'supports'},
  {from:'ipo',to:'exchange',label:'lists on'},
  {from:'circuit',to:'exchange',label:'protects'},
  {from:'hours',to:'exchange',label:'defines'},
],
[
  Q('q1','What distinguishes the NASDAQ from the NYSE?',['NASDAQ handles larger companies','NASDAQ is entirely electronic with no physical trading floor','NYSE lists more tech companies','They operate at different times'],'b','NASDAQ, founded in 1971, is the world\'s first fully electronic exchange. No trading floor. NYSE has a physical floor (though mostly ceremonial today). NASDAQ is home to most major tech companies.'),
  Q('q2','A market circuit breaker is triggered when:',['A specific stock moves more than 5%','The Dow Jones falls 500 points','The S&P 500 falls 7%, halting trading for 15 minutes','Trading volume exceeds daily average'],'c','S&P 500 circuit breakers: -7% = 15-min halt, -13% = 15-min halt, -20% = close for the day. Designed to prevent panic-driven cascading selloffs.'),
  Q('q3','Who actually receives the money from a company\'s IPO?',['Investors who buy shares on day 1','The company going public','The underwriting investment banks','The NYSE or NASDAQ exchange'],'b','The company receives proceeds from the IPO (primary market). After listing, stock trades in the secondary market between investors — the company doesn\'t receive any of those subsequent transaction proceeds.'),
  Q('q4','Pre-market trading (before 9:30 AM ET) typically features:',['Higher volume and tighter spreads','Lower volume, wider spreads, and higher volatility','Only institutional investors are allowed','Better price execution for retail investors'],'b','Pre-market has lower liquidity — fewer participants mean wider bid-ask spreads and more price volatility. A single large order can move the price significantly. Not ideal for beginners.'),
  Q('q5','A Designated Market Maker (DMM) on the NYSE is responsible for:',['Setting the daily opening price based on economic data','Maintaining orderly markets by buying/selling when there\'s order imbalance','Auditing company financial statements','Managing index composition'],'b','DMMs are assigned to specific stocks and must maintain orderly markets. When there\'s a large imbalance (too many buyers, not enough sellers), the DMM steps in, providing liquidity. Compensated by the bid-ask spread.'),
]
),

L('stocks-1-3','stocks-1','stocks',3,'How to Read a Stock Ticker','4 min',
'The information packed into a stock ticker — decoded. Stop feeling confused by the stream of symbols and numbers scrolling across financial channels.',
`Walk into any financial news show and you'll see a stream of symbols scrolling across the bottom of the screen. Each one is a stock ticker — a compressed snapshot of what's happening with a publicly traded company.

Let's decode it.

Ticker Symbol: 1-5 letters that uniquely identify a company on an exchange. Apple = AAPL. Google's parent Alphabet = GOOGL. Amazon = AMZN. Tesla = TSLA. NYSE tickers tend to be 1-3 letters (IBM, GE). NASDAQ tickers are usually 4-5 letters (MSFT, NVDA).

Price: The most recent trade price per share. This is the last price at which a transaction occurred. During trading hours, this updates in real-time. After hours, it shows the closing price.

Change: The dollar amount the stock has moved from yesterday's closing price. If Apple closed at $185 yesterday and is at $187.50 today, the change is +$2.50.

Percentage Change: The change as a percentage. +$2.50 on a $185 base = +1.35%. This is usually color-coded: green = up, red = down. More useful than dollar change for comparison.

Volume: Number of shares traded so far today (or total for closed market). High volume days signal important news or investor interest. Unusual volume often precedes or accompanies major price moves.

Day's Range: The high and low prices the stock reached during the current trading day. Shows the intraday volatility.

52-Week Range: The highest and lowest prices the stock traded at over the past 52 weeks. Context for where current price sits: near a 52-week high (momentum) or 52-week low (potential value or danger)?

Market Cap: Price × Shares Outstanding. The total market value of the company. $100 stock × 10 billion shares = $1 trillion market cap (roughly Apple's). Used to classify companies: mega-cap ($200B+), large-cap ($10-200B), mid-cap ($2-10B), small-cap ($300M-$2B), micro-cap (under $300M).

P/E Ratio: Price-to-Earnings. Share price divided by annual earnings per share. A stock at $100 with $5 in annual earnings per share has a P/E of 20. Tells you how many dollars you're paying for each dollar of earnings. Higher = more expensive / more growth expected.

Dividend Yield: Annual dividend per share / current price. A $2 annual dividend on a $50 stock = 4% yield. Companies that don't pay dividends show "N/A" or "--".`,
[
  {id:'fc1',front:'What is a stock ticker symbol?',back:'A unique 1-5 letter code identifying a company on an exchange. NYSE: typically 1-3 letters (IBM, JPM). NASDAQ: typically 4-5 letters (AAPL, MSFT, AMZN). Set when company first lists.'},
  {id:'fc2',front:'What does "volume" tell you on a stock ticker?',back:'Total shares traded in a session (or so far today). High volume = significant investor interest, often tied to news. Unusually high volume often confirms price moves are meaningful. Low volume = price moves less reliable.'},
  {id:'fc3',front:'What is market capitalization?',back:'Stock price × shares outstanding = total market value. Apple: ~$3T. Classified: mega ($200B+), large ($10-200B), mid ($2-10B), small ($300M-$2B), micro (<$300M). Used for index inclusion and risk assessment.'},
  {id:'fc4',front:'What is the P/E ratio?',back:'Price-to-Earnings. Share price ÷ annual earnings per share. P/E of 20 = paying $20 for every $1 of annual earnings. Higher P/E = more expensive or higher growth expected. Compare within same industry.'},
  {id:'fc5',front:'What does the 52-week range tell you?',back:'The high and low prices over the past year. Context: Is the stock near its high (momentum or overvalued?) or near its low (value opportunity or falling knife?). Important for gauging where in the cycle the stock sits.'},
  {id:'fc6',front:'What is dividend yield on a stock ticker?',back:'Annual dividend per share ÷ current stock price. A $3 dividend on a $60 stock = 5% yield. Higher yield can indicate value or (if very high) potential dividend cut risk. Not shown for non-dividend payers.'},
  {id:'fc7',front:'What\'s the difference between "price" and "change" on a ticker?',back:'Price: the most recent trade price (or last closing price). Change: difference from yesterday\'s close (shown as $ and %). Positive change (green) = up from yesterday. Negative (red) = down.'},
  {id:'fc8',front:'What is "bid" vs "ask" vs "last" price?',back:'Bid: highest price a buyer will pay right now. Ask: lowest price a seller will accept. Last: most recent trade price. For liquid stocks, bid and ask are very close. "Last" is what the ticker usually displays.'},
],
[
  {id:'ticker',label:'Stock Ticker',type:'definition',x:300,y:200},
  {id:'symbol',label:'Ticker Symbol',type:'definition',x:100,y:100},
  {id:'price',label:'Price & Change',type:'definition',x:300,y:80},
  {id:'volume',label:'Volume',type:'definition',x:500,y:100},
  {id:'mktcap',label:'Market Cap',type:'definition',x:150,y:320},
  {id:'pe',label:'P/E Ratio',type:'definition',x:350,y:340},
  {id:'yield',label:'Dividend Yield',type:'definition',x:500,y:250},
  {id:'range52',label:'52-Week Range',type:'definition',x:300,y:380},
],
[
  {from:'ticker',to:'symbol'},{from:'ticker',to:'price'},{from:'ticker',to:'volume'},
  {from:'ticker',to:'mktcap'},{from:'ticker',to:'pe'},{from:'ticker',to:'yield'},
  {from:'ticker',to:'range52'},
],
[
  Q('q1','What does a ticker symbol with 4-5 letters (like AAPL or MSFT) indicate?',['The company has a very long name','It trades on NASDAQ (vs NYSE\'s 1-3 letter symbols)','It\'s a foreign company','It pays dividends'],'b','NASDAQ tickers are typically 4-5 letters (AAPL, MSFT, AMZN, TSLA). NYSE tickers are often 1-3 letters (IBM, GE, JPM). This is a general convention, with some exceptions.'),
  Q('q2','A stock shows "+$3.75 (+2.1%)". What does this mean?',['The stock is trading at $3.75','The stock rose $3.75 (2.1%) from yesterday\'s close','The stock will open 2.1% higher tomorrow','The stock\'s 52-week high is 2.1% away'],'b','The +$3.75 is the dollar change from yesterday\'s closing price. The +2.1% is that change as a percentage. Both show the same information differently.'),
  Q('q3','Tesla has a stock price of $250 and 3.2 billion shares outstanding. What is its market cap?',['$250 million','$800 billion','$3.2 trillion','$250 billion'],'b','Market cap = $250 × 3.2 billion = $800 billion. This makes Tesla a mega-cap company (over $200B). Market cap represents what the entire company is worth at current share prices.'),
  Q('q4','A P/E ratio of 40 compared to an industry average P/E of 20 suggests:',['The stock is definitely overvalued','Investors expect significantly higher growth from this company','The stock pays no dividends','The stock has a higher dividend yield'],'b','P/E of 40 vs industry 20 means investors are paying twice as much per dollar of earnings. This typically means the market expects higher future growth. Whether it\'s justified depends on actual growth prospects.'),
  Q('q5','Unusually high trading volume on a stock usually indicates:',['The stock is about to split','Significant news or investor interest that confirms price moves are meaningful','Low market cap','The stock is paying a dividend tomorrow'],'b','High volume = many investors reacting to something (earnings, news, analyst upgrade). Volume confirms or denies price moves. A stock up 5% on high volume is more significant than up 5% on low volume.'),
]
),

L('stocks-1-4','stocks-1','stocks',4,'Market Cap: Small, Mid, Large','5 min',
'The most important classification system for stocks — and how each segment behaves, risks, and rewards differently.',
`When investors talk about stocks, one of the first questions they ask is: what size company is this? Market capitalization — the total market value of a company — creates a taxonomy that explains a lot about how a stock will behave.

Market cap = share price × shares outstanding.

The categories:

Mega-Cap ($200 billion+): Apple (~$3T), Microsoft (~$3T), Google (~$2T), Amazon (~$1.8T), Nvidia (~$3T). These are the largest corporations in human history. They dominate their industries, have massive cash reserves, and are in essentially every index fund. Safer (won't go bankrupt easily) but limited upside (hard to double or triple). High analyst coverage means fewer mispricings.

Large-Cap ($10 billion - $200 billion): Established, well-known companies. Johnson & Johnson, Nike, Starbucks, Visa. Typically profitable, pay dividends, lower volatility than smaller companies. These form the bulk of most stock portfolios.

Mid-Cap ($2 billion - $10 billion): The "sweet spot" many analysts recommend. Large enough to be established, small enough to have meaningful growth runway. Companies like Chipotle were mid-cap before becoming giants. Often less analyst coverage = more opportunities to find undervalued stocks.

Small-Cap ($300 million - $2 billion): Younger, smaller companies with higher growth potential — and higher risk. Less liquidity, more analyst neglect, higher failure rate, but also higher returns historically. The Russell 2000 index tracks small-caps. Often more sensitive to economic conditions.

Micro-Cap (under $300 million): Very small, often thinly traded companies. High risk of fraud, business failure, and price manipulation. Requires extensive research. Not appropriate for beginners. Often called "penny stocks" when very cheap (under $5/share).

Historical return patterns:
- Large-cap US stocks (S&P 500): ~10% annual return
- Small-cap US stocks (Russell 2000): ~12-13% historically
- International large-cap: ~8-9%
- Emerging markets: ~10-11% (higher volatility)

The small-cap premium: Eugene Fama and Kenneth French demonstrated academically that small-cap stocks have historically outperformed large-caps over time. The explanation: they're riskier, less liquid, and less covered — you get compensated for taking on those risks.

Practical implications for your portfolio: Most index funds are market-cap weighted, meaning they hold more large-caps. To capture the small-cap premium, you'd add a small-cap ETF (VB, IJR) separately. But more complexity isn't always better — the total market fund captures all caps in appropriate weights.`,
[
  {id:'fc1',front:'What is market capitalization?',back:'Share price × shares outstanding. Total market value of all company shares. Categories: Mega ($200B+), Large ($10-200B), Mid ($2-10B), Small ($300M-$2B), Micro (<$300M).'},
  {id:'fc2',front:'What are the characteristics of mega-cap stocks?',back:'Largest companies ($200B+ market cap): Apple, Microsoft, Google, Amazon. Characteristics: stable, widely covered, lower volatility, slower growth, often pay dividends. In virtually every index fund.'},
  {id:'fc3',front:'Why do small-cap stocks tend to outperform over time?',back:'The "small-cap premium": small-caps are riskier (more failures), less liquid, and less covered by analysts. Investors demand extra return for these risks. Fama-French three-factor model quantifies this premium.'},
  {id:'fc4',front:'What is the Russell 2000?',back:'The leading US small-cap index, tracking ~2,000 small-cap stocks. Represents ~8% of total US stock market cap. More volatile than S&P 500 but historically higher long-run returns. Tracked by IWM ETF.'},
  {id:'fc5',front:'What is the "mid-cap sweet spot"?',back:'Mid-cap stocks ($2-10B) are often considered the sweet spot: established enough to survive, small enough to grow significantly. Less analyst coverage than large-caps = more mispricing opportunities.'},
  {id:'fc6',front:'What are "penny stocks"?',back:'Stocks priced under $5/share, typically micro-cap companies. Very risky: high failure rates, low liquidity, wide bid-ask spreads, common targets for pump-and-dump fraud. Not appropriate for most investors.'},
  {id:'fc7',front:'What is a "market-cap weighted" index?',back:'An index where each company\'s weight equals its share of total market cap. S&P 500: Apple at ~7% because it\'s the largest by market cap. Larger companies have more influence on the index\'s performance.'},
  {id:'fc8',front:'What is the Fama-French Three-Factor Model?',back:'Academic model explaining stock returns using: (1) market risk, (2) size factor (small outperforms large), (3) value factor (cheap outperforms expensive). Revolutionized understanding of stock returns.'},
],
[
  {id:'mktcap',label:'Market Capitalization',type:'definition',x:300,y:200},
  {id:'mega',label:'Mega-Cap ($200B+)',type:'definition',x:100,y:80},
  {id:'large',label:'Large-Cap ($10-200B)',type:'definition',x:250,y:50},
  {id:'mid',label:'Mid-Cap ($2-10B)',type:'definition',x:400,y:50},
  {id:'small',label:'Small-Cap ($300M-2B)',type:'definition',x:530,y:80},
  {id:'micro',label:'Micro-Cap (<$300M)',type:'risk',x:580,y:200},
  {id:'premium',label:'Small-Cap Premium',type:'mechanism',x:400,y:350},
  {id:'russell',label:'Russell 2000',type:'tool',x:530,y:330},
],
[
  {from:'mktcap',to:'mega'},{from:'mktcap',to:'large'},{from:'mktcap',to:'mid'},
  {from:'mktcap',to:'small'},{from:'mktcap',to:'micro'},
  {from:'small',to:'premium',label:'generates'},
  {from:'russell',to:'small',label:'tracks'},
],
[
  Q('q1','Apple has a market cap of $3 trillion and 15 billion shares. What is its approximate share price?',['$200','$300','$500','$2,000'],'a','Market cap = price × shares. $3T ÷ 15B shares = $200 per share. Market cap is just the aggregate value of all shares.'),
  Q('q2','Which company type is most likely to be a mid-cap stock?',['Apple or Microsoft','A well-established company with $5 billion market cap and growing','A startup just after IPO','A micro-cap pharmaceutical company'],'b','Mid-cap = $2-10B market cap. Established but not giant. A $5B company fits perfectly — profitable enough to survive, small enough to have significant growth potential. Classic mid-cap characteristics.'),
  Q('q3','The "small-cap premium" means small-cap stocks have historically:',['Been less volatile than large-caps','Outperformed large-caps over long periods due to higher risk compensation','Been safer for retirement portfolios','Always risen when large-caps fall'],'b','Small-caps have historically outperformed large-caps over the long run (Fama-French research). The premium compensates for higher risk, lower liquidity, and less analyst coverage.'),
  Q('q4','The S&P 500 is "market-cap weighted." This means:',['All 500 stocks have equal weight (0.2% each)','Larger companies (by market cap) have larger weights in the index','The index includes only stocks above a certain cap'],'b','Market-cap weighting means Apple (the largest company) is ~7% of the S&P 500, while smaller S&P stocks are <0.1%. The index performance is more influenced by the giant companies.'),
  Q('q5','Why might a mid-cap stock offer better return opportunities than a mega-cap?',['Mid-caps pay higher dividends','Less analyst coverage means more potential for mispricing and undiscovered value','Mid-caps are more stable','They have zero risk of bankruptcy'],'b','Large-cap stocks have dozens of analysts covering them — hard to find edge. Mid-caps with less coverage have more potential for mispricing. Combined with growth potential, this creates the "mid-cap sweet spot."'),
]
),

L('stocks-1-5','stocks-1','stocks',5,'How Stocks Are Priced','6 min',
'Why is a stock worth what it is? Understand the forces — fundamental and psychological — that drive stock prices.',
`If you ask 100 investors what determines a stock's price, you'll get 100 different answers. They're all partially right. Stock pricing is a complex mix of rational analysis and human psychology.

At the deepest level, a stock is worth the present value of all future cash flows it will generate. This is the Discounted Cash Flow (DCF) principle. A stock is worth nothing more and nothing less than the sum of all future profits, discounted back to today's dollars.

In practice, nobody can perfectly forecast a company's future cash flows. So markets use shortcuts — metrics and comparisons that proxy for underlying value.

Key valuation metrics:

P/E (Price-to-Earnings): The most watched metric. How many dollars are you paying for each dollar of annual earnings? S&P 500 average P/E historically ~15-20x. Tech growth stocks: 30-60x. Utility stocks: 10-15x. Higher P/E = more growth expected. Lower P/E = value territory or slow growth.

P/S (Price-to-Sales): Price divided by revenue per share. Used for unprofitable growth companies (can't use P/E). A startup with $1B revenue and $5B market cap has P/S = 5x.

EV/EBITDA: Enterprise Value divided by Earnings Before Interest, Taxes, Depreciation, Amortization. Used for acquisitions and comparing leveraged companies. More complete than P/E because it accounts for debt.

PEG (Price-to-Earnings-to-Growth): P/E divided by expected earnings growth rate. A P/E of 40 with 40% growth = PEG of 1. Lower PEG = better value relative to growth. PEG under 1 often considered attractive.

But valuation is only half the story. Markets aren't purely rational. Sentiment drives stocks in the short term.

The "Animal Spirits" (Keynes's term): Investor psychology moves stocks as much as fundamentals in the short term. Fear and greed. Panic selling. FOMO buying. Narrative-driven momentum.

Catalysts: Events that "unlock" value or change the story: earnings beats, new products, management changes, macro shifts. Stock prices often move before earnings — based on expectations.

The most important pricing insight: In the short term, stocks trade on sentiment and expectations. In the long term, they converge on fundamental value. This gap is what value investors exploit — they buy when sentiment is irrationally negative, wait for fundamentals to reassert themselves.

Graham's "Mr. Market": Benjamin Graham's metaphor. Imagine a partner (Mr. Market) who offers to buy or sell your shares at a different price every day, based on his mood. Sometimes his offers are rational. Sometimes irrational. You don't have to accept his price — but occasionally his irrationality creates a great deal. The long-term investor treats market prices as information, not orders.`,
[
  {id:'fc1',front:'What fundamentally determines a stock\'s value?',back:'The present value of all future cash flows the business will generate, discounted at an appropriate rate. Everything else (P/E ratios, sentiment, momentum) is a proxy for estimating this underlying value.'},
  {id:'fc2',front:'What is the P/E ratio and what does it tell you?',back:'Price ÷ Earnings Per Share. How much you pay per dollar of earnings. S&P 500 average: ~15-20x. High P/E = high growth expected or overvalued. Low P/E = value territory or slow growth. Compare within sectors.'},
  {id:'fc3',front:'What is the PEG ratio?',back:'Price/Earnings divided by Growth rate. Adjusts P/E for expected growth. PEG of 1 = fairly valued relative to growth. PEG under 1 = potentially undervalued. PEG over 2 = potentially overpriced vs growth.'},
  {id:'fc4',front:'What are "animal spirits" in markets?',back:'Keynes\'s term for the psychological forces (fear, greed, panic, euphoria) that drive short-term market movements beyond rational analysis. Short-term: emotion dominates. Long-term: fundamentals win.'},
  {id:'fc5',front:'What is Benjamin Graham\'s "Mr. Market" metaphor?',back:'Mr. Market is an irrational partner offering to buy/sell stocks at different prices daily based on his mood. You\'re not obligated to accept. When he\'s irrationally fearful (crash), he\'s offering deals. When euphoric (bubble), he\'s overpaying.'},
  {id:'fc6',front:'What is EV/EBITDA?',back:'Enterprise Value (market cap + debt - cash) ÷ EBITDA. Better than P/E for comparing companies with different debt levels. Used extensively in M&A. Average S&P 500 EV/EBITDA: ~12-15x.'},
  {id:'fc7',front:'What drives stock prices in the short term vs long term?',back:'Short term: sentiment, expectations, news, psychology, "animal spirits." Long term: underlying business fundamentals (earnings growth, cash flow, competitive position). Eventually fundamentals dominate.'},
  {id:'fc8',front:'What is a "catalyst" in stock investing?',back:'An event that changes investor perception of a stock\'s value: earnings beat, new product, CEO change, market share gain, regulatory approval. Catalysts unlock value by making fundamentals visible to the market.'},
],
[
  {id:'price',label:'Stock Pricing',type:'definition',x:300,y:200},
  {id:'dcf',label:'DCF Value',type:'mechanism',x:150,y:100},
  {id:'metrics',label:'Valuation Metrics',type:'tool',x:450,y:100},
  {id:'pe',label:'P/E Ratio',type:'tool',x:350,y:60},
  {id:'peg',label:'PEG Ratio',type:'tool',x:500,y:50},
  {id:'sentiment',label:'Market Sentiment',type:'mechanism',x:150,y:320},
  {id:'mrmarket',label:'Mr. Market',type:'definition',x:300,y:400},
  {id:'catalyst',label:'Catalysts',type:'mechanism',x:480,y:280},
],
[
  {from:'price',to:'dcf',label:'fundamentally'},
  {from:'price',to:'metrics',label:'measured by'},
  {from:'metrics',to:'pe'},{from:'metrics',to:'peg'},
  {from:'sentiment',to:'price',label:'short-term'},
  {from:'mrmarket',to:'sentiment',label:'illustrates'},
  {from:'catalyst',to:'price',label:'moves'},
],
[
  Q('q1','At its most fundamental level, a stock is worth:',['Whatever someone will pay for it today','The present value of all future cash flows the business will generate','Its book value (assets minus liabilities)','A fixed multiple of current earnings'],'b','DCF: intrinsic value = all future cash flows discounted to present value. Everything else (P/E, sentiment) is an approximation of this fundamental truth. This is why long-term earnings matter most.'),
  Q('q2','A stock with P/E of 45 vs industry average P/E of 20 suggests:',['The company is definitely overvalued','Investors expect significantly higher growth from this company','The stock pays high dividends','The company has high debt'],'b','High P/E vs peers = market expects higher future earnings growth. It could be justified (high-growth tech company) or unjustified (overvaluation). You need to compare P/E vs expected growth.'),
  Q('q3','What does a PEG ratio below 1 indicate?',['The stock is guaranteed to outperform','The stock may be undervalued relative to its growth rate','The stock pays no dividends','Growth is negative'],'b','PEG = P/E ÷ growth rate. PEG <1 suggests the stock is cheap relative to its growth trajectory. A P/E of 20 with 30% growth = PEG of 0.67 — potentially a bargain.'),
  Q('q4','Benjamin Graham\'s "Mr. Market" analogy teaches investors to:',['Follow the market\'s daily price signals precisely','Buy when everyone else is buying (momentum)','Treat market prices as information, not commands — and buy when Mr. Market is irrationally fearful','Avoid stocks entirely during downturns'],'c','Graham\'s point: Mr. Market is often irrational. When he\'s panicking (crash, selling good companies cheaply), rational investors buy. When he\'s euphoric (bubble, overpaying), rational investors sell or wait.'),
  Q('q5','A stock\'s short-term price is driven primarily by:',['Precise fundamental analysis by institutional analysts','Sentiment, expectations, and psychological factors including fear and greed','The company\'s quarterly dividend','Annual earnings reports'],'b','In the short term, psychology and expectations dominate stock prices. In the long term, fundamentals prevail. This disconnect creates opportunities for patient investors who wait for emotion-driven mispricings.'),
]
),

L('stocks-1-6','stocks-1','stocks',6,'Bulls, Bears & Market Cycles','5 min',
'The market moves in cycles — and investors who understand the pattern navigate crashes with confidence instead of panic.',
`Every investor will live through multiple market cycles. Understanding what they are — and how to navigate them — separates the investors who build wealth from those who destroy it through panic.

A bull market is a period of rising prices, generally defined as a 20%+ gain from a recent low. Bull markets are characterized by economic growth, rising corporate earnings, investor optimism, and increasing employment.

A bear market is a decline of 20%+ from a recent high. Bear markets are characterized by economic contraction (often recession), falling earnings, pessimism, rising unemployment.

Historical US bull and bear markets:
- 1987: Black Monday (bear lasted ~3 months)
- 2000-2002: Dot-com bust (-49%, lasted 2.5 years)
- 2008-2009: Financial crisis (-57%, lasted 1.5 years)
- 2020: COVID crash (-34%, lasted just 33 days — fastest bear ever)
- 2022: Rate hike bear (-27%, lasted about 9 months)

Average bear market: -38%, lasting about 9 months. Average bull market: +159%, lasting about 5.5 years.

The four market cycle phases (based on the Dow Theory and Wall Street Cycle):

Phase 1 - Accumulation: Prices at bottom. Smart money (institutional investors) quietly buying. Most retail investors are fearful or exhausted. Low volume, sideways price action.

Phase 2 - Markup (Bull Market): Prices rising strongly. News turns positive. Retail investors start buying. Momentum builds. FOMO sets in. This phase has the majority of bull market gains.

Phase 3 - Distribution: Prices peak. Smart money quietly selling to late-arriving retail investors. Enthusiasm is maximum. Most bearish signs begin appearing.

Phase 4 - Decline (Bear Market): Prices falling. Panic selling. Media coverage turns very negative. Retail investors selling at the worst time. Eventually leads back to Phase 1.

The most important rule of market cycles: buy when everyone is fearful, sell (or at least don't buy) when everyone is euphoric. This is what Buffett means by "be greedy when others are fearful."

The biggest danger: behavioral finance research shows retail investors consistently buy near market peaks (when news is best and everyone's talking about stocks) and sell near market bottoms (when news is worst and everyone's talking about the crash). The average retail investor significantly underperforms the index because of this timing behavior.

The solution is simple but psychologically hard: automate contributions, ignore daily news, hold through cycles. Time IN the market beats timING the market.`,
[
  {id:'fc1',front:'What defines a bull market vs bear market?',back:'Bull market: 20%+ price rise from a recent low. Characterized by economic growth, rising earnings, optimism. Bear market: 20%+ decline from a recent high. Associated with recession, falling earnings, pessimism.'},
  {id:'fc2',front:'What are the four phases of a market cycle?',back:'1. Accumulation: smart money buys at bottom, retail fearful\n2. Markup/Bull: prices rise strongly, retail enters\n3. Distribution: smart money sells to late retail buyers at top\n4. Decline/Bear: prices fall, panic selling, leads back to #1'},
  {id:'fc3',front:'What has been the average bear market length and depth?',back:'Average bear market: decline of ~38%, lasting about 9 months. But range is huge: 2020 COVID lasted just 33 days (-34%); 2000-02 dot-com lasted 2.5 years (-49%); 2008-09 lasted 1.5 years (-57%).'},
  {id:'fc4',front:'What is the most common behavioral mistake during market cycles?',back:'Buying near peaks (when news is great and stocks feel safe) and selling near bottoms (when news is terrible and stocks feel dangerous). This is the #1 way retail investors underperform the index.'},
  {id:'fc5',front:'What does "buy when fearful, sell when greedy" mean?',back:'Warren Buffett\'s contrarian rule. Best time to buy: when markets have crashed and everyone is panicking (fear = lower prices). Worst time to buy: when everyone is excited and stocks are hot (greed = higher prices).'},
  {id:'fc6',front:'What is a market correction?',back:'A 10-20% decline from a recent high. Less severe than a bear market (which is 20%+). Corrections happen roughly every 1-2 years on average. Normal and healthy — they shake out speculators and reset valuations.'},
  {id:'fc7',front:'What is the VIX (Volatility Index)?',back:'The "fear gauge" of the market. Measures expected volatility based on S&P 500 options pricing. High VIX (>30) = extreme fear and volatility. Low VIX (<15) = complacency. Historically, high-VIX periods are good buying opportunities.'},
  {id:'fc8',front:'What does "time in the market vs timing the market" mean?',back:'Staying invested through cycles (time in market) produces better returns than trying to dodge bear markets (timing). Missing the 10 best days in any 20-year period typically cuts returns in half. You can\'t time the market reliably.'},
],
[
  {id:'cycle',label:'Market Cycle',type:'definition',x:300,y:200},
  {id:'bull',label:'Bull Market',type:'definition',x:150,y:100},
  {id:'bear',label:'Bear Market',type:'risk',x:450,y:100},
  {id:'accum',label:'Accumulation',type:'mechanism',x:100,y:300},
  {id:'markup',label:'Markup Phase',type:'mechanism',x:250,y:330},
  {id:'dist',label:'Distribution',type:'mechanism',x:380,y:330},
  {id:'decline',label:'Decline',type:'mechanism',x:500,y:300},
  {id:'behavior',label:'Investor Behavior',type:'risk',x:300,y:400},
],
[
  {from:'cycle',to:'bull',label:'up phase'},
  {from:'cycle',to:'bear',label:'down phase'},
  {from:'accum',to:'markup',label:'leads to'},{from:'markup',to:'dist',label:'leads to'},
  {from:'dist',to:'decline',label:'leads to'},{from:'decline',to:'accum',label:'leads to'},
  {from:'behavior',to:'cycle',label:'amplifies'},
],
[
  Q('q1','A bear market is officially defined as:',['A decline of more than 10% from a high','A period when most stocks pay no dividends','A decline of 20% or more from a recent high','Any period of negative economic growth'],'c','Bear market = 20%+ decline from recent high. A 10-19% decline is called a "correction." The 20% threshold is the official definition used by most financial institutions.'),
  Q('q2','During the accumulation phase of a market cycle:',['Retail investors are enthusiastically buying','Prices are near peaks and news is excellent','Smart money is quietly buying while most investors are fearful or exhausted','All economic indicators are turning positive'],'c','Accumulation: after a bear market bottom. Prices are low, sentiment is negative, retail investors are exhausted or fearful. Institutional/smart money quietly accumulates before the bull market begins.'),
  Q('q3','The "distribution phase" is characterized by:',['Prices at historical lows with maximum pessimism','Institutional investors quietly selling to late-arriving retail buyers at or near market peaks','Strong economic data and rising employment','Central bank rate cuts'],'b','Distribution: market is near a top. Smart money (having bought during accumulation) sells to retail investors arriving late, driven by FOMO. Maximum optimism, news is great, but smart money is exiting.'),
  Q('q4','Missing just the 10 best market days over a 20-year period typically:',['Has minimal impact on long-term returns','Cuts your total returns roughly in half','Only matters if you\'re near retirement','Improves your returns by avoiding volatility'],'b','Research consistently shows missing the 10 best days over 20 years roughly halves final returns. Crucially, the best days often cluster during or just after the worst periods — making market timing doubly dangerous.'),
  Q('q5','The VIX at 40 (vs normal 15-20) signals:',['Great time to sell all stocks','Extreme fear in the market — historically a buying opportunity','The market will definitely keep falling','Low volatility ahead'],'b','High VIX = extreme fear, large option premiums. Historically, very high VIX periods (2008 crisis, March 2020 COVID) have been excellent buying opportunities for long-term investors willing to buy during peak panic.'),
]
),

];

function gen(d) {
  return `import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: '${d.id}',
  courseId: '${d.courseId}',
  pathId: '${d.pathId}',
  order: ${d.order},
  title: ${JSON.stringify(d.title)},
  duration: '${d.duration}',
  description: ${JSON.stringify(d.description)},
  videoScript: ${JSON.stringify(d.script)},
  flashcards: ${JSON.stringify(d.cards, null, 4)},
  conceptMap: {
    nodes: ${JSON.stringify(d.nodes, null, 4)},
    edges: ${JSON.stringify(d.edges, null, 4)},
  },
  quiz: ${JSON.stringify(d.quiz, null, 4)},
};

export default lesson;
`;
}

for (const l of all) {
  writeFileSync(join(DIR, `${l.id}.ts`), gen(l));
  console.log(`✓ ${l.id}`);
}
console.log(`\nDone: ${all.length} files.`);
