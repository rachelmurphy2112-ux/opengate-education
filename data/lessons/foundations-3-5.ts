import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'foundations-3-5',
  courseId: 'foundations-3',
  pathId: 'foundations',
  order: 5,
  title: "Your First Investment Decision Framework",
  duration: '6 min',
  description: "A simple, repeatable framework for making your first — and every subsequent — investment decision with confidence.",
  videoScript: `Answer:
Welcome to your first step in professional wealth building: the **Investment 
Decision Framework**. This framework is a systematic process of **asset 
allocation**, which is the implementation of a strategy that attempts to balance
risk versus reward by adjusting the percentage of different asset classes—like 
stocks, bonds, and cash—in your portfolio [1, 2]. It matters because it shifts 
your focus from the dangerous game of picking individual "winner" stocks to the 
characteristics of your overall portfolio, which academic research shows is the 
primary factor in determining your long-term returns [1, 3]. Without a 
framework, investors often fall victim to emotional biases, making irrational 
decisions based on short-term market fears rather than their long-term financial
goals [4].

To see this in practice, let’s look at a classic **60/40 allocation**—putting 
60% of your capital into stocks for growth and 40% into bonds for stability [5].
Imagine you have **$10,000** to invest. Instead of gambling it all on a single 
company, you use your framework to allocate $6,000 to a broad-market **index 
fund** (like one tracking the S&P 500) and $4,000 to a **bond ETF** [6, 7]. 
Historical data reveals why this balance is vital: during the **2000–2002 bear 
market**, an aggressive portfolio of 80% stocks plummeted by **34.35%** after 
adjusting for inflation, while a more conservative 20/80 portfolio actually 
realized a **positive return of 6.29%** [5]. This framework allows you to carry 
the "burden" of a declining market without the urge to **panic sell** [5, 8].

However, even the best framework carries **key risks and pitfalls**. A major 
issue is the **"input-output problem"**, often called "garbage in, garbage out" 
[9]. If you base your framework on overly optimistic historical data, small 
errors in your assumptions can result in massive changes in your projected 
terminal value [9]. Furthermore, you must always account for **inflation**, the 
"silent wealth killer" that reduces your **purchasing power** [10, 11]. For 
instance, the U.S. experienced a **4.28% annual inflation rate** in 2007, 
meaning that if your portfolio only earned 4%, you were technically losing money
in real terms [12, 13]. Many investors also fall for the **"fallacy of time 
diversification,"** wrongly assuming that a long time horizon automatically 
cancels out risk, when in reality, the uncertainty of your total return actually
increases the longer you stay in the market [14].

Your **practical takeaway** today is to utilize the "only free lunch" in 
finance: **diversification** [3, 15]. Follow the age-old proverb: "**Don't put 
all your eggs in one basket**" [16]. By building a "core" of low-cost **index 
funds or ETFs**—some of which offer annual **expense ratios as low as 
0.02%**—you can capture global growth while protecting your principal from the 
failure of any single company [17-19]. Once your target allocation is set, 
practice **periodic rebalancing** to bring your assets back to their original 
percentages [4]. This disciplined approach ensures that you aren't just an 
investor during "bull markets," but a strategist who can withstand the 
inevitable cycles of the global economy.

Conversation: f62b355c-3bda-402f-aec1-c27e9504494b (turn 1)`,
  flashcards: [
    {
        "id": "fc1",
        "front": "What is the First Investment Decision Framework?",
        "back": "1. Max tax-advantaged accounts first\n2. Define time horizon (under 3yr/3-10yr/10yr+)\n3. Choose investment (index funds for most)\n4. Automate contributions\n5. Stay the course through volatility"
    },
    {
        "id": "fc2",
        "front": "What is the Three-Fund Portfolio?",
        "back": "1. US Total Market index (VTI or FZROX)\n2. International index (VXUS or FZILX)\n3. Bond index (BND or FXNAX)\nSimple, globally diversified, low-cost. Works for almost everyone."
    },
    {
        "id": "fc3",
        "front": "What is the \"age in bonds\" allocation rule?",
        "back": "Stock % = 110 minus your age. Age 25: 85% stocks, 15% bonds. Age 45: 65% stocks, 35% bonds. Age 65: 45% stocks, 55% bonds. Reduces risk as retirement approaches."
    },
    {
        "id": "fc4",
        "front": "Why are total market index funds recommended for most investors?",
        "back": "Instant diversification (thousands of companies), ultra-low cost (0.03-0.05% expense ratio), no manager risk, tax efficient, historically outperform most active strategies. Simple and effective."
    },
    {
        "id": "fc5",
        "front": "What is the most important investing behavior?",
        "back": "Automating contributions and staying the course. Studies consistently show automated investors outperform manual investors. Selling during crashes is the #1 wealth destroyer. Never sell quality index funds."
    },
    {
        "id": "fc6",
        "front": "What are Vanguard VTI and Fidelity FZROX?",
        "back": "US Total Market index funds. VTI (Vanguard): owns all ~4,000 US publicly traded stocks, expense ratio 0.03%. FZROX (Fidelity): similar, 0% expense ratio. Either is an excellent core portfolio holding."
    },
    {
        "id": "fc7",
        "front": "What did Warren Buffett say about index fund investing?",
        "back": "Buffett has repeatedly said that for most investors, a low-cost S&P 500 index fund is the best investment. His estate instructions: 90% S&P 500 index, 10% short-term Treasuries. The world's best investor endorses passive indexing for everyone else."
    },
    {
        "id": "fc8",
        "front": "What is \"rebalancing\" and why does it matter?",
        "back": "Returning your portfolio to target allocation after market moves change it. If stocks surge and you're now 85% stocks vs your 70% target, rebalance by selling some stocks, buying bonds. Typically done annually or when allocation drifts 5%+."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "framework",
        "label": "Decision Framework",
        "type": "tool",
        "x": 300,
        "y": 200
    },
    {
        "id": "tax",
        "label": "Tax-Advantaged First",
        "type": "strategy",
        "x": 100,
        "y": 100
    },
    {
        "id": "horizon",
        "label": "Time Horizon",
        "type": "mechanism",
        "x": 300,
        "y": 80
    },
    {
        "id": "three",
        "label": "3-Fund Portfolio",
        "type": "strategy",
        "x": 500,
        "y": 100
    },
    {
        "id": "automate",
        "label": "Automate",
        "type": "strategy",
        "x": 150,
        "y": 320
    },
    {
        "id": "course",
        "label": "Stay the Course",
        "type": "strategy",
        "x": 450,
        "y": 300
    },
    {
        "id": "index",
        "label": "Index Funds",
        "type": "tool",
        "x": 300,
        "y": 380
    }
],
    edges: [
    {
        "from": "framework",
        "to": "tax"
    },
    {
        "from": "framework",
        "to": "horizon"
    },
    {
        "from": "framework",
        "to": "three"
    },
    {
        "from": "three",
        "to": "index",
        "label": "uses"
    },
    {
        "from": "automate",
        "to": "framework",
        "label": "step 4"
    },
    {
        "from": "course",
        "to": "framework",
        "label": "step 5"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "What is the first step before investing in a taxable brokerage account?",
        "options": [
            {
                "id": "a",
                "text": "Find the best stock picks"
            },
            {
                "id": "b",
                "text": "Max out tax-advantaged accounts (401k match, Roth IRA)"
            },
            {
                "id": "c",
                "text": "Build an emergency fund"
            },
            {
                "id": "d",
                "text": "Check the market forecast"
            }
        ],
        "correctId": "b",
        "explanation": "Always max tax-advantaged accounts before taxable investing. The employer match is free money (immediate 50-100% return). Roth IRA grows tax-free. These beat any taxable investment."
    },
    {
        "id": "q2",
        "question": "You're 35, 30 years from retirement, investing for the long term. What allocation fits the age-minus-110 rule?",
        "options": [
            {
                "id": "a",
                "text": "25% stocks, 75% bonds"
            },
            {
                "id": "b",
                "text": "55% stocks, 45% bonds"
            },
            {
                "id": "c",
                "text": "75% stocks, 25% bonds"
            },
            {
                "id": "d",
                "text": "100% stocks"
            }
        ],
        "correctId": "c",
        "explanation": "110 - 35 = 75% stocks, 25% bonds. Long horizon allows higher stock exposure. This would shift toward 50/50 or 40/60 as you approach retirement."
    },
    {
        "id": "q3",
        "question": "The Three-Fund Portfolio consists of:",
        "options": [
            {
                "id": "a",
                "text": "Three individual stocks"
            },
            {
                "id": "b",
                "text": "US total market + international + bond index funds"
            },
            {
                "id": "c",
                "text": "Growth, value, and dividend funds"
            },
            {
                "id": "d",
                "text": "Three different brokerages"
            }
        ],
        "correctId": "b",
        "explanation": "US total market (VTI/FZROX) + International (VXUS/FZILX) + Bonds (BND). Three funds, globally diversified, very low cost. Endorsed by Bogleheads and many experts."
    },
    {
        "id": "q4",
        "question": "Research consistently shows the best investing behavior is:",
        "options": [
            {
                "id": "a",
                "text": "Checking your portfolio daily and rebalancing frequently"
            },
            {
                "id": "b",
                "text": "Automating monthly contributions and never selling quality index funds"
            },
            {
                "id": "c",
                "text": "Buying when markets are low and selling when high"
            },
            {
                "id": "d",
                "text": "Actively managing positions based on news"
            }
        ],
        "correctId": "b",
        "explanation": "Automated investing removes emotion. Studies show automated investors significantly outperform those who manually time contributions. Never selling through volatility is the #1 wealth-building behavior."
    },
    {
        "id": "q5",
        "question": "Warren Buffett's advice for his estate after he passes is:",
        "options": [
            {
                "id": "a",
                "text": "Buy Berkshire Hathaway stock"
            },
            {
                "id": "b",
                "text": "90% S&P 500 index fund, 10% short-term Treasuries"
            },
            {
                "id": "c",
                "text": "Hire the best active managers"
            },
            {
                "id": "d",
                "text": "Diversify across 50 individual stocks"
            }
        ],
        "correctId": "b",
        "explanation": "Buffett explicitly told his estate's trustee: 90% S&P 500 index fund, 10% short-term government bonds. The world's greatest stock picker endorses passive indexing for the rest of us."
    }
],
};

export default lesson;
