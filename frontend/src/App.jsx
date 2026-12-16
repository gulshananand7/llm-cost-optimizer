import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import WorkloadCard from "./components/WorkloadCard";
import "./App.css";
import ResultsCard from "./components/ResultsCard";
import { calculatePortfolio } from "./utils/costCalculator";

const STORAGE_KEY = "meterline-workloads";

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
  const [workloads, setWorkloads] = useState(() => {
    try {
      const savedWorkloads = localStorage.getItem(STORAGE_KEY);
      return savedWorkloads ? JSON.parse(savedWorkloads) : [createWorkload()];
    } catch {
      return [createWorkload()];
    }
  });

  const [message, setMessage] = useState("");

  // Save workload data whenever it changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workloads));
  }, [workloads]);

  function addWorkload() {
    setWorkloads((previous) => [...previous, createWorkload()]);
  }

  function updateWorkload(index, updatedWorkload) {
    setWorkloads((previous) =>
      previous.map((workload, i) => (i === index ? updatedWorkload : workload)),
    );
  }

  function removeWorkload(index) {
    setWorkloads((previous) => previous.filter((_, i) => i !== index));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const calculatedResults = calculatePortfolio(workloads);
    setResults(calculatedResults);
    setMessage("Cost analysis completed successfully!");

    const invalidWorkload = workloads.some((workload) => {
      return (
        !workload.model ||
        !workload.requests ||
        !workload.inputTokens ||
        !workload.outputTokens ||
        Number(workload.requests) < 0 ||
        Number(workload.inputTokens) < 0 ||
        Number(workload.outputTokens) < 0 ||
        Number(workload.repeatedPrefix) < 0 ||
        Number(workload.repeatedPrefix) > 100 ||
        Number(workload.batchShare) < 0 ||
        Number(workload.batchShare) > 100
      );
    });

    if (invalidWorkload) {
      setMessage(
        "Please select a model and enter valid usage values. Percentages must be between 0 and 100.",
      );
      return;
    }

    setMessage(
      "Your workloads are saved! Next, we'll connect the cost calculator.",
    );

    console.log("Submitted workloads:", workloads);
  }

  return (
    <div className="app">
      <Navbar />

      <main>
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
            {workloads.map((workload, index) => (
              <WorkloadCard
                key={workload.id}
                workload={workload}
                index={index}
                onChange={updateWorkload}
                onRemove={removeWorkload}
              />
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
              Save and continue
            </button>
          </form>
        </section>
        {results && <ResultsCard results={results} />}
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
