import React from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error occurred.',
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="border border-[#272937] bg-[#13141C] p-8 studio-surface-bevel">
            <div className="flex items-center gap-2.5 text-amber-400">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              <p className="font-mono text-xs uppercase tracking-[0.08em]">
                Hub Render Guard
              </p>
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold text-[#F5F5F7]">
              Something went wrong while rendering this view
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              {this.state.message}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2.5 font-semibold text-white hover:bg-[#7C3AED]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry View</span>
              </button>
              <a
                href="/"
                className="border border-[#272937] bg-[#0B0B10] px-4 py-2.5 font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
              >
                Return to Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
