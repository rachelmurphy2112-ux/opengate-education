import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'options-1-5',
  courseId: 'options-1',
  pathId: 'options',
  order: 5,
  title: "How Options Are Priced (Black-Scholes Intro)",
  duration: '6 min',
  description: "The Nobel Prize-winning model that revolutionized derivatives pricing — simplified for real investors.",
  videoScript: `Answer:
Welcome to our lesson on the **Black-Scholes model**, the Nobel Prize-winning 
formula that serves as the "internal plumbing" for modern options pricing [1, 
2]. Developed by economists Fischer Black and Myron Scholes, this mathematical 
breakthrough derives a differential equation that must be satisfied by the price
of any derivative [1]. Before its introduction in 1973, pricing options was 
often inconsistent; today, this model provides a systematic way to determine the
**theoretical price** of a contract and is a foundation of global financial 
markets [2, 3].

This matters for investors because it enables **price discovery** and effective 
**risk management** [1, 4]. By calculating a theoretical value, you can compare 
it to the current market premium to decide if a contract is overvalued or 
undervalued [5, 6]. Furthermore, the model generates mathematical parameters 
known as "the Greeks"—such as **Delta**, which measures price sensitivity, and 
**Theta**, which measures time decay—helping traders predict how their positions
will react to market shifts [7, 8].

The model works by analyzing five primary inputs: the current market price of 
the underlying asset, the **strike price**, the risk-free interest rate, the 
time remaining until **expiration**, and the estimated future **volatility** of 
the stock [9]. While inputs like the strike price and time are known, volatility
is an estimate of how much the stock will fluctuate [9]. Because options are 
**wasting assets**, the Black-Scholes formula specifically accounts for the 
diminishing "time value" of a contract as it approaches its deadline [10, 11].

Let’s look at a concrete example using the model's math. Imagine Stock XYZ is 
currently trading at **$48 per share** and you are looking at a **call option** 
struck at **$50** that expires in **99 days** [7]. If the market expects future 
volatility to be **25%**, the Black-Scholes model calculates the theoretical 
value of that option at **$1.89** [7]. If the stock price rises just fifty cents
to **$48.50** the next day, the model predicts the option’s value will increase 
to approximately **$1.95**, allowing you to quantify your potential profit [12, 
13].

However, investors must respect the **key risks and pitfalls** of relying solely
on this formula. The model assumes that volatility and interest rates remain 
constant throughout the life of the option, which is rarely true in volatile 
markets [2]. It also relies on **probabilistic risk**, meaning it uses 
historical data to guess the likelihood of future price moves but does not 
account for the structural economic reasons  *why* a crash might happen [14, 
15]. Consequently, it may underestimate the risk of "fat-tail" events or sudden 
liquidity crises that deviate from a standard bell curve [16, 17].

Your **practical takeaway** today is to treat the Black-Scholes model as a 
baseline rather than an absolute certainty. Use it to calculate the **Greeks** 
to understand your exposure; for instance, many traders aim for a 
**delta-neutral portfolio** to hedge against small changes in the underlying 
stock price [13, 18]. Before trading, always verify your **approval level** with
your brokerage and ensure that these complex derivatives only form a "satellite"
portion of your overall **asset allocation** [19, 20].

**Sources:**
* Modern portfolio theory - Wikipedia [6, 14-17, 21]
* Option (finance) - Wikipedia [1-5, 7-13, 18, 19, 22, 23]
* Asset allocation - Wikipedia [20, 24]

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
  {
    "id": "fc1",
    "front": "What is the core concept of \"How Options Are Priced (Black-Scholes Intro)\"?",
    "back": "The Nobel Prize-winning model that revolutionized derivatives pricing — simplified for real investors. This is a foundational concept for any serious investor and connects directly to portfolio construction and risk management."
  },
  {
    "id": "fc2",
    "front": "Why does How Options Are matter to investors?",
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
    "label": "How Options",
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
    "question": "Which statement best describes the core purpose of understanding \"How Options Are Priced (Black-Scholes Intro)\"?",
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
    "explanation": "No investment knowledge guarantees profits or eliminates risk. The purpose of mastering \"How Options Are Priced (Black-Scholes Intro)\" is to make better-informed decisions — understanding what drives outcomes and what risks to watch for."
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
