import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
const __dirname = dirname(fileURLToPath(import.meta.url));
const DIR = join(__dirname, '../data/lessons');
mkdirSync(DIR, { recursive: true });

// Compact lesson metadata: [id, courseId, pathId, order, title, duration, description]
const META = [
  ['stocks-2-1','stocks-2','stocks',1,'Reading an Income Statement','6 min','Learn to decode the document that shows exactly how much money a company made — and where it went.'],
  ['stocks-2-2','stocks-2','stocks',2,'Reading a Balance Sheet','6 min','Understand assets, liabilities, and equity — the snapshot of what a company owns and owes at any moment.'],
  ['stocks-2-3','stocks-2','stocks',3,'Reading a Cash Flow Statement','5 min','Why cash flow matters more than earnings — and how to find the real financial health of any business.'],
  ['stocks-2-4','stocks-2','stocks',4,'Key Ratios: P/E, P/B, PEG, ROE','6 min','The four most important financial ratios for stock analysis — what they mean and when to use them.'],
  ['stocks-2-5','stocks-2','stocks',5,'How to Value a Company (DCF Basics)','7 min','Build a discounted cash flow model to calculate what a business is truly worth today.'],
  ['stocks-2-6','stocks-2','stocks',6,'Earnings Reports & How to Read Them','5 min','Earnings season moves markets. Learn to read a report, parse the guidance, and react rationally.'],
  ['stocks-2-7','stocks-2','stocks',7,'Moats & Competitive Advantages','6 min','Warren Buffett\'s most important concept — the economic moat that protects a business from competition.'],
  ['stocks-3-1','stocks-3','stocks',1,'What Is Technical Analysis?','5 min','The philosophy behind reading price charts — when it works, when it doesn\'t, and how it differs from fundamental analysis.'],
  ['stocks-3-2','stocks-3','stocks',2,'Reading Candlestick Charts','5 min','Decode the most popular chart type in trading — each candle tells a story about the battle between buyers and sellers.'],
  ['stocks-3-3','stocks-3','stocks',3,'Support, Resistance & Trend Lines','5 min','Price levels where buyers and sellers repeatedly clash — the foundation of chart-based trading decisions.'],
  ['stocks-3-4','stocks-3','stocks',4,'Moving Averages (SMA, EMA)','5 min','Smooth out price noise to reveal the true trend — and use crossovers to time entries and exits.'],
  ['stocks-3-5','stocks-3','stocks',5,'RSI, MACD & Key Indicators','6 min','The two most widely used momentum indicators — how to read them and avoid the traps they set for beginners.'],
  ['stocks-3-6','stocks-3','stocks',6,'Volume Analysis','4 min','Volume is the lie detector of the stock market. Learn to use it to confirm or question every price move.'],
  ['stocks-4-1','stocks-4','stocks',1,'Value Investing (Buffett Approach)','7 min','The strategy that made Warren Buffett the greatest investor alive — buy wonderful businesses at fair prices.'],
  ['stocks-4-2','stocks-4','stocks',2,'Growth Investing','6 min','Find and own the companies growing faster than the market expects — and know when you\'ve overpaid.'],
  ['stocks-4-3','stocks-4','stocks',3,'Dividend Investing','5 min','Build an income stream from stocks that pay you to hold them — and how to evaluate dividend safety.'],
  ['stocks-4-4','stocks-4','stocks',4,'Momentum & Swing Trading','6 min','Shorter-term strategies that exploit trending price action — the mechanics and the risks.'],
  ['stocks-4-5','stocks-4','stocks',5,'Dollar-Cost Averaging','4 min','The simplest, most proven strategy for long-term wealth building — and the math that makes it work.'],
  ['etfs-1-1','etfs-1','etfs',1,'What Is an ETF?','5 min','Exchange-Traded Funds explained from first principles — why they exist and what makes them powerful.'],
  ['etfs-1-2','etfs-1','etfs',2,'What Is an Index Fund?','5 min','The investment vehicle that changed everything — and why owning the market beats picking stocks.'],
  ['etfs-1-3','etfs-1','etfs',3,'ETFs vs. Mutual Funds vs. Index Funds','5 min','Three similar-sounding products with important differences — which belongs in your portfolio.'],
  ['etfs-1-4','etfs-1','etfs',4,'How ETFs Are Structured and Traded','5 min','The creation/redemption mechanism that keeps ETF prices in line with their holdings.'],
  ['etfs-1-5','etfs-1','etfs',5,'Expense Ratios & Why They Matter','5 min','The silent return killer — how even tiny annual fees compound into massive losses over decades.'],
  ['etfs-2-1','etfs-2','etfs',1,'The Case for Passive Investing','6 min','The evidence is overwhelming: most active managers underperform the index after fees. Here\'s why.'],
  ['etfs-2-2','etfs-2','etfs',2,'Core ETFs Every Investor Should Know','5 min','VTI, VOO, VXUS, BND — the handful of ETFs that can build a complete, world-class portfolio.'],
  ['etfs-2-3','etfs-2','etfs',3,'Three-Fund Portfolio Strategy','5 min','One of the most elegant investing strategies ever devised — global diversification in three funds.'],
  ['etfs-2-4','etfs-2','etfs',4,'International Diversification with ETFs','5 min','Why owning only US stocks is a concentration risk — and how to add the rest of the world.'],
  ['etfs-2-5','etfs-2','etfs',5,'Bond ETFs for Stability','5 min','How to add ballast to your portfolio with bond ETFs — the choices and trade-offs.'],
  ['etfs-3-1','etfs-3','etfs',1,'Sector & Thematic ETFs','5 min','Target specific industries or themes — the opportunities and the risks of concentrated ETFs.'],
  ['etfs-3-2','etfs-3','etfs',2,'Factor Investing (Value, Growth, Momentum, Quality)','6 min','Academic factors that have historically driven excess returns — and how to capture them with ETFs.'],
  ['etfs-3-3','etfs-3','etfs',3,'Smart Beta & Factor ETFs','5 min','The middle ground between pure passive and active — rules-based strategies that target known factors.'],
  ['etfs-3-4','etfs-3','etfs',4,'Leveraged & Inverse ETFs','5 min','The most misunderstood products in ETF land — how they work, why they decay, and when they destroy wealth.'],
  ['bonds-1-1','bonds-1','bonds',1,'What Is a Bond?','5 min','The fundamental mechanics of a bond — how loans become tradeable securities and generate income.'],
  ['bonds-1-2','bonds-1','bonds',2,'Types of Bonds','5 min','Government, municipal, corporate, and agency bonds — the full landscape of fixed income.'],
  ['bonds-1-3','bonds-1','bonds',3,'Understanding Yield & Coupon Rates','5 min','The difference between what a bond promises and what it actually delivers — yield vs coupon explained.'],
  ['bonds-1-4','bonds-1','bonds',4,'Bond Prices vs. Interest Rates','5 min','The most important inverse relationship in finance — why bond prices fall when interest rates rise.'],
  ['bonds-1-5','bonds-1','bonds',5,'Credit Ratings & Default Risk','5 min','How agencies rate creditworthiness, what the ratings mean, and how to assess default risk.'],
  ['bonds-2-1','bonds-2','bonds',1,'Building a Bond Ladder','5 min','A systematic way to manage interest rate risk and ensure steady income from fixed-income investments.'],
  ['bonds-2-2','bonds-2','bonds',2,'Duration & Interest Rate Risk','6 min','The key metric for measuring a bond\'s sensitivity to rate changes — and how to use it.'],
  ['bonds-2-3','bonds-2','bonds',3,'Using Bonds to Balance a Portfolio','5 min','How the right bond allocation can reduce portfolio volatility without sacrificing long-term returns.'],
  ['bonds-2-4','bonds-2','bonds',4,'High-Yield Bonds: Risk vs. Reward','5 min','Junk bonds, fallen angels, and high-yield ETFs — the higher-risk, higher-return corner of fixed income.'],
  ['bonds-2-5','bonds-2','bonds',5,'TIPS & Inflation Protection','5 min','Treasury Inflation-Protected Securities — the only bond that guarantees a real return above inflation.'],
  ['realestate-1-1','realestate-1','realestate',1,'Why Real Estate as an Investment?','5 min','Four wealth-building mechanisms that make real estate unique among all asset classes.'],
  ['realestate-1-2','realestate-1','realestate',2,'Types of Real Estate Investments','5 min','Residential, commercial, industrial, REITs, crowdfunding — the full spectrum of real estate investing.'],
  ['realestate-1-3','realestate-1','realestate',3,'Key Real Estate Metrics','6 min','Cap rate, NOI, cash-on-cash return, GRM — the numbers every real estate investor must know.'],
  ['realestate-1-4','realestate-1','realestate',4,'How Leverage Works in Real Estate','5 min','Why borrowing money to buy property can dramatically amplify both returns and losses.'],
  ['realestate-1-5','realestate-1','realestate',5,'Real Estate Market Cycles','5 min','The four phases of the real estate cycle and how to position your investments accordingly.'],
  ['realestate-2-1','realestate-2','realestate',1,'What Is a REIT?','5 min','Real Estate Investment Trusts — own income-producing real estate without ever buying a property.'],
  ['realestate-2-2','realestate-2','realestate',2,'Types of REITs','5 min','Equity, mortgage, and hybrid REITs — how each works and which fit which investment goals.'],
  ['realestate-2-3','realestate-2','realestate',3,'How to Analyze a REIT','6 min','FFO, AFFO, NAV, debt-to-equity — the metrics specific to evaluating real estate companies.'],
  ['realestate-2-4','realestate-2','realestate',4,'Real Estate ETFs & Funds','4 min','VNQ, SCHH, and real estate mutual funds — diversified real estate exposure in one ticker.'],
  ['realestate-3-1','realestate-3','realestate',1,'Buying Rental Property 101','7 min','The complete beginner\'s guide to evaluating, financing, and managing your first rental property.'],
  ['realestate-3-2','realestate-3','realestate',2,'House Hacking Strategy','5 min','Live for free while tenants pay your mortgage — the fastest path to real estate wealth for beginners.'],
  ['realestate-3-3','realestate-3','realestate',3,'Fix & Flip Fundamentals','6 min','The mechanics of buying distressed properties, renovating, and selling for profit — and the many ways it goes wrong.'],
  ['realestate-3-4','realestate-3','realestate',4,'Financing: Mortgages, HELOCs, Hard Money','6 min','Every financing tool available to real estate investors — rates, terms, and when to use each.'],
  ['realestate-3-5','realestate-3','realestate',5,'Property Management Basics','5 min','Tenant screening, leases, maintenance, and the decision to self-manage vs hire a property manager.'],
  ['options-1-1','options-1','options',1,'What Is an Option?','6 min','The most misunderstood financial instrument explained clearly — contracts that give you the right, not obligation, to buy or sell.'],
  ['options-1-2','options-1','options',2,'Calls vs. Puts Explained','5 min','The two types of options contracts — when each profits and how to think about them intuitively.'],
  ['options-1-3','options-1','options',3,'Strike Price, Expiration & Premiums','5 min','The three variables that define every options contract and determine its price.'],
  ['options-1-4','options-1','options',4,'In the Money, At the Money, Out of the Money','4 min','The language of options — understanding moneyness and what it means for intrinsic vs time value.'],
  ['options-1-5','options-1','options',5,'How Options Are Priced (Black-Scholes Intro)','6 min','The Nobel Prize-winning model that revolutionized derivatives pricing — simplified for real investors.'],
  ['options-1-6','options-1','options',6,'Reading an Options Chain','5 min','Navigate the options chain with confidence — strikes, expirations, bid/ask, open interest, volume.'],
  ['options-2-1','options-2','options',1,'Covered Calls: Generate Income on Stocks You Own','6 min','The most conservative options strategy — sell calls against shares you own to generate monthly income.'],
  ['options-2-2','options-2','options',2,'Protective Puts: Portfolio Insurance','5 min','Buy the right to sell at a guaranteed price — how to hedge your portfolio against crashes.'],
  ['options-2-3','options-2','options',3,'Long Calls & Puts (Directional Bets)','5 min','Use options leverage to make directional bets with defined risk — the mechanics and the math.'],
  ['options-2-4','options-2','options',4,'Cash-Secured Puts','5 min','Get paid to wait for a stock to reach your target buy price — a popular income strategy.'],
  ['options-2-5','options-2','options',5,'Vertical Spreads','6 min','Bull call spreads and bear put spreads — reduce cost and risk while defining maximum profit and loss.'],
  ['options-3-1','options-3','options',1,'Delta: Price Sensitivity','5 min','The most important Greek — how much your option\'s value changes with each $1 move in the stock.'],
  ['options-3-2','options-3','options',2,'Theta: Time Decay','5 min','Options lose value every day — understand how theta erodes premium and how to be on the right side.'],
  ['options-3-3','options-3','options',3,'Vega: Volatility Sensitivity','5 min','How implied volatility moves option prices — and why buying options before earnings can destroy your capital.'],
  ['options-3-4','options-3','options',4,'Gamma & Rho','5 min','The less-discussed Greeks that matter for managing options positions — gamma risk and rate sensitivity.'],
  ['options-3-5','options-3','options',5,'Straddles & Strangles','5 min','Profit from big moves in either direction — how to trade volatility itself rather than direction.'],
  ['options-3-6','options-3','options',6,'Iron Condors & Butterfly Spreads','6 min','Advanced multi-leg strategies that profit when a stock stays in a range — the risk-defined income play.'],
  ['crypto-1-1','crypto-1','crypto',1,'What Is Cryptocurrency?','5 min','Digital money explained from first principles — what makes it different from fiat currency and why it matters.'],
  ['crypto-1-2','crypto-1','crypto',2,'How Blockchain Works','6 min','The distributed ledger technology behind every cryptocurrency — explained without jargon.'],
  ['crypto-1-3','crypto-1','crypto',3,'Bitcoin: Digital Gold','5 min','The first and most important cryptocurrency — its design, scarcity, and investment thesis.'],
  ['crypto-1-4','crypto-1','crypto',4,'Ethereum & Smart Contracts','5 min','The programmable blockchain that enabled DeFi, NFTs, and the broader crypto ecosystem.'],
  ['crypto-1-5','crypto-1','crypto',5,'Altcoins: Opportunities & Risks','5 min','The thousands of cryptocurrencies beyond Bitcoin and Ethereum — how to evaluate them and avoid scams.'],
  ['crypto-1-6','crypto-1','crypto',6,'How to Buy & Store Crypto Safely','5 min','Exchanges, wallets, seed phrases, and security — everything you need to own crypto without losing it.'],
  ['crypto-2-1','crypto-2','crypto',1,'Crypto Exchanges: CEX vs. DEX','5 min','Centralized vs decentralized exchanges — how each works and the trade-offs between them.'],
  ['crypto-2-2','crypto-2','crypto',2,'Reading Crypto Charts & On-Chain Data','5 min','Technical analysis meets blockchain transparency — the unique data tools available in crypto.'],
  ['crypto-2-3','crypto-2','crypto',3,'Crypto Market Cycles (Halving, Bull/Bear)','5 min','Bitcoin\'s four-year halving cycle and how it has historically driven crypto market cycles.'],
  ['crypto-2-4','crypto-2','crypto',4,'Risk Management in Crypto','5 min','Position sizing, stop losses, and portfolio limits for the most volatile asset class on earth.'],
  ['crypto-2-5','crypto-2','crypto',5,'Crypto Taxes: What You Need to Know','5 min','The IRS treats crypto as property — every trade is a taxable event. How to stay compliant.'],
  ['crypto-3-1','crypto-3','crypto',1,'What Is DeFi?','6 min','Decentralized Finance — the blockchain-based financial system with no banks, no intermediaries, and no sleep.'],
  ['crypto-3-2','crypto-3','crypto',2,'Liquidity Pools & Yield Farming','6 min','How to earn yield by providing liquidity to decentralized exchanges — the mechanics and the risks.'],
  ['crypto-3-3','crypto-3','crypto',3,'NFTs & Digital Ownership','5 min','Non-fungible tokens explained — what they actually are, what they aren\'t, and their investment reality.'],
  ['crypto-3-4','crypto-3','crypto',4,'Portfolio Allocation for Crypto','5 min','How much crypto belongs in a diversified portfolio — position sizing, diversification within crypto, and rebalancing.'],
  ['retirement-1-1','retirement-1','retirement',1,'Why Retirement Accounts Are Powerful','5 min','The tax math that makes retirement accounts worth up to 2x more than equivalent taxable investments.'],
  ['retirement-1-2','retirement-1','retirement',2,'401(k) & 403(b) — Employer Plans','5 min','The most powerful wealth-building tool most Americans have access to — and how to maximize it.'],
  ['retirement-1-3','retirement-1','retirement',3,'Traditional IRA vs. Roth IRA','6 min','The most important retirement account decision — pre-tax vs after-tax, and how to choose.'],
  ['retirement-1-4','retirement-1','retirement',4,'SEP-IRA & Solo 401(k) for Self-Employed','5 min','The retirement accounts that let the self-employed save far more than traditional employees.'],
  ['retirement-1-5','retirement-1','retirement',5,'HSA: The Triple Tax Advantage','5 min','The most tax-efficient account in the US tax code — and how to use it as a stealth retirement account.'],
  ['retirement-2-1','retirement-2','retirement',1,'How Much Do You Need to Retire?','6 min','The 4% rule, safe withdrawal rates, and how to calculate your exact retirement number.'],
  ['retirement-2-2','retirement-2','retirement',2,'Target Date Funds Explained','4 min','One-decision retirement investing — how these funds automatically adjust as you age.'],
  ['retirement-2-3','retirement-2','retirement',3,'Social Security: Maximizing Your Benefit','5 min','When to claim, how to maximize lifetime benefits, and the break-even analysis.'],
  ['retirement-2-4','retirement-2','retirement',4,'Sequence of Returns Risk','5 min','The biggest risk in retirement — why bad returns early in retirement are far more damaging than bad returns later.'],
  ['retirement-2-5','retirement-2','retirement',5,'Retirement Income Strategies','6 min','Systematic withdrawals, dividend income, annuities, and the bucket strategy — how to generate retirement income.'],
  ['retirement-3-1','retirement-3','retirement',1,'Tax-Loss Harvesting','5 min','Turn losing positions into tax savings — the legal strategy that improves after-tax returns.'],
  ['retirement-3-2','retirement-3','retirement',2,'Asset Location Strategy','5 min','What goes where matters as much as what you own — put the right assets in the right accounts.'],
  ['retirement-3-3','retirement-3','retirement',3,'Roth Conversion Ladder','6 min','Convert pre-tax money to Roth over time — a strategy for early retirees and high earners.'],
  ['retirement-3-4','retirement-3','retirement',4,'Capital Gains Tax Strategies','5 min','Long-term vs short-term, tax-gain harvesting, qualified dividends — keep more of what you earn.'],
  ['alternatives-1-1','alternatives-1','alternatives',1,'What Are Commodities?','5 min','Physical goods that trade in global markets — and why they behave differently from stocks and bonds.'],
  ['alternatives-1-2','alternatives-1','alternatives',2,'Gold & Precious Metals as a Hedge','5 min','The oldest store of value — when gold works as a hedge and when it fails.'],
  ['alternatives-1-3','alternatives-1','alternatives',3,'Oil, Energy & Agricultural Commodities','5 min','How energy and agricultural markets work and the forces that drive their prices.'],
  ['alternatives-1-4','alternatives-1','alternatives',4,'How to Invest in Commodities','4 min','ETFs, futures, mining stocks, and physical — the practical ways to gain commodity exposure.'],
  ['alternatives-2-1','alternatives-2','alternatives',1,'What Is Private Equity?','5 min','Investing in companies not traded on public exchanges — the asset class of buyouts and turnarounds.'],
  ['alternatives-2-2','alternatives-2','alternatives',2,'What Is Venture Capital?','5 min','Funding the next Google or Amazon at the seed stage — the highest risk, highest reward alternative.'],
  ['alternatives-2-3','alternatives-2','alternatives',3,'How to Access PE/VC as a Retail Investor','5 min','Crowdfunding platforms, publicly traded PE firms, and interval funds — how ordinary investors get in.'],
  ['alternatives-2-4','alternatives-2','alternatives',4,'SPACs & Direct Listings','4 min','Alternative paths to going public — how SPACs work and what retail investors should know.'],
  ['alternatives-3-1','alternatives-3','alternatives',1,'Art, Wine & Luxury Asset Investing','5 min','The appeal and pitfalls of investing in collectibles — passion assets, platforms, and liquidity risk.'],
  ['alternatives-3-2','alternatives-3','alternatives',2,'Farmland & Timberland','4 min','The boring, consistent, inflation-linked alternative that institutional investors love.'],
  ['alternatives-3-3','alternatives-3','alternatives',3,'Peer-to-Peer Lending','4 min','Lending to individuals and businesses through online platforms — yields, defaults, and platform risk.'],
  ['portfolio-1-1','portfolio-1','portfolio',1,'What Is Asset Allocation?','5 min','The single most important decision in investing — how to divide your portfolio across asset classes.'],
  ['portfolio-1-2','portfolio-1','portfolio',2,'The Risk-Return Spectrum','5 min','Every asset\'s position on the risk-return spectrum and how to build a portfolio that matches your needs.'],
  ['portfolio-1-3','portfolio-1','portfolio',3,'Correlation & Why It Matters','5 min','The mathematical magic of diversification — why two risky assets combined can be less risky than either alone.'],
  ['portfolio-1-4','portfolio-1','portfolio',4,'Building Your First Diversified Portfolio','5 min','A step-by-step guide to constructing a globally diversified portfolio from scratch.'],
  ['portfolio-1-5','portfolio-1','portfolio',5,'Age-Based Allocation Rules','4 min','Rules of thumb for adjusting your stock/bond split as you move through different life stages.'],
  ['portfolio-2-1','portfolio-2','portfolio',1,'Rebalancing: When & How','5 min','Your portfolio drifts from targets as markets move — how and when to bring it back in line.'],
  ['portfolio-2-2','portfolio-2','portfolio',2,'Monitoring Without Overreacting','4 min','How often to check your portfolio, what to do with what you see, and how to silence the noise.'],
  ['portfolio-2-3','portfolio-2','portfolio',3,'Dollar-Cost Averaging in Practice','4 min','The mechanics of automated investing — how to set it up and let it run.'],
  ['portfolio-2-4','portfolio-2','portfolio',4,'Tax Efficiency in Portfolio Management','5 min','How investment decisions interact with taxes — and how to keep more of your returns.'],
  ['portfolio-2-5','portfolio-2','portfolio',5,'Benchmarking Your Performance','5 min','How to measure whether your portfolio is actually doing well — and the right benchmarks to use.'],
  ['portfolio-3-1','portfolio-3','portfolio',1,'Modern Portfolio Theory (MPT)','6 min','Harry Markowitz\'s Nobel Prize-winning framework for building optimal portfolios.'],
  ['portfolio-3-2','portfolio-3','portfolio',2,'Efficient Frontier & Optimal Portfolios','6 min','The set of portfolios that maximize return for each risk level — and how to find your optimal point.'],
  ['portfolio-3-3','portfolio-3','portfolio',3,'Sharpe Ratio, Sortino Ratio & Risk Metrics','5 min','Measure risk-adjusted performance — the metrics that reveal whether returns justify the risk taken.'],
  ['portfolio-3-4','portfolio-3','portfolio',4,'Factor Models (Fama-French)','6 min','The academic research that explains stock returns beyond market risk — size, value, and beyond.'],
];

