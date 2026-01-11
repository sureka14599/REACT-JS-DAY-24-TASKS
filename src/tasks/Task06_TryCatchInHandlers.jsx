import React from "react";

function Task06_TryCatchInHandlers() {
  const [message, setMessage] = React.useState("Click the button to run code.");

  const handleClick = () => {
    try {
      setMessage("Running risky logic...");
      const result = JSON.parse('{"ok": true}');
      if (!result.ok) {
        throw new Error("Parsed data is invalid.");
      }
      setMessage("Synchronous logic executed successfully.");
    } catch (error) {
      console.error("Caught in event handler:", error);
      setMessage(`Handled error in handler: ${error.message}`);
    }
  };

  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 06</span>
        <h2 className="task-title">Try-Catch in Event Handlers</h2>
      </header>
      <p className="task-description">
        Use try-catch inside event handlers to catch synchronous errors that are not covered by error boundaries.
      </p>

      <div className="task-body">
        <div className="demo-box">
          <h3 className="demo-title">Synchronous Error Handling</h3>
          <p className="demo-text">{message}</p>
          <div className="button-row">
            <button className="btn btn-primary" onClick={handleClick}>
              Run synchronous logic
            </button>
          </div>
          <p className="helper">
            Error boundaries do not catch errors inside event handlers, so use regular try-catch here.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Task06_TryCatchInHandlers;
