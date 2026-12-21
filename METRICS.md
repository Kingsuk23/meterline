# Metrics

## North Star: Qualified reports per week

A **qualified report** is a report that finds at least $1,000/month in savings _and_ has a saved email. It is the one event that means a real team with a real bill gave Meterline a way to contact them.

I chose it over traffic or total reports because those can grow while nobody useful shows up. It also fits how people use this tool: an engineer runs it a few times a year, usually when a bill spikes. That makes daily active users the wrong measure. A weekly count of qualified leads tracks what Meterline needs, which is sales conversations.

## Three input metrics

1. **Report completion rate** (visitors who see a result / visitors who land). Target: 30%. This measures whether the plain-English intake removes the hard part of the form. If it is low, the intake is failing.
2. **Email capture rate on high-savings reports** (emails saved / reports above $1,000/month). Target: 15%. This measures whether the results page builds enough trust to ask for an email.
3. **Share-driven visits per report** (visits to public report links from outside the app / reports created). Target: 0.3. This is the growth loop. Above 1.0, the tool grows on its own.

## What I would instrument first

Only the funnel events, each logged once to the database with a timestamp, a session ID and a UTM source:

- `landing_view`
- `intake_started`, with `ai_used` or `manual_fallback`
- `report_created`, with savings band
- `report_viewed`, with referrer (separates owner views from shared views)
- `email_submitted`
- `call_clicked`

I would also log the LLM cost per report, so the daily spend cap and the unit economics use real numbers.

## What would make me change direction

- **Completion rate below 20% after 500 visitors:** the intake is the problem. I would cut the form to three fields before doing any more promotion.
- **Fewer than 5% of reports above $1,000/month:** the audience is wrong. I would move from broad communities to teams with high spend.
- **Share-driven visits below 0.1 per report after 200 reports:** the loop isn't working. I would redesign the share card and the preview image before spending time on anything else.
- **Fewer than 10% of qualified leads book a call:** the call offer is the problem, not the tool.
