import React from "react";

class ClassErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    } else {
      console.error("Error caught by ClassErrorBoundary:", error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    const { hasError, error } = this.state;
    const { fallback, children } = this.props;

    if (hasError) {
      if (fallback) {
        return fallback({
          error,
          resetErrorBoundary: this.handleReset,
        });
      }

      return (
        <div className="error-card">
          <h3 className="error-title">Something went wrong.</h3>
          <p className="error-message">{error?.message}</p>
          <button className="btn btn-secondary" onClick={this.handleReset}>
            Try again
          </button>
        </div>
      );
    }

    return children;
  }
}

export default ClassErrorBoundary;
