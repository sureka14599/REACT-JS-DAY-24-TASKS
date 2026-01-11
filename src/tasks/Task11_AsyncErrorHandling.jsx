import React from "react";

function Task11_AsyncErrorHandling() {
  const [data, setData] = React.useState(null);
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("https://invalid-api-url.example.com/data");
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const json = await response.json();
        if (isMounted) {
          setData(json);
        }
      } catch (err) {
        console.error("Async error caught in useEffect:", err);
        if (isMounted) {
          setError(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 11</span>
        <h2 className="task-title">Async Error Handling in useEffect</h2>
      </header>
      <p className="task-description">
        Handle errors from asynchronous operations inside a side effect using try-catch.
      </p>

      <div className="task-body">
        <div className="demo-box">
          <h3 className="demo-title">Fake API Request</h3>
          {loading && <p className="demo-text">Loading data...</p>}
          {error && (
            <div className="error-card" style={{ marginBottom: "0.4rem" }}>
              <p className="error-message">
                Async error: {error.message}
              </p>
            </div>
          )}
          {!loading && !error && data && (
            <pre className="error-details">
              {JSON.stringify(data, null, 2)}
            </pre>
          )}
          <p className="helper">
            Error boundaries cannot catch async errors, so manage them with state and try-catch in effects.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Task11_AsyncErrorHandling;
