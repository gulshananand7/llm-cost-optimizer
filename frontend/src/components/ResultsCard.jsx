function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value || 0);
}

function ResultsCard({ results }) {
  if (!results) {
    return null;
  }

  const {
    currentCost,
    optimizedCost,
    totalSavings,
    annualSavings,
    savingsPercentage,
    cacheSavings,
    batchSavings,
    modelDowngradeSavings,
    committedCapacitySavings,
    workloads,
  } = results;

  return (
    <section className="results-section" id="results">
      <div className="results-heading">
        <span className="eyebrow">COST ANALYSIS</span>
        <h2>Your optimization results</h2>
        <p>Estimated monthly spending and potential savings.</p>
      </div>

      <div className="results-grid">
        <div className="result-card">
          <p>Current monthly cost</p>
          <h3>{formatCurrency(currentCost)}</h3>
        </div>

        <div className="result-card">
          <p>Optimized monthly cost</p>
          <h3>{formatCurrency(optimizedCost)}</h3>
        </div>

        <div className="result-card highlight-card">
          <p>Monthly savings</p>
          <h3>{formatCurrency(totalSavings)}</h3>
          <span>{savingsPercentage.toFixed(1)}% savings</span>
        </div>

        <div className="result-card">
          <p>Estimated annual savings</p>
          <h3>{formatCurrency(annualSavings)}</h3>
        </div>
      </div>
      <div className="savings-breakdown">
        <h3>Savings Breakdown</h3>

        <div className="saving-row">
          <span>Prompt caching savings</span>
          <strong>${(Number(results?.cacheSavings) || 0).toFixed(2)}</strong>
        </div>

        <div className="saving-row">
          <span>Batch processing savings</span>
          <strong>${(Number(results?.batchSavings) || 0).toFixed(2)}</strong>
        </div>

        <div className="saving-row">
          <span>Model downgrade savings</span>
          <strong>
            ${(Number(results?.modelDowngradeSavings) || 0).toFixed(2)}
          </strong>
        </div>

        <div className="saving-row">
          <span>Committed capacity savings</span>
          <strong>
            ${(Number(results?.committedCapacitySavings) || 0).toFixed(2)}
          </strong>
        </div>
      </div>

      {totalSavings > 1000 && (
        <div className="meterline-message">
          <h3>Significant savings opportunity!</h3>
          <p>
            Your estimated monthly savings exceed $1,000. Consider exploring
            Meterline optimization services.
          </p>
        </div>
      )}

      {totalSavings < 50 && (
        <p className="low-savings-message">
          Your estimated savings are currently below $50 per month. Your
          existing model configuration may already be cost-efficient.
        </p>
      )}

      {/* Alternative Model Recommendations */}
      <div className="alternative-recommendations">
        <h3>Top 3 Alternative Model Recommendations</h3>
        <p>Compare cheaper models for each workload.</p>

        {workloads.map((workload) => (
          <div className="alternative-workload" key={workload.id}>
            <h4>
              {workload.provider} — {workload.originalModel}
            </h4>

            {workload.topAlternatives?.length > 0 ? (
              <div className="alternative-grid">
                {workload.topAlternatives.map((alternative, index) => (
                  <div
                    className="alternative-card"
                    key={`${workload.id}-${alternative.provider}-${alternative.model}`}
                  >
                    <span className="alternative-rank">Option {index + 1}</span>

                    {index === 0 && (
                      <span className="best-option">Lowest cost</span>
                    )}

                    <h4>{alternative.model}</h4>

                    <p>Provider: {alternative.provider}</p>

                    <p>
                      Monthly cost:{" "}
                      <strong>{formatCurrency(alternative.monthlyCost)}</strong>
                    </p>

                    <p className="alternative-savings">
                      Potential savings:{" "}
                      <strong>
                        {formatCurrency(alternative.monthlySavings)}
                      </strong>
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No cheaper eligible alternatives found for this workload.</p>
            )}
          </div>
        ))}
      </div>

      <div className="workload-results">
        <h3>Monthly Workload Cost Analysis</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Current model</th>
                <th>Recommended model</th>
                <th>Current cost</th>
                <th>Optimized cost</th>
              </tr>
            </thead>

            <tbody>
              {workloads.map((workload) => (
                <tr key={workload.id}>
                  <td>{workload.provider}</td>
                  <td>{workload.originalModel}</td>
                  <td>{workload.recommendedModel}</td>
                  <td>{formatCurrency(workload.currentCost)}</td>
                  <td>{formatCurrency(workload.optimizedCost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default ResultsCard;
