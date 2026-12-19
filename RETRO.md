### The Hardest Bug I Faced and How I Solved It

One of the hardest bugs I faced was while implementing committed capacity savings in the LLM Cost Optimizer.

The application was calculating prompt caching, batch processing, and model downgrade savings correctly, but the committed capacity discount was not being reflected in the final optimization results.

Initially, I suspected that the problem was in the discount calculation formula or the pricing configuration. I checked the `optimizationSettings` object and verified that the committed capacity discount was set to 0.2 (20%).

Next, I inspected the `calculateWorkload()` function and confirmed that the discount was being applied after model selection and batch processing. I also checked the `calculatePortfolio()` function to verify that the committed capacity savings were being aggregated correctly across workloads.

To identify the exact issue, I added console logs to check whether the `useCommittedCapacity` value was reaching the calculation function and whether the cost before applying the discount was correct.

This debugging process helped me isolate the issue to the flow of the committed capacity option from the frontend to the cost calculation engine. I focused on tracing the checkbox state and the function call rather than changing the calculation formula unnecessarily.

The main lesson I learned was to debug complex calculations step by step, verify input values at each stage, and avoid changing working logic without first identifying the root cause.

### A Decision I Reversed During the Week

Initially, I thought that implementing committed capacity savings would be a straightforward calculation using a fixed 20% discount on the total workload cost.

However, while developing the cost calculation engine, I realized that this approach could produce inaccurate results because other optimization techniques, such as prompt caching, batch processing, and model selection, also affect the final cost.

I changed my approach after reviewing the calculation flow. Instead of applying the discount to the original cost, I decided to apply it after caching, batch processing, and model selection.

This made the calculation process more structured and helped avoid applying the committed capacity discount to costs that had already been optimized.

The experience taught me that a simple implementation is not always the most accurate one. Understanding the order in which optimization techniques are applied is important when building a reliable cost estimation system.

### How My Intake Prompt Evolved

In the initial version of my intake prompt, I expected users to provide workload details in a structured way, including provider, model, monthly requests, input tokens, and output tokens.

However, I realized that users might describe their requirements in natural language rather than following a fixed format.

For example, an input such as:

"I receive around 10,000 customer support requests every month. Each request uses approximately 2,000 input tokens and generates 500 output tokens. I want to reduce my OpenAI API costs."

could break the early prompt because it did not explicitly identify how to handle missing information, infer fields, or return a consistent JSON structure.

I improved the prompt by adding clearer instructions to:

1. Extract workload details from natural-language descriptions.
2. Map extracted information to predefined fields.
3. Return structured JSON following the expected schema.
4. Use null for missing information instead of inventing values.
5. Validate numeric values and flag invalid or incomplete inputs.
6. Ask the user to review and edit the extracted details before calculation.

This made the intake process more flexible and reduced the risk of incorrect workload data entering the cost calculation engine.

The main lesson I learned was that a good AI prompt should not only handle ideal inputs but should also anticipate ambiguous, incomplete, and unexpected user descriptions.

### How I Used AI Coding Tools

During the development of my LLM Cost Optimizer, I used ChatGPT as an AI-assisted learning and development tool.

I mainly used it for:

1. **Understanding code:** Getting explanations of JavaScript, React components, and cost calculation logic.
2. **Debugging:** Investigating errors related to imports, component integration, and committed capacity calculations.
3. **Code suggestions:** Getting suggestions for organizing functions, improving readability, and structuring React components.
4. **Learning concepts:** Understanding Git commands, branching, merging, and project architecture.

However, I did not blindly trust AI-generated code, especially for important business logic such as token pricing, optimization calculations, and savings estimates. I reviewed the code, checked the formulas, and tested the functionality before using it.

One example was during the committed capacity optimization feature. An initial suggestion focused on changing the discount calculation formula. However, after inspecting my existing code, I found that the calculation formula was already applying the 20% discount after model selection and batch processing. The issue needed further investigation in the frontend state and function call flow.

This taught me that AI tools are useful for speeding up development and learning, but developers must understand the code, verify suggestions, and take responsibility for the final implementation.

## Self-Rating and Reflection

| Category         | Rating | Reasoning                                                                                                                                                                                        |
| ---------------- | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Discipline       |   7/10 | I followed a structured development approach, worked on the project step by step, and used Git to track my progress, although I can improve my consistency and time management.                  |
| Code Quality     |   7/10 | I focused on writing reusable JavaScript functions and organizing React components, but I still have opportunities to improve error handling, testing, and code maintainability.                 |
| Design Sense     |   7/10 | I focused on creating a clean and understandable dashboard with cost summaries and optimization breakdowns, while recognizing that the visual design and responsiveness can be improved further. |
| Problem-Solving  |   8/10 | I investigated errors systematically, checked data flow between components and calculation functions, and used debugging techniques instead of changing code randomly.                           |
| Product Thinking |   7/10 | I considered practical user needs such as cost comparison, model recommendations, transparent savings breakdowns, and helping businesses make better LLM spending decisions.                     |

### Overall Reflection

This assignment helped me improve my development discipline, debugging skills, and understanding of building a practical software product. I also learned that completing a feature is not enough; it must be tested, understandable, reliable, and useful to the end user. I want to continue improving my code quality, testing practices, and product decision-making.
