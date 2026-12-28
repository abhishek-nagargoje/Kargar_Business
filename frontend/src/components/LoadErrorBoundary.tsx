import { Component, type ReactNode } from 'react';

/**
 * Shown when code for a page or section cannot be downloaded: a dropped connection, or a tab left
 * open across a deployment that replaced the files. Without it React would blank the whole app.
 */
export class LoadErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="mx-auto max-w-xl px-6 py-24 text-center text-lg text-[#06183a]">
        <p>This part of the site could not load. Check your connection and try again.</p>
        <button type="button" className="kb-btn kb-btn--primary mt-6" onClick={() => { window.location.reload(); }}>Reload page</button>
      </div>
    );
  }
}
