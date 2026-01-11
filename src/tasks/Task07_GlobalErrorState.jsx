import React from "react";

function Task07_GlobalErrorState() {
  const [globalError, setGlobalError] = React.useState(null);

  const handleGlobalAction = () => {
    try {
      throw new Error("Global operation failed.");
    } catch (error) {
      console.error("Global error captured:", error);
      setGlobalError(error);
    }
  };

  const clearError = () => setGlobalError(null);

  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 07</span>
        <h2 className="task-title">Global Error State</h2>
      </header>
      <p className="task-description">
        Store a top-level error in state and display it in a dedicated area of the UI.
      </p>

      <div className="task-body">
        <div className="demo-box">
          <h3 className="demo-title">Global Error Banner</h3>
          {globalError ? (
            <div className="error-card" style={{ marginBottom: "0.5rem" }}>
              <p className="error-message">
                Global error: {globalError.message}
              </p>
              <button className="btn btn-secondary" onClick={clearError}>
                Dismiss
              </button>
            </div>
          ) : (
            <p className="demo-text">
              No global errors yet. Trigger one with the button below.
            </p>
          )}
          <button className="btn btn-danger" onClick={handleGlobalAction}>
            Trigger global error
          </button>
        </div>
      </div>
    </section>
  );
}

export default Task07_GlobalErrorState;
