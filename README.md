# BTC Tomorrow: Sharpest Price Call Wins

[![BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/elpablo61/btc-tomorrow-sharpest-call/rank.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/elpablo61/btc-tomorrow-sharpest-call/reward.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A small program that writes tomorrow's BTC call to `/output/entry.txt`: one
committed direction with a price target, a single key catalyst, and an exact
invalidation level.

## The call

> Tomorrow BTC pushes to $49,500 as the reclaim of the $48,653 24-hour high
> forces short-covering and momentum longs in. The call is dead on a daily
> close below $45,875.

Grounded in the live price at build time (8 Dec 2026 ~07:14 WIB): BTC
$47,496, +2.09% in 24h, 24h range $45,875–$48,653 (CoinGecko).

## Run

```sh
node main.ts
# writes entry.txt (and entry.png) to $MAKEFUN_OUTPUT_DIR (default /output)
```

## License

MIT — see [LICENSE](LICENSE).
