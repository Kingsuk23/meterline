# Unit Economics

All figures are assumptions, not measurements. The point is to show the logic and which numbers matter most.

## What a converted customer is worth

**Assumptions**

- Target customer: seed to Series A startup spending ~$10,000/month on LLM APIs.
- After optimising, they commit **$8,000/month** through Meterline = **$96,000/year** in contract value (ACV).
- Meterline sells at 20% off list price and buys wholesale at a deeper discount. Together with a small gateway fee, **blended gross margin is 15%** of customer spend.
- Customers stay 2 years on average.

**Math**

- Gross profit per year: $96,000 × 15% = **$14,400**
- Lifetime gross profit (LTV): $14,400 × 2 = **$28,800**

The margin is thin because Meterline is reselling capacity, so the business only works with volume and low acquisition cost. This is why a free tool with near-zero CAC fits.

## Cost to acquire (CAC) per channel

There is no paid budget, so the real cost is my time. I value it at **$50/hour**.

| Channel                            | Hours  | Cost       | Users (from GTM) | Cost per user |
| ---------------------------------- | ------ | ---------- | ---------------- | ------------- |
| Launch (Show HN, X thread, Reddit) | 15     | $750       | 40               | $19           |
| Example reports, shareable links   | 10     | $500       | 25               | $20           |
| Search posts (3 articles)          | 15     | $750       | 20               | $38           |
| Direct outreach (30 founders)      | 10     | $500       | 15               | $33           |
| **Total**                          | **50** | **$2,500** | **100**          | **$25**       |

## Funnel and the conversion rates needed

The tool shows a result without asking for an email, so the funnel step is "reports with over $1,000/month savings that click Talk to Meterline", not a booked call.

| Step                                         | Rate | From 100 users |
| -------------------------------------------- | ---- | -------------- |
| Report completed                             | n/a  | 100            |
| Report shows over $1,000/month savings       | 10%  | 10             |
| Clicks through and has a call with Meterline | 25%  | 2.5            |
| Call becomes a paying customer               | 20%  | **0.5**        |

End to end: 10% × 25% × 20% = **0.5%** of reports become customers.

- **CAC per paying customer:** $2,500 ÷ 0.5 = **$5,000**
- **LTV:CAC:** $28,800 ÷ $5,000 = **about 5.8**
- **Break-even conversion:** $25 cost per user ÷ $28,800 LTV = **0.09%**. The funnel can be about 5x worse than assumed and still break even.

## What must be true for $1M ARR in 18 months

I define ARR as annual contract value flowing through Meterline (revenue), not gross profit.

- Customers needed: $1,000,000 ÷ $96,000 = **about 11**
- Reports needed at 0.5%: 11 ÷ 0.005 = **2,200 completed reports**, or about 120 a month over 18 months

That volume is realistic. The harder claims are these:

1. **Contract size.** If the average commitment is $3,000/month ($36,000/year), I need 28 customers and about 5,600 reports.
2. **Call to customer at 20%.** If it's 10%, I need double the reports.
3. **Sales cycle.** Committed-use deals can take 1-3 months, so the launch must happen by month 6 at the latest.
4. **Trust in the numbers.** If the savings estimates look inflated, the 10% "big saver" rate falls. That's why the tool says so honestly when savings are small.

## What I'd measure first

Reports completed, share with over $1,000/month savings, and clicks on Talk to Meterline. If the second number is under 5%, the audience is wrong. If the third is under 10% of the second, the offer on the results page is wrong.
