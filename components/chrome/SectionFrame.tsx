"use client";

import { forwardRef } from "react";

interface SectionFrameProps {
  id: string;
  visible: boolean;
  opacity: number;
  children: React.ReactNode;
}

const SectionFrame = forwardRef<HTMLDivElement, SectionFrameProps>(
  ({ id, visible, opacity, children }, ref) => {
    return (
      <section
        id={id}
        ref={ref}
        data-layer-id={id}
        data-section="true"
        className="relative"
        hidden={!visible}
        style={{ opacity: opacity / 100, transition: "opacity 200ms ease" }}
      >
        {children}
      </section>
    );
  }
);

SectionFrame.displayName = "SectionFrame";
export default SectionFrame;