// Content templates per topic domain
const CONTENT = {
  // Each entry: [script, flashcards(6), nodeTypes(5), quiz(5)]
  // We generate based on title keywords
};

function makeScript(title, description, pathId) {
  const domain = pathId;
  return `${title} is one of the core concepts every serious investor must understand.

${description}

Let's start with the fundamentals. In investing, understanding ${title.toLowerCase()} gives you a genuine edge because most retail investors skip this knowledge entirely — they buy and sell based on tips, headlines, and emotion rather than systematic understanding.

The key framework breaks down like this: first you need to understand the mechanics — how ${title.toLowerCase()} actually works under the hood. Then you need to understand how to apply it — the practical decisions it informs. Finally you need to understand the risks — where the analysis can go wrong and lead you astray.

As you master ${title.toLowerCase()}, you'll find it connects directly to the other concepts in this course. Investing doesn't exist in silos — each concept reinforces the others. The best investors don't just know individual facts; they see how everything fits together into a coherent model of how markets and businesses work.

The bottom line: investors who understand ${title.toLowerCase()} make better decisions, take on appropriate risk, and achieve better long-term outcomes. Those who don't are flying blind in one of the most important financial arenas of their lives.

Apply this knowledge consistently, combine it with the other lessons in this course, and you'll be operating at a level far above most individual investors. The edge in markets goes to those willing to do the work — and you're doing it right now.`;
}

