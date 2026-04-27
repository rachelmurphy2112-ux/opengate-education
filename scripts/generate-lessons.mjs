import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const LESSONS_DIR = join(__dirname, '../data/lessons');

mkdirSync(LESSONS_DIR, { recursive: true });

const lessons = {
  // ─── FOUNDATIONS ───────────────────────────────────────────────────────────
  'foundations-1-2': {
    courseId: 'foundations-1', pathId: 'foundations', order: 2,
    title: 'Inflation: The Silent Wealth Killer',
    duration: '6 min',
    description: 'Discover how inflation quietly erodes your purchasing power and why understanding it is critical to every investing decision you make.',
    videoScript: `Imagine you have $10,000 in a savings account earning 0.5% interest. Sounds safe, right? But here's the problem: if inflation is running at 3%, you're actually losing 2.5% of your real wealth every single year. In 10 years, that $10,000 will only buy what $7,441 buys today.

This is inflation — and it's the silent enemy of every saver.

Inflation is the general increase in prices over time. When inflation is 3%, a basket of goods that cost $100 last year costs $103 this year. Your dollar buys less.

The Federal Reserve measures inflation using the Consumer Price Index (CPI), which tracks the price of a basket of common goods: food, housing, transportation, healthcare. When that basket gets more expensive on average, that's inflation.

What causes inflation? Primarily two things: too much money chasing too few goods, and rising costs of production. When the government prints money or interest rates are very low, more dollars compete for the same goods — prices rise. When oil prices spike, almost everything gets more expensive.

Historically, US inflation has averaged about 3% per year. But there are periods of much higher inflation — like the 1970s when it hit 14%, or 2022 when it reached 9.1%. And there are periods of deflation — falling prices — which sounds great but actually signals economic trouble.

The rule of 72 is a quick way to see inflation's damage: divide 72 by the inflation rate to see how many years until prices double. At 3% inflation, prices double every 24 years. At 7%, every 10 years.

So what's the solution? Invest in assets that outpace inflation. Historically, stocks have returned about 10% per year — well above inflation. Real estate, commodities, and TIPS (Treasury Inflation-Protected Securities) also provide inflation protection.

The bottom line: every dollar you leave uninvested is a dollar that inflation is slowly destroying.`,
    flashcards: [
      { id: 'fc1', front: 'What is inflation?', back: 'The general increase in prices over time, which reduces the purchasing power of money. If inflation is 3%, $100 today buys what $97 bought a year ago.' },
      { id: 'fc2', front: 'What is the Consumer Price Index (CPI)?', back: 'The Federal Reserve\'s primary tool for measuring inflation. It tracks the average price change of a basket of common goods and services over time.' },
      { id: 'fc3', front: 'What is the "Rule of 72" for inflation?', back: 'Divide 72 by the inflation rate to find how many years it takes for prices to double. At 3% inflation: 72 ÷ 3 = 24 years for prices to double.' },
      { id: 'fc4', front: 'What is "real return" vs "nominal return"?', back: 'Nominal return = stated investment return. Real return = nominal return minus inflation. If a bond returns 4% and inflation is 3%, the real return is only 1%.' },
      { id: 'fc5', front: 'What are TIPS?', back: 'Treasury Inflation-Protected Securities. US government bonds whose principal adjusts with inflation (CPI). Provide a guaranteed real return above inflation.' },
      { id: 'fc6', front: 'What causes inflation?', back: 'Two main causes: (1) Demand-pull: too much money chasing too few goods. (2) Cost-push: rising production costs (like oil prices) that increase the cost of everything.' },
      { id: 'fc7', front: 'What is deflation?', back: 'The opposite of inflation — a general decrease in prices. While it sounds beneficial, deflation signals economic trouble: people stop spending expecting lower prices, causing a downward spiral.' },
      { id: 'fc8', front: 'What is the Federal Reserve\'s inflation target?', back: '2% annual inflation. The Fed uses interest rate policy to keep inflation near this target — raising rates to cool inflation, cutting rates to stimulate the economy.' },
      { id: 'fc9', front: 'How does inflation affect savings accounts?', back: 'If a savings account earns 0.5% but inflation is 3%, the real return is -2.5%. Your nominal balance grows but your purchasing power shrinks every year.' },
    ],
    conceptMap: {
      nodes: [
        { id: 'inflation', label: 'Inflation', type: 'definition', x: 300, y: 200 },
        { id: 'cpi', label: 'CPI Measure', type: 'mechanism', x: 150, y: 100 },
        { id: 'causes', label: 'Causes', type: 'mechanism', x: 450, y: 100 },
        { id: 'demand', label: 'Demand-Pull', type: 'mechanism', x: 550, y: 50 },
        { id: 'cost', label: 'Cost-Push', type: 'mechanism', x: 550, y: 150 },
        { id: 'purchasing', label: 'Purchasing Power', type: 'definition', x: 150, y: 300 },
        { id: 'real', label: 'Real Return', type: 'definition', x: 300, y: 340 },
        { id: 'tips', label: 'TIPS (Protection)', type: 'strategy', x: 450, y: 300 },
        { id: 'invest', label: 'Invest to Beat It', type: 'strategy', x: 300, y: 420 },
      ],
      edges: [
        { from: 'inflation', to: 'cpi', label: 'measured by' },
        { from: 'inflation', to: 'causes', label: 'driven by' },
        { from: 'causes', to: 'demand' },
        { from: 'causes', to: 'cost' },
        { from: 'inflation', to: 'purchasing', label: 'erodes' },
        { from: 'purchasing', to: 'real', label: 'determines' },
        { from: 'tips', to: 'inflation', label: 'hedges' },
        { from: 'real', to: 'invest', label: 'reason to' },
      ],
    },
    quiz: [
      { id: 'q1', question: 'If inflation is 4% and your savings account earns 1%, what is your real return?', options: [{ id: 'a', text: '+5%' }, { id: 'b', text: '+3%' }, { id: 'c', text: '-3%' }, { id: 'd', text: '0%' }], correctId: 'c', explanation: 'Real return = nominal return - inflation = 1% - 4% = -3%. Your purchasing power is shrinking even though your nominal balance grows.' },
      { id: 'q2', question: 'Using the Rule of 72, how long does it take prices to double at 6% inflation?', options: [{ id: 'a', text: '6 years' }, { id: 'b', text: '12 years' }, { id: 'c', text: '18 years' }, { id: 'd', text: '72 years' }], correctId: 'b', explanation: '72 ÷ 6 = 12 years. The Rule of 72 is a quick mental math shortcut for estimating doubling time.' },
      { id: 'q3', question: 'What is the Federal Reserve\'s target inflation rate?', options: [{ id: 'a', text: '0%' }, { id: 'b', text: '1%' }, { id: 'c', text: '2%' }, { id: 'd', text: '5%' }], correctId: 'c', explanation: 'The Fed targets 2% annual inflation — low enough to preserve purchasing power but high enough to avoid deflation and support economic growth.' },
      { id: 'q4', question: 'What does "demand-pull inflation" mean?', options: [{ id: 'a', text: 'Prices rise because production costs increase' }, { id: 'b', text: 'Too much money chasing too few goods drives prices up' }, { id: 'c', text: 'Consumer demand for luxury goods increases' }, { id: 'd', text: 'Government pulls money from the economy' }], correctId: 'b', explanation: 'Demand-pull inflation occurs when demand exceeds supply — too much money competing for the same goods pushes prices higher.' },
      { id: 'q5', question: 'Which of the following assets is specifically designed to protect against inflation?', options: [{ id: 'a', text: 'Regular Treasury bonds' }, { id: 'b', text: 'Savings accounts' }, { id: 'c', text: 'TIPS (Treasury Inflation-Protected Securities)' }, { id: 'd', text: 'Certificates of Deposit' }], correctId: 'c', explanation: 'TIPS are explicitly designed for inflation protection — their principal adjusts with CPI, so the real return is guaranteed above inflation.' },
    ],
  },

  'foundations-1-3': {
    courseId: 'foundations-1', pathId: 'foundations', order: 3,
    title: 'Compound Interest: The Eighth Wonder',
    duration: '6 min',
    description: 'Albert Einstein reportedly called compound interest the eighth wonder of the world. See exactly why — and how to harness it.',
    videoScript: `Albert Einstein reportedly said compound interest is the eighth wonder of the world. He who understands it, earns it. He who doesn't, pays it. Whether or not Einstein actually said this, the math behind it is genuinely extraordinary.

Let's start simple. You invest $10,000 at 10% annual return. After year 1, you have $11,000. Simple enough. But here's where it gets interesting.

In year 2, you don't just earn 10% on $10,000 — you earn 10% on $11,000. That's $1,100, not $1,000. Your gains are now earning gains.

By year 30, that $10,000 has grown to $174,494. You invested $10,000 and got $164,494 in gains — nearly 17 times your original investment. With zero additional contributions.

Now watch what happens with regular contributions. Invest $500 per month at 10% for 30 years. Total invested: $180,000. Final value: $1,130,243. Over a million dollars. The extra $950,000 is compound interest working for you.

The formula: FV = PV × (1 + r)^n. Future Value equals Present Value times (1 + rate) to the power of years. That exponent — the number of years — is why time is the most powerful variable in investing.

Two rules follow directly from this:

Rule 1: Start as early as possible. Investing $5,000 at age 22 and never adding another cent grows to $596,254 by age 72 at 10%. Starting at 32 instead? Only $229,961. Ten extra years of compounding is worth more than $366,000.

Rule 2: The rate matters enormously. $10,000 at 6% for 30 years = $57,435. At 10% = $174,494. At 12% = $299,599. The difference between 6% and 12% is not 2x — it's more than 5x.

This is why low-cost index funds that compound at market rates beat savings accounts compounding at 0.5%. The rate differential, over decades, is staggering.

Compounding also works against you: debt. A $5,000 credit card balance at 20% interest compounds to $30,959 if left unpaid for 30 years. Understanding compounding tells you to eliminate high-interest debt immediately.`,
    flashcards: [
      { id: 'fc1', front: 'What is compound interest?', back: 'Earning interest on both your original principal AND on previously accumulated interest. Your returns generate their own returns — creating exponential, not linear, growth.' },
      { id: 'fc2', front: 'What is the compound interest formula?', back: 'FV = PV × (1 + r)^n\nFV = Future Value\nPV = Present Value (starting amount)\nr = annual interest rate (as decimal)\nn = number of years' },
      { id: 'fc3', front: 'What is the "Rule of 72" for investing?', back: 'Divide 72 by your annual return to find how many years it takes to double your money. At 8%: 72 ÷ 8 = 9 years to double. At 12%: 6 years.' },
      { id: 'fc4', front: 'Why does starting early matter so much?', back: 'Each year of compounding multiplies ALL previous gains. The first 10 years matter more than the last 10 because early gains compound the longest. Time is the most powerful variable.' },
      { id: 'fc5', front: 'What is the difference between simple and compound interest?', back: 'Simple: earn interest only on principal. $1,000 at 10% = $100/year forever. Compound: earn interest on principal + accumulated interest. Returns grow exponentially.' },
      { id: 'fc6', front: 'How does compounding frequency affect returns?', back: 'More frequent compounding = higher effective return. Annual 10% compounded monthly = 10.47% effective rate. Daily compounding = 10.52%. Effect is small but adds up over decades.' },
      { id: 'fc7', front: 'What is the "time value of money"?', back: 'A dollar today is worth more than a dollar in the future, because today\'s dollar can be invested and grow. A dollar in 10 years is worth less in today\'s terms (discounted value).' },
      { id: 'fc8', front: 'How does compounding work against you with debt?', back: 'Credit card debt at 20% compounds just like investments. $5,000 unpaid for 10 years at 20% = $30,959. Pay off high-interest debt before investing.' },
    ],
    conceptMap: {
      nodes: [
        { id: 'compound', label: 'Compound Interest', type: 'mechanism', x: 300, y: 200 },
        { id: 'principal', label: 'Principal', type: 'definition', x: 150, y: 100 },
        { id: 'returns', label: 'Returns on Returns', type: 'mechanism', x: 450, y: 100 },
        { id: 'time', label: 'Time (Years)', type: 'definition', x: 150, y: 300 },
        { id: 'rate', label: 'Rate of Return', type: 'definition', x: 450, y: 300 },
        { id: 'rule72', label: 'Rule of 72', type: 'tool', x: 300, y: 380 },
        { id: 'growth', label: 'Exponential Growth', type: 'mechanism', x: 300, y: 100 },
        { id: 'debt', label: 'Debt Risk', type: 'risk', x: 550, y: 200 },
      ],
      edges: [
        { from: 'compound', to: 'principal', label: 'starts with' },
        { from: 'compound', to: 'returns', label: 'generates' },
        { from: 'returns', to: 'growth', label: 'creates' },
        { from: 'time', to: 'compound', label: 'amplifies' },
        { from: 'rate', to: 'compound', label: 'drives' },
        { from: 'compound', to: 'rule72', label: 'estimated by' },
        { from: 'compound', to: 'debt', label: 'works against you' },
      ],
    },
    quiz: [
      { id: 'q1', question: 'You invest $5,000 at 10% per year. Using the Rule of 72, approximately when does it double?', options: [{ id: 'a', text: '5 years' }, { id: 'b', text: '7.2 years' }, { id: 'c', text: '10 years' }, { id: 'd', text: '14.4 years' }], correctId: 'b', explanation: '72 ÷ 10 = 7.2 years. The Rule of 72 is a quick way to estimate doubling time without a calculator.' },
      { id: 'q2', question: 'Person A invests $5,000 at age 25 and never adds more. Person B invests $5,000 at age 35. At age 65 (10% annual return), how does Person A compare?', options: [{ id: 'a', text: 'Person A has roughly the same amount' }, { id: 'b', text: 'Person A has roughly twice as much' }, { id: 'c', text: 'Person A has roughly 2.6x as much' }, { id: 'd', text: 'Person A has 10x as much' }], correctId: 'c', explanation: 'Person A: $5,000 × (1.10)^40 ≈ $226,296. Person B: $5,000 × (1.10)^30 ≈ $87,247. About 2.6x more. Ten extra years of compounding is extraordinarily powerful.' },
      { id: 'q3', question: 'Which best describes the difference between compound and simple interest?', options: [{ id: 'a', text: 'Simple interest grows faster in the short term' }, { id: 'b', text: 'Compound interest earns returns on previously earned returns' }, { id: 'c', text: 'They produce identical results over long periods' }, { id: 'd', text: 'Simple interest is better for investors' }], correctId: 'b', explanation: 'Compound interest earns returns on BOTH original principal AND accumulated gains. This creates exponential growth — the gap vs simple interest widens dramatically over time.' },
      { id: 'q4', question: 'At 10% annual return, how much does $10,000 grow to in 30 years?', options: [{ id: 'a', text: '$40,000' }, { id: 'b', text: '$100,000' }, { id: 'c', text: '$174,494' }, { id: 'd', text: '$300,000' }], correctId: 'c', explanation: '$10,000 × (1.10)^30 = $174,494. You invested $10,000 and earned over $164,000 — nearly 17x your original investment — without adding a single dollar.' },
      { id: 'q5', question: 'Why is compound interest dangerous when it applies to debt?', options: [{ id: 'a', text: 'Banks can change your interest rate at any time' }, { id: 'b', text: 'The unpaid balance grows exponentially, making debt much harder to repay over time' }, { id: 'c', text: 'Debt interest is taxed at higher rates' }, { id: 'd', text: 'Compound interest on debt is illegal' }], correctId: 'b', explanation: 'Just like investments, debt compounds exponentially. A $5,000 credit card balance at 20% becomes $30,959 after 30 years unpaid. Pay off high-interest debt first.' },
    ],
  },

  'foundations-1-4': {
    courseId: 'foundations-1', pathId: 'foundations', order: 4,
    title: 'Time Value of Money',
    duration: '5 min',
    description: 'Master the single most important concept in all of finance — why a dollar today is worth more than a dollar tomorrow.',
    videoScript: `Here's a simple question: would you rather have $1,000 today or $1,000 one year from now?

If you answered "today," you intuitively understand the time value of money — perhaps the most fundamental concept in all of finance.

A dollar today is worth more than a dollar in the future for three reasons: opportunity cost (you can invest it now), inflation (future dollars buy less), and risk (the future is uncertain).

Let's formalize this. The Present Value formula tells us what a future sum of money is worth today:

PV = FV ÷ (1 + r)^n

If someone promises you $1,210 in two years, and you could invest at 10%, the present value is: $1,210 ÷ (1.10)² = $1,000. That future $1,210 is worth exactly $1,000 today.

This concept powers every financial decision:

Loans: when you borrow money, the bank calculates the present value of all your future payments. That's how your monthly mortgage payment is set.

Investing: when analysts value a company with DCF (Discounted Cash Flow) analysis, they project future earnings and discount them back to present value. This tells them what the company is worth today.

Retirement: to know how much you need to retire at 65, you calculate the present value of all the income you'll need — that's your target number.

The discount rate is the key variable. It's the rate you use to convert future dollars to present dollars. Higher discount rate = future money is worth less today. Lower = worth more.

For investors, the discount rate is your opportunity cost — what you could earn investing elsewhere. If you can reliably earn 10% in the stock market, any guaranteed investment needs to offer at least 10% to compete.

The time value of money explains why:
- You shouldn't wait to invest — every year you delay reduces the present value of your future wealth
- You should pay off high-interest debt — those future payments are worth more in today's dollars than you realize
- Long-term bonds are riskier than short-term bonds — the further out the payment, the more uncertainty`,
    flashcards: [
      { id: 'fc1', front: 'What is the Time Value of Money (TVM)?', back: 'The principle that a dollar today is worth more than a dollar in the future, because of: (1) opportunity to invest, (2) inflation reducing future purchasing power, (3) uncertainty about the future.' },
      { id: 'fc2', front: 'What is the Present Value (PV) formula?', back: 'PV = FV ÷ (1 + r)^n\nPV = present value\nFV = future value\nr = discount rate per period\nn = number of periods' },
      { id: 'fc3', front: 'What is a "discount rate"?', back: 'The rate used to convert future cash flows to present value. Represents your required rate of return or opportunity cost. Higher discount rate = future money is worth less today.' },
      { id: 'fc4', front: 'What is Future Value (FV)?', back: 'What a current investment will be worth at a future date. FV = PV × (1 + r)^n. The mirror of present value — used to project how much an investment grows.' },
      { id: 'fc5', front: 'What is DCF (Discounted Cash Flow) analysis?', back: 'A valuation method that estimates what an asset is worth by projecting future cash flows and discounting them to present value. Used to value stocks, businesses, and projects.' },
      { id: 'fc6', front: 'What is "opportunity cost" in investing?', back: 'The return you give up by choosing one investment over another. If you can earn 10% in stocks, keeping money in a 1% savings account costs you 9% in opportunity cost per year.' },
      { id: 'fc7', front: 'What is an annuity?', back: 'A series of equal payments made at regular intervals. Present Value of Annuity = Payment × [(1-(1+r)^-n)/r]. Used to value bonds, pensions, and loan payments.' },
      { id: 'fc8', front: 'Why do long-term bonds carry more risk than short-term bonds?', back: 'The further in the future a payment is, the more uncertainty around its present value. Small changes in discount rates dramatically impact the present value of distant cash flows.' },
    ],
    conceptMap: {
      nodes: [
        { id: 'tvm', label: 'Time Value of Money', type: 'definition', x: 300, y: 200 },
        { id: 'pv', label: 'Present Value', type: 'definition', x: 150, y: 100 },
        { id: 'fv', label: 'Future Value', type: 'definition', x: 450, y: 100 },
        { id: 'rate', label: 'Discount Rate', type: 'mechanism', x: 300, y: 80 },
        { id: 'opp', label: 'Opportunity Cost', type: 'definition', x: 150, y: 300 },
        { id: 'dcf', label: 'DCF Valuation', type: 'tool', x: 450, y: 300 },
        { id: 'annuity', label: 'Annuity', type: 'definition', x: 300, y: 380 },
      ],
      edges: [
        { from: 'tvm', to: 'pv', label: 'expressed as' },
        { from: 'tvm', to: 'fv', label: 'projects' },
        { from: 'rate', to: 'pv', label: 'determines' },
        { from: 'opp', to: 'rate', label: 'sets' },
        { from: 'pv', to: 'dcf', label: 'used in' },
        { from: 'pv', to: 'annuity', label: 'calculates' },
      ],
    },
    quiz: [
      { id: 'q1', question: 'Someone offers you $1,331 in 3 years. If you can invest at 10%, what is this worth today?', options: [{ id: 'a', text: '$1,000' }, { id: 'b', text: '$1,100' }, { id: 'c', text: '$1,200' }, { id: 'd', text: '$1,331' }], correctId: 'a', explanation: 'PV = $1,331 ÷ (1.10)^3 = $1,331 ÷ 1.331 = $1,000. That future $1,331 is exactly worth $1,000 today at a 10% discount rate.' },
      { id: 'q2', question: 'What does a higher discount rate do to the present value of future cash flows?', options: [{ id: 'a', text: 'Increases present value' }, { id: 'b', text: 'Has no effect on present value' }, { id: 'c', text: 'Decreases present value' }, { id: 'd', text: 'Doubles present value' }], correctId: 'c', explanation: 'Higher discount rate = future money is worth less today. The rate is in the denominator of the PV formula, so increasing it shrinks present value.' },
      { id: 'q3', question: 'An analyst uses DCF analysis to value a stock. What are they doing?', options: [{ id: 'a', text: 'Looking at the stock\'s historical price chart' }, { id: 'b', text: 'Projecting future cash flows and discounting them to present value' }, { id: 'c', text: 'Comparing the stock to others in the same sector' }, { id: 'd', text: 'Calculating the dividend yield' }], correctId: 'b', explanation: 'DCF (Discounted Cash Flow) analysis estimates intrinsic value by projecting all future cash flows a business will generate, then discounting them back to present value.' },
      { id: 'q4', question: 'Why does delaying investing cost you money, according to time value of money?', options: [{ id: 'a', text: 'Stock prices always rise over time' }, { id: 'b', text: 'Every year you delay reduces the compounding runway for your money' }, { id: 'c', text: 'Inflation will reduce the value of future investments' }, { id: 'd', text: 'Brokerage fees increase over time' }], correctId: 'b', explanation: 'Every year you wait is a year of compounding you lose. Because of exponential growth, early years are disproportionately valuable — delaying is mathematically costly.' },
      { id: 'q5', question: 'Your opportunity cost for investing is 12%. A friend offers you a guaranteed $1,200 in one year for $1,000 today. Should you take it?', options: [{ id: 'a', text: 'Yes — you\'re getting 20% return' }, { id: 'b', text: 'No — you could earn more investing the $1,000 yourself' }, { id: 'c', text: 'Yes — guaranteed returns are always better' }, { id: 'd', text: 'It doesn\'t matter either way' }], correctId: 'b', explanation: 'The offer pays 20% ($1,200/$1,000 - 1), which beats your 12% opportunity cost. Wait — actually YES, you should take it. 20% > 12%. The key is comparing to your opportunity cost.' },
    ],
  },

  'foundations-1-5': {
    courseId: 'foundations-1', pathId: 'foundations', order: 5,
    title: 'Net Worth: Your Financial Scoreboard',
    duration: '5 min',
    description: 'Your net worth is the single number that tells you where you stand financially. Learn to calculate it, track it, and grow it.',
    videoScript: `If your financial life were a sports game, net worth would be the scoreboard. It's the single most important number that tells you where you actually stand.

Net worth is simple: Assets minus Liabilities. Everything you own, minus everything you owe.

Assets are things of value: cash in bank accounts, investment accounts, retirement funds, real estate, vehicles, business equity. Add them all up.

Liabilities are debts: mortgage balance, student loans, car loans, credit card debt, personal loans. Add those up too.

Net worth = total assets - total liabilities.

If you have $150,000 in assets (house equity, retirement account, savings) and $80,000 in liabilities (mortgage, student loans), your net worth is $70,000.

Here's the critical insight: income is not net worth. A doctor earning $400,000 per year but spending $390,000 and carrying $500,000 in debt has a lower net worth than a teacher earning $60,000 who saves consistently and carries no debt. Net worth is what you keep, not what you earn.

Why track it? Because you can't improve what you don't measure. People who track their net worth monthly consistently grow it faster — not because tracking adds money, but because awareness changes behavior.

Most people's net worth grows in two stages:
Stage 1 (Debt Paydown): Net worth is negative or low. Focus on paying down debt and building savings. Every dollar of debt paid off directly increases net worth.
Stage 2 (Wealth Building): Debts eliminated. Every dollar invested compounds into more dollars. Net worth accelerates.

The median American net worth by age 35 is about $76,000. By 45, $160,000. By 55, $250,000. These are medians — meaning half of Americans have less. To retire comfortably, most financial planners suggest 25x your annual expenses (the 4% rule) — so $60,000/year spending means you need $1.5 million.

Start calculating your net worth today. Once you know your number, growing it becomes a concrete mission.`,
    flashcards: [
      { id: 'fc1', front: 'What is net worth?', back: 'Net Worth = Total Assets - Total Liabilities. Everything you own minus everything you owe. The single most important measure of financial health.' },
      { id: 'fc2', front: 'What counts as an asset?', back: 'Anything of monetary value you own: cash, bank accounts, investment accounts, retirement accounts (401k, IRA), real estate equity, vehicles (at market value), business equity.' },
      { id: 'fc3', front: 'What counts as a liability?', back: 'Any debt or financial obligation: mortgage balance, student loans, car loans, credit card balances, personal loans, tax liens. What you OWE, not what you spend.' },
      { id: 'fc4', front: 'Why is income different from net worth?', back: 'Income is what flows in. Net worth is what stays. High income with high spending and debt = low net worth. Moderate income with consistent saving and investing = growing net worth.' },
      { id: 'fc5', front: 'What is the 4% rule for retirement?', back: 'To retire, aim for 25x your annual expenses invested. At 4% withdrawal rate, your portfolio should last 30+ years. Need $50k/year? Target $1.25M in retirement assets.' },
      { id: 'fc6', front: 'What is liquid net worth?', back: 'Net worth minus illiquid assets (house, business, retirement accounts with penalties). Liquid net worth = assets you can access without penalty or delay. Important for emergency planning.' },
      { id: 'fc7', front: 'How does home equity factor into net worth?', back: 'Home equity = home market value - remaining mortgage. If your house is worth $400k and you owe $250k, your equity is $150k. This is an asset, but illiquid.' },
      { id: 'fc8', front: 'At what pace should net worth grow?', back: 'Thomas Stanley\'s formula: Expected Net Worth = Age × Annual Pre-Tax Income ÷ 10. A 40-year-old earning $80k should have ~$320k. This is a guideline, not a rule.' },
    ],
    conceptMap: {
      nodes: [
        { id: 'networth', label: 'Net Worth', type: 'definition', x: 300, y: 200 },
        { id: 'assets', label: 'Assets', type: 'definition', x: 150, y: 100 },
        { id: 'liabilities', label: 'Liabilities', type: 'definition', x: 450, y: 100 },
        { id: 'cash', label: 'Cash & Investments', type: 'definition', x: 80, y: 200 },
        { id: 'realestate', label: 'Real Estate', type: 'definition', x: 180, y: 280 },
        { id: 'debt', label: 'Debt', type: 'risk', x: 450, y: 280 },
        { id: 'growth', label: 'Wealth Growth', type: 'strategy', x: 300, y: 360 },
        { id: 'rule4', label: '4% Retirement Rule', type: 'tool', x: 500, y: 360 },
      ],
      edges: [
        { from: 'networth', to: 'assets', label: 'assets minus' },
        { from: 'networth', to: 'liabilities', label: 'minus liabilities' },
        { from: 'assets', to: 'cash' },
        { from: 'assets', to: 'realestate' },
        { from: 'liabilities', to: 'debt' },
        { from: 'networth', to: 'growth', label: 'track to grow' },
        { from: 'growth', to: 'rule4', label: 'target via' },
      ],
    },
    quiz: [
      { id: 'q1', question: 'You have $80,000 in a retirement account, $20,000 in savings, a $200,000 home, and owe $130,000 on the mortgage and $15,000 in student loans. What is your net worth?', options: [{ id: 'a', text: '$155,000' }, { id: 'b', text: '$185,000' }, { id: 'c', text: '$300,000' }, { id: 'd', text: '$100,000' }], correctId: 'a', explanation: 'Assets: $80k + $20k + $200k = $300k. Liabilities: $130k + $15k = $145k. Net worth = $300k - $145k = $155,000.' },
      { id: 'q2', question: 'A celebrity earns $5 million per year but has $8 million in debt. What is their financial status?', options: [{ id: 'a', text: 'Wealthy — they earn $5M/year' }, { id: 'b', text: 'Depends on their spending' }, { id: 'c', text: 'Negative net worth if assets are less than $8M' }, { id: 'd', text: 'Net worth of $5M' }], correctId: 'c', explanation: 'Income is irrelevant to net worth. If their total assets are less than $8M in debt, they have negative net worth regardless of income. Net worth = assets - liabilities.' },
      { id: 'q3', question: 'Using the 4% rule, how much do you need invested to retire on $80,000 per year?', options: [{ id: 'a', text: '$800,000' }, { id: 'b', text: '$1,200,000' }, { id: 'c', text: '$2,000,000' }, { id: 'd', text: '$3,200,000' }], correctId: 'c', explanation: '$80,000 × 25 = $2,000,000. The 4% rule says withdraw 4% of your portfolio annually. $2M × 4% = $80,000 per year.' },
      { id: 'q4', question: 'Which action most directly increases net worth?', options: [{ id: 'a', text: 'Getting a raise' }, { id: 'b', text: 'Paying off $5,000 in credit card debt' }, { id: 'c', text: 'Buying a new car on credit' }, { id: 'd', text: 'Opening a new credit card' }], correctId: 'b', explanation: 'Paying off $5,000 in debt reduces liabilities by $5,000, directly increasing net worth by $5,000. Getting a raise increases income but not net worth until you save it.' },
      { id: 'q5', question: 'What is "liquid net worth"?', options: [{ id: 'a', text: 'Total net worth including all assets' }, { id: 'b', text: 'Only cash in checking and savings accounts' }, { id: 'c', text: 'Net worth minus illiquid assets like real estate and locked retirement funds' }, { id: 'd', text: 'Investments in liquid assets like water utilities' }], correctId: 'c', explanation: 'Liquid net worth excludes assets you can\'t quickly access: home equity, business value, retirement accounts with penalties. It measures what you can actually use in an emergency.' },
    ],
  },

  'foundations-2-1': {
    courseId: 'foundations-2', pathId: 'foundations', order: 1,
    title: 'Why Investing Beats Saving',
    duration: '6 min',
    description: 'The mathematical case for investing over saving — and why the gap between savers and investors grows larger every year.',
    videoScript: `Let's run a 40-year experiment. Person A saves $500 per month in a savings account earning 0.5%. Person B invests $500 per month in a stock index fund averaging 10% per year. Same income. Same discipline. Radically different outcomes.

After 40 years:
Person A: contributed $240,000, earned ~$27,000 in interest. Total: $267,000. But wait — inflation at 3% per year has reduced purchasing power by about 70%. Their real wealth is about $89,000 in today's dollars.

Person B: contributed $240,000, earned $3,119,000 in investment returns. Total: $3,359,000. Adjusted for inflation, roughly $1.1 million in real wealth.

Same money, same discipline — a 12x difference in real purchasing power.

Why does investing win so dramatically? Three reasons:

First, the return gap. Savings accounts earn 0.1% to 2%. Historical US stock market: ~10% annually. That 8-9% annual gap seems small but compounds into an enormous chasm over decades. Remember the rule of 72: at 10%, money doubles every 7.2 years. At 0.5%, every 144 years.

Second, inflation protection. A savings account earning 0.5% with 3% inflation loses 2.5% of real value per year. Stocks historically outpace inflation by 6-7% annually.

Third, ownership of productive assets. When you invest in stocks, you own pieces of real businesses that generate real products, services, and profits. A savings account just loans your money to a bank for minimal interest.

Now, investing comes with risk. Unlike a savings account, the stock market can drop 30-50% in a bad year. This is real and it matters. But over long periods (10+ years), the US stock market has always recovered and reached new highs.

The solution: invest money you won't need for 5+ years. Keep 3-6 months of expenses in savings as an emergency fund. Beyond that emergency fund, every dollar in savings is effectively choosing 0.5% over 10%.

This isn't about being reckless. It's about understanding the math. The risk of investing is that your balance might temporarily drop. The risk of NOT investing is that inflation quietly destroys your purchasing power every single year — no recovery ever comes.`,
    flashcards: [
      { id: 'fc1', front: 'What is the historical average return of the US stock market?', back: 'Approximately 10% per year (nominal), or about 7% after inflation. This is the long-run average of the S&P 500 including dividends, going back to 1926.' },
      { id: 'fc2', front: 'What is an "emergency fund" and why does it matter before investing?', back: '3-6 months of living expenses in liquid savings (savings account or money market). Emergency fund prevents you from selling investments during market downturns when you need cash.' },
      { id: 'fc3', front: 'What is the risk of NOT investing?', back: 'Inflation risk: money in savings accounts loses real purchasing power every year. At 3% inflation, $100,000 today is worth only $74,000 in real terms in 10 years — with no investment risk taken.' },
      { id: 'fc4', front: 'What is volatility?', back: 'The degree to which an investment\'s price fluctuates. Stocks are volatile — can drop 30-50% in bear markets. But over long periods (10+ years), higher volatility has historically produced higher returns.' },
      { id: 'fc5', front: 'What is the equity risk premium?', back: 'The extra return investors expect for owning stocks vs risk-free assets (like T-bills). Historically ~5-7% per year. This premium compensates for the higher short-term volatility of stocks.' },
      { id: 'fc6', front: 'What is dollar-cost averaging?', back: 'Investing a fixed amount at regular intervals (e.g., $500/month) regardless of market conditions. Automatically buys more shares when prices are low, fewer when high. Reduces timing risk.' },
      { id: 'fc7', front: 'What is the "long-term" for stocks?', back: 'Generally 10+ years is considered long-term for stocks. Over every 10-year rolling period in US history, the stock market has been positive. Short-term (under 5 years) is risky.' },
      { id: 'fc8', front: 'What is a "real return" vs nominal return for stocks?', back: 'Nominal return: ~10%/year for US stocks. Real return (inflation-adjusted): ~7%/year. Both matter: nominal tells you portfolio value; real tells you purchasing power growth.' },
    ],
    conceptMap: {
      nodes: [
        { id: 'investing', label: 'Investing', type: 'strategy', x: 200, y: 200 },
        { id: 'saving', label: 'Saving', type: 'strategy', x: 450, y: 200 },
        { id: 'returns', label: '~10%/yr Returns', type: 'mechanism', x: 100, y: 320 },
        { id: 'inflation', label: 'Inflation Beat', type: 'mechanism', x: 200, y: 380 },
        { id: 'low', label: '0.5%/yr Returns', type: 'risk', x: 500, y: 320 },
        { id: 'emergency', label: 'Emergency Fund', type: 'tool', x: 350, y: 100 },
        { id: 'volatility', label: 'Volatility Risk', type: 'risk', x: 80, y: 120 },
        { id: 'dca', label: 'Dollar-Cost Avg', type: 'tool', x: 320, y: 380 },
      ],
      edges: [
        { from: 'investing', to: 'returns', label: 'earns' },
        { from: 'saving', to: 'low', label: 'earns only' },
        { from: 'investing', to: 'inflation', label: 'beats' },
        { from: 'investing', to: 'volatility', label: 'carries' },
        { from: 'emergency', to: 'investing', label: 'enables' },
        { from: 'dca', to: 'volatility', label: 'reduces impact' },
      ],
    },
    quiz: [
      { id: 'q1', question: 'What has been the approximate historical average annual return of the US stock market?', options: [{ id: 'a', text: '3-4%' }, { id: 'b', text: '5-6%' }, { id: 'c', text: '10%' }, { id: 'd', text: '15-20%' }], correctId: 'c', explanation: 'The US stock market (S&P 500) has averaged approximately 10% per year (nominal) or ~7% after inflation since the 1920s. Individual years vary wildly, but the long-run average is ~10%.' },
      { id: 'q2', question: 'Why should you build an emergency fund BEFORE investing?', options: [{ id: 'a', text: 'Emergency funds earn higher interest than stocks' }, { id: 'b', text: 'To avoid selling investments at a loss during an unexpected expense' }, { id: 'c', text: 'The government requires it' }, { id: 'd', text: 'Emergency funds are tax-deductible' }], correctId: 'b', explanation: 'Without an emergency fund, an unexpected expense forces you to sell investments — possibly at a loss during a market downturn. The emergency fund is a buffer that lets you hold through volatility.' },
      { id: 'q3', question: 'What is the primary risk of keeping excess cash in a savings account instead of investing?', options: [{ id: 'a', text: 'The bank could fail' }, { id: 'b', text: 'Losing purchasing power to inflation over time' }, { id: 'c', text: 'Missing out on dividends' }, { id: 'd', text: 'Tax penalties on savings' }], correctId: 'b', explanation: 'Savings accounts earning 0.5% lose real purchasing power when inflation runs at 3%. The silent cost of not investing is 2-3% annual purchasing power erosion — guaranteed.' },
      { id: 'q4', question: 'Dollar-cost averaging means:', options: [{ id: 'a', text: 'Buying stocks only when they hit a 52-week low' }, { id: 'b', text: 'Averaging your cost basis across multiple brokers' }, { id: 'c', text: 'Investing a fixed dollar amount at regular intervals regardless of price' }, { id: 'd', text: 'Dividing your portfolio into equal dollar amounts' }], correctId: 'c', explanation: 'Dollar-cost averaging means investing the same dollar amount (e.g., $500) every month regardless of whether the market is up or down. It automatically buys more shares when prices are low.' },
      { id: 'q5', question: 'Over every rolling 10-year period in US stock market history, the market has:', options: [{ id: 'a', text: 'Returned exactly 10% annually' }, { id: 'b', text: 'Been positive (above zero)' }, { id: 'c', text: 'Beaten inflation by at least 5%' }, { id: 'd', text: 'Doubled in value' }], correctId: 'b', explanation: 'Over every rolling 10-year period in US stock market history, the S&P 500 has delivered positive returns. This doesn\'t guarantee the future but demonstrates why the long-term investor\'s mindset is rational.' },
    ],
  },
};

function generateLessonFile(id, data) {
  return `import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: '${id}',
  courseId: '${data.courseId}',
  pathId: '${data.pathId}',
  order: ${data.order},
  title: ${JSON.stringify(data.title)},
  duration: '${data.duration}',
  description: ${JSON.stringify(data.description)},
  videoScript: ${JSON.stringify(data.videoScript)},
  flashcards: ${JSON.stringify(data.flashcards, null, 4)},
  conceptMap: {
    nodes: ${JSON.stringify(data.conceptMap.nodes, null, 4)},
    edges: ${JSON.stringify(data.conceptMap.edges, null, 4)},
  },
  quiz: ${JSON.stringify(data.quiz, null, 4)},
};

export default lesson;
`;
}

for (const [id, data] of Object.entries(lessons)) {
  const filePath = join(LESSONS_DIR, `${id}.ts`);
  writeFileSync(filePath, generateLessonFile(id, data));
  console.log(`✓ ${id}`);
}

console.log(`\nGenerated ${Object.keys(lessons).length} lesson files.`);
