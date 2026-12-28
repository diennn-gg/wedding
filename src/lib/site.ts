import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/** The signed-in user's site. Redirects to login / onboarding when missing. */
export async function requireSite() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: site } = await sb.from("sites").select("*").eq("owner_id", user.id).maybeSingle();
  if (!site) redirect("/admin/new");
  return { sb, user, site };
}