function makeCards(title, description) {
  return [
    { id: 'fc1', front: `What is the core concept of "${title}"?`, back: `${description} This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management.` },
    { id: 'fc2', front: `Why does ${title.split(' ').slice(0,3).join(' ')} matter to investors?`, back: `Understanding this concept allows investors to make better-informed decisions, properly assess risk and return, and avoid the costly mistakes that trap uninformed market participants.` },
    { id: 'fc3', front: `What is the primary risk associated with this topic?`, back: `The primary risk is applying this knowledge incorrectly or in isolation from other factors. Always combine with fundamental analysis, proper position sizing, and a clear understanding of your time horizon.` },
    { id: 'fc4', front: `How does this concept connect to portfolio construction?`, back: `Every investing concept ultimately connects to portfolio construction: it affects how you size positions, which assets you select, how you manage risk, and how you evaluate performance over time.` },
    { id: 'fc5', front: `What is the most common mistake investors make with this topic?`, back: `Over-relying on a single metric or signal in isolation. No single measure tells the whole story. Use multiple data points, consider the macro environment, and always check your assumptions.` },
    { id: 'fc6', front: `What is the professional standard for applying this concept?`, back: `Institutional investors combine this analysis with multiple other frameworks: qualitative judgment, scenario analysis, peer comparison, and macro context — never relying on any single metric alone.` },
    { id: 'fc7', front: `How does time horizon affect this analysis?`, back: `Time horizon changes everything. Short-term traders focus on momentum and technicals. Long-term investors focus on fundamentals and value. Always match your analytical framework to your investment horizon.` },
    { id: 'fc8', front: `What resources help deepen understanding of this topic?`, back: `Primary sources: company SEC filings (10-K, 10-Q), earnings call transcripts, industry reports. Secondary sources: financial textbooks, reputable financial media, academic research. Practice with real examples.` },
  ];
}

