import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Trash2, Home, ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  showDetails: boolean;
}

export class RootErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
    };
  }

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('CRITICAL: FoodCraft Root Error Boundary caught uncaught error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      // Clear all FoodCraft stored cache/state in case of corrupted local storage
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('foodcraft_')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));
    } catch (e) {
      console.error('Error clearing localStorage:', e);
    }
    window.location.reload();
  };

  private toggleDetails = () => {
    this.setState(prev => ({ showDetails: !prev.showDetails }));
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-stone-950 text-white flex flex-col items-center justify-center p-4 sm:p-6 select-none font-sans">
          <div className="max-w-xl w-full bg-stone-900/90 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl text-center space-y-6">
            
            {/* Header Icon */}
            <div className="w-16 h-16 mx-auto rounded-3xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/10">
              <AlertTriangle className="w-8 h-8 animate-pulse" />
            </div>

            {/* Title & Copy */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
                FoodCraft Express
              </h1>
              <p className="text-sm font-semibold text-amber-400">
                Application Recovery Shield Activated
              </p>
              <p className="text-xs text-stone-400 max-w-md mx-auto leading-relaxed">
                An unexpected display error occurred. We have contained it so your account and device remain secure. Click below to refresh or restore defaults.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-stone-950 font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reload Application</span>
              </button>

              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-stone-800 hover:bg-stone-700 active:scale-95 text-stone-300 hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border border-stone-700"
              >
                <Trash2 className="w-4 h-4 text-rose-400" />
                <span>Reset Cache & Restore</span>
              </button>
            </div>

            {/* Error Diagnostics Toggle */}
            <div className="pt-4 border-t border-stone-800/80 text-left">
              <button
                type="button"
                onClick={this.toggleDetails}
                className="w-full flex items-center justify-between text-[11px] font-bold text-stone-400 hover:text-stone-300 cursor-pointer"
              >
                <span>Diagnostics Details</span>
                {this.state.showDetails ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              {this.state.showDetails && (
                <div className="mt-3 p-3 rounded-xl bg-stone-950 border border-stone-800 font-mono text-[10px] text-rose-300 overflow-x-auto max-h-48 whitespace-pre-wrap select-text">
                  <p className="font-bold text-rose-400 mb-1">
                    {this.state.error?.name}: {this.state.error?.message}
                  </p>
                  <p className="text-stone-500">{this.state.error?.stack}</p>
                </div>
              )}
            </div>

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
