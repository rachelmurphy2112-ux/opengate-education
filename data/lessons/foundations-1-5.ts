import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-1-5',
  courseId: 'foundations-1',
  pathId: 'foundations',
  order: 5,
  title: "Net Worth: Your Financial Scoreboard",
  duration: '5 min',
  description: "Your net worth is the single number that tells you where you stand financially. Learn to calculate it, track it, and grow it.",
  videoScript: `Answer:
Welcome to our lesson on **Net Worth**, often called your "financial 
scoreboard." In the simplest terms, your net worth is the total value of 
everything you own—your **assets**—minus the total of what you owe—your 
**liabilities** [1, 2]. While many people focus primarily on their annual 
salary, net worth is the ultimate measure of your actual wealth and financial 
independence because it represents the "equity" you have built in your own life 
over time [1, 3].

For investors, tracking net worth matters because it provides the bird's-eye 
view needed for effective **asset allocation** [4]. Your scoreboard reveals 
whether your wealth is growing through smart investments or if it is being 
eroded by high-interest debt and **inflation**, the "silent killer" of 
purchasing power [5, 6]. Knowing this number allows you to adjust your 
strategy—for instance, deciding if you have the "margin of safety" needed to 
shift from conservative bonds to higher-growth "satellite" assets like private 
equity or specialized ETFs [7-9].

To see how this works in practice, let’s look at a concrete example. Imagine an 
investor, Sarah, who owns a home valued at **$400,000**, has **$50,000** in an 
employer-sponsored 401(k) [10], and **$10,000** in a liquid savings account 
[11]. Her total assets equal **$460,000**. On the other side of the scoreboard, 
she owes **$250,000** on her mortgage [12] and has **$20,000** in student loans 
[12]. Her total liabilities are **$270,000**. By subtracting her debt from her 
assets, Sarah’s net worth is **$190,000**. Every time she pays down her loan 
principal or her stock portfolio appreciates, that scoreboard number moves up 
[13, 14].

However, there are **significant risks and pitfalls** to watch for when reading 
your scoreboard. First, a high net worth can be misleading if your assets are 
**illiquid**, such as a primary residence or a private equity stake that you 
cannot easily sell for cash in an emergency [15-17]. Second, your scoreboard is 
vulnerable to **market fluctuations**; a sharp decline in the stock market can 
temporarily "wipe out" the perceived value of your equity holdings [18, 19]. 
Finally, there is the risk of **leverage**; while debt can amplify gains in a 
bull market, it also increases the speed at which your net worth can fall if 
your asset values drop [20, 21].

Your **practical takeaway** today is to update your financial scoreboard at 
least once a year to ensure your "team" is moving toward long-term security. Use
this number to practice **periodic rebalancing**—if one asset class grows too 
large and makes your net worth too volatile, sell the excess and move it back 
into safer "core" assets like bond ETFs [22, 23]. Always remember the classic 
investing proverb: "**Don't put all your eggs in one basket**" [24]. By 
maintaining a diversified portfolio of physical assets, stocks, and bonds, you 
provide a vital **margin of safety** that protects your scoreboard from the 
failure of any single investment [9, 25].

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is net worth?",
        "back": "Net Worth = Total Assets - Total Liabilities. Everything you own minus everything you owe. The single most important measure of financial health."
    },
    {
        "id": "fc2",
        "front": "What counts as an asset?",
        "back": "Anything of monetary value you own: cash, bank accounts, investment accounts, retirement accounts (401k, IRA), real estate equity, vehicles (at market value), business equity."
    },
    {
        "id": "fc3",
        "front": "What counts as a liability?",
        "back": "Any debt or financial obligation: mortgage balance, student loans, car loans, credit card balances, personal loans, tax liens. What you OWE, not what you spend."
    },
    {
        "id": "fc4",
        "front": "Why is income different from net worth?",
        "back": "Income is what flows in. Net worth is what stays. High income with high spending and debt = low net worth. Moderate income with consistent saving and investing = growing net worth."
    },
    {
        "id": "fc5",
        "front": "What is the 4% rule for retirement?",
        "back": "To retire, aim for 25x your annual expenses invested. At 4% withdrawal rate, your portfolio should last 30+ years. Need $50k/year? Target $1.25M in retirement assets."
    },
    {
        "id": "fc6",
        "front": "What is liquid net worth?",
        "back": "Net worth minus illiquid assets (house, business, retirement accounts with penalties). Liquid net worth = assets you can access without penalty or delay. Important for emergency planning."
    },
    {
        "id": "fc7",
        "front": "How does home equity factor into net worth?",
        "back": "Home equity = home market value - remaining mortgage. If your house is worth $400k and you owe $250k, your equity is $150k. This is an asset, but illiquid."
    },
    {
        "id": "fc8",
        "front": "At what pace should net worth grow?",
        "back": "Thomas Stanley's formula: Expected Net Worth = Age × Annual Pre-Tax Income ÷ 10. A 40-year-old earning $80k should have ~$320k. This is a guideline, not a rule."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "networth",
        "label": "Net Worth",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "assets",
        "label": "Assets",
        "type": "definition",
        "x": 150,
        "y": 100
    },
    {
        "id": "liabilities",
        "label": "Liabilities",
        "type": "definition",
        "x": 450,
        "y": 100
    },
    {
        "id": "cash",
        "label": "Cash & Investments",
        "type": "definition",
        "x": 80,
        "y": 200
    },
    {
        "id": "realestate",
        "label": "Real Estate",
        "type": "definition",
        "x": 180,
        "y": 280
    },
    {
        "id": "debt",
        "label": "Debt",
        "type": "risk",
        "x": 450,
        "y": 280
    },
    {
        "id": "growth",
        "label": "Wealth Growth",
        "type": "strategy",
        "x": 300,
        "y": 360
    },
    {
        "id": "rule4",
        "label": "4% Retirement Rule",
        "type": "tool",
        "x": 500,
        "y": 360
    }
],
    edges: [
    {
        "from": "networth",
        "to": "assets",
        "label": "assets minus"
    },
    {
        "from": "networth",
        "to": "liabilities",
        "label": "minus liabilities"
    },
    {
        "from": "assets",
        "to": "cash"
    },
    {
        "from": "assets",
        "to": "realestate"
    },
    {
        "from": "liabilities",
        "to": "debt"
    },
    {
        "from": "networth",
        "to": "growth",
        "label": "track to grow"
    },
    {
        "from": "growth",
        "to": "rule4",
        "label": "target via"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "You have $80,000 in a retirement account, $20,000 in savings, a $200,000 home, and owe $130,000 on the mortgage and $15,000 in student loans. What is your net worth?",
        "options": [
            {
                "id": "a",
                "text": "$155,000"
            },
            {
                "id": "b",
                "text": "$185,000"
            },
            {
                "id": "c",
                "text": "$300,000"
            },
            {
                "id": "d",
                "text": "$100,000"
            }
        ],
        "correctId": "a",
        "explanation": "Assets: $80k + $20k + $200k = $300k. Liabilities: $130k + $15k = $145k. Net worth = $300k - $145k = $155,000."
    },
    {
        "id": "q2",
        "question": "A celebrity earns $5 million per year but has $8 million in debt. What is their financial status?",
        "options": [
            {
                "id": "a",
                "text": "Wealthy — they earn $5M/year"
            },
            {
                "id": "b",
                "text": "Depends on their spending"
            },
            {
                "id": "c",
                "text": "Negative net worth if assets are less than $8M"
            },
            {
                "id": "d",
                "text": "Net worth of $5M"
            }
        ],
        "correctId": "c",
        "explanation": "Income is irrelevant to net worth. If their total assets are less than $8M in debt, they have negative net worth regardless of income. Net worth = assets - liabilities."
    },
    {
        "id": "q3",
        "question": "Using the 4% rule, how much do you need invested to retire on $80,000 per year?",
        "options": [
            {
                "id": "a",
                "text": "$800,000"
            },
            {
                "id": "b",
                "text": "$1,200,000"
            },
            {
                "id": "c",
                "text": "$2,000,000"
            },
            {
                "id": "d",
                "text": "$3,200,000"
            }
        ],
        "correctId": "c",
        "explanation": "$80,000 × 25 = $2,000,000. The 4% rule says withdraw 4% of your portfolio annually. $2M × 4% = $80,000 per year."
    },
    {
        "id": "q4",
        "question": "Which action most directly increases net worth?",
        "options": [
            {
                "id": "a",
                "text": "Getting a raise"
            },
            {
                "id": "b",
                "text": "Paying off $5,000 in credit card debt"
            },
            {
                "id": "c",
                "text": "Buying a new car on credit"
            },
            {
                "id": "d",
                "text": "Opening a new credit card"
            }
        ],
        "correctId": "b",
        "explanation": "Paying off $5,000 in debt reduces liabilities by $5,000, directly increasing net worth by $5,000. Getting a raise increases income but not net worth until you save it."
    },
    {
        "id": "q5",
        "question": "What is \"liquid net worth\"?",
        "options": [
            {
                "id": "a",
                "text": "Total net worth including all assets"
            },
            {
                "id": "b",
                "text": "Only cash in checking and savings accounts"
            },
            {
                "id": "c",
                "text": "Net worth minus illiquid assets like real estate and locked retirement funds"
            },
            {
                "id": "d",
                "text": "Investments in liquid assets like water utilities"
            }
        ],
        "correctId": "c",
        "explanation": "Liquid net worth excludes assets you can't quickly access: home equity, business value, retirement accounts with penalties. It measures what you can actually use in an emergency."
    }
],
};

export default lesson;