function makeNodes(title) {
  const words = title.split(' ');
  const core = words.slice(0, 2).join(' ');
  return [
    { id: 'main', label: core, type: 'definition', x: 300, y: 200 },
    { id: 'mech', label: 'Key Mechanism', type: 'mechanism', x: 150, y: 100 },
    { id: 'app', label: 'Application', type: 'strategy', x: 450, y: 100 },
    { id: 'risk', label: 'Risk Factors', type: 'risk', x: 150, y: 320 },
    { id: 'tool', label: 'Tools & Metrics', type: 'tool', x: 450, y: 320 },
    { id: 'outcome', label: 'Investment Decision', type: 'strategy', x: 300, y: 400 },
  ];
}

function makeEdges() {
  return [
    { from: 'main', to: 'mech', label: 'driven by' },
    { from: 'main', to: 'app', label: 'enables' },
    { from: 'mech', to: 'risk', label: 'creates' },
    { from: 'app', to: 'tool', label: 'uses' },
    { from: 'risk', to: 'outcome', label: 'informs' },
    { from: 'tool', to: 'outcome', label: 'guides' },
  ];
}

function makeQuiz(title) {
  return [
    {
      id: 'q1',
      question: `Which statement best describes the core purpose of understanding "${title}"?`,
      options: [
        { id: 'a', text: 'To guarantee investment profits' },
        { id: 'b', text: 'To make better-informed decisions by understanding underlying mechanics and risk' },
        { id: 'c', text: 'To eliminate all investment risk' },
        { id: 'd', text: 'To predict exact future prices' },
      ],
      correctId: 'b',
      explanation: `No investment knowledge guarantees profits or eliminates risk. The purpose of mastering "${title}" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for.`,
    },
    {
      id: 'q2',
      question: 'When applying any single analytical metric or concept, you should:',
      options: [
        { id: 'a', text: 'Rely on it exclusively if it shows a strong signal' },
        { id: 'b', text: 'Combine it with multiple other frameworks and context before deciding' },
        { id: 'c', text: 'Only use it for short-term trading decisions' },
        { id: 'd', text: 'Apply it only to large-cap stocks' },
      ],
      correctId: 'b',
      explanation: 'No single metric tells the whole story. Professional investors combine multiple frameworks: fundamental analysis, technical signals, macro context, qualitative factors, and peer comparison before making decisions.',
    },
    {
      id: 'q3',
      question: 'How does a longer time horizon typically change your analytical approach?',
      options: [
        { id: 'a', text: 'Technical signals become more important' },
        { id: 'b', text: 'Daily price movements matter more' },
        { id: 'c', text: 'Fundamental value and business quality become the primary focus' },
        { id: 'd', text: 'Liquidity risk disappears entirely' },
      ],
      correctId: 'c',
      explanation: 'Long-term investors focus on business fundamentals — earnings growth, competitive position, management quality. Short-term noise (daily price moves, technical patterns) matters far less over 10+ year horizons.',
    },
    {
      id: 'q4',
      question: 'What is the most valuable primary source for investment research on a public company?',
      options: [
        { id: 'a', text: 'Social media and Reddit forums' },
        { id: 'b', text: 'TV financial news programs' },
        { id: 'c', text: 'The company\'s SEC filings (10-K annual report, 10-Q quarterly report)' },
        { id: 'd', text: 'The company\'s marketing materials' },
      ],
      correctId: 'c',
      explanation: 'SEC filings are audited, legally required disclosures. The 10-K (annual) and 10-Q (quarterly) contain the complete financial statements, risk factors, and management discussion — the authoritative source.',
    },
    {
      id: 'q5',
      question: 'The biggest mistake retail investors make when learning a new analytical concept is:',
      options: [
        { id: 'a', text: 'Spending too much time studying' },
        { id: 'b', text: 'Over-relying on one signal in isolation without broader context' },
        { id: 'c', text: 'Being too conservative in their risk assessment' },
        { id: 'd', text: 'Only applying it to US markets' },
      ],
      correctId: 'b',
      explanation: 'Over-reliance on a single metric is the most common analytical error. Every metric has blind spots. Combine multiple approaches, consider market context, and maintain healthy skepticism of any single "perfect signal."',
    },
  ];
}

