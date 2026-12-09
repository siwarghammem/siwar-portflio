import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0C0B10] px-6 text-center text-[#F7F5F9]">
          <h1 className="text-2xl font-bold">Unable to display the page</h1>
          <p className="mt-2 max-w-md text-sm text-[#B6AFC5]">
            A rendering error occurred. Try reloading the page or clearing saved browser data.
          </p>
          <button
            type="button"
            onClick={() => {
              window.localStorage.removeItem('siwar_portfolio_data_v1');
              window.location.reload();
            }}
            className="mt-5 rounded-xl bg-[#F28AB9] px-4 py-2 text-sm font-semibold text-[#0C0B10]"
          >
            Reset &amp; Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
