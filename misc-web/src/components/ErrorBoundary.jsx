import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (typeof this.props.onError === 'function') {
      this.props.onError(error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false });
    if (typeof this.props.onReset === 'function') {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-3xl border border-rose-700/60 bg-rose-950/70 p-5 text-rose-100 shadow-[0_24px_80px_rgba(2,6,23,0.45)]">
          <p className="text-lg font-semibold">Tracker unavailable</p>
          <p className="mt-2 text-sm leading-6 text-rose-200/80">
            Something in this section failed to render. Other sections remain intact, and you can try again.
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-4 rounded-full border border-rose-300/30 bg-rose-400/10 px-4 py-2 text-sm font-medium text-rose-100 transition hover:bg-rose-400/20"
          >
            Retry tracker
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;