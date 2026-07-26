import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // You could log error to an external service here
    console.error('ErrorBoundary caught an error', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-banner" style={{ margin: '20px' }}>
          <span>⚠</span>
          <div>
            <strong>Something went wrong.</strong> Please try again or refresh the page.
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
