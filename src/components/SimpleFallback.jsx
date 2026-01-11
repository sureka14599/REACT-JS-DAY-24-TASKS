import React from "react";

function SimpleFallback({ error, resetErrorBoundary, message }) {
  return (
    <div className="error-card">
      <h3 className="error-title">Error Boundary Fallback</h3>
      <p className="error-message">
        {message || "Something went wrong rendering this section."}
      </p>
      {error && (
        <pre className="error-details">
          {error.name}: {error.message}
        </pre>
      )}
      {resetErrorBoundary && (
        <button className="btn btn-secondary" onClick={resetErrorBoundary}>
          Reset Section
        </button>
      )}
    </div>
  );
}

export default SimpleFallback;
