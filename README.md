# darwin-prod-e2e-verify

Disposable end-to-end verification repository for Darwin production testing:
- Retired Anthropic model (`claude-instant-1.2`)
- Deprecated Stripe webhook event (`transfer.canceled`)
- Vulnerable npm dependency (`cross-spawn@7.0.6` — CVE-2026-137197/137198/137199)
- Outdated npm dependency (`ms@2.1.2` -> `2.1.3`)
- Offline unit tests & GitHub Actions CI (`npm ci && npm test`)
