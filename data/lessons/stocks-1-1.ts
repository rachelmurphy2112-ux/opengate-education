import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'stocks-1-1',
  courseId: 'stocks-1',
  pathId: 'stocks',
  order: 1,
  title: 'What Is a Stock?',
  duration: '5 min',
  description: 'Demystify the most talked-about investment on earth. Understand exactly what owning stock means, what rights it gives you, and why companies issue it.',
  videoScript: `When you buy a share of Apple, Amazon, or Tesla, you\'re not just buying a ticker symbol — you\'re buying a tiny piece of a real business.

A stock, also called a share or equity, represents fractional ownership in a company. If Apple has 15 billion shares outstanding and you own 100 of them, you own about 0.00000067% of Apple. Small? Yes. But real ownership.

As an owner, you\'re entitled to two things: a proportional share of the company\'s profits (paid as dividends, if the company pays them) and a proportional claim on the company\'s assets if it were ever dissolved.

More importantly, as the company grows and earns more money, the value of your ownership stake grows too. A share worth $100 today might be worth $300 in five years if the business tripled its earnings.

Why do companies issue stock? Because growing a business requires capital. Instead of borrowing money (debt), companies can sell ownership stakes (equity). When Google went public in 2004, it raised $1.9 billion by selling shares to the public. That capital funded its expansion.

There are two main types of stock: common stock (what most people own — gives voting rights and potential dividends) and preferred stock (priority in dividends and liquidation, but usually no voting rights).

Stocks are bought and sold on exchanges like the NYSE and NASDAQ. The price at any moment reflects what buyers and sellers collectively believe the company is worth divided by the number of shares.`,
  flashcards: [
    { id: 'fc1', front: 'What is a stock?', back: 'A share of ownership in a company. Stockholders own a proportional piece of the business, its profits, and its assets.' },
    { id: 'fc2', front: 'What are shareholders entitled to?', back: '1. Dividends (share of profits, if paid)\n2. Capital appreciation (stock price growth)\n3. Voting rights on major company decisions (common stock)\n4. Residual claim on assets in liquidation' },
    { id: 'fc3', front: 'Why do companies issue stock?', back: 'To raise capital for growth without taking on debt. Selling equity means selling partial ownership — no repayment required, but dilutes existing owners.' },
    { id: 'fc4', front: 'What is common stock?', back: 'The standard type of stock. Gives shareholders voting rights at shareholder meetings and potential dividend payments. Most traded stock is common.' },
    { id: 'fc5', front: 'What is preferred stock?', back: 'A hybrid between stock and bonds. Gets priority in dividend payments and liquidation over common stockholders, but typically has no voting rights.' },
    { id: 'fc6', front: 'What does "shares outstanding" mean?', back: 'The total number of shares a company has issued and that are currently held by investors. Used to calculate market cap and per-share metrics.' },
    { id: 'fc7', front: 'What is a dividend?', back: 'A cash payment made by profitable companies to shareholders, typically quarterly. Not all companies pay dividends — many reinvest profits for growth instead.' },
    { id: 'fc8', front: 'What is equity vs. debt financing?', back: 'Equity: raise money by selling ownership (stock). Debt: raise money by borrowing (bonds, loans). Equity requires no repayment but dilutes ownership. Debt must be repaid with interest.' },
    { id: 'fc9', front: 'What does it mean when a stock "appreciates"?', back: 'The price per share increases. If you buy at $50 and it rises to $80, the stock appreciated $30 (60%). You realize this gain when you sell.' },
  ],
  conceptMap: {
    nodes: [
      { id: 'stock', label: 'Stock (Share)', type: 'definition' as const, x: 300, y: 200 },
      { id: 'ownership', label: 'Ownership Stake', type: 'definition' as const, x: 150, y: 100 },
      { id: 'company', label: 'Company', type: 'definition' as const, x: 450, y: 100 },
      { id: 'common', label: 'Common Stock', type: 'definition' as const, x: 100, y: 300 },
      { id: 'preferred', label: 'Preferred Stock', type: 'definition' as const, x: 250, y: 320 },
      { id: 'dividend', label: 'Dividends', type: 'mechanism' as const, x: 450, y: 300 },
      { id: 'appreciation', label: 'Price Appreciation', type: 'mechanism' as const, x: 550, y: 200 },
      { id: 'capital', label: 'Capital Raising', type: 'strategy' as const, x: 400, y: 380 },
    ],
    edges: [
      { from: 'stock', to: 'ownership', label: 'represents' },
      { from: 'ownership', to: 'company', label: 'stake in' },
      { from: 'stock', to: 'common', label: 'type' },
      { from: 'stock', to: 'preferred', label: 'type' },
      { from: 'company', to: 'dividend', label: 'may pay' },
      { from: 'stock', to: 'appreciation', label: 'can gain' },
      { from: 'company', to: 'capital', label: 'raises via stock' },
    ],
  },
  quiz: [
    {
      id: 'q1',
      question: 'When you buy a share of stock in a company, you become:',
      options: [
        { id: 'a', text: 'A creditor to the company' },
        { id: 'b', text: 'A partial owner of the company' },
        { id: 'c', text: 'An employee of the company' },
        { id: 'd', text: 'A customer of the company' },
      ],
      correctId: 'b',
      explanation: 'Buying stock makes you an equity holder — a partial owner. You own a tiny fraction of the business, its earnings, and its assets proportional to your shareholding.',
    },
    {
      id: 'q2',
      question: 'Why would a company choose to issue stock instead of taking out a bank loan?',
      options: [
        { id: 'a', text: 'Stock always generates more money than loans' },
        { id: 'b', text: 'Stock requires no repayment — the company raises capital by selling ownership' },
        { id: 'c', text: 'Issuing stock improves the company\'s credit rating' },
        { id: 'd', text: 'Stocks are a tax-deductible expense' },
      ],
      correctId: 'b',
      explanation: 'Equity financing (stock) doesn\'t require repayment. The trade-off is dilution — existing owners have a smaller percentage of the company. Debt must be repaid with interest, which creates financial risk.',
    },
    {
      id: 'q3',
      question: 'Which type of stock typically includes voting rights?',
      options: [
        { id: 'a', text: 'Preferred stock' },
        { id: 'b', text: 'Common stock' },
        { id: 'c', text: 'Both types always include voting rights' },
        { id: 'd', text: 'Neither type includes voting rights' },
      ],
      correctId: 'b',
      explanation: 'Common stock typically includes voting rights on major company decisions. Preferred stock usually trades these voting rights for priority dividend payments and preferential treatment in liquidation.',
    },
    {
      id: 'q4',
      question: 'A company has 1,000,000 shares outstanding and you own 1,000 shares. What percentage of the company do you own?',
      options: [
        { id: 'a', text: '0.001%' },
        { id: 'b', text: '0.01%' },
        { id: 'c', text: '0.1%' },
        { id: 'd', text: '1%' },
      ],
      correctId: 'c',
      explanation: '1,000 ÷ 1,000,000 = 0.001 = 0.1%. Small percentage, but real ownership. You\'d be entitled to 0.1% of any dividends paid and 0.1% of the company\'s assets if liquidated.',
    },
    {
      id: 'q5',
      question: 'What is a dividend?',
      options: [
        { id: 'a', text: 'The fee charged by a brokerage for stock trades' },
        { id: 'b', text: 'A portion of company profits distributed to shareholders in cash' },
        { id: 'c', text: 'The difference between buy and sell price' },
        { id: 'd', text: 'Additional shares issued by the company for free' },
      ],
      correctId: 'b',
      explanation: 'Dividends are cash payments (typically quarterly) that profitable companies distribute to shareholders. Not all companies pay dividends — growth-oriented companies like Amazon historically reinvest profits instead.',
    },
  ],
};

export default lesson;
