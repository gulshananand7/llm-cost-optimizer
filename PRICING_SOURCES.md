# PRICING_SOURCES.md

## 1. Overview

This document records the pricing configuration used by the LLM Cost Optimizer.

All prices are expressed in USD per 1 million tokens.

**Pricing verification date:** 2026-12-18

**Pricing status:** Demo pricing / illustrative configuration. Generic model tiers have not all been mapped to exact provider model IDs. Therefore, the configured prices must not be treated as confirmed live provider quotations.

## 2. OpenAI Pricing

Official pricing source:
https://developers.openai.com/api/docs/pricing

Date checked: 2026-12-18

| Configured model |  Input | Output | Cached input |
| ---------------- | -----: | -----: | -----------: |
| GPT flagship     | $10.00 | $30.00 |        $1.00 |
| GPT mid-tier     |  $2.00 |  $8.00 |        $0.20 |
| GPT small        |  $0.20 |  $0.80 |        $0.02 |

Source note: These are the application's configured values. Exact OpenAI model IDs must be assigned before treating them as verified official prices.

## 3. Anthropic Pricing

Official pricing source:
https://platform.claude.com/docs/en/about-claude/pricing

Date checked: 2026-12-18

| Configured model |  Input | Output | Cached input |
| ---------------- | -----: | -----: | -----------: |
| Claude flagship  | $15.00 | $75.00 |        $1.50 |
| Claude mid-tier  |  $3.00 | $15.00 |        $0.30 |
| Claude small     |  $0.80 |  $4.00 |        $0.08 |

Source note: Configured application values. Exact Claude model IDs and cache pricing conditions require verification.

## 4. Google Gemini Pricing

Official pricing source:
https://ai.google.dev/gemini-api/docs/pricing

Date checked: 2026-12-18

| Configured model | Input | Output | Cached input |
| ---------------- | ----: | -----: | -----------: |
| Gemini flagship  | $5.00 | $20.00 |        $0.50 |
| Gemini mid-tier  | $1.25 |  $5.00 |       $0.125 |
| Gemini small     | $0.10 |  $0.40 |        $0.01 |

Source note: Configured application values. Exact Gemini model IDs and caching eligibility require verification.

## 5. Mistral Pricing

Official pricing source:
https://docs.mistral.ai/inference/pricing

Date checked: 2026-12-18

| Configured model | Input | Output | Cached input |
| ---------------- | ----: | -----: | -----------: |
| Mistral flagship | $2.00 |  $6.00 |        $0.20 |
| Mistral mid-tier | $0.70 |  $2.10 |        $0.07 |
| Mistral small    | $0.15 |  $0.60 |       $0.015 |

Source note: Configured application values. Exact Mistral model IDs and cached-input support require verification.

## 6. DeepSeek Pricing

Official pricing source:
https://api-docs.deepseek.com/quick_start/pricing/

Date checked: 2026-12-18

| Configured model  | Input | Output | Cached input |
| ----------------- | ----: | -----: | -----------: |
| DeepSeek flagship | $0.66 |  $1.98 |       $0.022 |
| DeepSeek mid-tier | $0.30 |  $1.20 |       $0.007 |
| DeepSeek small    | $0.15 |  $0.60 |       $0.003 |

Source note: DeepSeek pricing depends on model and peak/off-peak billing periods. The configured values are illustrative and must be mapped to the appropriate official model and billing period.

## 7. Groq Pricing

Official pricing source:
https://console.groq.com/docs/models

Additional caching documentation:
https://console.groq.com/docs/prompt-caching

Date checked: 2026-12-18

| Configured model |  Input | Output | Cached input |
| ---------------- | -----: | -----: | -----------: |
| Llama flagship   |  $0.33 |  $0.71 |        $0.17 |
| Llama mid-tier   |  $0.15 |  $0.60 |        $0.09 |
| Llama small      | $0.075 |  $0.30 |       $0.045 |

Source note: Groq pricing is model-specific. The configured values are illustrative and require mapping to actual supported Groq model IDs. Cached input pricing must be verified against the selected model's caching behavior.

## 8. Optimization Discounts

The following values are application-level assumptions, not universal provider prices.

| Optimization       | Configured discount |
| ------------------ | ------------------: |
| Batch processing   |                 50% |
| Committed capacity |                 20% |

Source:
frontend/src/data/pricing.js

These discounts are applied by the application's cost optimization engine.

They should not be interpreted as guaranteed discounts offered by every provider.

## 9. Cost Calculation Method

Input Cost:

(Input Tokens / 1,000,000) × Input Price

Output Cost:

(Output Tokens / 1,000,000) × Output Price

Total Cost:

Input Cost + Output Cost

Cached input savings are calculated using the difference between standard input pricing and cached input pricing.

## 10. Pricing Maintenance

- Review official provider pricing before each production release.
- Update model prices when providers announce changes.
- Maintain exact model IDs instead of generic tier names.
- Verify cached-input eligibility and pricing conditions.
- Verify batch and committed-capacity eligibility separately.
- Keep all prices in USD per million tokens.

The application currently uses a configurable demonstration pricing dataset for cost comparison and optimization.
