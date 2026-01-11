import React from "react";
import ClassErrorBoundary from "../components/ClassErrorBoundary.jsx";

function LoggingChild() {
  throw new Error("LoggingChild threw an error.");
}

function Task10_LogErrors() {
  const handleErrorLogging = (error, errorInfo) => {
    console.groupCollapsed("Task10 logged error");
    console.error("Error:", error);
    console.error("Error Info:", errorInfo);
    console.groupEnd();
  };

  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 10</span>
        <h2 className="task-title">Log Errors to Console</h2>
      </header>
      <p className="task-description">
        Use the lifecycle hook of the error boundary to log errors for diagnostics.
      </p>

      <div className="task-body">
        <ClassErrorBoundary onError={handleErrorLogging}>
          <div className="demo-box">
            <h3 className="demo-title">Logging Child</h3>
            <LoggingChild />
          </div>
        </ClassErrorBoundary>
        <p className="helper">
          Open the browser console to see structured logs from the boundary.
        </p>
      </div>
    </section>
  );
}

export default Task10_LogErrors;
