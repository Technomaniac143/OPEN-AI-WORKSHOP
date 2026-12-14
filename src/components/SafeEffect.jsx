import { Component } from 'react';

// WebGL effects are decoration. If a device cannot run one (no WebGL,
// lost context, old GPU), render nothing instead of breaking the page.
export default class SafeEffect extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
