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

## Day 5 - Testing, Documentation, and Deployment Preparation

**Date: 20 December 2026**

### Work Completed

- Completed the frontend automated test suite using Vitest.
- Verified 10 frontend tests passed:
  - 8 cost calculation and optimization tests.
  - 2 LLM output validation tests.
- Verified optimization calculations for prompt caching, batch processing, model downgrade, and committed capacity.
- Added and verified a test to prevent double-counting optimization savings.
- Worked on backend validation and Maven build verification.
- Created and updated project documentation, including:
  - `ARCHITECTURE.md`
  - `TESTS.md`
  - `BUILD_LOG.md`
- Added deployment configuration for the frontend and backend.
- Configured backend CORS settings to allow requests from the deployed frontend.
- Updated backend port configuration to support the hosting platform.
- Added a Dockerfile and `.dockerignore` for backend deployment.
- Added a frontend environment-variable example file.
- Checked Git staging and ensured the actual `.env` file was not included in the repository.

### Technical Decisions

- Used Vitest to automate frontend testing.
- Kept cost calculations independent of the LLM to make financial results predictable and testable.
- Used environment variables for deployment-specific configuration.
- Used Docker configuration to prepare the Spring Boot backend for cloud deployment.

### Challenges

- Resolved Git staging and file-renaming issues.
- Corrected environment-file handling to avoid committing local configuration.
- Prepared the backend for deployment without relying on a locally installed Docker environment.
- Worked around OpenAI API quota limitations. Manual workload entry and deterministic cost calculations remained available.

---

## Day 6 - Cloud Deployment and Final Submission Preparation

**Date: 21 December 2026**

### Work Completed

- Deployed the Spring Boot backend to Render.
- Deployed the React frontend to Vercel.
- Configured the frontend API URL to communicate with the deployed backend.
- Configured the backend CORS origin to allow requests from the deployed frontend.
- Verified that the deployed application loaded successfully.
- Tested manual workload entry in the production frontend.
- Verified that the application displayed calculated costs, optimized costs, and savings results.
- Updated the project README with:
  - Project overview
  - Features
  - Technology stack
  - Architecture
  - Local setup instructions
  - Environment variables
  - Testing instructions
  - Deployment information
- Reviewed project documentation and prepared the repository for submission.
- Pushed deployment-related changes to GitHub.

### Deployment Links

- **Frontend:** https://meterline-frontend.vercel.app/
- **Backend:** https://llm-cost-optimizer-waip.onrender.com
- **GitHub Repository:** https://github.com/gulshananand7/llm-cost-optimizer

### Technical Decisions

- Used Vercel for hosting the React frontend.
- Used Render for hosting the Spring Boot backend.
- Used environment variables to configure communication between the deployed services.
- Kept manual workload entry available so users can use the cost calculator without depending on AI availability.

### Challenges and Limitations

- Resolved deployment configuration issues involving frontend API URLs and backend CORS.
- Fixed the initial frontend deployment issue before verifying the live application.
- AI-powered intake could not be fully verified in production because OpenAI API credits were unavailable.
- Confirmed that manual workload entry and deterministic cost calculations worked in the deployed application.

### Final Outcome

- Successfully deployed the Meterline frontend and backend.
- Verified the live application's manual workload calculation flow.
- Prepared the GitHub repository and project documentation for final submission.

---

## Development Summary

### Technology Stack

- Frontend: React.js, JavaScript, Vite
- Backend: Java, Spring Boot, Maven
- AI: OpenAI Responses API, GPT-4o-mini
- Testing: Vitest, JUnit 5
- Version Control: Git and GitHub
- Deployment: Vercel and Render

### Key Learning Outcomes

- Building a full-stack application using React and Spring Boot.
- Integrating an external LLM API.
- Validating structured AI-generated data.
- Implementing deterministic LLM cost calculations and optimization strategies.
- Writing automated frontend and backend tests.
- Configuring CORS and environment variables for cloud deployment.
- Deploying a full-stack application using separate hosting platforms.
- Managing development through Git and GitHub.
- Documenting technical decisions, testing, architecture, and deployment.
