import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Terjadi kesalahan pada tampilan.' };
  }

  componentDidCatch(error: Error) {
    console.error('ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] items-center justify-center px-6 py-16">
          <div className="max-w-md rounded-xl border border-neutral-200 bg-white p-8 text-center">
            <h2 className="text-xl font-bold text-neutral-900">Terjadi Kendala Teknis</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Maaf, komponen ini gagal dimuat. Silakan muat ulang halaman atau kembali ke beranda.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="sk-btn-primary"
              >
                Muat Ulang
              </button>
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  window.location.href = '/';
                }}
                className="sk-btn-secondary"
              >
                Ke Beranda
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
