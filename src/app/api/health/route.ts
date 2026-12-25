// Answers keep-alive pings and uptime monitors. It deliberately does not touch the database.
export const dynamic = "force-dynamic";

export function GET() {
  return new Response("ok", { headers: { "Cache-Control": "no-store" } });
}
