import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
    // Add class to body to hide navbar
    if (typeof document !== 'undefined') {
      document.body.classList.add('hide-nav');
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center">
          <h1 className="text-2xl text-red-600">Something went wrong</h1>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              if (typeof document !== 'undefined') {
                document.body.classList.remove('hide-nav');
              }
            }}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}