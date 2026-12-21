# Meterline – LLM Cost Optimizer

**Understand your LLM spending. Discover smarter ways to reduce it.**

Meterline is a full-stack application that helps developers and engineering teams estimate large language model (LLM) API costs, compare model alternatives, and explore potential cost-saving strategies.

## Live Application

- **Frontend:** https://meterline-frontend.vercel.app/
- **Backend:** https://llm-cost-optimizer-waip.onrender.com
- **GitHub:** https://github.com/gulshananand7/llm-cost-optimizer

## Key Features

- Workload input for LLM provider, model, request volume, and token usage.
- AI-assisted workload extraction from natural-language descriptions (requires a configured OpenAI API key and available API credits).
- Manual workload entry when AI extraction is unavailable.
- Cost estimation using configured model pricing.
- Model cost comparison across six configured providers: OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq.
- Optimization estimates for prompt caching, batch processing, model downgrade, and committed capacity.
- Monthly and annual savings estimates.
- Validation of workload inputs and structured AI output.

> **Important:** Meterline provides estimates based on configured pricing and workload assumptions. It does not automatically change production models or guarantee savings.

## Technology Stack

### Frontend

- React.js
- JavaScript
- Vite
- CSS
- Vitest

### Backend

- Java 17
- Spring Boot
- Maven
- Spring Web / RestClient
- JUnit 5

### AI Integration

- OpenAI Responses API
- GPT-4o-mini
- Structured JSON output

### Deployment

- Frontend: Vercel
- Backend: Render
- Backend containerization: Docker

## Application Flow

1. A user enters workload information manually or provides a natural-language description.
2. For AI-assisted intake, React sends the description to the Spring Boot backend.
3. The backend requests structured workload extraction from the OpenAI API when credentials and quota are available.
4. The backend validates the extracted workload.
5. The user reviews the workload details.
6. The frontend cost engine calculates current and optimized costs.
7. Meterline displays estimated savings and optimization opportunities.

Cost calculations are performed deterministically in the frontend rather than delegated to the LLM.

## Run Locally

### Prerequisites

- Node.js and npm
- Java 17
- Git

### 1. Clone the repository

```bash
git clone https://github.com/gulshananand7/llm-cost-optimizer.git
cd llm-cost-optimizer
```

### 2. Start the backend

```bash
cd backend
```

Configure the environment variable `OPENAI_API_KEY` if AI-assisted intake is required.

On Windows PowerShell:

```powershell
$env:OPENAI_API_KEY="your-api-key"
.\mvnw.cmd spring-boot:run
```

The backend runs on `http://localhost:8080` by default.

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a local `.env` file:

```env
VITE_API_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

Open the local Vite URL shown in the terminal, normally `http://localhost:5173`.

## Environment Variables

| Variable         | Purpose                                          |
| ---------------- | ------------------------------------------------ |
| `VITE_API_URL`   | Backend base URL used by the frontend            |
| `OPENAI_API_KEY` | OpenAI API authentication for AI-assisted intake |
| `FRONTEND_URL`   | Allowed frontend origin for backend CORS         |
| `PORT`           | Port supplied by the deployment platform         |

Never commit actual API keys or private `.env` files.

## Run Automated Tests

### Frontend

```bash
cd frontend
npm install
npm test
```

### Backend

On Windows:

```powershell
cd backend
.\mvnw.cmd test
```

See [TESTS.md](TESTS.md) for the test cases and recorded results.

## Project Documentation

- [Architecture](ARCHITECTURE.md)
- [Build Log](BUILD_LOG.md)
- [Automated Tests](TESTS.md)
- [Landing Page Copy](LANDING_COPY.md)
- [Model Tiers](MODEL_TIERS.md)
- [Pricing Sources](PRICING_SOURCES.md)
- [Prompts](PROMPTS.md)
- [Go-to-Market Plan](GTM.md)
- [Unit Economics](UNIT_ECONOMICS.md)
- [Metrics](METRICS.md)
- [Retrospective](RETRO.md)

## Data and Limitations

- The current application does not provide persistent report storage.
- Manual workload calculations are performed in the browser.
- AI-assisted descriptions are sent to the backend and, when configured, to the OpenAI API for extraction.
- AI-assisted intake requires an active API key and available provider quota.
- Model pricing and optimization assumptions should be checked against current provider pricing before making purchasing decisions.
- Savings are estimates, not guarantees.

## Future Improvements

- Persistent report history with user-controlled storage.
- Additional provider pricing updates and model configurations.
- Authentication and team workspaces.
- More detailed workload analytics and exports.
- Production monitoring, rate limiting, and scalable asynchronous processing.

---

**Built as a full-stack LLM cost optimization project using React.js, Spring Boot, Java, and JavaScript.**

GitHub: https://github.com/gulshananand7/llm-cost-optimizer

Live Project: https://meterline-frontend.vercel.app/
