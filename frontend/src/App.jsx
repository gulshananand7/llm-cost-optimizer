import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import WorkloadCard from "./components/WorkloadCard";
import ResultsCard from "./components/ResultsCard";
import { calculatePortfolio } from "./utils/costCalculator";
import "./App.css";

const STORAGE_KEY = "meterline-workloads";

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
});

function App() {
  const [results, setResults] = useState(null);
  const [message, setMessage] = useState("");
  const [useCommittedCapacity, setUseCommittedCapacity] = useState(false);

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
      previous.map((workload, i) => (i === index ? updatedWorkload : workload)),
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

    // Validate before calculating.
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

          <form onSubmit={handleSubmit}>
            {/* Display all workload cards */}
            {workloads.map((workload, index) => (
              <WorkloadCard
                key={workload.id}
                workload={workload}
                index={index}
                onChange={updateWorkload}
                onRemove={removeWorkload}
              />
            ))}

            {/* Add workload button */}
            <button type="button" className="add-btn" onClick={addWorkload}>
              + Add another workload
            </button>

            {/* Success and error messages */}
            {message && (
              <p className="form-message" role="status">
                {message}
              </p>
            )}

            {/* Submit all workloads */}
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
