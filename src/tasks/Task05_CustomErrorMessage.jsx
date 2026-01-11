import React from "react";
import ClassErrorBoundary from "../components/ClassErrorBoundary.jsx";

function CustomMessageFallback({ error, resetErrorBoundary, customMessage }) {
  return (
    <div className="error-card">
      <h3 className="error-title">Custom Error Message</h3>
      <p className="error-message">{customMessage}</p>
      {error && (
        <pre className="error-details">
          Internal: {error.name} – {error.message}
        </pre>
      )}
      <button className="btn btn-secondary" onClick={resetErrorBoundary}>
        Try again
      </button>
    </div>
  );
}

function ProductListThatCrashes({ products }) {
  if (!Array.isArray(products)) {
    throw new Error("Expected products array.");
  }
  return (
    <ul className="demo-text" style={{ paddingLeft: "1rem", margin: 0 }}>
      {products.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
}

function Task05_CustomErrorMessage() {
  const invalidProducts = null;

  return (
    <section className="task-card">
      <header className="task-header">
        <span className="task-badge">Task 05</span>
        <h2 className="task-title">Custom Error Message</h2>
      </header>
      <p className="task-description">
        Pass domain-specific messages to the fallback component while still showing debug info.
      </p>

      <div className="task-body">
        <ClassErrorBoundary
          fallback={({ error, resetErrorBoundary }) => (
            <CustomMessageFallback
              error={error}
              resetErrorBoundary={resetErrorBoundary}
              customMessage="Unable to load the product list. Please contact support if this continues."
            />
          )}
        >
          <div className="demo-box">
            <h3 className="demo-title">Product List (Invalid Data)</h3>
            <ProductListThatCrashes products={invalidProducts} />
          </div>
        </ClassErrorBoundary>
      </div>
    </section>
  );
}

export default Task05_CustomErrorMessage;
