# Meterline - 6 Day Build Log

## Day 1 - Project Setup and Cost Engine

### Work Completed

- Initialized the Meterline project.
- Set up the React.js frontend using Vite.
- Created the initial project structure and reusable components.
- Added workload input fields for provider, model, requests, input tokens, and output tokens.
- Started implementing the LLM pricing and cost calculation logic.

### Technical Decisions

- Selected React.js and JavaScript for the frontend.
- Separated pricing data from calculation logic to improve maintainability.

---

## Day 2 - Cost Optimization and Dashboard

### Work Completed

- Implemented the workload cost calculation engine.
- Added model pricing data for OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq.
- Implemented optimization strategies:
  - Prompt caching
  - Batch processing
  - Model downgrade
  - Committed capacity discounts
- Created dashboard components to display cost and savings.
- Added workload management and result visualization.

### Technical Decisions

- Used deterministic JavaScript calculations instead of relying on an LLM for financial calculations.
- Separated optimization logic into reusable utility functions.

### Challenges

- Fixed issues with batch processing and committed capacity savings.
- Verified that optimization savings were reflected correctly in the results.

---

## Day 3 - Spring Boot Backend and AI Integration

### Work Completed

- Set up the Spring Boot backend using Java and Maven.
- Created the backend package structure.
- Implemented the health-check endpoint.
- Created DTOs for AI intake and workload data.
- Implemented the AI service using the OpenAI Responses API.
- Added structured JSON output for workload extraction.
- Implemented backend validation for AI-generated workload data.

### Technical Decisions

- Selected Spring Boot for backend API development.
- Used GPT-4o-mini for workload extraction.
- Kept AI extraction separate from deterministic cost calculations.

### Challenges

- Fixed Java package and directory structure issues.
- Resolved Spring Boot test configuration problems.
- Handled OpenAI API errors and quota limitations.

---

## Day 4 - Frontend and Backend Integration and Testing

### Work Completed

- Connected the React frontend to the Spring Boot AI intake endpoint.
- Implemented natural-language workload description input.
- Mapped structured AI responses into frontend workload fields.
- Added manual workload entry as a fallback when AI is unavailable.
- Added frontend automated tests using Vitest.
- Added backend validation tests using JUnit 5.

### Testing

- Tested cost calculation and optimization logic.
- Tested prompt caching and batch processing savings.
- Tested model downgrade and committed capacity savings.
- Added a test to prevent double-counting optimization savings.
- Tested LLM output validation.
- Tested backend workload validation.

### Challenges

- Handled OpenAI API quota exhaustion.
- Updated validation to allow blank numeric fields for manual review.
- Fixed a backend test that expected blank input tokens to be rejected.

---

## Day 5 - To Be Updated

Record the actual features implemented, technical decisions, bugs fixed, and tests completed on Day 5.

---

## Day 6 - To Be Updated

Record final improvements, deployment, documentation, testing, and submission preparation completed on Day 6.

---

## Development Summary

### Technology Stack

- Frontend: React.js, JavaScript, Vite
- Backend: Java, Spring Boot, Maven
- AI: OpenAI Responses API, GPT-4o-mini
- Testing: Vitest, JUnit 5
- Version Control: Git and GitHub

### Key Learning Outcomes

- Building a full-stack application.
- Integrating an external LLM API.
- Validating structured AI-generated data.
- Implementing deterministic cost optimization.
- Writing automated frontend and backend tests.
- Managing development through Git.
