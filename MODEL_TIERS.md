# MODEL_TIERS.md

## 1. Overview

This document explains the model quality tiers used by the LLM Cost Optimizer and how models are selected for different workload types.

The classification considers:

- Reasoning capabilities
- Coding capabilities
- Response quality
- Task complexity
- Speed and efficiency
- Cost versus performance

**Classification date:** 2026-12-18

The model names in the current application are generic labels. Tier assignments are initial engineering judgments informed by official provider documentation, not independently verified benchmark rankings.

## 2. Model Quality Tiers

### Tier 3 – Frontier Models

Designed for demanding workloads requiring strong reasoning, complex problem-solving, advanced coding, and multi-step analysis.

Typical tasks:

- Complex software development
- Advanced mathematics
- Multi-step reasoning
- Complex technical analysis
- Agentic workflows

### Tier 2 – Mid-tier Models

Designed for everyday workloads where a balance between quality, response time, and cost is important.

Typical tasks:

- Everyday coding
- General question answering
- Detailed summarization
- Moderate reasoning
- Content generation

### Tier 1 – Small Models

Designed for simpler, repetitive, and high-volume workloads where lower cost and faster responses are priorities.

Typical tasks:

- Text classification
- Basic data extraction
- Simple summarization
- FAQ responses
- Text categorization
- Structured information processing

## 3. Task-Based Tier Selection

| Task Type              | Recommended Tier | Reason                                                 |
| ---------------------- | ---------------- | ------------------------------------------------------ |
| Complex coding         | Tier 3           | Requires advanced programming and problem-solving      |
| Basic coding           | Tier 2           | Requires moderate code generation                      |
| Advanced reasoning     | Tier 3           | Requires multi-step logical analysis                   |
| Basic reasoning        | Tier 2           | Suitable for ordinary reasoning                        |
| Detailed summarization | Tier 2           | Requires understanding and retaining important context |
| Short summarization    | Tier 1           | Simple information compression                         |
| Data extraction        | Tier 1           | Mostly structured information retrieval                |
| Classification         | Tier 1           | Usually follows predefined categories                  |
| General Q&A            | Tier 2           | Balances response quality and cost                     |
| Simple FAQs            | Tier 1           | Repetitive and straightforward questions               |

These recommendations are starting points. Actual suitability depends on task difficulty, context length, accuracy requirements, and evaluation results.

## 4. Provider-Wise Model Classification

The current application uses the following generic model labels.

| Provider  | Tier 3            | Tier 2            | Tier 1         |
| --------- | ----------------- | ----------------- | -------------- |
| OpenAI    | GPT flagship      | GPT mid-tier      | GPT small      |
| Anthropic | Claude flagship   | Claude mid-tier   | Claude small   |
| Google    | Gemini flagship   | Gemini mid-tier   | Gemini small   |
| Mistral   | Mistral flagship  | Mistral mid-tier  | Mistral small  |
| DeepSeek  | DeepSeek flagship | DeepSeek mid-tier | DeepSeek small |
| Groq      | Llama flagship    | Llama mid-tier    | Llama small    |

Note: These are application-defined quality classifications. Exact model IDs must be mapped before making model-specific capability claims.

## 5. Sources and References

### OpenAI

Official documentation:
https://developers.openai.com/api/docs/models

Reason for placement:
OpenAI provides model-specific guidance for complex reasoning, coding, everyday workloads, and cost-sensitive tasks.

### Anthropic

Official documentation:
https://platform.claude.com/docs/en/models/overview

Reason for placement:
Anthropic describes different Claude models for demanding reasoning, agentic coding, everyday tasks, and high-volume classification and extraction.

### Google Gemini

Official documentation:
https://docs.cloud.google.com/gemini/platform/models/google-models

Reason for placement:
Google provides model-specific capability descriptions for complex reasoning, coding, multimodal tasks, and efficient workloads.

### Mistral

Official documentation:
https://docs.mistral.ai/models

Reason for placement:
Mistral documents differences in reasoning, coding, general-purpose capabilities, and efficiency across its model families.

### DeepSeek

Official documentation:
https://api-docs.deepseek.com/

Reason for placement:
DeepSeek documents thinking modes and different model capabilities for reasoning, coding, and agentic workloads.

### Groq

Official documentation:
https://console.groq.com/docs/models

Reason for placement:
Groq provides hosted model specifications, capabilities, and performance information for models including Llama.

Additional reasoning documentation:
https://console.groq.com/docs/reasoning

## 6. Where Engineering Judgment Was Used

Some classifications require engineering judgment because official providers do not use the same quality-tier definitions.

The following decisions were made:

1. Tier 3 represents the strongest available model category within each provider's configured family.
2. Tier 2 represents a balance between quality, speed, and cost.
3. Tier 1 represents economical models for simpler and repetitive tasks.
4. Task complexity determines the recommended tier rather than price alone.
5. A small model may perform well on a particular task, but it is not automatically considered suitable for complex reasoning.
6. Provider model capabilities are not directly comparable using generic tier labels.
7. Final model placement should be validated using task-specific evaluations and actual model IDs.

No claim is made that every model in the same tier achieves identical benchmark performance.

## 7. Model Selection Rules in the Application

The application implements three quality requirements.

### Must stay frontier

Only Tier 3 models are eligible.

### Balanced

Tier 1 and Tier 2 models are eligible.

### Cheapest that works

Only Tier 1 models are eligible.

Additional selection rules:

- The currently selected model is excluded from alternative recommendations.
- A recommended model cannot have a higher tier than the current model.
- Only models with lower calculated optimized costs are recommended.
- The application returns a maximum of three alternatives.

## 8. Limitations and Future Improvements

The current classification is a simplified demonstration approach.

Future improvements:

- Replace generic model names with exact provider model IDs.
- Add benchmark-based model comparisons.
- Evaluate models separately for coding, reasoning, extraction, and summarization.
- Include quality requirements and accuracy thresholds.
- Update tier assignments when provider models change.
- Use actual workload evaluation results to improve recommendations.

The goal is to recommend the least expensive model that satisfies the required quality for each workload.
