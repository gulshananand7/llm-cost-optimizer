import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import WorkloadCard from "./components/WorkloadCard";
import ResultsCard from "./components/ResultsCard";
import { calculatePortfolio } from "./utils/costCalculator";
import { providers, taskTypes, qualityRequirements } from "./data/model";
import "./App.css";

const STORAGE_KEY = "meterline-workloads";
const AI_API_URL =
  `${import.meta.env.VITE_API_URL}/api/ai/intake`;

// Create a new workload with default values.
const createWorkload = () => ({
  id: crypto.randomUUID(),
  provider: "OpenAI",
  model: "",
  requests: "",
  inputTokens: "",
  outputTokens: "",
  taskType: "Chat",
  quality: "Good enough is fine",
  repeatedPrefix: "0",
  batchShare: "0",
  inferredFields: [],
});

function App() {
  const [results, setResults] = useState(null);
  const [message, setMessage] = useState("");
  const [useCommittedCapacity, setUseCommittedCapacity] = useState(false);

  // AI intake state
  const [description, setDescription] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState("");

  // Load previously saved workloads.
  const [workloads, setWorkloads] = useState(() => {
    try {
      const savedWorkloads = localStorage.getItem(STORAGE_KEY);

      if (savedWorkloads) {
        const parsedWorkloads = JSON.parse(savedWorkloads);

        if (Array.isArray(parsedWorkloads) && parsedWorkloads.length > 0) {
          return parsedWorkloads;
        }
      }
    } catch (error) {
      console.error("Could not load saved workloads:", error);
    }

    return [createWorkload()];
  });

  // Save workloads whenever the array changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workloads));
    } catch (error) {
      console.error("Could not save workloads:", error);
    }
  }, [workloads]);

  // Add a new workload.
  function addWorkload() {
    setWorkloads((previous) => [...previous, createWorkload()]);
    setResults(null);
    setMessage("");
  }

  // Update a particular workload.
  function updateWorkload(index, updatedWorkload) {
    setWorkloads((previous) =>
      previous.map((workload, i) => {
        if (i !== index) return workload;

        // Remove the inferred marker when the user edits that field.
        const changedField = Object.keys(updatedWorkload).find(
          (key) => updatedWorkload[key] !== workload[key],
        );

        const inferredFields = (workload.inferredFields || []).filter(
          (field) => field !== changedField,
        );

        return {
          ...updatedWorkload,
          inferredFields,
        };
      }),
    );

    setResults(null);
    setMessage("");
  }

  // Remove a workload.
  function removeWorkload(index) {
    setWorkloads((previous) => previous.filter((_, i) => i !== index));
    setResults(null);
    setMessage("");
  }

  // Convert AI response into values accepted by our dropdowns.
  function mapAIWorkload(data) {
    const provider = providers[data.provider] ? data.provider : "OpenAI";

    const model = providers[provider].includes(data.model) ? data.model : "";

    const taskType = taskTypes.includes(data.taskType) ? data.taskType : "Chat";

    const quality = qualityRequirements.includes(data.quality)
      ? data.quality
      : "Good enough is fine";

    return {
      id: crypto.randomUUID(),
      provider,
      model,
      requests: data.requests == null ? "" : String(data.requests),
      inputTokens: data.inputTokens == null ? "" : String(data.inputTokens),
      outputTokens: data.outputTokens == null ? "" : String(data.outputTokens),
      taskType,
      quality,
      repeatedPrefix:
        data.repeatedPrefix == null ? "0" : String(data.repeatedPrefix),
      batchShare: data.batchShare == null ? "0" : String(data.batchShare),
      inferredFields: Array.isArray(data.inferredFields)
        ? data.inferredFields
        : [],
    };
  }

  // Generate a workload from a plain-English description.
  async function handleGenerateWorkload() {
    if (!description.trim()) {
      setAiMessage("Please describe your AI workload first.");
      return;
    }

    setAiLoading(true);
    setAiMessage("");
    setMessage("");
    setResults(null);

    try {
      const response = await fetch(AI_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: description.trim(),
        }),
      });

      const responseText = await response.text();

      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error("The backend returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.detail ||
            data.error ||
            `AI service returned error ${response.status}.`,
        );
      }

      const newWorkload = mapAIWorkload(data);

      // Replace the untouched initial blank card; otherwise append.
      setWorkloads((previous) => {
        const first = previous[0];

        const isInitialBlank =
          previous.length === 1 &&
          first &&
          !first.model &&
          !first.requests &&
          !first.inputTokens &&
          !first.outputTokens;

        if (isInitialBlank) {
          return [newWorkload];
        }

        return [...previous, newWorkload];
      });

      setAiMessage(
        "Workload generated successfully. Review and edit the values before calculating.",
      );

      setDescription("");
    } catch (error) {
      console.error("AI workload generation failed:", error);

      let friendlyMessage =
        "AI workload generation is temporarily unavailable.";

      if (
        error.message.includes("503") ||
        error.message.toLowerCase().includes("service unavailable")
      ) {
        friendlyMessage =
          "AI service is temporarily unavailable due to API limits.";
      } else if (error.message.toLowerCase().includes("failed to fetch")) {
        friendlyMessage =
          "Could not connect to the AI service. Please check your backend connection.";
      }

      setAiMessage(
        `${friendlyMessage} Please enter your workload details manually below.`,
      );
    } finally {
      setAiLoading(false);
    }
  }

  // Validate all workload inputs.
  function validateWorkloads() {
    if (workloads.length === 0) {
      return "Please add at least one workload.";
    }

    for (let i = 0; i < workloads.length; i++) {
      const workload = workloads[i];

      if (!workload.model) {
        return `Please select a model for Workload ${i + 1}.`;
      }

      const numericFields = [
        ["Monthly requests", workload.requests],
        ["Input tokens", workload.inputTokens],
        ["Output tokens", workload.outputTokens],
      ];

      for (const [fieldName, value] of numericFields) {
        if (
          value === "" ||
          value === null ||
          value === undefined ||
          !Number.isFinite(Number(value)) ||
          Number(value) < 0
        ) {
          return `Please enter a valid ${fieldName} for Workload ${i + 1}.`;
        }
      }

      const percentageFields = [
        ["Repeated input prefix", workload.repeatedPrefix],
        ["Batch-eligible requests", workload.batchShare],
      ];

      for (const [fieldName, value] of percentageFields) {
        const number = Number(value);

        if (
          value === "" ||
          !Number.isFinite(number) ||
          number < 0 ||
          number > 100
        ) {
          return `${fieldName} must be between 0 and 100 in Workload ${i + 1}.`;
        }
      }
    }

    return null;
  }

  // Calculate the complete portfolio.
  function handleSubmit(event) {
    event.preventDefault();

    const validationError = validateWorkloads();

    if (validationError) {
      setResults(null);
      setMessage(validationError);
      return;
    }

    try {
      const calculatedResults = calculatePortfolio(workloads);

      setResults(calculatedResults);
      setMessage("Cost analysis completed successfully!");

      console.log("Submitted workloads:", workloads);
      console.log("Portfolio results:", calculatedResults);
    } catch (error) {
      console.error("Cost calculation failed:", error);
      setResults(null);
      setMessage(
        error.message || "Something went wrong while calculating costs.",
      );
    }
  }

  return (
    <div className="app">
      <Navbar />

      <main>
        {/* Hero section */}
        <section className="hero">
          <span className="eyebrow">AI SPENDING INTELLIGENCE</span>

          <h1>
            Make your AI spending
            <span> work smarter.</span>
          </h1>

          <p>
            Understand your LLM API costs, compare model options, and discover
            opportunities to save money.
          </p>

          <a href="#analyzer" className="primary-btn">
            Analyze my workloads
          </a>
        </section>

        {/* Workload analyzer */}
        <section className="analyzer" id="analyzer">
          <div className="section-heading">
            <div>
              <span className="eyebrow">COST ANALYZER</span>
              <h2>Tell us about your AI workloads</h2>
              <p>Add each application or task that uses an LLM API.</p>
            </div>

            <span className="workload-count">
              {workloads.length} workload(s)
            </span>
          </div>

          {/* AI workload intake */}
          <div className="ai-intake">
            <span className="eyebrow">AI-POWERED INTAKE</span>

            <h3>Describe your AI workload</h3>

            <p>
              Explain how your application uses AI in plain English. Meterline
              will extract the workload details for you.
            </p>

            <textarea
              className="ai-textarea"
              rows="4"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Example: I use OpenAI GPT-4o for customer support. I handle 100000 requests monthly with 1000 input tokens and 300 output tokens per request."
            />

            <button
              type="button"
              className="submit-btn"
              onClick={handleGenerateWorkload}
              disabled={aiLoading}
            >
              {aiLoading ? "Generating workload..." : "Generate workload"}
            </button>

            {aiMessage && (
              <p className="ai-status" role="status">
                {aiMessage}
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Display all workload cards */}
            {workloads.map((workload, index) => (
              <div key={workload.id}>
                {workload.inferredFields?.length > 0 && (
                  <p className="inferred-note">
                    <strong>AI-inferred fields:</strong>{" "}
                    {workload.inferredFields.join(", ")}. Please review these
                    values before calculating.
                  </p>
                )}

                <WorkloadCard
                  workload={workload}
                  index={index}
                  onChange={updateWorkload}
                  onRemove={removeWorkload}
                />
              </div>
            ))}

            <button type="button" className="add-btn" onClick={addWorkload}>
              + Add another workload
            </button>

            {message && (
              <p className="form-message" role="status">
                {message}
              </p>
            )}

            <button type="submit" className="submit-btn">
              Calculate my saving
            </button>
          </form>
        </section>

        {/* Portfolio results */}
        {results && <ResultsCard results={results} />}

        {/* How it works */}
        <section className="how-it-works" id="how-it-works">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>Understand. Optimize. Save.</h2>

          <div className="feature-grid">
            <article className="feature-card">
              <span>01</span>
              <h3>Enter workloads</h3>
              <p>
                Tell us which models you use and how much traffic they handle.
              </p>
            </article>

            <article className="feature-card">
              <span>02</span>
              <h3>Analyze costs</h3>
              <p>
                Compare current spending with potential optimization
                opportunities.
              </p>
            </article>

            <article className="feature-card">
              <span>03</span>
              <h3>Discover savings</h3>
              <p>Find practical ways to reduce your LLM API bill.</p>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 MeterLine. LLM Cost Optimizer.</p>
      </footer>
    </div>
  );
}

export default App;
