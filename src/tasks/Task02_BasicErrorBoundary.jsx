import React from "react";
import ClassErrorBoundary from "../components/ClassErrorBoundary.jsx";

function BuggyCounter() {
  const [count, setCount] = React.useState(0);

  if (count === 3) {
    throw new Error("BuggyCounter crashed at count 3!");
  }

  return (
    <div>
      <p className="demo-text">Count: {count}</p>
      <button
        className="btn btn-primary"
        onClick={() => setCount((c) => c + 1)}
      >
        Increment (crashes at 3)
      </button>
    </div>
  );
}

function Task02_BasicErrorBoundary() {
  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 02</span>
        <h2 className="task-title">Basic Error Boundary Setup</h2>
      </header>
      <p className="task-description">
        Wrap a component that might throw with an error boundary to prevent the entire
        app from crashing.
      </p>

      <div className="task-body">
        <p className="section-label">Demo</p>
        <ClassErrorBoundary>
          <div className="demo-box">
            <h3 className="demo-title">Buggy Counter</h3>
            <BuggyCounter />
          </div>
        </ClassErrorBoundary>
      </div>
    </section>
  );
}

export default Task02_BasicErrorBoundary;
