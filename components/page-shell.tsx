import { ViewTransition } from "react";
import { Footer } from "@/components/footer";
import { MotionScope } from "@/components/motion-scope";

/**
 * Every page's outer wrapper. On navigation the old page sinks back and the
 * new one sweeps up over it (CSS in globals.css, .page-in / .page-out). Lives
 * in each page, not the layout, so the layout's header and cart stay put.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="relative bg-cream">
        <main id="continut" className="relative min-h-dvh overflow-x-clip">
          <MotionScope>{children}</MotionScope>
        </main>
        <Footer />
      </div>
    </ViewTransition>
  );
}
