# ARCHITECTURE.md

# LLM Cost Optimizer – System Architecture

## 1. Project Overview

The LLM Cost Optimizer is a frontend-based application designed to analyze LLM workloads, calculate API expenses, and recommend cost-effective model alternatives.

The application helps users reduce AI API costs through:

- Model selection and downgrade.
- Prompt caching.
- Batch processing.
- Committed capacity optimization.

The application is currently built entirely using React.js and JavaScript. Cost calculations and optimization logic run on the frontend without a backend server.

## 2. Technology Stack

| Technology       | Purpose                                    |
| ---------------- | ------------------------------------------ |
| React.js         | User interface and reusable components     |
| JavaScript       | Cost calculation and optimization logic    |
| Vite             | Frontend development and build tool        |
| CSS              | Application styling                        |
| Vitest           | Automated JavaScript testing               |
| Git and GitHub   | Version control and source code management |
| Vercel / Netlify | Proposed frontend deployment               |

## 3. System Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React.js Application]

    B --> C[Workload Input]
    C --> D[Input Validation]

    D --> E[JavaScript Cost Engine]

    F[Pricing Configuration] --> E
    G[Optimization Settings] --> E

    E --> H[Base Cost Calculation]
    H --> I[Prompt Caching]
    I --> J[Batch Processing]

    J --> K[Alternative Model Selection]
    K --> L[Committed Capacity Discount]

    L --> M[Portfolio Calculation]
    M --> N[Results Dashboard]

    N --> O[Cost Comparison]
    N --> P[Savings Breakdown]
    N --> Q[Model Recommendations]
```

All components currently run within the frontend application.

## 4. Data Flow: User Input to Final Report

### Step 1: User Input

The user enters workload information through the React interface.

Example:

"I process 100,000 requests per month with 2,000 input tokens and 500 output tokens per request."

The application collects:

- Task type.
- Current provider and model.
- Number of requests.
- Input tokens.
- Output tokens.
- Repeated prompt percentage.
- Batch processing percentage.
- Quality requirement.

### Step 2: Input Validation

The application validates workload information before performing calculations.

Validation includes:

- Requests must be non-negative.
- Token counts must be non-negative.
- Percentages must be between 0 and 100.
- Selected provider and model must exist in pricing configuration.

### Step 3: Base Cost Calculation

The JavaScript cost engine calculates the original workload cost.

Input Cost:

(Total Input Tokens / 1,000,000) × Input Price

Output Cost:

(Total Output Tokens / 1,000,000) × Output Price

Current Cost:

Input Cost + Output Cost

### Step 4: Cost Optimization

The engine applies optimization strategies:

1. Prompt caching savings.
2. Batch processing savings.
3. Alternative model selection.
4. Committed capacity discount when enabled.

Each optimization is calculated using the configured pricing and discount assumptions.

### Step 5: Model Recommendations

The application compares alternative models across six providers:

- OpenAI
- Anthropic
- Google
- Mistral
- DeepSeek
- Groq

It selects eligible alternatives based on the quality requirement, model tier, and optimized cost.

The three cheapest eligible alternatives are returned.

### Step 6: Portfolio Calculation

The application combines individual workload results to calculate:

- Total current cost.
- Total optimized cost.
- Total savings.
- Annual savings.
- Savings percentage.

### Step 7: Final Report

React displays the final results through the dashboard.

The report includes:

- Current monthly cost.
- Optimized monthly cost.
- Total savings.
- Annual savings.
- Savings percentage.
- Optimization savings breakdown.
- Alternative model recommendations.

## 5. Why This Technology Stack Was Chosen

### React.js

React was selected because:

- It supports reusable UI components.
- It provides efficient state management.
- It allows dynamic rendering of results.
- It is suitable for interactive dashboards.

### JavaScript

JavaScript was selected because:

- It integrates directly with React.
- It supports mathematical calculations.
- It allows reusable business logic.
- It enables frontend-only development.

### Vite

Vite provides:

- Fast development server.
- Efficient frontend builds.
- Simple project configuration.
- Integration with modern JavaScript tooling.

### Vitest

Vitest is used for automated testing of:

- Cost calculation.
- Optimization logic.
- Input validation.
- Portfolio calculations.

## 6. LLM Cost and Latency Considerations

The current implementation does not make live LLM API calls. Therefore, there is no actual LLM inference cost or LLM response latency in the current application.

The cost engine itself is designed to minimize unnecessary processing through:

- Local JavaScript calculations.
- Reusable pricing configuration.
- Avoiding unnecessary external API requests.
- Deterministic calculations.
- Limited alternative recommendations.

### Future LLM Integration

If an LLM API is integrated in the future, the following controls will be introduced:

- Concise prompts.
- Input and output token limits.
- Response caching.
- API timeouts.
- Limited retries.
- Structured JSON validation.
- Model selection based on task complexity.

## 7. Scaling to 10,000 Reports Per Day

The current application runs entirely in the browser and does not have centralized report processing.

To support 10,000 reports per day reliably, the following changes would be considered:

### 7.1 Backend Introduction

Introduce Spring Boot to handle:

- Centralized business logic.
- API requests.
- Report generation.
- User authentication.

### 7.2 Asynchronous Processing

Introduce RabbitMQ or Kafka for background report processing.

This would prevent long-running report generation from blocking user requests.

### 7.3 Caching

Introduce Redis to cache:

- Provider pricing.
- Repeated calculations.
- Previously generated reports.

### 7.4 Database

Introduce PostgreSQL or MySQL to store:

- Workload information.
- User details.
- Report history.
- Pricing configurations.

### 7.5 Horizontal Scaling

Deploy multiple backend instances behind a load balancer.

This would distribute requests across multiple servers.

### 7.6 Monitoring

Introduce monitoring to track:

- Request volume.
- Processing time.
- Failed requests.
- Resource utilization.
- LLM API consumption after integration.

## 8. Capacity Estimation

Target: 10,000 reports per day.

- Approximately 417 reports per hour.
- Approximately 7 reports per minute.
- Approximately 0.116 reports per second.

These are average request rates. Actual infrastructure should account for peak traffic, concurrent users, and workload complexity.

## 9. Current Limitations

- No backend server.
- No live LLM API integration.
- No persistent database.
- No user authentication.
- Pricing is maintained through frontend configuration.
- Model quality tiers are simplified application-defined classifications.
- Reports are calculated locally rather than processed through a centralized service.

## 10. Future Improvements

- Integrate Spring Boot backend.
- Add real LLM API integration.
- Introduce persistent report storage.
- Implement authentication.
- Add asynchronous processing.
- Introduce caching and monitoring.
- Improve model selection using task-specific evaluations.

## 11. Conclusion

The current LLM Cost Optimizer is a frontend-based application built with React.js and JavaScript.

Its deterministic cost engine calculates workload expenses, applies optimization strategies, and recommends cheaper eligible models.

The architecture is intentionally simple for the current implementation, with a clear path toward backend integration and large-scale report processing in the future.
