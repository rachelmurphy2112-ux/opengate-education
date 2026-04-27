import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-1-1',
  courseId: 'foundations-1',
  pathId: 'foundations',
  order: 1,
  title: 'What Is Money and Why It Matters',
  duration: '5 min',
  description: 'Understand the true nature of money — what gives it value, how it evolved, and why understanding it is the first step to growing it.',
  videoScript: `Answer:
Welcome to our lesson on **What Is Money and Why It Matters**. At its 
foundation, money is far more than just paper or digital digits; it serves three
critical purposes: a **store of value**, a **medium of exchange**, and a **unit 
of account** [1]. While we often think of money as "static," its true value is 
defined by its **purchasing power**—the amount of goods and services that a 
single unit of currency can actually buy [2]. For an investor, understanding 
this "internal plumbing" of value is the first step in building and protecting 
long-term wealth.

This matters because money is subject to **inflation**, a general increase in 
the price of goods and services over time [2, 3]. When the general price level 
rises, each unit of currency buys fewer goods, which corresponds to a reduction 
in the purchasing power of your money [2, 4]. Consequently, inflation acts as a 
**hidden tax** on your cash holdings [5]. To be a successful investor, your goal
is not just to accumulate more "dollars," but to grow your capital at a rate 
that exceeds inflation, ensuring your future ability to buy what you need is 
protected rather than eroded [4, 6].

To see how the supply of money impacts its value, consider a historical example 
from **1324**. During King Mansa Musa’s hajj to Mecca, he spent and gave away so
much gold in Cairo that he depressed the price of gold in Egypt for over a 
decade, significantly reducing its purchasing power [7]. In modern times, the 
**Federal Reserve** affirms that a stable annual inflation rate of **2%** is 
most consistent with its mandate for price stability [8]. This target is 
intended to provide a predictable environment where households and businesses 
can make sound financial decisions without being derailed by the rapid loss of 
value seen in hyperinflationary events [8, 9].

The primary pitfall for many investors is the **risk of loss** through excessive
cash allocation. While holding cash feels "safe," it is often the most certain 
way to lose purchasing power over the long term. For instance, during the 
**2021–2023 inflation surge**, prices peaked as a result of global supply chain 
crises and energy shocks, meaning those holding only cash saw their wealth's 
real value decline rapidly [10]. Furthermore, high or unpredictable inflation 
makes it difficult for companies to budget or plan long-term, which can drag 
down the productivity of the entire economy [6, 11].

Your **practical takeaway** today is to view money as a tool for **asset 
allocation** rather than an end in itself. To protect against the erosion of 
your wealth, you should maintain a diversified portfolio that attempts to 
balance risk versus reward based on your specific time frame and goals [12, 13].
Traditionally, many investors have relied on a **60/40 allocation**—splitting 
wealth between 60% equities for growth and 40% bonds for income and stability 
[14]. By holding physical assets or stocks that have the potential to 
appreciate, you follow the classic investing proverb: "**Don't put all your eggs
in one basket**" [4, 15]. This disciplined strategy provides a vital **margin of
safety**, ensuring that even as the purchasing power of currency fluctuates, 
your total financial security remains intact [16].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    { id: 'fc1', front: 'What is fiat currency?', back: 'Money that has value because a government declares it legal tender and people trust it — not backed by a physical commodity like gold.' },
    { id: 'fc2', front: 'What are the 3 functions of money?', back: '1. Medium of exchange (used for transactions)\n2. Unit of account (measures value)\n3. Store of value (preserves purchasing power over time)' },
    { id: 'fc3', front: 'What is purchasing power?', back: 'The amount of goods and services your money can buy. Inflation reduces purchasing power over time.' },
    { id: 'fc4', front: 'What is a commodity-backed currency?', back: 'Currency backed by a physical asset like gold (e.g., the gold standard). The US left the gold standard in 1971.' },
    { id: 'fc5', front: 'Why does money sitting in a savings account lose value?', back: 'Inflation increases the cost of goods over time. If your savings earn less than the inflation rate, your real purchasing power decreases.' },
    { id: 'fc6', front: 'What is the difference between nominal and real value?', back: 'Nominal = the face value in dollars. Real = adjusted for inflation. $100 today ≠ $100 in 10 years in real terms.' },
    { id: 'fc7', front: 'What is barter and why did money replace it?', back: 'Barter is trading goods/services directly. Money replaced it because barter requires a "double coincidence of wants" — both parties must want exactly what the other offers.' },
    { id: 'fc8', front: 'What is the money supply?', back: 'The total amount of money in circulation in an economy, controlled by the central bank (the Federal Reserve in the US).' },
  ],
  conceptMap: {
    nodes: [
      { id: 'money', label: 'Money', type: 'definition', x: 300, y: 200 },
      { id: 'fiat', label: 'Fiat Currency', type: 'definition', x: 150, y: 100 },
      { id: 'functions', label: '3 Functions', type: 'mechanism', x: 450, y: 100 },
      { id: 'exchange', label: 'Medium of Exchange', type: 'mechanism', x: 550, y: 30 },
      { id: 'account', label: 'Unit of Account', type: 'mechanism', x: 550, y: 100 },
      { id: 'store', label: 'Store of Value', type: 'mechanism', x: 550, y: 170 },
      { id: 'inflation', label: 'Inflation', type: 'risk', x: 150, y: 300 },
      { id: 'purchasing', label: 'Purchasing Power', type: 'definition', x: 300, y: 340 },
      { id: 'investing', label: 'Why Invest', type: 'strategy', x: 450, y: 300 },
    ],
    edges: [
      { from: 'money', to: 'fiat', label: 'type of' },
      { from: 'money', to: 'functions', label: 'has' },
      { from: 'functions', to: 'exchange' },
      { from: 'functions', to: 'account' },
      { from: 'functions', to: 'store' },
      { from: 'inflation', to: 'purchasing', label: 'erodes' },
      { from: 'money', to: 'purchasing', label: 'determines' },
      { from: 'inflation', to: 'investing', label: 'motivation for' },
    ],
  },
  quiz: [
    {
      id: 'q1',
      question: 'What gives fiat currency its value?',
      options: [
        { id: 'a', text: 'It is backed by gold stored in vaults' },
        { id: 'b', text: 'Collective trust and government declaration as legal tender' },
        { id: 'c', text: 'The paper and ink used to print it' },
        { id: 'd', text: 'Stock market performance' },
      ],
      correctId: 'b',
      explanation: 'Fiat currency has value because people collectively agree it does and governments declare it legal tender. It has not been backed by gold since the US left the gold standard in 1971.',
    },
    {
      id: 'q2',
      question: 'Which of the following is NOT one of the three functions of money?',
      options: [
        { id: 'a', text: 'Medium of exchange' },
        { id: 'b', text: 'Store of value' },
        { id: 'c', text: 'Source of income' },
        { id: 'd', text: 'Unit of account' },
      ],
      correctId: 'c',
      explanation: 'The three functions of money are: medium of exchange, store of value, and unit of account. "Source of income" is not one of them — money itself doesn\'t generate income unless invested.',
    },
    {
      id: 'q3',
      question: 'Why does money in a savings account lose real value over time?',
      options: [
        { id: 'a', text: 'Banks charge hidden fees' },
        { id: 'b', text: 'Inflation increases the price of goods, reducing purchasing power' },
        { id: 'c', text: 'The government taxes savings accounts' },
        { id: 'd', text: 'Interest rates are always negative' },
      ],
      correctId: 'b',
      explanation: 'Inflation means goods and services cost more over time. If your savings earn 1% interest but inflation is 3%, your purchasing power actually decreases by 2% per year.',
    },
    {
      id: 'q4',
      question: 'What is purchasing power?',
      options: [
        { id: 'a', text: 'The maximum amount you can borrow from a bank' },
        { id: 'b', text: 'The amount of goods and services your money can buy' },
        { id: 'c', text: 'Your credit score' },
        { id: 'd', text: 'The nominal value of your savings' },
      ],
      correctId: 'b',
      explanation: 'Purchasing power is the real value of your money — how much it can actually buy. Inflation erodes purchasing power; smart investing preserves and grows it.',
    },
    {
      id: 'q5',
      question: 'The United States left the gold standard in which year?',
      options: [
        { id: 'a', text: '1929' },
        { id: 'b', text: '1944' },
        { id: 'c', text: '1971' },
        { id: 'd', text: '1999' },
      ],
      correctId: 'c',
      explanation: 'President Nixon ended the US dollar\'s convertibility to gold in 1971, completing the transition to a pure fiat currency system. This is known as the "Nixon Shock."',
    },
  ],
};

export default lesson;
