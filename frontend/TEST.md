# TESTS.md

## Automated Testing Documentation

This document describes the automated tests implemented for the LLM Cost Optimizer.

### Testing Framework

- Framework: Vitest
- Language: JavaScript
- Testing Type: Unit Testing

### How to Run Tests

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Execute all automated tests:

```bash
npm test
```

### Test Cases

#### A. Cost Engine Tests

**1. Basic Cost Calculation**

- File: `src/utils/costCalculator.test.js`
- Verifies that the current LLM cost is calculated correctly using token usage and model pricing.

**2. Model Downgrade Savings**

- File: `src/utils/costCalculator.test.js`
- Verifies that selecting a cheaper alternative model produces the expected cost savings.

**3. Prompt Caching Savings**

- File: `src/utils/costCalculator.test.js`
- Checks whether prompt caching reduces the total workload cost correctly.

**4. Batch Processing Savings**

- File: `src/utils/costCalculator.test.js`
- Verifies that batch processing discounts are applied correctly.

**5. No Double Counting of Optimization Savings**

- File: `src/utils/costCalculator.test.js`
- Ensures that caching, batch processing, model downgrade, and committed capacity savings are not counted more than once.
- Verifies that total savings equal the difference between original cost and final optimized cost.

#### B. LLM Output Validation Tests

**6. Valid LLM Response Validation**

- File: `src/utils/llmValidator.test.js`
- Checks whether a valid AI response contains all required fields and follows the expected output structure.

**7. Invalid LLM Response Validation**

- File: `src/utils/llmValidator.test.js`
- Verifies that malformed JSON, missing fields, and invalid values are rejected appropriately.

#### C. Additional Validation Test

**8. Invalid Workload Input**

- File: `src/utils/costCalculator.test.js`
- Checks how the cost engine handles missing, negative, or invalid workload values.

### Expected Result

All automated tests should pass successfully before submitting the project.

The tests help ensure calculation accuracy, reliable optimization, correct LLM response validation, and proper input handling.
