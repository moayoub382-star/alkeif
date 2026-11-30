"use client";

import { type CSSProperties, type ElementType, type ReactNode, type Ref } from "react";
import { useReveal } from "@/lib/useReveal";

type RevealVariant = "fade-up" | "fade" | "mask" | "scale" | "blur" | "image";

interface RevealOwnProps {
  children: ReactNode;
  as?: ElementType;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  [key: `aria-${string}`]: unknown;
  id?: string;
  style?: CSSProperties;
  role?: string;
}

/**
 * Entrance-reveal wrapper. Renders its own element (default <div>) so the
 * [data-reveal] CSS transition in globals.css has something to attach to
 * without an extra wrapping div in simple cases — pass `as` to match the
 * semantic tag a section needs (e.g. as="span" inside a heading). A small
 * set of pass-through props (aria-*, id, style, role) forward to the
 * rendered tag for cases like list-item aria-labels.
 *
 * Variants:
 *   fade-up / fade / scale / blur — the element itself transitions in;
 *   mask  — a text wipe in the reading direction (right-to-left in Arabic);
 *   image — a curtain lifts off a picture while it settles from over-scale.
 */
export function Reveal({
  children,
  as: Tag = "div",
  variant = "fade-up",
  delay = 0,
  className = "",
  ...rest
}: RevealOwnProps) {
  const { ref, inView } = useReveal<HTMLElement>({ delay });

  // "mask" and "image" clip-path their own content to reveal it — applying
  // that clip-path to the exact element IntersectionObserver is watching
  // zeroes its intersection ratio (a clipped element measures as 0% visible),
  // so it could never be detected as "in view" and would stay hidden forever.
  // Keep the observed element unclipped and put the clip-path on an inner
  // child instead, driven by the parent's data-reveal-in via a CSS child
  // selector.
  if (variant === "mask") {
    return (
      <Tag ref={ref as Ref<never>} data-reveal-in={inView ? "true" : "false"} className={className} {...rest}>
        <span data-mask-inner="true" className="block">
          {children}
        </span>
      </Tag>
    );
  }

  if (variant === "image") {
    return (
      <Tag ref={ref as Ref<never>} data-reveal-in={inView ? "true" : "false"} className={className} {...rest}>
        <div data-image-inner="true" className="relative h-full w-full">
          <div className="relative h-full w-full">{children}</div>
        </div>
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref as Ref<never>}
      data-reveal={variant}
      data-reveal-in={inView ? "true" : "false"}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}