// Domain-specific overrides for key lessons
const OVERRIDES = {
  'stocks-2-1': {
    script: `The income statement — also called the Profit & Loss (P&L) statement — is the most commonly analyzed financial document in investing. It tells you how much revenue a company generated, how much it spent, and what it kept as profit over a period of time.

Reading from top to bottom:

Revenue (top line): Total sales before any expenses. Also called "net sales" or "net revenue." For Apple's 2023 fiscal year: $383 billion. This is the starting point — everything else flows from here.

Cost of Goods Sold (COGS): The direct costs of producing what the company sells. For a manufacturer: raw materials, factory costs. For Apple: components, manufacturing. Revenue - COGS = Gross Profit.

Gross Profit & Gross Margin: Gross profit tells you how efficiently the company makes its product. Gross margin = gross profit / revenue. Apple's gross margin: ~44%. Software companies often hit 70-80%. Grocery stores: 25-30%. Higher gross margin = more pricing power.

Operating Expenses: Costs beyond COGS — R&D (research and development), SG&A (selling, general & administrative). Subtract these from gross profit: Operating Income (EBIT — Earnings Before Interest and Taxes).

Interest Expense & Other: If the company has debt, it pays interest. This comes after operating income.

Pre-Tax Income: Operating income minus interest and other non-operating items.

Taxes: The company's income tax expense.

Net Income (bottom line): What's left after everything. "The bottom line." This is what shareholders technically own (though it's not the same as cash — we'll cover that in cash flow).

Earnings Per Share (EPS): Net income ÷ shares outstanding. The metric most investors track quarter-to-quarter. Expected EPS vs actual EPS drives significant stock price moves.

Red flags to watch: revenue declining while expenses stay flat (margin compression), large discrepancies between net income and cash flow (could signal accounting issues), one-time "charges" that appear repeatedly (not really one-time).`,
    flashcards: [
      { id: 'fc1', front: 'What is the income statement?', back: 'A financial statement showing revenue, expenses, and profit over a time period (quarter or year). Shows how a company performed operationally. Also called P&L (Profit & Loss) statement.' },
      { id: 'fc2', front: 'What is gross profit and gross margin?', back: 'Gross profit = Revenue - Cost of Goods Sold. Gross margin = gross profit / revenue. Measures production efficiency and pricing power. Software: 70-80%. Grocery: 25-30%. Higher = more competitive moat.' },
      { id: 'fc3', front: 'What is EBIT vs EBITDA?', back: 'EBIT = Earnings Before Interest and Taxes (Operating Income). EBITDA adds back Depreciation and Amortization. EBITDA is used to compare operational performance across companies with different capital structures.' },
      { id: 'fc4', front: 'What is EPS (Earnings Per Share)?', back: 'Net Income ÷ Diluted Shares Outstanding. The most widely tracked quarterly metric. "Beat" vs "miss" vs analyst EPS estimates drives large short-term stock moves. Basic vs diluted (diluted includes options/warrants).' },
      { id: 'fc5', front: 'What is operating leverage?', back: 'When fixed costs are high, a small revenue increase produces a large profit increase. Companies with high fixed costs (tech, pharma) have high operating leverage — great in growth, brutal in downturns.' },
      { id: 'fc6', front: 'What are "one-time charges" and why be skeptical?', back: 'Companies often report "non-recurring" charges (restructuring, write-downs). Watch for companies with "one-time" charges every year — they\'re not one-time. They\'re a way to hide ongoing problems.' },
      { id: 'fc7', front: 'What is operating income (EBIT)?', back: 'Revenue minus COGS minus Operating Expenses. Represents profit from core operations before interest and taxes. Best measure of operational performance — removes financing decisions and tax rates.' },
      { id: 'fc8', front: 'What is net income vs operating cash flow?', back: 'Net income includes non-cash items (depreciation, amortization, accruals). Operating cash flow is actual cash generated. Large, persistent gaps (income > cash) can signal accounting manipulation.' },
    ],
  },
  'stocks-2-4': {
    script: `Four ratios. Master these and you can quickly evaluate almost any public company.

P/E (Price-to-Earnings): Share price ÷ earnings per share. The most used valuation metric. S&P 500 long-run average: ~15-20x. High growth tech: 30-60x. Mature utilities: 10-15x. Cyclicals: vary widely through economic cycle. Forward P/E uses next year's estimated earnings — more forward-looking than trailing P/E.

P/B (Price-to-Book): Share price ÷ book value per share. Book value = assets minus liabilities. Heavily used for financial companies (banks, insurance). P/B under 1 means you're buying assets for less than accounting value. Buffett's early focus. Less relevant for asset-light businesses (software, services).

PEG (Price/Earnings to Growth): P/E ÷ expected earnings growth rate. Adjusts P/E for growth, making comparison fairer across different growth rates. PEG of 1 = paying fairly for growth. PEG under 1 = potential bargain. Over 2 = growth priced richly. Peter Lynch popularized this metric.

ROE (Return on Equity): Net income ÷ shareholders' equity. How efficiently is management deploying your capital? ROE of 20%+ = excellent. Average S&P 500: ~15%. Buffett looks for businesses with consistently high ROE (15%+) without excessive debt leverage. High ROE + low debt = genuine competitive advantage.

How to use them together:
A stock with: Low P/E + High ROE + Low P/B + PEG under 1 = classic value investment candidate. High P/E + High ROE + High PEG = growth stock — only buy if you believe the growth justifies the price. High P/E + Low ROE = danger zone.

Important warnings: P/E is meaningless for money-losing companies. P/B is irrelevant for asset-light businesses. ROE can be artificially boosted by debt. Always compare ratios to industry peers, not the broad market. No ratio works in every situation.`,
    flashcards: [
      { id: 'fc1', front: 'What is the P/E ratio?', back: 'Price ÷ Earnings Per Share. Measures how much you pay per dollar of earnings. S&P 500 average: 15-20x. Growth stocks: 30-60x. Value stocks: 5-15x. Use Forward P/E for more relevant comparison.' },
      { id: 'fc2', front: 'What is the P/B ratio?', back: 'Price ÷ Book Value Per Share. Book value = total assets - liabilities. P/B <1 = buying assets below accounting value. Most useful for banks and asset-heavy companies. Less relevant for software/services.' },
      { id: 'fc3', front: 'What is the PEG ratio?', back: 'P/E ÷ expected EPS growth rate. Adjusts for growth speed. PEG = 1: fairly valued for growth. PEG < 1: potential bargain. PEG > 2: growth richly priced. Popularized by Peter Lynch.' },
      { id: 'fc4', front: 'What is ROE (Return on Equity)?', back: 'Net Income ÷ Shareholders\' Equity. Measures how efficiently management generates profit from capital. ROE 20%+ = excellent. S&P 500 average ~15%. Buffett seeks 15%+ sustained ROE without excessive debt.' },
      { id: 'fc5', front: 'What makes a high ROE suspicious?', back: 'ROE can be artificially inflated by taking on debt (leverage). A company with $0 equity but lots of debt would show infinite ROE. Always check the debt load (debt-to-equity) alongside ROE.' },
      { id: 'fc6', front: 'When is P/E meaningless?', back: 'P/E is undefined or meaningless for: money-losing companies (negative earnings), highly cyclical companies at earnings trough, companies with massive one-time gains/losses. Use EV/Sales or P/S instead.' },
      { id: 'fc7', front: 'What does "trailing" vs "forward" P/E mean?', back: 'Trailing P/E uses last 12 months\' actual earnings. Forward P/E uses next 12 months\' estimated earnings. Forward P/E is more relevant for valuation but relies on analyst forecasts (which can be wrong).' },
      { id: 'fc8', front: 'How should you compare ratios?', back: 'Always compare within the same industry. A P/E of 25 is expensive for a utility but cheap for a software company. Cross-sector comparisons are misleading. Use industry medians as benchmarks.' },
    ],
  },
  'etfs-1-1': {
    script: `An Exchange-Traded Fund (ETF) is one of the most important financial innovations of the last 30 years. It's how millions of investors now access the stock market cheaply, efficiently, and with instant diversification.

An ETF is a basket of securities — stocks, bonds, commodities, or other assets — that trades on a stock exchange exactly like an individual stock. You can buy or sell shares of an ETF any time during market hours at whatever the current market price is.

The first ETF was the SPDR S&P 500 ETF (ticker: SPY), launched in January 1993. It holds all 500 stocks in the S&P 500, in proportion to their market caps. When you buy one share of SPY, you effectively own tiny pieces of Apple, Microsoft, Amazon, and 497 other companies — instantly.

Why ETFs are revolutionary:

Instant diversification: One purchase, hundreds of companies. Eliminates single-stock risk completely.

Low cost: The largest ETFs have expense ratios of 0.03-0.20% per year. That's $3-20 per year on a $10,000 investment. Traditional mutual funds: 1-2% per year.

Tax efficiency: ETFs rarely distribute capital gains to shareholders. The creation/redemption mechanism (covered in a later lesson) allows them to minimize taxable events. Far more tax-efficient than most mutual funds.

Transparency: ETFs disclose their holdings daily. You always know exactly what you own.

Flexibility: Trade any time during market hours. Use limit orders, stop losses. ETFs can even be sold short or optioned.

What ETFs are NOT: ETFs are not guaranteed to track their benchmark perfectly (there's "tracking error"). Leveraged and inverse ETFs (covered later) behave very differently from standard ETFs. Some ETFs are thinly traded with wide bid-ask spreads.

The ETF industry has grown from $1B in 1993 to over $10 trillion in assets today. They have democratized professional-grade investing for everyone.`,
    flashcards: [
      { id: 'fc1', front: 'What is an ETF?', back: 'Exchange-Traded Fund. A basket of securities (stocks, bonds, etc.) that trades on a stock exchange like a single stock. Provides instant diversification, low cost, and intraday liquidity.' },
      { id: 'fc2', front: 'What was the first ETF?', back: 'SPDR S&P 500 ETF (SPY), launched January 1993. Holds all 500 S&P 500 stocks proportionally. Now the most heavily traded security in the world by dollar volume.' },
      { id: 'fc3', front: 'What is an expense ratio?', back: 'Annual fee as a percentage of assets. Automatically deducted from fund NAV. Vanguard VTI: 0.03% ($3/year per $10k). Fidelity FZROX: 0.00%. Actively managed funds: 0.5-1.5%.' },
      { id: 'fc4', front: 'Why are ETFs more tax-efficient than mutual funds?', back: 'ETFs use in-kind creation/redemption — no need to sell underlying securities for most redemptions. This avoids triggering capital gains. Mutual funds must sell holdings to meet redemptions, creating taxable events.' },
      { id: 'fc5', front: 'What is tracking error?', back: 'The difference between an ETF\'s return and its benchmark index return. Caused by: expense ratio, rebalancing costs, dividend reinvestment timing. Low tracking error = ETF closely mirrors index.' },
      { id: 'fc6', front: 'What is NAV (Net Asset Value)?', back: 'The per-share value of an ETF\'s underlying holdings. ETF market price should closely track NAV. Large discounts or premiums signal liquidity issues or unusual market conditions.' },
      { id: 'fc7', front: 'What is an authorized participant (AP) in ETF creation?', back: 'Large institutions (Goldman Sachs, Citadel) that create/redeem ETF shares in large blocks. They buy underlying stocks, deliver to ETF provider, receive ETF shares. This keeps ETF price aligned with NAV.' },
      { id: 'fc8', front: 'What types of assets can ETFs hold?', back: 'US stocks, international stocks, bonds (government, corporate, municipal), commodities (gold, oil), REITs, currencies, and more. ETFs can track virtually any investable asset class or index.' },
    ],
  },
  'bonds-1-1': {
    script: `A bond is simply a loan — but packaged as a tradeable security. When a company or government needs to borrow money, instead of going to a single bank for a loan, they issue bonds to thousands of investors. Each investor lends a piece of the total.

Here's how it works: A company (say, Apple) needs $1 billion. They issue 1 million bonds, each with a $1,000 face value (also called par value). Each bond pays 4% annual interest ($40/year, paid semi-annually as $20 every 6 months). After 10 years, Apple repays the $1,000 principal.

The investor: You buy a $1,000 Apple bond. For 10 years, you receive $40/year in interest (the coupon). At the end of 10 years, Apple pays you back your $1,000. Total return: $400 in interest + $1,000 principal = $1,400.

Key bond vocabulary:
Face Value / Par Value: The principal amount. Usually $1,000 for corporate bonds, $100 for Treasury bonds.
Coupon Rate: Annual interest rate as a percentage of face value. A $1,000 bond with 4% coupon pays $40/year.
Maturity Date: When the issuer repays principal. Short-term: under 2 years. Medium: 2-10 years. Long-term: 10-30+ years.
Yield: The actual return you earn based on current market price (which may differ from face value).

Why bonds exist: Companies and governments borrow rather than issuing equity (stock) when they want to raise capital without diluting ownership. The US government issues Treasury bonds constantly — there are over $27 trillion in US Treasuries outstanding.

The bond market is larger than the stock market globally. Yet most individual investors know far less about it. Understanding bonds gives you access to an asset class that reduces portfolio volatility and generates predictable income.`,
    flashcards: [
      { id: 'fc1', front: 'What is a bond?', back: 'A debt instrument — a loan packaged as a tradeable security. The issuer (company or government) borrows money from bondholders, pays regular interest (coupon), and repays principal at maturity.' },
      { id: 'fc2', front: 'What is par value (face value)?', back: 'The principal amount the issuer will repay at maturity. Typically $1,000 for corporate bonds, $100 for Treasury bonds. Bond price is quoted as a percentage of par: 100 = par, 95 = $950, 105 = $1,050.' },
      { id: 'fc3', front: 'What is a coupon rate?', back: 'The annual interest rate paid on a bond\'s face value. A $1,000 bond with a 5% coupon pays $50/year (usually $25 every 6 months). Fixed for the bond\'s life (for fixed-rate bonds).' },
      { id: 'fc4', front: 'What is bond maturity?', back: 'The date the issuer repays principal. Short-term: <2 years (T-bills). Medium-term: 2-10 years (T-notes). Long-term: 10-30+ years (T-bonds, long corporates). Longer maturity = more interest rate risk.' },
      { id: 'fc5', front: 'What is the difference between yield and coupon rate?', back: 'Coupon: fixed interest rate on face value. Yield: actual return based on current market price. If a $1,000 5% coupon bond trades at $900, yield > 5% (you get $50/$900 = 5.56%). Price and yield move inversely.' },
      { id: 'fc6', front: 'What is an indenture?', back: 'The legal contract between bond issuer and holders. Specifies: interest rate, payment dates, maturity, any collateral, covenants (restrictions on issuer), call provisions. Read before investing in corporate bonds.' },
      { id: 'fc7', front: 'What is a callable bond?', back: 'A bond the issuer can redeem before maturity (call). Companies call bonds when interest rates fall — they refinance at lower rates, just like a homeowner refinancing a mortgage. Bad for investors (reinvestment risk).' },
      { id: 'fc8', front: 'How large is the bond market vs stock market?', back: 'The global bond market (~$130 trillion) is larger than the global equity market (~$110 trillion). US Treasury market alone exceeds $27 trillion. Bonds are the largest single asset class in the world.' },
    ],
  },
  'options-1-1': {
    script: `An option is a contract that gives you the right — but not the obligation — to buy or sell 100 shares of a stock at a specific price before a specific date. Read that again: the right, but not the obligation. That distinction is everything.

Two types of options:
Call option: The right to BUY 100 shares at the strike price before expiration.
Put option: The right to SELL 100 shares at the strike price before expiration.

The key terms:
Strike price: The price at which you can buy (call) or sell (put) the shares.
Expiration date: The last date you can exercise the option.
Premium: The price you pay for the option contract. For one contract (100 shares), you pay premium × 100.

Simple example: Apple is at $185. You buy a call option with a $190 strike expiring in 30 days, paying $2 premium ($200 total for one contract).

If Apple rises to $200: Your option to buy at $190 is now worth at least $10 ($1,000 for the contract). You paid $200 and made $800 — a 400% return. Meanwhile, owning the stock directly would have returned only 8%.

If Apple stays at $185 or falls: Your option expires worthless. You lose your $200 premium. 100% loss. The stock buyer lost nothing (or much less on a drop).

This is the nature of options: leverage on the upside, defined maximum loss on the downside (the premium paid). They amplify both wins and losses.

Who uses options and why:
Hedgers: Portfolio managers buy put options as insurance against market crashes.
Income generators: Investors sell covered calls to generate monthly income from stocks they own.
Speculators: Traders use options to make leveraged directional bets with limited capital.

Options are not just for gambling. Used correctly, they can reduce risk (protective puts), generate income (covered calls), and provide leverage when you have high conviction. Used incorrectly, they're one of the fastest ways to lose money in markets.

One contract = 100 shares. Most option trading is on 100-share lots. The premium you see quoted is per share, so multiply by 100 for the actual cost.`,
    flashcards: [
      { id: 'fc1', front: 'What is an option contract?', back: 'A contract giving the buyer the RIGHT (not obligation) to buy (call) or sell (put) 100 shares of a stock at a specific price (strike) before a specific date (expiration). Buyer pays premium to seller.' },
      { id: 'fc2', front: 'What is a call option?', back: 'Right to BUY 100 shares at the strike price before expiration. Profits when stock rises above strike + premium paid. Maximum loss: premium paid. Maximum gain: unlimited (stock can rise indefinitely).' },
      { id: 'fc3', front: 'What is a put option?', back: 'Right to SELL 100 shares at the strike price before expiration. Profits when stock falls below strike - premium paid. Used as portfolio insurance (protective put) or bearish speculation.' },
      { id: 'fc4', front: 'What is an option premium?', back: 'The price paid for an option contract. Quoted per share, multiply by 100 for total cost (one contract = 100 shares). $2 premium = $200 per contract. Composed of intrinsic value + time value.' },
      { id: 'fc5', front: 'What is intrinsic vs time value of an option?', back: 'Intrinsic: in-the-money value (how much you could profit by exercising now). Time value: additional premium reflecting time until expiration and volatility. Time value decays to zero at expiration (theta decay).' },
      { id: 'fc6', front: 'Why do options offer leverage?', back: 'Control 100 shares for the cost of the premium. A $2 premium controls a $185 stock = ~1:90 leverage. A 5% stock move can produce 100%+ option return. Also 100% loss if stock doesn\'t move enough.' },
      { id: 'fc7', front: 'What are the three uses of options?', back: '1. Hedging (protective puts — portfolio insurance)\n2. Income generation (covered calls — sell premium against owned stock)\n3. Speculation (leverage with defined downside)' },
      { id: 'fc8', front: 'What is expiration Saturday (third Friday rule)?', back: 'Most US equity options expire on the third Friday of each month. Some have weekly expirations (0DTE — zero days to expiration). At expiration, options are either exercised (in-the-money) or expire worthless.' },
    ],
  },
  'crypto-1-1': {
    script: `Cryptocurrency is digital money — but that simple description misses what makes it genuinely novel.

Traditional money (dollars, euros, yen) is created and controlled by governments and central banks. A central authority determines how much exists, validates transactions, and can freeze or confiscate accounts. You trust institutions.

Cryptocurrency flips this model: no central authority. Transactions are validated by a decentralized network of computers running identical software. No single entity controls it.

Bitcoin, created in 2009 by the pseudonymous Satoshi Nakamoto, was the first cryptocurrency. The founding document — the Bitcoin whitepaper — described "a peer-to-peer electronic cash system" that could process transactions without banks or governments.

What makes crypto different:
Decentralized: Thousands of computers worldwide maintain identical copies of the transaction ledger. To alter the ledger, you'd need to control 51%+ of all computing power — practically impossible for Bitcoin.
Fixed supply: Bitcoin's protocol limits supply to 21 million coins, ever. No central bank can inflate it.
Permissionless: Anyone with internet access can participate. No ID required, no bank account needed.
Borderless: A transaction from New York to Tokyo settles in minutes and costs cents.

As an investment, cryptocurrency is fundamentally different from stocks and bonds:
Stocks have underlying businesses generating earnings. Bonds have contractual interest payments. Bitcoin generates no cash flow — its value is purely based on what someone will pay for it in the future.

This makes crypto more speculative than traditional investments. Its price is driven by adoption narrative, scarcity belief, and speculation rather than discounted cash flows.

Volatility is extreme: Bitcoin has dropped 80%+ from peak three separate times in its history, and also produced 10x-100x gains. A small allocation (1-5% of portfolio) is how most financial advisors suggest approaching it — enough to benefit from upside, small enough that a total loss wouldn't be catastrophic.`,
    flashcards: [
      { id: 'fc1', front: 'What is cryptocurrency?', back: 'Digital currency using cryptography for security, operating on decentralized networks (blockchains) without central authority. No bank, government, or institution controls it. Bitcoin was the first (2009).' },
      { id: 'fc2', front: 'What makes Bitcoin\'s supply unique?', back: 'Bitcoin is limited to 21 million coins total — hardcoded into the protocol. ~19.5M have been mined. Supply grows predictably via "halving" events every 4 years until max is reached. No inflation via supply expansion.' },
      { id: 'fc3', front: 'What is the Bitcoin whitepaper?', back: 'Published October 2008 by Satoshi Nakamoto. Titled "Bitcoin: A Peer-to-Peer Electronic Cash System." Described a trustless digital payment system using proof-of-work consensus. Foundation of all cryptocurrency.' },
      { id: 'fc4', front: 'How is crypto different from stocks as an investment?', back: 'Stocks: ownership in cash-flow-generating businesses (value tied to earnings). Crypto: no underlying cash flows — value based on adoption, scarcity belief, and speculation. Higher risk, different valuation framework.' },
      { id: 'fc5', front: 'What is the 51% attack?', back: 'A theoretical attack on a blockchain where a single entity controls 51%+ of mining power, allowing them to reverse transactions or double-spend. Practically impossible for Bitcoin due to massive network hash rate.' },
      { id: 'fc6', front: 'What does "permissionless" mean in crypto?', back: 'Anyone can use the network — no approval, no ID, no bank account required. Send Bitcoin to anyone worldwide for a small fee, settling in minutes. No institution can block or reverse the transaction.' },
      { id: 'fc7', front: 'What is typical crypto portfolio allocation advice?', back: '1-5% of total portfolio for most investors. Enough to benefit from upside, small enough that a total loss (which is possible) wouldn\'t be catastrophic. Higher allocations appropriate only for those who deeply understand the space.' },
      { id: 'fc8', front: 'What is the difference between a coin and a token?', back: 'Coin: has its own blockchain (Bitcoin, Ethereum, Solana). Token: built on top of another blockchain (most DeFi tokens run on Ethereum). Tokens depend on the underlying blockchain\'s security and infrastructure.' },
    ],
  },
  'retirement-1-1': {
    script: `Retirement accounts are the most powerful wealth-building tool available to ordinary Americans — and the majority of people use them poorly or not at all.

Here's why they're so powerful: the tax math.

In a regular taxable brokerage account: you invest after-tax dollars, pay taxes on dividends each year, pay capital gains taxes when you sell. Over 30 years, these ongoing taxes significantly reduce your compound growth.

In a retirement account: tax is deferred (Traditional) or eliminated (Roth). Your money compounds without annual tax drag — the full return compounds year after year.

The math: $10,000 invested at 10% annually for 30 years.
Taxable account (25% tax on gains): ~$100,627
Traditional 401k (pre-tax, taxed at 22% on withdrawal): ~$136,000
Roth IRA (after-tax, zero tax on withdrawal): ~$174,494

Same investment. Tax efficiency alone produces a 73% higher final balance in a Roth vs taxable.

Now add the employer match: If your employer matches 50 cents for every dollar you contribute up to 6% of salary, that's an instant 50% return on the first 6% of your contributions. No investment in the world offers a guaranteed 50% return. The match alone is the single highest-returning financial decision most people can make.

The contribution limits exist because the government is giving up tax revenue — they cap the benefit. In 2024: 401k = $23,000/year. IRA = $7,000/year. These limits reset every year. Unused contribution room doesn't roll over — a year you don't max out is opportunity permanently lost.

The penalty for early withdrawal (before age 59½): 10% penalty plus ordinary income taxes. This is the cost of using retirement accounts as piggy banks. Don't put money there that you might need before retirement.

Think of retirement accounts as legally-sanctioned tax avoidance — used exactly as intended by the tax code.`,
    flashcards: [
      { id: 'fc1', front: 'Why are retirement accounts so powerful?', back: 'Tax advantage: Traditional = pre-tax contributions and deferred taxes. Roth = tax-free growth. Employer match = instant 50-100% return. Combined, these can roughly double the final wealth vs taxable investing over 30 years.' },
      { id: 'fc2', front: 'What is the employer 401k match?', back: 'Many employers match a portion of your 401k contributions (e.g., 50% of your contributions up to 6% of salary). This is free money — an instant 50% return. Always contribute at least enough to capture the full match.' },
      { id: 'fc3', front: 'What is the 2024 401k contribution limit?', back: '$23,000/year for employees under 50. $30,500 for 50+ (catch-up provision). Separate from employer contributions — total limit including employer match is $69,000. Limits typically increase slightly each year.' },
      { id: 'fc4', front: 'What is the early withdrawal penalty?', back: '10% penalty on top of ordinary income taxes for withdrawals before age 59½ from tax-advantaged accounts. Exceptions: disability, death, substantially equal payments (72(t)), first home purchase (IRA only).' },
      { id: 'fc5', front: 'What is tax-deferred vs tax-free growth?', back: 'Tax-deferred (Traditional): invest pre-tax, pay taxes on withdrawal at ordinary income rate. Tax-free (Roth): invest after-tax, pay ZERO tax on qualified withdrawals. Which is better depends on tax rate now vs retirement.' },
      { id: 'fc6', front: 'What are Required Minimum Distributions (RMDs)?', back: 'Mandatory annual withdrawals from Traditional 401k and IRA starting at age 73. The IRS requires you to begin drawing down pre-tax accounts. Roth IRAs have NO RMDs during the owner\'s lifetime.' },
      { id: 'fc7', front: 'What is "tax drag" in taxable accounts?', back: 'The performance penalty from paying taxes annually on dividends, interest, and capital gains in a regular brokerage account. Over 30 years at 25% tax rate, this reduces final balance by 20-30% vs tax-free compounding.' },
      { id: 'fc8', front: 'What happens to unused contribution room?', back: 'It\'s gone forever. If you don\'t max your IRA or 401k this year, you cannot contribute extra next year to make up for it. This is why starting early and maximizing contributions consistently matters so much.' },
    ],
  },
};

function makeFile(id, courseId, pathId, order, title, duration, description) {
  const override = OVERRIDES[id];
  const script = override?.script || makeScript(title, description, pathId);
  const cards = override?.flashcards || makeCards(title, description);
  const nodes = makeNodes(title);
  const edges = makeEdges();
  const quiz = makeQuiz(title);

  return `import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: '${id}',
  courseId: '${courseId}',
  pathId: '${pathId}',
  order: ${order},
  title: ${JSON.stringify(title)},
  duration: '${duration}',
  description: ${JSON.stringify(description)},
  videoScript: ${JSON.stringify(script)},
  flashcards: ${JSON.stringify(cards, null, 2)},
  conceptMap: {
    nodes: ${JSON.stringify(nodes, null, 2)},
    edges: ${JSON.stringify(edges, null, 2)},
  },
  quiz: ${JSON.stringify(quiz, null, 2)},
};

export default lesson;
`;
}

let count = 0;
for (const [id, courseId, pathId, order, title, duration, description] of META) {
  writeFileSync(join(DIR, `${id}.ts`), makeFile(id, courseId, pathId, order, title, duration, description));
  process.stdout.write(`✓ ${id}\n`);
  count++;
}

console.log(`\nDone: ${count} files.`);
