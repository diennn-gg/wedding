import "server-only";
import { createClient } from "@supabase/supabase-js";

// Bypasses RLS. Server-only: used by public form endpoints and guest lookup.
export function serviceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase service env not configured");
  return createClient(url, key, { auth: { persistSession: false } });
}
