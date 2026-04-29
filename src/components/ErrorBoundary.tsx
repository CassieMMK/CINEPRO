import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6">
          <div className="glass-panel p-8 rounded-3xl border-red-500/20 max-w-md w-full text-center space-y-6">
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="text-red-500 w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white">System Error</h2>
              <p className="text-gray-400 text-sm">
                A critical error occurred in the application logic. 
                {this.state.error?.message && <span className="block mt-2 font-mono text-red-400/80 bg-red-400/5 p-2 rounded text-xs">{this.state.error.message}</span>}
              </p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all"
            >
              <RefreshCcw className="w-4 h-4" />
              Reload System
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
