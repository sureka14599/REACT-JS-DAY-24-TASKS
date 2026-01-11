import React from "react";

function Task01_IntroErrorBoundaries() {
  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 01</span>
        <h2 className="task-title">Introduction to Error Boundaries</h2>
      </header>
      <p className="task-description">
        Conceptual overview of what error boundaries are and why they are used in React apps.
      </p>

      <div className="task-body">
        <div className="demo-box">
          <h3 className="demo-title">What is an Error Boundary?</h3>
          <p className="demo-text">
            An error boundary is a special React component that catches JavaScript errors
            in its child tree during render, lifecycle methods, and constructors, and
            renders a fallback UI instead of breaking the whole app.
          </p>
        </div>

        <div className="demo-box">
          <h3 className="demo-title">Why use Error Boundaries?</h3>
          <ul className="demo-text" style={{ paddingLeft: "1rem", margin: 0 }}>
            <li>Prevent the entire UI from unmounting when a child throws.</li>
            <li>Show user-friendly fallback content instead of a blank screen.</li>
            <li>Optionally log error details to a monitoring service.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Task01_IntroErrorBoundaries;

