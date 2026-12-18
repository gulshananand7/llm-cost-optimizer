import { providers, taskTypes, qualityRequirements } from "../data/model";

function WorkloadCard({ workload, index, onChange, onRemove }) {
  const models = providers[workload.provider] || [];

  function handleChange(event) {
    const { name, value } = event.target;

    onChange(index, {
      ...workload,
      [name]: value,
      ...(name === "provider" ? { model: "" } : {}),
    });
  }

  return (
    <section className="workload-card">
      <div className="card-heading">
        <div>
          <span className="step-label">WORKLOAD {index + 1}</span>
          <h3>LLM workload details</h3>
        </div>

        {index > 0 && (
          <button
            className="remove-btn"
            type="button"
            onClick={() => onRemove(index)}
          >
            Remove
          </button>
        )}
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Provider</label>
          <select
            name="provider"
            value={workload.provider}
            onChange={handleChange}
          >
            {Object.keys(providers).map((provider) => (
              <option key={provider} value={provider}>
                {provider}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Model</label>
          <select name="model" value={workload.model} onChange={handleChange}>
            <option value="">Select a model</option>
            {models.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Monthly requests</label>
          <input
            type="number"
            min="0"
            name="requests"
            value={workload.requests}
            onChange={handleChange}
            placeholder="e.g. 40000"
          />
        </div>

        <div className="form-group">
          <label>Average input tokens / request</label>
          <input
            type="number"
            min="0"
            name="inputTokens"
            value={workload.inputTokens}
            onChange={handleChange}
            placeholder="e.g. 2000"
          />
        </div>

        <div className="form-group">
          <label>Average output tokens / request</label>
          <input
            type="number"
            min="0"
            name="outputTokens"
            value={workload.outputTokens}
            onChange={handleChange}
            placeholder="e.g. 500"
          />
        </div>

        <div className="form-group">
          <label>Task type</label>
          <select
            name="taskType"
            value={workload.taskType}
            onChange={handleChange}
          >
            {taskTypes.map((task) => (
              <option key={task} value={task}>
                {task}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Quality requirement</label>
          <select
            name="quality"
            value={workload.quality}
            onChange={handleChange}
          >
            {qualityRequirements.map((quality) => (
              <option key={quality} value={quality}>
                {quality}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Repeated input prefix (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            name="repeatedPrefix"
            value={workload.repeatedPrefix}
            onChange={handleChange}
            placeholder="e.g. 60"
          />
        </div>

        <div className="form-group">
          <label>Requests that can wait up to 24 hours (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            name="batchShare"
            value={workload.batchShare}
            onChange={handleChange}
            placeholder="e.g. 30"
          />
        </div>
      </div>
    </section>
  );
}

export default WorkloadCard;
