import React from "react";
import ClassErrorBoundary from "../components/ClassErrorBoundary.jsx";
import SimpleFallback from "../components/SimpleFallback.jsx";

function AlwaysCrashes() {
  throw new Error("This component always fails to render.");
}

function Task04_ErrorFallbackUI() {
  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 04</span>
        <h2 className="task-title">Error Fallback UI</h2>
      </header>
      <p className="task-description">
        Display a custom fallback UI whenever the wrapped child component throws an error.
      </p>

      <div className="task-body">
        <ClassErrorBoundary
          fallback={({ error, resetErrorBoundary }) => (
            <SimpleFallback
              error={error}
              resetErrorBoundary={resetErrorBoundary}
              message="This section crashed while rendering."
            />
          )}
        >
          <div className="demo-box">
            <h3 className="demo-title">Always Crashing Component</h3>
            <AlwaysCrashes />
          </div>
        </ClassErrorBoundary>
      </div>
    </section>
  );
}

export default Task04_ErrorFallbackUI;
