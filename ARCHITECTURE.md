# Meterline - System Architecture

## 1. Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Workload Input Form]
    C --> D[Spring Boot Backend]
    D --> E[OpenAI Responses API]
    E --> F[Structured AI Workload Draft]
    F --> G[Backend Validation]
    G --> H[React Frontend]
    H --> I[Cost Calculation Engine]
    I --> J[Optimization Recommendations]
    J --> K[Final Cost Report]

    C --> L[Manual Workload Entry]
    L --> I
```

## 2. Input to Final Report Flow

1. The user enters a natural-language description of their LLM workload.
2. The React frontend sends the description to the Spring Boot backend.
3. The backend calls the OpenAI Responses API.
4. OpenAI returns structured workload information, including provider, model, request volume, input tokens, output tokens, and optimization preferences.
5. The backend validates the generated workload fields.
6. The validated workload is returned to the React frontend.
7. The user can review and correct the extracted values.
8. The cost calculation engine calculates the current workload cost.
9. The engine evaluates optimization opportunities such as prompt caching, batch processing, model downgrade, and committed capacity.
10. Meterline displays the optimized cost, savings, and recommendations.

If the AI service is unavailable, users can enter workload information manually.

## 3. Technology Stack

### Frontend

- React.js
- JavaScript
- Vite
- CSS
- Vitest for automated testing

### Backend

- Java
- Spring Boot
- Spring Web / RestClient
- Maven
- JUnit 5 for automated testing

### AI Integration

- OpenAI Responses API
- GPT-4o-mini
- Structured JSON output

## 4. Cost and Latency Controls

- Use a lightweight model such as GPT-4o-mini for workload extraction.
- Limit the length of user-provided descriptions.
- Request only the fields needed for workload estimation.
- Use structured output to reduce parsing errors.
- Validate AI-generated values before accepting them.
- Keep cost calculations deterministic in the application instead of asking the LLM to calculate costs.
- Provide manual input when the AI service is unavailable.
- Configure request timeouts and controlled retry behavior to prevent excessive API calls.

## 5. Scaling to 10,000 Reports Per Day

To support 10,000 reports per day:

1. Deploy the React frontend using a static hosting platform or CDN.
2. Run the Spring Boot backend as stateless application instances.
3. Use a load balancer to distribute incoming requests.
4. Apply request validation and rate limiting.
5. Cache reusable model pricing information.
6. Keep deterministic cost calculations independent of external LLM calls.
7. Use asynchronous processing or a message queue for workloads that require longer processing.
8. Monitor API latency, errors, and token consumption.
9. Add horizontal backend scaling when traffic increases.
10. Apply authentication and usage limits to prevent API abuse.

## 6. Architecture Design Decisions

- React provides an interactive workload management interface.
- Spring Boot separates AI integration and validation from the frontend.
- Structured JSON makes AI responses easier to validate and consume.
- The cost engine uses deterministic calculations for consistent results.
- Manual workload entry ensures the application remains usable when the AI provider is unavailable.
