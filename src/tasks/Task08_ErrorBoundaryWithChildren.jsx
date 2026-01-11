import React from "react";
import ClassErrorBoundary from "../components/ClassErrorBoundary.jsx";

function ChildA() {
  return <p className="demo-text">Child A renders fine.</p>;
}

function ChildB() {
  throw new Error("Child B exploded.");
}

function ChildC() {
  return <p className="demo-text">Child C will not render if B throws.</p>;
}

function Task08_ErrorBoundaryWithChildren() {
  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 08</span>
        <h2 className="task-title">Error Boundary with Children</h2>
      </header>
      <p className="task-description">
        Wrap multiple children under a single error boundary to isolate that part of the UI.
      </p>

      <div className="task-body">
        <ClassErrorBoundary>
          <div className="demo-box">
            <h3 className="demo-title">Children Wrapped Together</h3>
            <ChildA />
            <ChildB />
            <ChildC />
          </div>
        </ClassErrorBoundary>
      </div>
    </section>
  );
}

export default Task08_ErrorBoundaryWithChildren;
