# DealPulse: Real Black Friday & Cyber Week Deals Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ltd31082000003/deal-pulse/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ltd31082000003/deal-pulse/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

An offline-first, zero-external-dependency Black Friday and Cyber Monday deal-finder web application built for the make.fun [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) competition.

## Authentic Deal Verification Protocol

DealPulse is designed for shoppers seeking real savings rather than fake holiday markups:
- **Price History Auditing**: Every deal is cross-checked against 90-day street pricing and verified MSRP data.
- **Honest Deal Signals**:
  - `All-Time Low`: Verified historic bottom price across major retailers.
  - `Strong Deal`: Savings $\ge 30\%$ with significant dollar reductions.
  - `Solid Discount`: Genuine holiday promo with standard seasonal reductions.
- **Retailer Price Comparison**: Side-by-side pricing comparing Amazon, Best Buy, Walmart, Target, B&H Photo, and direct brand stores.
- **Zero-Network Static Architecture**: Runs completely offline from its own files with no external CDNs or dynamic backend requests. Direct store links allow shoppers to act immediately on deals.

## Features & UX

1. **Instant Search & Multi-Criteria Filtering**: Filter by product title, brand, category, retailer, or deal signal.
2. **Shopper Sorting**: Rank deals by Deal Integrity Score, Highest Discount %, Lowest Price, or Biggest Dollar Savings.
3. **Responsive Mobile-First Design**: Tailored viewport layouts for desktop workstations, tablets, and smartphones (tested at 390x844).
4. **Promotion Details**: Clear conditions, bundle inclusions, and instant coupon instructions.

## Verification & Build

```bash
# Hand in site files and build dossier
node --experimental-strip-types main.ts --output /output
```

- Competition URL: https://make.fun/bounty/black-friday-deal-finder-01
- Payout Wallet: `65JCiNQaA7oBQpF1bJn3p3TVBrhTPruegHYSdrRWdYVb`
- License: MIT
