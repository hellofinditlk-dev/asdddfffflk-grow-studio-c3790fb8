import { Component, type ReactNode } from "react";
import { getInitialHtml, isAutomatedRenderer } from "@/lib/initialHtml";

/** Shows the server-delivered HTML instead of a blank page. */
export const InitialHtml = () => (
  <div dangerouslySetInnerHTML={{ __html: getInitialHtml() }} />
);

/** Suspense fallback: spinner for visitors, server HTML for automated renderers. */
export const RouteFallback = ({ loader }: { loader: ReactNode }) =>
  isAutomatedRenderer() && getInitialHtml() ? <InitialHtml /> : <>{loader}</>;

/** If rendering crashes, show the server HTML rather than an empty page. */
export class InitialHtmlErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed && getInitialHtml()) return <InitialHtml />;
    return this.props.children;
  }
}
