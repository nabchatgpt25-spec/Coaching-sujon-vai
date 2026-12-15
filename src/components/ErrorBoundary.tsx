import React from 'react';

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
      message: error?.message || 'Unexpected application error.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('Aspire Scholar ErrorBoundary caught error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B1324] text-slate-100 p-4">
          <div className="max-w-md w-full rounded-2xl border border-white/10 bg-[#131F35] p-6 space-y-4 text-center">
            <h1 className="text-lg font-bold text-white font-display">
              একটি ত্রুটি ঘটেছে / Something went wrong
            </h1>
            <p className="text-xs text-slate-300 break-words leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="inline-flex items-center justify-center rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white px-5 py-2.5 text-xs font-semibold cursor-pointer"
            >
              হোমে ফিরে যান / Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
