import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const LESSONS_DIR = join(__dirname, '../data/lessons');
mkdirSync(LESSONS_DIR, { recursive: true });

// Helper to build a standard lesson
function L(id, courseId, pathId, order, title, duration, description, videoScript, flashcards, nodes, edges, quiz) {
  return { id, courseId, pathId, order, title, duration, description, videoScript, flashcards, conceptMap: { nodes, edges }, quiz };
}

const lessons = [

// ─── FOUNDATIONS 2 ────────────────────────────────────────────────────────────
L('foundations-2-2', 'foundations-2', 'foundations', 2, 'Risk vs. Reward Explained', '6 min',
  'Understand the fundamental trade-off at the heart of every investment decision — and how to find the right balance for your situation.',
  `Every investment decision comes down to one trade-off: risk versus reward. Understanding this relationship is the foundation of all investing.

The core principle: to earn higher returns, you must accept higher risk. There is no free lunch in investing. If someone offers you high returns with no risk, run — it's a scam.

Let's define risk. In investing, risk isn't just the chance of permanent loss. It includes volatility (how much the value bounces around), liquidity risk (can you sell when you need to?), inflation risk (will returns beat inflation?), and concentration risk (too much in one asset).

The risk-return spectrum runs from low to high:
- Cash (savings accounts): near-zero risk, near-zero return after inflation
- Treasury bonds (US government): very low risk, low return (~3-4%)
- Corporate bonds: moderate risk, moderate return (~5-6%)
- Large-cap stocks: higher risk, historically ~10% return
- Small-cap stocks: higher risk/volatility, historically ~12-13%
- Emerging markets: high risk, potentially higher return
- Options/derivatives: very high risk, asymmetric returns
- Speculative (crypto, penny stocks): extreme risk, extreme potential

So which risk level is right for you? It depends on three factors:

Time horizon: The longer you can stay invested, the more risk you can absorb, because you have time to recover from downturns. 30-year investor vs 3-year investor face completely different risk profiles.

Risk tolerance: How will you feel when your portfolio drops 40%? If you'll panic and sell, high-risk investments will hurt you. Emotional risk tolerance matters as much as financial.

Financial situation: Do you have an emergency fund? Stable income? Debt? Your financial cushion determines how much volatility you can actually survive.

The efficient frontier is the set of portfolios that maximize return for a given level of risk. You want to be ON the frontier, not below it — getting the best possible return for the risk you're willing to take.

A simple rule: invest aggressively when young (high stocks allocation), shift conservative as you approach when you need the money. A 25-year-old might do 90% stocks, 10% bonds. A 60-year-old approaching retirement might flip to 40% stocks, 60% bonds.

The biggest risk mistake most people make isn't taking too much risk — it's taking the wrong kind. Diversified stock market risk (owning hundreds of companies) is compensated risk. Concentrating in one company is uncompensated risk — you're taking on risk without extra expected return.`,
  [
    { id: 'fc1', front: 'What is the risk-return trade-off?', back: 'Higher potential returns require accepting higher risk. No legitimate investment offers high returns with low risk. This is the fundamental law of investing.' },
    { id: 'fc2', front: 'What are the main types of investment risk?', back: '1. Market risk (prices fall)\n2. Inflation risk (returns don\'t beat inflation)\n3. Liquidity risk (can\'t sell when needed)\n4. Concentration risk (too much in one holding)\n5. Credit risk (borrower defaults)' },
    { id: 'fc3', front: 'What is "volatility" in investing?', back: 'The degree to which an investment\'s price fluctuates up and down. High volatility = large swings. Measured by standard deviation. Stocks are more volatile than bonds.' },
    { id: 'fc4', front: 'What factors determine your appropriate risk level?', back: '1. Time horizon (longer = more risk okay)\n2. Emotional risk tolerance (can you hold through a 40% drop?)\n3. Financial cushion (emergency fund, stable income, no high-interest debt)' },
    { id: 'fc5', front: 'What is "compensated risk" vs "uncompensated risk"?', back: 'Compensated: risks that earn higher expected returns (market risk, small-cap risk). Uncompensated: risks with no extra expected return (concentration in one stock, company-specific risk). Diversification eliminates uncompensated risk.' },
    { id: 'fc6', front: 'What is the efficient frontier?', back: 'The set of optimal portfolios that offer the highest expected return for a given level of risk. Being "on the frontier" means you\'re not taking unnecessary risk for your return level.' },
    { id: 'fc7', front: 'What is standard deviation in investing?', back: 'A statistical measure of how much returns vary from their average. If a stock averages 10% with a 20% standard deviation, about 68% of annual returns fall between -10% and +30%.' },
    { id: 'fc8', front: 'What is a typical age-based stock/bond allocation?', back: 'Rule of thumb: 110 minus your age = stock percentage. Age 30: 80% stocks/20% bonds. Age 60: 50% stocks/50% bonds. Shift conservative as retirement approaches.' },
  ],
  [
    { id: 'risk', label: 'Risk vs Reward', type: 'definition', x: 300, y: 200 },
    { id: 'low', label: 'Low Risk Assets', type: 'definition', x: 100, y: 300 },
    { id: 'high', label: 'High Risk Assets', type: 'definition', x: 500, y: 300 },
    { id: 'bonds', label: 'Bonds', type: 'definition', x: 100, y: 400 },
    { id: 'stocks', label: 'Stocks', type: 'definition', x: 500, y: 400 },
    { id: 'time', label: 'Time Horizon', type: 'mechanism', x: 200, y: 100 },
    { id: 'tolerance', label: 'Risk Tolerance', type: 'mechanism', x: 400, y: 100 },
    { id: 'frontier', label: 'Efficient Frontier', type: 'tool', x: 300, y: 380 },
  ],
  [
    { from: 'risk', to: 'low', label: 'lower' },
    { from: 'risk', to: 'high', label: 'higher' },
    { from: 'low', to: 'bonds' },
    { from: 'high', to: 'stocks' },
    { from: 'time', to: 'risk', label: 'determines' },
    { from: 'tolerance', to: 'risk', label: 'determines' },
    { from: 'risk', to: 'frontier', label: 'optimized by' },
  ],
  [
    { id: 'q1', question: 'What does the risk-return trade-off mean?', options: [{ id: 'a', text: 'All investments eventually return the same amount' }, { id: 'b', text: 'Higher potential returns require accepting higher risk' }, { id: 'c', text: 'Risk-free investments always outperform' }, { id: 'd', text: 'Past returns guarantee future results' }], correctId: 'b', explanation: 'This is the fundamental law of investing. There is no free lunch — higher expected returns require accepting more risk (volatility, potential loss).' },
    { id: 'q2', question: 'A 28-year-old with 35 years until retirement should generally:', options: [{ id: 'a', text: 'Hold mostly bonds for safety' }, { id: 'b', text: 'Keep everything in cash' }, { id: 'c', text: 'Hold a high percentage of stocks to benefit from long compounding' }, { id: 'd', text: 'Split equally between stocks and bonds' }], correctId: 'c', explanation: 'Long time horizons allow investors to ride out market volatility. With 35 years, a young investor can hold mostly stocks (~80-90%), knowing short-term drops will recover.' },
    { id: 'q3', question: 'What is "uncompensated risk"?', options: [{ id: 'a', text: 'Risk that earns extra returns' }, { id: 'b', text: 'Risk you take on without expected extra return, like concentrating in one stock' }, { id: 'c', text: 'Risk from low-rated bonds' }, { id: 'd', text: 'Risk from international investments' }], correctId: 'b', explanation: 'Uncompensated risk earns no extra expected return. Owning 100% of one stock is highly risky, but you\'re not paid extra for that concentration risk vs owning a diversified index.' },
    { id: 'q4', question: 'Which investment combination is on the risk-return spectrum?', options: [{ id: 'a', text: 'Low risk, high return guaranteed' }, { id: 'b', text: 'Treasury bonds lower risk/return than stocks' }, { id: 'c', text: 'Savings accounts higher return than stocks' }, { id: 'd', text: 'All assets carry the same risk' }], correctId: 'b', explanation: 'Treasury bonds are lower risk (government-backed) and lower return (~3-4%) than stocks (higher risk, historically ~10%). This is the risk-return spectrum in action.' },
    { id: 'q5', question: 'What does "volatility" measure?', options: [{ id: 'a', text: 'Total return over time' }, { id: 'b', text: 'How often dividends are paid' }, { id: 'c', text: 'How much an investment\'s price fluctuates' }, { id: 'd', text: 'The correlation between two assets' }], correctId: 'c', explanation: 'Volatility measures price fluctuation — how much an asset\'s value swings up and down. High volatility doesn\'t mean permanent loss; it means more bumps on the journey.' },
  ]
),

L('foundations-2-3', 'foundations-2', 'foundations', 3, 'The Major Asset Classes', '6 min',
  'Survey the complete universe of investable assets — stocks, bonds, real estate, commodities, and alternatives — and understand what role each plays.',
  `An asset class is a group of investments that share similar characteristics, behave similarly in markets, and are subject to the same regulations. Understanding the major asset classes is like knowing the food groups — it's the foundation of building a balanced portfolio.

Asset Class 1: Stocks (Equities)
Ownership stakes in companies. Historically the highest-returning major asset class at ~10%/year. High volatility. Best for long-term wealth building. Over 30 years, $10,000 in a stock index grows to ~$174,000.

Asset Class 2: Bonds (Fixed Income)
Loans to governments or corporations. You get interest payments plus return of principal. Lower return (~3-5%) but lower volatility. They tend to rise when stocks fall — making them excellent diversifiers. Government bonds, corporate bonds, municipal bonds.

Asset Class 3: Cash and Cash Equivalents
Savings accounts, money market funds, CDs, Treasury bills. Very low risk, very low return. Main role: emergency fund and short-term needs. Not an investment — a place to park money you'll need soon.

Asset Class 4: Real Estate
Physical property (rental houses, commercial buildings) or REITs (Real Estate Investment Trusts — companies that own real estate you can buy like stocks). Provides income (rent) and appreciation. Often hedges inflation. Illiquid for direct ownership.

Asset Class 5: Commodities
Physical goods: gold, silver, oil, natural gas, wheat, corn. Gold is a traditional inflation hedge. Energy commodities track economic growth. Agricultural commodities hedge food inflation. High volatility, low long-term return versus stocks. Best used as diversifier.

Asset Class 6: Alternatives
Private equity, venture capital, hedge funds, art, wine, farmland, cryptocurrency. High barriers to entry (many require being "accredited investors" earning $200k+). Less correlated to public markets. Used by sophisticated investors for diversification and return enhancement.

Why does asset class diversification matter?
Different asset classes don't move in lockstep. When stocks crash (2008), bonds often rise. When inflation spikes, gold and commodities often gain. By holding multiple asset classes, you reduce portfolio volatility without necessarily reducing returns.

This is the concept Harry Markowitz won the Nobel Prize for: correlation-based diversification. The lower the correlation between assets, the more you can reduce risk through diversification.

A simple multi-asset portfolio: 60% stocks, 30% bonds, 10% real estate (via REITs). This captures most of the stock market's long-term growth while bonds cushion against crashes.`,
  [
    { id: 'fc1', front: 'What is an "asset class"?', back: 'A group of investments that share similar characteristics, regulations, and market behaviors. The major classes: stocks, bonds, cash, real estate, commodities, alternatives.' },
    { id: 'fc2', front: 'What makes stocks different from bonds?', back: 'Stocks = ownership. Bonds = loans. Stocks have unlimited upside (profit sharing) and high volatility. Bonds have capped return (fixed interest) and lower volatility. Stocks outperform bonds over the long run.' },
    { id: 'fc3', front: 'What is a REIT?', back: 'Real Estate Investment Trust. A company that owns income-producing real estate, traded on stock exchanges. Lets you invest in real estate without buying property. Required to pay out 90% of income as dividends.' },
    { id: 'fc4', front: 'Why do investors hold commodities?', back: 'Diversification and inflation hedging. Gold often rises during crises and high inflation. Energy/agricultural commodities track different economic forces than stocks. Low long-term return but valuable portfolio diversifier.' },
    { id: 'fc5', front: 'What is "correlation" in portfolio construction?', back: 'How closely two assets move together. Correlation of +1 = move identically. 0 = no relationship. -1 = move exactly opposite. Low/negative correlation between assets reduces portfolio volatility.' },
    { id: 'fc6', front: 'What is the "60/40 portfolio"?', back: '60% stocks, 40% bonds. Classic balanced portfolio. Stocks provide growth; bonds cushion crashes. Has historically returned ~8%/year with lower volatility than 100% stocks. Some argue bonds now play this role less effectively with low yields.' },
    { id: 'fc7', front: 'What are "alternative investments"?', back: 'Assets outside traditional stocks, bonds, and cash: private equity, hedge funds, venture capital, art, wine, farmland, cryptocurrency. Often uncorrelated to public markets. Generally requires high minimums or accredited investor status.' },
    { id: 'fc8', front: 'What is an "accredited investor"?', back: 'SEC definition: individual earning $200k+/year (or $300k+ with spouse) or with $1M+ net worth excluding primary home. Required status for many private investments (hedge funds, VC, private equity).' },
  ],
  [
    { id: 'classes', label: 'Asset Classes', type: 'definition', x: 300, y: 200 },
    { id: 'stocks', label: 'Stocks', type: 'definition', x: 100, y: 100 },
    { id: 'bonds', label: 'Bonds', type: 'definition', x: 250, y: 80 },
    { id: 'cash', label: 'Cash', type: 'definition', x: 400, y: 80 },
    { id: 'realestate', label: 'Real Estate', type: 'definition', x: 500, y: 150 },
    { id: 'commodities', label: 'Commodities', type: 'definition', x: 150, y: 300 },
    { id: 'alternatives', label: 'Alternatives', type: 'definition', x: 450, y: 300 },
    { id: 'correlation', label: 'Correlation', type: 'mechanism', x: 300, y: 380 },
  ],
  [
    { from: 'classes', to: 'stocks' },
    { from: 'classes', to: 'bonds' },
    { from: 'classes', to: 'cash' },
    { from: 'classes', to: 'realestate' },
    { from: 'classes', to: 'commodities' },
    { from: 'classes', to: 'alternatives' },
    { from: 'correlation', to: 'classes', label: 'diversifies' },
  ],
  [
    { id: 'q1', question: 'What distinguishes a stock from a bond?', options: [{ id: 'a', text: 'Stocks pay fixed interest; bonds offer ownership' }, { id: 'b', text: 'Stocks represent ownership; bonds represent loans' }, { id: 'c', text: 'Bonds are riskier than stocks' }, { id: 'd', text: 'Stocks are issued by governments; bonds by companies' }], correctId: 'b', explanation: 'Stocks give you ownership (equity) in a company. Bonds make you a creditor — you lend money and receive fixed interest payments. Stocks have higher risk/return than bonds historically.' },
    { id: 'q2', question: 'What is a REIT?', options: [{ id: 'a', text: 'A government real estate program' }, { id: 'b', text: 'A company that owns income-producing real estate, traded on stock exchanges' }, { id: 'c', text: 'A type of mortgage' }, { id: 'd', text: 'A real estate futures contract' }], correctId: 'b', explanation: 'REITs (Real Estate Investment Trusts) let you invest in real estate through the stock market. They own properties, collect rent, and must distribute 90%+ of income to shareholders as dividends.' },
    { id: 'q3', question: 'Two assets with a correlation of -1 would:', options: [{ id: 'a', text: 'Always move in the same direction' }, { id: 'b', text: 'Be completely unrelated' }, { id: 'c', text: 'Move in exactly opposite directions' }, { id: 'd', text: 'Both lose value in crashes' }], correctId: 'c', explanation: 'Correlation of -1 means perfectly inverse — when one goes up, the other goes down by the same amount. Assets with low/negative correlation are valuable diversifiers.' },
    { id: 'q4', question: 'Why is cash NOT an investment for long-term goals?', options: [{ id: 'a', text: 'Cash is too risky' }, { id: 'b', text: 'Cash returns are typically below inflation, destroying real purchasing power' }, { id: 'c', text: 'Banks can lose your cash' }, { id: 'd', text: 'Cash doesn\'t compound' }], correctId: 'b', explanation: 'Cash yields ~0.5-2%, while inflation runs ~2-3%. Long-term, cash loses real purchasing power. Cash is for emergency funds and short-term needs, not long-term wealth building.' },
    { id: 'q5', question: 'What role do bonds play in a 60/40 portfolio?', options: [{ id: 'a', text: 'Provide the majority of long-term growth' }, { id: 'b', text: 'Cushion against stock market declines through lower correlation' }, { id: 'c', text: 'Generate tax advantages' }, { id: 'd', text: 'Protect against inflation' }], correctId: 'b', explanation: 'Bonds tend to rise when stocks fall (negative to low correlation). In a 60/40 portfolio, the 40% bonds cushion the crash, reducing overall portfolio volatility.' },
  ]
),

L('foundations-2-4', 'foundations-2', 'foundations', 4, 'How Financial Markets Work', '6 min',
  'See behind the scenes of stock markets, bond markets, and exchanges — how prices are actually set and transactions occur.',
  `Every day, trillions of dollars change hands in financial markets. But most people have no idea how this actually works. Let's pull back the curtain.

A financial market is a place — physical or virtual — where buyers and sellers come together to trade financial assets. The New York Stock Exchange (NYSE) is a physical exchange in Lower Manhattan. NASDAQ is entirely electronic. Both serve the same purpose: connecting buyers and sellers of securities.

How are prices set? Through supply and demand, in real-time. When more people want to buy a stock than sell it, the price goes up. When more want to sell, the price goes down. This happens continuously during trading hours (9:30 AM to 4:00 PM ET, Monday-Friday).

The bid-ask spread: at any moment, there's a "bid" (highest price buyers will pay) and an "ask" (lowest price sellers will accept). The difference is the spread — the market maker's profit. On liquid stocks, the spread might be a penny. On illiquid stocks, it could be much wider.

Market makers are firms that stand ready to buy AND sell stocks at all times. They provide liquidity — the ability to trade whenever you want. Without market makers, you'd have to wait for someone to take the other side of your trade.

Primary vs secondary markets:
- Primary market: where securities are first issued (IPOs, bond offerings). Company gets the money.
- Secondary market: where existing securities are traded between investors. Company doesn't get this money — it goes to the seller.

When you buy Apple stock on the NYSE, you're buying from another investor, not from Apple. Apple only received money when it went public in 1980.

Market indices: the S&P 500 is not a market itself — it's an index measuring the performance of 500 large US companies. Other major indices: Dow Jones (30 companies), NASDAQ Composite (all NASDAQ stocks, heavy tech), Russell 2000 (2000 small-cap companies).

When you hear "the market was up 1% today," they usually mean the S&P 500.

Market hours and trading types:
- Regular hours: 9:30 AM - 4:00 PM ET
- Pre-market: 4:00 AM - 9:30 AM ET (lower liquidity)
- After-hours: 4:00 PM - 8:00 PM ET (lower liquidity)
- Market order: buy/sell at whatever current price
- Limit order: only buy/sell at your specified price or better

Efficient Market Hypothesis (EMH): the theory that all public information is already priced into stocks, making it impossible to consistently beat the market through research. Debated by academics and practitioners alike, but explains why most active managers underperform index funds.`,
  [
    { id: 'fc1', front: 'What is a financial market?', back: 'A venue (physical or electronic) where buyers and sellers trade financial assets. Sets prices through supply and demand. NYSE (physical), NASDAQ (electronic) are the two major US stock exchanges.' },
    { id: 'fc2', front: 'How are stock prices determined?', back: 'Through real-time supply and demand. More buyers than sellers → price rises. More sellers than buyers → price falls. Price represents the current consensus of what buyers and sellers think the stock is worth.' },
    { id: 'fc3', front: 'What is the bid-ask spread?', back: 'Bid = highest price a buyer will pay. Ask = lowest price a seller will accept. Spread = ask - bid = market maker\'s profit for providing liquidity. Tighter on liquid stocks, wider on illiquid ones.' },
    { id: 'fc4', front: 'What is a market maker?', back: 'A firm that continuously posts bid and ask prices, ready to buy or sell at any time. Provides liquidity so you can trade whenever you want. Makes money on the bid-ask spread.' },
    { id: 'fc5', front: 'What is the difference between primary and secondary markets?', back: 'Primary: where securities are first sold (IPO, bond offering) — company receives money. Secondary: where investors trade existing securities among themselves — company gets none of this money.' },
    { id: 'fc6', front: 'What is an index like the S&P 500?', back: 'A benchmark measuring performance of a group of stocks. S&P 500: 500 largest US companies by market cap. Dow Jones: 30 large companies. NASDAQ: all NASDAQ stocks. Indices don\'t include all stocks.' },
    { id: 'fc7', front: 'What is a "market order" vs a "limit order"?', back: 'Market order: execute immediately at current market price (fast but you get whatever the price is). Limit order: execute only at your specified price or better (you control price, but may not fill).' },
    { id: 'fc8', front: 'What is the Efficient Market Hypothesis (EMH)?', back: 'Theory that all public information is already reflected in stock prices. If true, you can\'t consistently beat the market using research. Explains why most active fund managers underperform index funds.' },
  ],
  [
    { id: 'market', label: 'Financial Market', type: 'definition', x: 300, y: 200 },
    { id: 'exchange', label: 'Exchange (NYSE/NASDAQ)', type: 'definition', x: 150, y: 100 },
    { id: 'price', label: 'Price Discovery', type: 'mechanism', x: 450, y: 100 },
    { id: 'mm', label: 'Market Makers', type: 'mechanism', x: 150, y: 300 },
    { id: 'primary', label: 'Primary Market', type: 'definition', x: 450, y: 300 },
    { id: 'secondary', label: 'Secondary Market', type: 'definition', x: 550, y: 200 },
    { id: 'index', label: 'Market Index', type: 'tool', x: 300, y: 380 },
    { id: 'orders', label: 'Orders', type: 'mechanism', x: 80, y: 200 },
  ],
  [
    { from: 'market', to: 'exchange', label: 'runs on' },
    { from: 'market', to: 'price', label: 'enables' },
    { from: 'mm', to: 'market', label: 'provide liquidity' },
    { from: 'primary', to: 'secondary', label: 'flows to' },
    { from: 'index', to: 'market', label: 'measures' },
    { from: 'orders', to: 'price', label: 'set' },
  ],
  [
    { id: 'q1', question: 'When you buy Apple stock on the NYSE today, who receives your money?', options: [{ id: 'a', text: 'Apple (the company)' }, { id: 'b', text: 'The NYSE exchange' }, { id: 'c', text: 'The investor who sold you the shares' }, { id: 'd', text: 'The US government' }], correctId: 'c', explanation: 'In the secondary market (NYSE), you buy from another investor — not from Apple. Apple only received money when it went public (IPO) in 1980.' },
    { id: 'q2', question: 'A stock has a bid of $49.95 and an ask of $50.05. What is the spread?', options: [{ id: 'a', text: '$49.95' }, { id: 'b', text: '$50.05' }, { id: 'c', text: '$0.10' }, { id: 'd', text: '$100.00' }], correctId: 'c', explanation: 'Spread = ask - bid = $50.05 - $49.95 = $0.10. This $0.10 per share is the market maker\'s revenue for providing liquidity on this stock.' },
    { id: 'q3', question: 'The S&P 500 "being up 1.5%" means:', options: [{ id: 'a', text: 'All 500 stocks rose by exactly 1.5%' }, { id: 'b', text: 'The index measuring 500 large US companies rose 1.5% on average' }, { id: 'c', text: 'The NYSE saw 1.5% more trades than yesterday' }, { id: 'd', text: '1.5% of S&P stocks hit all-time highs' }], correctId: 'b', explanation: 'The S&P 500 is a weighted index of 500 large US companies. Up 1.5% means the overall market cap of those 500 companies increased 1.5% on average.' },
    { id: 'q4', question: 'What is the advantage of a limit order over a market order?', options: [{ id: 'a', text: 'Limit orders always execute immediately' }, { id: 'b', text: 'Limit orders give you price control — you only buy/sell at your specified price or better' }, { id: 'c', text: 'Limit orders are free; market orders have fees' }, { id: 'd', text: 'Limit orders work after market hours' }], correctId: 'b', explanation: 'With a limit order, you specify the maximum price to pay (buy) or minimum price to accept (sell). You get price certainty but may not get filled if the market doesn\'t reach your price.' },
    { id: 'q5', question: 'The Efficient Market Hypothesis suggests:', options: [{ id: 'a', text: 'Markets always crash every 10 years' }, { id: 'b', text: 'Stock prices fully reflect all available public information' }, { id: 'c', text: 'Active managers always beat the market' }, { id: 'd', text: 'You should buy stocks when markets are efficient' }], correctId: 'b', explanation: 'EMH says all public information is already priced in, making it difficult to consistently beat the market. This is why low-cost index funds outperform most actively managed funds.' },
  ]
),

L('foundations-2-5', 'foundations-2', 'foundations', 5, 'Market Participants', '5 min',
  'Who are the players that actually move markets? From retail investors to institutional giants — understand who\'s on the other side of your trades.',
  `When you buy a stock, someone sells it to you. Who is that someone? Understanding market participants reveals the competitive landscape you're operating in.

Retail Investors: Individual investors like you and me, investing personal savings through brokerage accounts. We make up about 20-25% of daily stock market volume. Retail investors tend to be smaller, less sophisticated, and more emotional than institutional players. The rise of zero-commission trading (Robinhood, etc.) dramatically increased retail participation.

Institutional Investors: The big players. They manage trillions of dollars collectively and drive 75-80% of daily volume.

Mutual Funds: Pool money from thousands of investors to buy diversified portfolios. The Vanguard Total Stock Market Fund manages over $1 trillion. Active mutual funds charge ~0.5-1.5% annually; passive index funds charge 0.03-0.20%.

Pension Funds: Manage retirement assets for employees of corporations and governments. CalPERS (California pension) manages $450+ billion. They have long time horizons and strict mandates — they must keep investing regardless of market conditions.

Endowment Funds: Manage permanent assets of universities and nonprofits. Harvard's endowment is $50+ billion. Yale's model (David Swensen) pioneered alternatives investing — heavy allocation to private equity and hedge funds.

Hedge Funds: Private investment partnerships for wealthy/institutional investors. Use sophisticated strategies: long/short, arbitrage, derivatives. Charge ~2% management fee + 20% of profits ("2 and 20"). Some are legendary (Renaissance Technologies), most underperform.

Market Makers: Firms (Citadel Securities, Virtu) that provide liquidity by continuously quoting bid/ask prices. They profit from the spread, not from market direction. Essential infrastructure.

High-Frequency Traders (HFT): Use algorithms and co-located servers to execute trades in microseconds. Arbitrage tiny price differences across exchanges. Controversial — reduce spreads (good) but create flash crashes (bad).

Central Banks: The Federal Reserve (US), ECB (Europe), Bank of Japan. Don't buy stocks but profoundly influence markets through interest rate decisions and quantitative easing (buying bonds). The Fed's decisions move every market on earth.

Why this matters to you: You're competing against algorithmic traders with microsecond execution, hedge funds with PhD analysts, and institutional investors with billions in resources. For individual stocks, you're almost certainly at a disadvantage. This is why passive index investing (owning a slice of everything) makes so much sense — you stop trying to beat the professionals and instead own what they're buying.`,
  [
    { id: 'fc1', front: 'What are institutional investors?', back: 'Organizations that manage large pools of capital: mutual funds, pension funds, hedge funds, endowments, insurance companies. They control ~75-80% of daily US stock market volume.' },
    { id: 'fc2', front: 'What is a hedge fund?', back: 'A private investment partnership for wealthy/institutional investors. Uses sophisticated strategies (long/short, derivatives, arbitrage). Typically charges 2% management fee + 20% of profits ("2 and 20").' },
    { id: 'fc3', front: 'What is quantitative easing (QE)?', back: 'Central bank policy of buying bonds to inject money into the financial system, lowering interest rates and stimulating the economy. The Fed used QE extensively after 2008 and 2020 crises.' },
    { id: 'fc4', front: 'What is the Federal Reserve and why does it matter to investors?', back: 'The US central bank. Sets short-term interest rates and conducts monetary policy. Rate decisions move bond AND stock markets globally. Lower rates → stocks rise (generally). Higher rates → stocks often fall.' },
    { id: 'fc5', front: 'What are High-Frequency Traders (HFT)?', back: 'Algorithmic trading firms that execute millions of trades per second using co-located servers. Profit from microsecond price differences across exchanges. They typically reduce spreads but increase complexity.' },
    { id: 'fc6', front: 'What is an endowment fund?', back: 'Permanent investment fund for universities and nonprofits. Harvard (~$53B), Yale (~$41B) have the largest. Yale\'s model (David Swensen) pioneered allocating heavily to alternatives (private equity, hedge funds).' },
    { id: 'fc7', front: 'What is the "2 and 20" fee structure?', back: '2% annual management fee (on total assets) + 20% performance fee (on profits). Common in hedge funds. On a $100M fund earning 15%: 2% = $2M fee + 20% of $15M profit = $3M performance fee = $5M total.' },
    { id: 'fc8', front: 'Why do most retail investors underperform vs just buying an index fund?', back: 'Retail investors compete against professionals with better data, tools, and execution. Emotional trading (buying high, selling low), higher fees, and poor timing all hurt returns. Index funds avoid this competition.' },
  ],
  [
    { id: 'participants', label: 'Market Participants', type: 'definition', x: 300, y: 200 },
    { id: 'retail', label: 'Retail Investors', type: 'definition', x: 100, y: 100 },
    { id: 'institutional', label: 'Institutional', type: 'definition', x: 450, y: 100 },
    { id: 'mutual', label: 'Mutual Funds', type: 'definition', x: 350, y: 50 },
    { id: 'pension', label: 'Pension Funds', type: 'definition', x: 500, y: 200 },
    { id: 'hedge', label: 'Hedge Funds', type: 'definition', x: 600, y: 100 },
    { id: 'fed', label: 'Central Banks (Fed)', type: 'mechanism', x: 150, y: 300 },
    { id: 'hft', label: 'HFT Firms', type: 'mechanism', x: 400, y: 350 },
  ],
  [
    { from: 'participants', to: 'retail', label: '20-25% volume' },
    { from: 'participants', to: 'institutional', label: '75-80% volume' },
    { from: 'institutional', to: 'mutual' },
    { from: 'institutional', to: 'pension' },
    { from: 'institutional', to: 'hedge' },
    { from: 'fed', to: 'participants', label: 'influences' },
    { from: 'hft', to: 'participants', label: 'liquidity' },
  ],
  [
    { id: 'q1', question: 'Approximately what percentage of daily US stock market volume do retail investors account for?', options: [{ id: 'a', text: '5-10%' }, { id: 'b', text: '20-25%' }, { id: 'c', text: '50%' }, { id: 'd', text: '75%' }], correctId: 'b', explanation: 'Retail investors make up about 20-25% of daily volume. Institutional investors (mutual funds, pension funds, hedge funds) control 75-80%, making them the dominant force in markets.' },
    { id: 'q2', question: 'What does the Federal Reserve\'s decision to raise interest rates typically do to stocks?', options: [{ id: 'a', text: 'Stocks always rise when rates rise' }, { id: 'b', text: 'No effect — stocks and bonds are unrelated' }, { id: 'c', text: 'Often causes stocks to fall (higher borrowing costs, bonds become more attractive)' }, { id: 'd', text: 'Only affects bond markets' }], correctId: 'c', explanation: 'Higher rates increase borrowing costs for companies (lower profits), make bonds more attractive (competing with stocks), and raise the discount rate for valuations. All push stocks lower, generally.' },
    { id: 'q3', question: 'A hedge fund charges "2 and 20." On a $50M fund that returns 20%, what are total fees?', options: [{ id: 'a', text: '$1M' }, { id: 'b', text: '$2M' }, { id: 'c', text: '$3M' }, { id: 'd', text: '$5M' }], correctId: 'c', explanation: '2% management fee on $50M = $1M. 20% performance fee on 20% × $50M = 20% × $10M = $2M. Total: $3M. This is why hedge funds must outperform significantly to justify fees.' },
    { id: 'q4', question: 'Why does passive index investing make sense given market participants?', options: [{ id: 'a', text: 'Index funds always outperform hedge funds' }, { id: 'b', text: 'Competing against institutional professionals is difficult; indexing owns what they buy' }, { id: 'c', text: 'Index funds have no risk' }, { id: 'd', text: 'Active managers are unethical' }], correctId: 'b', explanation: 'Retail investors compete against professionals with better tools, data, and execution. Instead of trying to beat them by picking stocks, index funds own a piece of everything — including what they buy.' },
    { id: 'q5', question: 'What is quantitative easing?', options: [{ id: 'a', text: 'A method of measuring inflation' }, { id: 'b', text: 'Central bank policy of buying bonds to inject money and lower interest rates' }, { id: 'c', text: 'Quantitative analysis of stock performance' }, { id: 'd', text: 'A hedge fund strategy' }], correctId: 'b', explanation: 'QE involves the Federal Reserve buying bonds, which injects money into the financial system, lowers long-term interest rates, and stimulates economic activity. Used extensively post-2008 and post-2020.' },
  ]
),

L('foundations-2-6', 'foundations-2', 'foundations', 6, 'How Brokerages Work', '5 min',
  'Understand the infrastructure that connects you to the market — brokers, custodians, clearing houses, and how your trades actually execute.',
  `To buy your first stock, you need a brokerage account. But what is a brokerage, really — and what happens when you hit "buy"?

A brokerage is a licensed firm that executes securities transactions on behalf of clients. When you click "buy 10 shares of Amazon," your brokerage routes that order to an exchange (NYSE, NASDAQ) or market maker, where it gets matched with a seller.

Types of brokerages:
Full-service brokers: Merrill Lynch, Morgan Stanley. Offer personalized advice, financial planning, investment recommendations. Charge commissions (~$50-150/trade historically) or a percentage of assets (~1%/year). Best for complex situations with high assets.

Discount brokers: Fidelity, Vanguard, Schwab, TD Ameritrade. Full trading capabilities at low cost. Merged into zero-commission model. Best for self-directed investors.

Online/mobile brokers: Robinhood, Webull. Simplified interfaces, zero commissions. Revenue comes from payment for order flow. Best for beginners and active traders.

How "zero commission" works: Payment for Order Flow (PFOF). When you place an order, Robinhood routes it to market makers like Citadel, who pay Robinhood for the right to execute your trade. Citadel profits from the spread. Your trade might execute at a slightly worse price than if routed to an exchange directly. Legal but controversial.

What happens when you buy stock:
1. You enter the order in your brokerage app
2. Brokerage routes order to exchange or market maker
3. Order matches with a seller
4. Trade executes (in milliseconds for market orders)
5. Settlement: T+2 — officially, ownership transfers 2 business days later
6. The stock appears in your account

Clearing houses: The Depository Trust & Clearing Corporation (DTCC) is the backbone of US markets — it settles nearly all US securities transactions and ensures both parties fulfill their obligations.

SIPC Insurance: The Securities Investor Protection Corporation insures your brokerage account up to $500,000 ($250,000 cash) if your broker goes bankrupt. NOT insurance against market losses — only against broker failure. FDIC covers bank accounts; SIPC covers brokerage accounts.

Margin accounts: Beyond a regular "cash account," brokerages offer margin accounts, letting you borrow money to buy more securities. Amplifies gains AND losses. Dangerous for beginners. You can lose more than you invested.

Key things to look for in a broker: no commissions ($0), SIPC membership (protection), access to index funds/ETFs, educational resources, account minimums (many are now $0).`,
  [
    { id: 'fc1', front: 'What is a brokerage?', back: 'A licensed firm that executes securities transactions for clients. Routes your buy/sell orders to exchanges or market makers. Types: full-service (advice + high cost), discount (low cost, self-directed), online (mobile, zero commission).' },
    { id: 'fc2', front: 'What is "Payment for Order Flow" (PFOF)?', back: 'Revenue model where brokers (Robinhood) route your orders to market makers (Citadel) who pay for that order flow. Market maker profits from the bid-ask spread. You may get slightly worse execution. How "free" trading is funded.' },
    { id: 'fc3', front: 'What is T+2 settlement?', back: 'Trade Date plus 2 business days. When you buy stock today, ownership officially transfers 2 business days later. Important for: cash availability after selling, tax year timing, short selling.' },
    { id: 'fc4', front: 'What is SIPC insurance?', back: 'Securities Investor Protection Corporation. Insures brokerage accounts up to $500,000 ($250k cash) against broker failure (not market losses). Like FDIC but for brokerage accounts, not bank accounts.' },
    { id: 'fc5', front: 'What is a margin account?', back: 'A brokerage account that lets you borrow money to buy more securities. Amplifies both gains and losses. If a $10,000 investment falls 50%, a margin investor with 2:1 leverage loses their entire $5,000 equity.' },
    { id: 'fc6', front: 'What is the DTCC?', back: 'Depository Trust & Clearing Corporation. The central clearing house for virtually all US securities transactions. Ensures both buyers and sellers fulfill obligations. Processes $2+ quadrillion in securities annually.' },
    { id: 'fc7', front: 'What is the difference between a cash account and a margin account?', back: 'Cash account: you can only buy with money you actually have. Margin account: you can borrow from the broker (up to 50% of purchase price under Regulation T). Margin adds risk and carries interest charges.' },
    { id: 'fc8', front: 'What should you look for in a brokerage?', back: '$0 commissions, SIPC membership, access to low-cost index funds/ETFs, $0 account minimum, good mobile app, strong customer service, educational resources. Top choices: Fidelity, Schwab, Vanguard.' },
  ],
  [
    { id: 'broker', label: 'Brokerage', type: 'definition', x: 300, y: 200 },
    { id: 'exchange', label: 'Exchange/Market Maker', type: 'mechanism', x: 500, y: 200 },
    { id: 'cash', label: 'Cash Account', type: 'definition', x: 100, y: 100 },
    { id: 'margin', label: 'Margin Account', type: 'risk', x: 100, y: 300 },
    { id: 'sipc', label: 'SIPC Insurance', type: 'tool', x: 300, y: 350 },
    { id: 'dtcc', label: 'DTCC Clearing', type: 'mechanism', x: 500, y: 350 },
    { id: 'pfof', label: 'Payment for Order Flow', type: 'mechanism', x: 300, y: 80 },
    { id: 'settlement', label: 'T+2 Settlement', type: 'mechanism', x: 500, y: 80 },
  ],
  [
    { from: 'broker', to: 'exchange', label: 'routes orders' },
    { from: 'cash', to: 'broker', label: 'account type' },
    { from: 'margin', to: 'broker', label: 'account type' },
    { from: 'sipc', to: 'broker', label: 'insures' },
    { from: 'dtcc', to: 'exchange', label: 'clears' },
    { from: 'pfof', to: 'broker', label: 'revenue source' },
    { from: 'settlement', to: 'exchange', label: 'timing' },
  ],
  [
    { id: 'q1', question: 'When you click "buy" in a brokerage app, the order is:', options: [{ id: 'a', text: 'Sent directly to the company whose stock you\'re buying' }, { id: 'b', text: 'Routed to an exchange or market maker to match with a seller' }, { id: 'c', text: 'Held by your broker until end of day' }, { id: 'd', text: 'Sent to the Federal Reserve for approval' }], correctId: 'b', explanation: 'Your brokerage routes the order to an exchange (NYSE/NASDAQ) or market maker. The order is matched with someone selling the same stock. Settlement occurs T+2 (two business days later).' },
    { id: 'q2', question: 'What does SIPC insurance protect against?', options: [{ id: 'a', text: 'Market losses on your investments' }, { id: 'b', text: 'Broker bankruptcy — your securities and cash up to $500,000' }, { id: 'c', text: 'Investment fraud by companies' }, { id: 'd', text: 'Losses from bad investment advice' }], correctId: 'b', explanation: 'SIPC protects against broker failure — if your broker goes bankrupt, SIPC covers up to $500,000 ($250k cash). It does NOT protect against market losses — if your stock falls 50%, SIPC doesn\'t help.' },
    { id: 'q3', question: 'What is the risk of using a margin account?', options: [{ id: 'a', text: 'Higher commissions' }, { id: 'b', text: 'Losses are amplified — you can lose more than you invested' }, { id: 'c', text: 'You can only buy 10 stocks at a time' }, { id: 'd', text: 'Margin accounts have lower SIPC coverage' }], correctId: 'b', explanation: 'Margin amplifies both gains and losses. If you borrow 50% to buy $20,000 of stock (only $10,000 of your money) and it drops 50%, you\'ve lost your entire $10,000 plus owe interest on the borrowed money.' },
    { id: 'q4', question: 'Payment for Order Flow means:', options: [{ id: 'a', text: 'You pay your broker per order' }, { id: 'b', text: 'Market makers pay your broker for the right to execute your trades' }, { id: 'c', text: 'Payments are made in foreign currency' }, { id: 'd', text: 'Your order is paid for by your employer' }], correctId: 'b', explanation: 'PFOF: market makers (like Citadel) pay brokers (like Robinhood) for routing orders their way. The market maker profits from the bid-ask spread. This is how zero-commission brokers make money.' },
    { id: 'q5', question: 'T+2 settlement means:', options: [{ id: 'a', text: 'You must place 2 trades per week' }, { id: 'b', text: 'Trade date + 2 business days for official ownership transfer' }, { id: 'c', text: 'You can only trade twice per day' }, { id: 'd', text: 'Brokerage takes 2% of every trade' }], correctId: 'b', explanation: 'T+2 means trades settle (official ownership transfers) 2 business days after the trade date. Important for knowing when cash from a sale is available and for tax-year timing.' },
  ]
),

];

function generateLessonFile(data) {
  return `import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: '${data.id}',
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

for (const lesson of lessons) {
  const filePath = join(LESSONS_DIR, `${lesson.id}.ts`);
  writeFileSync(filePath, generateLessonFile(lesson));
  console.log(`✓ ${lesson.id}`);
}

console.log(`\nGenerated ${lessons.length} lesson files.`);
