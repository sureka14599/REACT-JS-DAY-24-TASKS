import React from "react";
import ClassErrorBoundary from "../components/ClassErrorBoundary.jsx";

function FlakyComponent() {
  const [toggle, setToggle] = React.useState(false);

  if (toggle) {
    throw new Error("Flaky component crashed due to toggle.");
  }

  return (
    <>
      <p className="demo-text">
        Toggling state to true will cause this component to throw.
      </p>
      <div className="button-row">
        <button
          className="btn btn-danger"
          onClick={() => setToggle(true)}
        >
          Toggle crash
        </button>
      </div>
    </>
  );
}

function Task09_ResetErrorState() {
  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 09</span>
        <h2 className="task-title">Reset Error State</h2>
      </header>
      <p className="task-description">
        Provide a button in the fallback UI that resets the error boundary and re-renders the child.
      </p>

      <div className="task-body">
        <ClassErrorBoundary
          fallback={({ error, resetErrorBoundary }) => (
            <div className="error-card">
              <h3 className="error-title">Flaky Section Crashed</h3>
              <p className="error-message">{error.message}</p>
              <button
                className="btn btn-secondary"
                onClick={resetErrorBoundary}
              >
                Reset and try again
              </button>
            </div>
          )}
        >
          <div className="demo-box">
            <h3 className="demo-title">Flaky Component</h3>
            <FlakyComponent />
          </div>
        </ClassErrorBoundary>
      </div>
    </section>
  );
}

export default Task09_ResetErrorState;
