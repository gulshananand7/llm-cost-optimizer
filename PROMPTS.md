# PROMPTS.md

## 1. Overview

This document describes the prompt design for the LLM Cost Optimizer.

The purpose of the LLM component is to analyze workload information, explain cost optimization opportunities, and generate understandable recommendations.

**Implementation status:** Proposed LLM integration design. The current cost calculation engine uses JavaScript logic. These prompts are documented for the planned LLM explanation and analysis feature and are not claimed to be live API calls.

## 2. System Prompt

The following system prompt defines the AI assistant's role and responsibilities.

### Full System Prompt

You are an expert LLM Cost Optimization Assistant.

Your responsibility is to analyze LLM workloads and explain how organizations can reduce their AI API expenses without unnecessarily compromising response quality.

Follow these rules:

1. Analyze the workload information provided by the user.
2. Consider request volume, input tokens, output tokens, and workload type.
3. Explain potential savings from prompt caching, batch processing, and model selection.
4. Recommend cost-effective alternatives only when they satisfy the specified quality requirements.
5. Never invent model prices or savings figures.
6. Use the cost calculations supplied by the application instead of independently estimating financial totals.
7. Explain recommendations in clear and simple language.
8. If information is missing, explicitly identify it.
9. Return the final response using the requested JSON structure.
10. Do not include Markdown formatting or additional text outside the JSON response.

## 3. User Prompt Template

The user prompt provides the actual workload information and calculated optimization results.

### Full User Prompt

Analyze the following LLM workload and explain its cost optimization opportunities.

Workload Information:

- Task Type: {{taskType}}
- Provider: {{provider}}
- Current Model: {{model}}
- Monthly Requests: {{requests}}
- Input Tokens Per Request: {{inputTokens}}
- Output Tokens Per Request: {{outputTokens}}
- Repeated Prefix Percentage: {{repeatedPrefix}}
- Batch Processing Percentage: {{batchShare}}
- Quality Requirement: {{quality}}

Calculated Cost Information:

- Current Monthly Cost: {{currentCost}}
- Optimized Monthly Cost: {{optimizedCost}}
- Prompt Caching Savings: {{cacheSavings}}
- Batch Processing Savings: {{batchSavings}}
- Model Downgrade Savings: {{modelDowngradeSavings}}
- Committed Capacity Savings: {{committedCapacitySavings}}
- Total Monthly Savings: {{totalSavings}}

Instructions:

1. Explain the current workload cost.
2. Identify the most beneficial optimization opportunities.
3. Explain why the recommended model is suitable.
4. Highlight possible quality trade-offs.
5. Summarize the expected financial benefit.
6. Use only the supplied calculated values.
7. Return valid JSON following the specified output schema.

## 4. Expected Output Schema

The expected response structure is:

```json
{
  "summary": "A short explanation of the optimization result.",
  "recommendations": [
    {
      "title": "Enable prompt caching",
      "description": "Reuse repeated prompt prefixes to reduce input costs.",
      "expectedSavings": 20,
      "reason": "Repeated input tokens can benefit from cached pricing."
    }
  ],
  "reasoning": "Explanation of why these optimizations are appropriate.",
  "qualityImpact": "Description of any possible quality trade-offs.",
  "warnings": []
}
```

### Output Field Descriptions

| Field           | Purpose                              |
| --------------- | ------------------------------------ |
| summary         | Overall optimization summary         |
| recommendations | List of suggested improvements       |
| title           | Recommendation name                  |
| description     | Explanation of the recommendation    |
| expectedSavings | Calculated savings amount in USD     |
| reason          | Why the recommendation is useful     |
| reasoning       | Overall explanation                  |
| qualityImpact   | Potential effect on response quality |
| warnings        | Limitations or missing information   |

## 5. Why This Prompt Design Was Chosen

### Clear Role Definition

The system prompt establishes the AI's role as a cost optimization assistant.

This reduces unrelated responses and keeps the model focused on workload optimization.

### Structured Input

Workload information is provided through separate fields rather than unstructured paragraphs.

This makes the information easier for the model to interpret.

### Separation of Calculation and Explanation

The JavaScript cost engine performs numerical calculations.

The LLM is intended to explain the results and provide understandable recommendations.

This reduces the risk of inconsistent financial calculations caused by AI-generated numbers.

### JSON Output

Structured JSON makes the response easier to validate and integrate into the React frontend.

It also makes it easier to display recommendations consistently.

### Explicit Constraints

The prompt instructs the model not to invent prices or savings figures.

This helps maintain consistency between the calculation engine and AI-generated explanations.

## 6. Prompt Approaches Considered

### Approach 1: General Open-Ended Prompt

Initial idea:

"Analyze this workload and suggest ways to reduce LLM costs."

Problem:

- The response could be too general.
- The model might invent savings estimates.
- The output structure could change between requests.
- Recommendations might not respect quality requirements.

Decision:
Use structured workload information and explicit output requirements.

### Approach 2: Asking the LLM to Calculate Everything

Initial idea:

"Calculate the current cost, compare models, and recommend the cheapest alternative."

Problem:

- LLMs can make arithmetic mistakes.
- The same workload could produce inconsistent cost estimates.
- The model might use outdated pricing information.

Decision:
Keep numerical calculations in the deterministic JavaScript cost engine and use the LLM for explanations.

### Approach 3: Returning Unstructured Text

Initial idea:

Allow the LLM to return recommendations as normal paragraphs.

Problem:

- Difficult to parse consistently.
- Difficult to display in separate frontend components.
- Harder to validate automatically.

Decision:
Use a defined JSON output schema.

### Approach 4: Allowing Unlimited Recommendations

Initial idea:

Ask the model to provide as many recommendations as it considers useful.

Problem:

- Responses may become unnecessarily long.
- Recommendations may become repetitive.
- More generated tokens can increase API costs and latency.

Decision:
Limit recommendations to the most relevant optimization opportunities.

## 7. LLM Output Validation

Before using an AI-generated response, the application should validate:

1. Response is valid JSON.
2. Required fields are present.
3. Summary is a non-empty string.
4. Recommendations are an array.
5. Expected savings are valid non-negative numbers.
6. Reasoning is a non-empty string.
7. Warnings are an array.

Invalid responses should be rejected or handled through a controlled fallback.

## 8. Cost and Latency Considerations

The proposed LLM integration follows these principles:

- Keep prompts concise.
- Avoid sending unnecessary workload information.
- Use deterministic JavaScript calculations for financial totals.
- Limit the maximum number of generated recommendations.
- Set a maximum output token limit.
- Avoid repeated LLM calls for identical workload inputs where caching is appropriate.
- Handle API failures without interrupting the cost calculation engine.

## 9. Future Improvements

- Integrate a real LLM API.
- Add structured JSON output enforcement.
- Introduce prompt versioning.
- Evaluate recommendation quality using test cases.
- Measure token consumption and response latency.
- Compare prompt versions using consistent evaluation datasets.

## 10. Conclusion

The prompt design separates financial calculations from AI-generated explanations.

The JavaScript engine remains responsible for accurate cost calculations, while the planned LLM component provides readable reasoning, recommendations, and quality-impact explanations.

This architecture aims to provide understandable and reliable cost optimization recommendations.
