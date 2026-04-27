import { LessonData } from '@/lib/types';

const lesson: LessonData = {
  id: 'stocks-1-6',
  courseId: 'stocks-1',
  pathId: 'stocks',
  order: 6,
  title: "Bulls, Bears & Market Cycles",
  duration: '5 min',
  description: "The market moves in cycles — and investors who understand the pattern navigate crashes with confidence instead of panic.",
  videoScript: "Every investor will live through multiple market cycles. Understanding what they are — and how to navigate them — separates the investors who build wealth from those who destroy it through panic.\n\nA bull market is a period of rising prices, generally defined as a 20%+ gain from a recent low. Bull markets are characterized by economic growth, rising corporate earnings, investor optimism, and increasing employment.\n\nA bear market is a decline of 20%+ from a recent high. Bear markets are characterized by economic contraction (often recession), falling earnings, pessimism, rising unemployment.\n\nHistorical US bull and bear markets:\n- 1987: Black Monday (bear lasted ~3 months)\n- 2000-2002: Dot-com bust (-49%, lasted 2.5 years)\n- 2008-2009: Financial crisis (-57%, lasted 1.5 years)\n- 2020: COVID crash (-34%, lasted just 33 days — fastest bear ever)\n- 2022: Rate hike bear (-27%, lasted about 9 months)\n\nAverage bear market: -38%, lasting about 9 months. Average bull market: +159%, lasting about 5.5 years.\n\nThe four market cycle phases (based on the Dow Theory and Wall Street Cycle):\n\nPhase 1 - Accumulation: Prices at bottom. Smart money (institutional investors) quietly buying. Most retail investors are fearful or exhausted. Low volume, sideways price action.\n\nPhase 2 - Markup (Bull Market): Prices rising strongly. News turns positive. Retail investors start buying. Momentum builds. FOMO sets in. This phase has the majority of bull market gains.\n\nPhase 3 - Distribution: Prices peak. Smart money quietly selling to late-arriving retail investors. Enthusiasm is maximum. Most bearish signs begin appearing.\n\nPhase 4 - Decline (Bear Market): Prices falling. Panic selling. Media coverage turns very negative. Retail investors selling at the worst time. Eventually leads back to Phase 1.\n\nThe most important rule of market cycles: buy when everyone is fearful, sell (or at least don't buy) when everyone is euphoric. This is what Buffett means by \"be greedy when others are fearful.\"\n\nThe biggest danger: behavioral finance research shows retail investors consistently buy near market peaks (when news is best and everyone's talking about stocks) and sell near market bottoms (when news is worst and everyone's talking about the crash). The average retail investor significantly underperforms the index because of this timing behavior.\n\nThe solution is simple but psychologically hard: automate contributions, ignore daily news, hold through cycles. Time IN the market beats timING the market.",
  flashcards: [
    {
        "id": "fc1",
        "front": "What defines a bull market vs bear market?",
        "back": "Bull market: 20%+ price rise from a recent low. Characterized by economic growth, rising earnings, optimism. Bear market: 20%+ decline from a recent high. Associated with recession, falling earnings, pessimism."
    },
    {
        "id": "fc2",
        "front": "What are the four phases of a market cycle?",
        "back": "1. Accumulation: smart money buys at bottom, retail fearful\n2. Markup/Bull: prices rise strongly, retail enters\n3. Distribution: smart money sells to late retail buyers at top\n4. Decline/Bear: prices fall, panic selling, leads back to #1"
    },
    {
        "id": "fc3",
        "front": "What has been the average bear market length and depth?",
        "back": "Average bear market: decline of ~38%, lasting about 9 months. But range is huge: 2020 COVID lasted just 33 days (-34%); 2000-02 dot-com lasted 2.5 years (-49%); 2008-09 lasted 1.5 years (-57%)."
    },
    {
        "id": "fc4",
        "front": "What is the most common behavioral mistake during market cycles?",
        "back": "Buying near peaks (when news is great and stocks feel safe) and selling near bottoms (when news is terrible and stocks feel dangerous). This is the #1 way retail investors underperform the index."
    },
    {
        "id": "fc5",
        "front": "What does \"buy when fearful, sell when greedy\" mean?",
        "back": "Warren Buffett's contrarian rule. Best time to buy: when markets have crashed and everyone is panicking (fear = lower prices). Worst time to buy: when everyone is excited and stocks are hot (greed = higher prices)."
    },
    {
        "id": "fc6",
        "front": "What is a market correction?",
        "back": "A 10-20% decline from a recent high. Less severe than a bear market (which is 20%+). Corrections happen roughly every 1-2 years on average. Normal and healthy — they shake out speculators and reset valuations."
    },
    {
        "id": "fc7",
        "front": "What is the VIX (Volatility Index)?",
        "back": "The \"fear gauge\" of the market. Measures expected volatility based on S&P 500 options pricing. High VIX (>30) = extreme fear and volatility. Low VIX (<15) = complacency. Historically, high-VIX periods are good buying opportunities."
    },
    {
        "id": "fc8",
        "front": "What does \"time in the market vs timing the market\" mean?",
        "back": "Staying invested through cycles (time in market) produces better returns than trying to dodge bear markets (timing). Missing the 10 best days in any 20-year period typically cuts returns in half. You can't time the market reliably."
    }
],
  conceptMap: {
    nodes: [
    {
        "id": "cycle",
        "label": "Market Cycle",
        "type": "definition",
        "x": 300,
        "y": 200
    },
    {
        "id": "bull",
        "label": "Bull Market",
        "type": "definition",
        "x": 150,
        "y": 100
    },
    {
        "id": "bear",
        "label": "Bear Market",
        "type": "risk",
        "x": 450,
        "y": 100
    },
    {
        "id": "accum",
        "label": "Accumulation",
        "type": "mechanism",
        "x": 100,
        "y": 300
    },
    {
        "id": "markup",
        "label": "Markup Phase",
        "type": "mechanism",
        "x": 250,
        "y": 330
    },
    {
        "id": "dist",
        "label": "Distribution",
        "type": "mechanism",
        "x": 380,
        "y": 330
    },
    {
        "id": "decline",
        "label": "Decline",
        "type": "mechanism",
        "x": 500,
        "y": 300
    },
    {
        "id": "behavior",
        "label": "Investor Behavior",
        "type": "risk",
        "x": 300,
        "y": 400
    }
],
    edges: [
    {
        "from": "cycle",
        "to": "bull",
        "label": "up phase"
    },
    {
        "from": "cycle",
        "to": "bear",
        "label": "down phase"
    },
    {
        "from": "accum",
        "to": "markup",
        "label": "leads to"
    },
    {
        "from": "markup",
        "to": "dist",
        "label": "leads to"
    },
    {
        "from": "dist",
        "to": "decline",
        "label": "leads to"
    },
    {
        "from": "decline",
        "to": "accum",
        "label": "leads to"
    },
    {
        "from": "behavior",
        "to": "cycle",
        "label": "amplifies"
    }
],
  },
  quiz: [
    {
        "id": "q1",
        "question": "A bear market is officially defined as:",
        "options": [
            {
                "id": "a",
                "text": "A decline of more than 10% from a high"
            },
            {
                "id": "b",
                "text": "A period when most stocks pay no dividends"
            },
            {
                "id": "c",
                "text": "A decline of 20% or more from a recent high"
            },
            {
                "id": "d",
                "text": "Any period of negative economic growth"
            }
        ],
        "correctId": "c",
        "explanation": "Bear market = 20%+ decline from recent high. A 10-19% decline is called a \"correction.\" The 20% threshold is the official definition used by most financial institutions."
    },
    {
        "id": "q2",
        "question": "During the accumulation phase of a market cycle:",
        "options": [
            {
                "id": "a",
                "text": "Retail investors are enthusiastically buying"
            },
            {
                "id": "b",
                "text": "Prices are near peaks and news is excellent"
            },
            {
                "id": "c",
                "text": "Smart money is quietly buying while most investors are fearful or exhausted"
            },
            {
                "id": "d",
                "text": "All economic indicators are turning positive"
            }
        ],
        "correctId": "c",
        "explanation": "Accumulation: after a bear market bottom. Prices are low, sentiment is negative, retail investors are exhausted or fearful. Institutional/smart money quietly accumulates before the bull market begins."
    },
    {
        "id": "q3",
        "question": "The \"distribution phase\" is characterized by:",
        "options": [
            {
                "id": "a",
                "text": "Prices at historical lows with maximum pessimism"
            },
            {
                "id": "b",
                "text": "Institutional investors quietly selling to late-arriving retail buyers at or near market peaks"
            },
            {
                "id": "c",
                "text": "Strong economic data and rising employment"
            },
            {
                "id": "d",
                "text": "Central bank rate cuts"
            }
        ],
        "correctId": "b",
        "explanation": "Distribution: market is near a top. Smart money (having bought during accumulation) sells to retail investors arriving late, driven by FOMO. Maximum optimism, news is great, but smart money is exiting."
    },
    {
        "id": "q4",
        "question": "Missing just the 10 best market days over a 20-year period typically:",
        "options": [
            {
                "id": "a",
                "text": "Has minimal impact on long-term returns"
            },
            {
                "id": "b",
                "text": "Cuts your total returns roughly in half"
            },
            {
                "id": "c",
                "text": "Only matters if you're near retirement"
            },
            {
                "id": "d",
                "text": "Improves your returns by avoiding volatility"
            }
        ],
        "correctId": "b",
        "explanation": "Research consistently shows missing the 10 best days over 20 years roughly halves final returns. Crucially, the best days often cluster during or just after the worst periods — making market timing doubly dangerous."
    },
    {
        "id": "q5",
        "question": "The VIX at 40 (vs normal 15-20) signals:",
        "options": [
            {
                "id": "a",
                "text": "Great time to sell all stocks"
            },
            {
                "id": "b",
                "text": "Extreme fear in the market — historically a buying opportunity"
            },
            {
                "id": "c",
                "text": "The market will definitely keep falling"
            },
            {
                "id": "d",
                "text": "Low volatility ahead"
            }
        ],
        "correctId": "b",
        "explanation": "High VIX = extreme fear, large option premiums. Historically, very high VIX periods (2008 crisis, March 2020 COVID) have been excellent buying opportunities for long-term investors willing to buy during peak panic."
    }
],
};

export default lesson;
