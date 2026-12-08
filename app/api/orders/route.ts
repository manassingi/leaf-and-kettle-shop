import { createClient } from "@supabase/supabase-js";
import { readSession } from "@/lib/session";

export async function GET(req: Request) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return Response.json({ orders: [] });
  const user = readSession(req.headers.get("authorization")?.slice(7) ?? "");
  if (!user) return Response.json({ error: "Sign in first." }, { status: 401 });
  const db = createClient(url, key);
  const { data } = await db.from("orders").select("*").eq("user", user.user);
  return Response.json({ orders: data ?? [] });
}
