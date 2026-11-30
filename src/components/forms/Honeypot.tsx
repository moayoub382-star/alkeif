import { useId } from "react";
import { HONEYPOT_FIELD } from "@/lib/antiSpam";

/**
 * Spam trap. Clipped to nothing rather than display:none (which some bots
 * skip) — and not pushed off-screen with a negative `left`, which on the RTL
 * /ar pages would create horizontal scroll. Hidden from assistive tech, out of
 * the tab order, and autocomplete off, so no real guest can see, reach, or
 * autofill it. A non-empty value tells the API the sender is a bot; the API
 * then answers with a fake success and sends nothing.
 *
 * Only rendered inside the (client) form components.
 */
export function Honeypot() {
  const id = useId();
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        width: 1,
        height: 1,
        overflow: "hidden",
        clipPath: "inset(50%)",
        whiteSpace: "nowrap",
        opacity: 0,
        pointerEvents: "none",
      }}
    >
      <label htmlFor={id}>Leave this field empty</label>
      <input id={id} type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}
