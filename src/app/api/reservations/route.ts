// The former handler is kept outside the route tree in src/paused/reservations.
export function POST() {
  return Response.json(
    { error: "Online reservations are temporarily unavailable." },
    { status: 403, headers: { "Cache-Control": "no-store" } }
  );
}
