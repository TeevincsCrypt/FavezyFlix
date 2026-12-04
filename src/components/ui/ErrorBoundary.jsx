import { Component } from 'react';

/** Keeps one failing section from taking down the whole experience. */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('[FAVEZYFLIX] Section failed to render:', error, info);
  }

  render() {
    if (this.state.error) {
      if (this.props.silent) return null;
      return (
        <div role="alert" className="mx-auto my-10 max-w-lg rounded-xl border border-white/10 bg-ink-2 p-6 text-center text-sm text-mute">
          <p className="font-display text-2xl tracking-wide text-white">Scene unavailable</p>
          <p className="mt-2">This part of the show hit a technical glitch. The rest of the experience is still playing.</p>
          <button
            type="button"
            onClick={() => this.setState({ error: null })}
            className="mt-4 rounded-md border border-gold/40 px-4 py-2 text-gold-light hover:bg-gold/10"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
