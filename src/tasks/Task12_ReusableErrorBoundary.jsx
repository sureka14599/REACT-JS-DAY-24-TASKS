import React from "react";
import { ErrorBoundary } from "react-error-boundary";

function ReusableFallback({ error, resetErrorBoundary }) {
  return (
    <div className="error-card">
      <h3 className="error-title">Reusable Error Boundary</h3>
      <p className="error-message">Something went wrong in this block.</p>
      {error && (
        <pre className="error-details">
          {error.name}: {error.message}
        </pre>
      )}
      <button className="btn btn-secondary" onClick={resetErrorBoundary}>
        Retry this block
      </button>
    </div>
  );
}

function ReusableBuggyWidget() {
  const [count, setCount] = React.useState(0);
  if (count > 1) {
    throw new Error("ReusableBuggyWidget failed when count exceeded 1.");
  }
  return (
    <>
      <p className="demo-text">Widget count: {count}</p>
      <button
        className="btn btn-primary"
        onClick={() => setCount((c) => c + 1)}
      >
        Increment (crashes after 1)
      </button>
    </>
  );
}

function Task12_ReusableErrorBoundary() {
  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 12</span>
        <h2 className="task-title">Reusable Error Boundary Component</h2>
      </header>
      <p className="task-description">
        Use a library-based ErrorBoundary that can wrap any component and exposes a reset function.
      </p>

      <div className="task-body">
        <ErrorBoundary
          FallbackComponent={ReusableFallback}
          onError={(error, info) => {
            console.error("Reusable boundary error:", error, info);
          }}
          onReset={() => {
          }}
        >
          <div className="demo-box">
            <h3 className="demo-title">Reusable Buggy Widget</h3>
            <ReusableBuggyWidget />
          </div>
        </ErrorBoundary>
      </div>
    </section>
  );
}

export default Task12_ReusableErrorBoundary;
