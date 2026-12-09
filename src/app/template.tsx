import { ViewTransition } from "react";

// A template re-mounts on every navigation, so each page fades/slides in
// through the browser's View Transitions API (no JS animation library).
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
