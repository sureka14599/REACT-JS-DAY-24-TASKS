import React from "react";
import ClassErrorBoundary from "../components/ClassErrorBoundary.jsx";

function LeftPanel() {
  const [crash, setCrash] = React.useState(false);
  if (crash) {
    throw new Error("Left panel failed.");
  }
  return (
    <>
      <p className="demo-text">Left panel renders independently.</p>
      <button
        className="btn btn-danger"
        onClick={() => setCrash(true)}
      >
        Crash left panel
      </button>
    </>
  );
}

function RightPanel() {
  const [crash, setCrash] = React.useState(false);
  if (crash) {
    throw new Error("Right panel failed.");
  }
  return (
    <>
      <p className="demo-text">Right panel renders independently.</p>
      <button
        className="btn btn-danger"
        onClick={() => setCrash(true)}
      >
        Crash right panel
      </button>
    </>
  );
}

function Task13_MultipleErrorBoundaries() {
  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 13</span>
        <h2 className="task-title">Multiple Error Boundaries</h2>
      </header>
      <p className="task-description">
        Wrap different parts of the UI with separate error boundaries so one failure does not affect the others.
      </p>

      <div className="task-body">
        <div
          className="demo-box"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}
        >
          <div>
            <h3 className="demo-title">Left Panel</h3>
            <ClassErrorBoundary>
              <LeftPanel />
            </ClassErrorBoundary>
          </div>

          <div>
            <h3 className="demo-title">Right Panel</h3>
            <ClassErrorBoundary>
              <RightPanel />
            </ClassErrorBoundary>
          </div>
        </div>
        <p className="helper">
          Crashing one panel does not break the other because each has its own boundary.
        </p>
      </div>
    </section>
  );
}

export default Task13_MultipleErrorBoundaries;
