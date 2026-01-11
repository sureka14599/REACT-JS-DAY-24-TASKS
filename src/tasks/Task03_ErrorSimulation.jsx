import React from "react";
import ClassErrorBoundary from "../components/ClassErrorBoundary.jsx";

function CrashOnClick() {
  const [shouldCrash, setShouldCrash] = React.useState(false);

  if (shouldCrash) {
    throw new Error("User triggered a crash!");
  }

  return (
    <>
      <p className="demo-text">
        Click the button to toggle a state that causes this component to throw.
      </p>
      <button
        className="btn btn-danger"
        onClick={() => setShouldCrash(true)}
      >
        Crash this component
      </button>
    </>
  );
}

function Task03_ErrorSimulation() {
  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 03</span>
        <h2 className="task-title">Error Simulation</h2>
      </header>
      <p className="task-description">
        Simulate an error by throwing inside a component when the user clicks a button.
      </p>

      <div className="task-body">
        <ClassErrorBoundary>
          <div className="demo-box">
            <h3 className="demo-title">Crash-on-Click Component</h3>
            <CrashOnClick />
          </div>
        </ClassErrorBoundary>
      </div>
    </section>
  );
}

export default Task03_ErrorSimulation;
