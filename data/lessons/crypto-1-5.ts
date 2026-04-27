import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'crypto-1-5',
  courseId: 'crypto-1',
  pathId: 'crypto',
  order: 5,
  title: "Altcoins: Opportunities & Risks",
  duration: '5 min',
  description: "The thousands of cryptocurrencies beyond Bitcoin and Ethereum — how to evaluate them and avoid scams.",
  videoScript: `Answer:
Welcome to our lesson on **Altcoins: Opportunities and Risks**, an exploration 
of the vast digital landscape beyond the original cryptocurrency, Bitcoin. The 
term "**altcoin**" is short for "alternative cryptocurrency" and collectively 
describes every token, cryptocurrency, and digital asset that is not Bitcoin 
[1]. While Bitcoin serves as the model protocol for the industry, there were 
already more than **5,000 different altcoins** in existence by early 2020 [1]. 
These assets range from specialized "utility" tokens to "**memecoins**," which 
are categories of cryptocurrencies that originate from internet jokes or memes 
[2].

For investors, altcoins matter because they often offer underlying technological
differences and functionalities that Bitcoin lacks [3]. Some aim to improve 
transaction speed, while others provide the architectural foundation for **smart
contracts** and decentralized applications [3]. Because these smaller markets 
can experience significant price rallies independent of Bitcoin—a phenomenon 
often referred to as an "**altseason**"—they attract investors seeking higher 
potential returns [4]. However, this potential for gain comes with the 
understanding that the cryptocurrency sector has become deeply intertwined with 
broader capital markets and remains highly sensitive to forces like inflation 
forecasts [5].

To see how these differences work in practice, let’s compare Bitcoin to a 
popular altcoin like **Litecoin**. While Bitcoin generates a new block of 
transactions roughly every 10 minutes, Litecoin was designed to process a block 
every **2.5 minutes** [3]. This technical adjustment allows Litecoin to confirm 
transactions significantly faster than its predecessor [3]. Another example is 
**Ethereum**, the second-largest cryptocurrency, which introduced a programmable
blockchain that allows developers to run complex applications directly on the 
network [3]. This utility made Ethereum the most used blockchain in 2020 and 
helped it maintain its position as a leading digital asset [3, 5].

However, the altcoin market is characterized by **extreme volatility and unique 
pitfalls** that every investor must respect. Altcoin prices are much more 
volatile than established financial assets like stocks; for instance, during a 
single week in May 2022, **Solana fell by 41% and Cardano dropped by 35%**, 
while the Nasdaq tech index only fell 7.6% [5]. Furthermore, many altcoins fail 
to survive the test of time [5]. Of the top 10 cryptocurrencies in early 2018, 
only **four remained in the top 10 by 2022**, illustrating the danger of 
long-term capital loss [5]. Investors should also be wary of scams, which are 
particularly prolific among speculative memecoins [2].

Your **practical takeaway** today is to treat altcoins as high-risk "satellite" 
components of your broader **asset allocation** rather than a core holding [6]. 
Because these assets do not behave like traditional securities, a disciplined 
approach is essential to avoid a total "wipe-out" of your capital [7, 8]. Some 
institutional leaders, including those at **BlackRock**, have suggested that 
interested investors consider a small allocation, such as **2% of their 
portfolio**, to digital assets [9]. By keeping your exposure small, you can 
follow the classic investing proverb: "**Don't put all your eggs in one 
basket**" [10]. This ensures that while you participate in the potential growth 
of new technology, you maintain a **margin of safety** for your overall wealth 
[11].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"Altcoins: Opportunities & Risks\"?",
    "back": "The thousands of cryptocurrencies beyond Bitcoin and Ethereum — how to evaluate them and avoid scams. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does Altcoins: Opportunities & matter to investors?",
    "back": "Understanding this concept allows investors to make better-informed decisions, properly assess risk and return, and avoid the costly mistakes that trap uninformed market participants."
  },
  {
    "id": "fc3",
    "front": "What is the primary risk associated with this topic?",
    "back": "The primary risk is applying this knowledge incorrectly or in isolation from other factors. Always combine with fundamental analysis, proper position sizing, and a clear understanding of your time horizon."
  },
  {
    "id": "fc4",
    "front": "How does this concept connect to portfolio construction?",
    "back": "Every investing concept ultimately connects to portfolio construction: it affects how you size positions, which assets you select, how you manage risk, and how you evaluate performance over time."
  },
  {
    "id": "fc5",
    "front": "What is the most common mistake investors make with this topic?",
    "back": "Over-relying on a single metric or signal in isolation. No single measure tells the whole story. Use multiple data points, consider the macro environment, and always check your assumptions."
  },
  {
    "id": "fc6",
    "front": "What is the professional standard for applying this concept?",
    "back": "Institutional investors combine this analysis with multiple other frameworks: qualitative judgment, scenario analysis, peer comparison, and macro context — never relying on any single metric alone."
  },
  {
    "id": "fc7",
    "front": "How does time horizon affect this analysis?",
    "back": "Time horizon changes everything. Short-term traders focus on momentum and technicals. Long-term investors focus on fundamentals and value. Always match your analytical framework to your investment horizon."
  },
  {
    "id": "fc8",
    "front": "What resources help deepen understanding of this topic?",
    "back": "Primary sources: company SEC filings (10-K, 10-Q), earnings call transcripts, industry reports. Secondary sources: financial textbooks, reputable financial media, academic research. Practice with real examples."
  }
],
  conceptMap: {
    nodes: [
  {
    "id": "main",
    "label": "Altcoins: Opportunities",
    "type": "definition",
    "x": 300,
    "y": 200
  },
  {
    "id": "mech",
    "label": "Key Mechanism",
    "type": "mechanism",
    "x": 150,
    "y": 100
  },
  {
    "id": "app",
    "label": "Application",
    "type": "strategy",
    "x": 450,
    "y": 100
  },
  {
    "id": "risk",
    "label": "Risk Factors",
    "type": "risk",
    "x": 150,
    "y": 320
  },
  {
    "id": "tool",
    "label": "Tools & Metrics",
    "type": "tool",
    "x": 450,
    "y": 320
  },
  {
    "id": "outcome",
    "label": "Investment Decision",
    "type": "strategy",
    "x": 300,
    "y": 400
  }
],
    edges: [
  {
    "from": "main",
    "to": "mech",
    "label": "driven by"
  },
  {
    "from": "main",
    "to": "app",
    "label": "enables"
  },
  {
    "from": "mech",
    "to": "risk",
    "label": "creates"
  },
  {
    "from": "app",
    "to": "tool",
    "label": "uses"
  },
  {
    "from": "risk",
    "to": "outcome",
    "label": "informs"
  },
  {
    "from": "tool",
    "to": "outcome",
    "label": "guides"
  }
],
  },
  quiz: [
  {
    "id": "q1",
    "question": "Which statement best describes the core purpose of understanding \"Altcoins: Opportunities & Risks\"?",
    "options": [
      {
        "id": "a",
        "text": "To guarantee investment profits"
      },
      {
        "id": "b",
        "text": "To make better-informed decisions by understanding underlying mechanics and risk"
      },
      {
        "id": "c",
        "text": "To eliminate all investment risk"
      },
      {
        "id": "d",
        "text": "To predict exact future prices"
      }
    ],
    "correctId": "b",
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"Altcoins: Opportunities & Risks\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
  },
  {
    "id": "q2",
    "question": "When applying any single analytical metric or concept, you should:",
    "options": [
      {
        "id": "a",
        "text": "Rely on it exclusively if it shows a strong signal"
      },
      {
        "id": "b",
        "text": "Combine it with multiple other frameworks and context before deciding"
      },
      {
        "id": "c",
        "text": "Only use it for short-term trading decisions"
      },
      {
        "id": "d",
        "text": "Apply it only to large-cap stocks"
      }
    ],
    "correctId": "b",
    "explanation": "No single metric tells the whole story. Professional investors combine multiple frameworks: fundamental analysis, technical signals, macro context, qualitative factors, and peer comparison before making decisions."
  },
  {
    "id": "q3",
    "question": "How does a longer time horizon typically change your analytical approach?",
    "options": [
      {
        "id": "a",
        "text": "Technical signals become more important"
      },
      {
        "id": "b",
        "text": "Daily price movements matter more"
      },
      {
        "id": "c",
        "text": "Fundamental value and business quality become the primary focus"
      },
      {
        "id": "d",
        "text": "Liquidity risk disappears entirely"
      }
    ],
    "correctId": "c",
    "explanation": "Long-term investors focus on business fundamentals — earnings growth, competitive position, management quality. Short-term noise (daily price moves, technical patterns) matters far less over 10+ year horizons."
  },
  {
    "id": "q4",
    "question": "What is the most valuable primary source for investment research on a public company?",
    "options": [
      {
        "id": "a",
        "text": "Social media and Reddit forums"
      },
      {
        "id": "b",
        "text": "TV financial news programs"
      },
      {
        "id": "c",
        "text": "The company's SEC filings (10-K annual report, 10-Q quarterly report)"
      },
      {
        "id": "d",
        "text": "The company's marketing materials"
      }
    ],
    "correctId": "c",
    "explanation": "SEC filings are audited, legally required disclosures. The 10-K (annual) and 10-Q (quarterly) contain the complete financial statements, risk factors, and management discussion — the authoritative source."
  },
  {
    "id": "q5",
    "question": "The biggest mistake retail investors make when learning a new analytical concept is:",
    "options": [
      {
        "id": "a",
        "text": "Spending too much time studying"
      },
      {
        "id": "b",
        "text": "Over-relying on one signal in isolation without broader context"
      },
      {
        "id": "c",
        "text": "Being too conservative in their risk assessment"
      },
      {
        "id": "d",
        "text": "Only applying it to US markets"
      }
    ],
    "correctId": "b",
    "explanation": "Over-reliance on a single metric is the most common analytical error. Every metric has blind spots. Combine multiple approaches, consider market context, and maintain healthy skepticism of any single \"perfect signal.\""
  }
],
};

export default lesson;
