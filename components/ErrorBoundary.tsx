
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
        errorInfo: null
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ error, errorInfo });
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-red-50 text-red-900 text-center">
                    <span className="material-symbols-outlined text-6xl mb-4 text-red-500">error</span>
                    <h1 className="text-2xl font-bold mb-2">Algo salió mal</h1>
                    <p className="mb-4 text-sm opacity-80">Ocurrió un error inesperado en la aplicación.</p>

                    <div className="bg-white p-4 rounded-lg shadow-sm border border-red-200 text-left w-full max-w-md overflow-auto text-xs font-mono mb-6">
                        <p className="font-bold text-red-600 mb-2">{this.state.error?.toString()}</p>
                        <pre>{this.state.errorInfo?.componentStack}</pre>
                    </div>

                    <button
                        onClick={() => {
                            localStorage.clear();
                            window.location.href = '/';
                        }}
                        className="px-6 py-3 bg-red-600 text-white rounded-full font-bold shadow-lg active:scale-95 transition-transform"
                    >
                        Borrar Datos y Reiniciar
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
