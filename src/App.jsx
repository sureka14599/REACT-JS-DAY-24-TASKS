import React from "react";
import Task01_IntroErrorBoundaries from "./tasks/Task01_IntroErrorBoundaries.jsx";
import Task02_BasicErrorBoundary from "./tasks/Task02_BasicErrorBoundary.jsx";
import Task03_ErrorSimulation from "./tasks/Task03_ErrorSimulation.jsx";
import Task04_ErrorFallbackUI from "./tasks/Task04_ErrorFallbackUI.jsx";
import Task05_CustomErrorMessage from "./tasks/Task05_CustomErrorMessage.jsx";
import Task06_TryCatchInHandlers from "./tasks/Task06_TryCatchInHandlers.jsx";
import Task07_GlobalErrorState from "./tasks/Task07_GlobalErrorState.jsx";
import Task08_ErrorBoundaryWithChildren from "./tasks/Task08_ErrorBoundaryWithChildren.jsx";
import Task09_ResetErrorState from "./tasks/Task09_ResetErrorState.jsx";
import Task10_LogErrors from "./tasks/Task10_LogErrors.jsx";
import Task11_AsyncErrorHandling from "./tasks/Task11_AsyncErrorHandling.jsx";
import Task12_ReusableErrorBoundary from "./tasks/Task12_ReusableErrorBoundary.jsx";
import Task13_MultipleErrorBoundaries from "./tasks/Task13_MultipleErrorBoundaries.jsx";

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">React Error Boundaries – Task Series</h1>
      <p className="app-subtitle">
        Explore different error handling patterns in React using boundaries, hooks, and async logic.
      </p>

      <div className="tasks-grid">
        <Task01_IntroErrorBoundaries />
        <Task02_BasicErrorBoundary />
        <Task03_ErrorSimulation />
        <Task04_ErrorFallbackUI />
        <Task05_CustomErrorMessage />
        <Task06_TryCatchInHandlers />
        <Task07_GlobalErrorState />
        <Task08_ErrorBoundaryWithChildren />
        <Task09_ResetErrorState />
        <Task10_LogErrors />
        <Task11_AsyncErrorHandling />
        <Task12_ReusableErrorBoundary />
        <Task13_MultipleErrorBoundaries />
      </div>
    </div>
  );
}

export default App;
