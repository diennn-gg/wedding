"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { serviceClient } from "@/lib/supabase/service";
import { clientIp, rateLimited } from "@/lib/rateLimit";
import { headers } from "next/headers";
import { RESOURCES, SETTINGS_FIELDS, type Field } from "@/lib/resources";
import { slugError, slugify } from "@/lib/slug";
import { isTemplate } from "@/lib/templates";

type Result = { error?: string };

async function mySite() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  const { data: site } = await sb.from("sites").select("id, slug").eq("owner_id", user.id).maybeSingle();
  if (!site) throw new Error("No site");
  return { sb, user, site };
}

function guestSlug(s: string) {
  return `${slugify(s) || "khach"}-${Math.random().toString(36).slice(2, 6)}`;
}

function buildRow(fields: Field[], values: Record<string, unknown>): { row: Record<string, unknown> } | { error: string } {
  const row: Record<string, unknown> = {};
  for (const f of fields) {
    if (!(f.name in values)) continue;
    const v = values[f.name];
    const empty = v === "" || v == null;
    if (f.required && empty) return { error: `Thiếu "${f.label}"` };
    if (f.type === "number") {
      if (!empty) row[f.name] = Number(v);
    } else if (f.type === "template") {
      if (!isTemplate(String(v))) return { error: "Mẫu thiệp không hợp lệ" };
      row[f.name] = String(v);
    } else if (f.type === "image" || f.type === "audio" || f.type === "datetime") {
      row[f.name] = empty ? null : v;
    } else {
      row[f.name] = empty ? "" : String(v);
    }
  }
  return { row };
}

export async function saveRow(table: string, id: string | null, values: Record<string, unknown>): Promise<Result> {
  const res = RESOURCES[table];
  if (!res) return { error: "Bảng không hợp lệ" };
  const { sb, site } = await mySite();
  const built = buildRow(res.fields, values);
  if ("error" in built) return built;
  const row = built.row;

  if (table === "guests" && !row.slug) row.slug = guestSlug(String(row.display_name ?? ""));

  if (id) {
    const { error } = await sb.from(table).update(row).eq("id", id).eq("site_id", site.id);
    if (error) return { error: error.message };
  } else {
    if (res.sortable) {
      const { data } = await sb.from(table).select("sort_order").eq("site_id", site.id).order("sort_order", { ascending: false }).limit(1);
      row.sort_order = (data?.[0]?.sort_order ?? -1) + 1;
    }
    const { error } = await sb.from(table).insert({ ...row, site_id: site.id });
    if (error) return { error: error.message };
  }
  revalidatePath("/", "layout");
  return {};
}

export async function deleteRow(table: string, id: string): Promise<Result> {
  if (!RESOURCES[table]) return { error: "Bảng không hợp lệ" };
  const { sb, site } = await mySite();
  const { error } = await sb.from(table).delete().eq("id", id).eq("site_id", site.id);
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  return {};
}

export async function reorderRows(table: string, ids: string[]): Promise<Result> {
  const res = RESOURCES[table];
  if (!res?.sortable) return { error: "Bảng không hợp lệ" };
  const { sb, site } = await mySite();
  const results = await Promise.all(ids.map((id, i) => sb.from(table).update({ sort_order: i }).eq("id", id).eq("site_id", site.id)));
  const failed = results.find((r) => r.error);
  if (failed?.error) return { error: failed.error.message };
  revalidatePath("/", "layout");
  return {};
}

export async function saveSettings(values: Record<string, unknown>): Promise<Result> {
  const { sb, site } = await mySite();
  const built = buildRow(SETTINGS_FIELDS, values);
  if ("error" in built) return built;
  const slug = String(built.row.slug ?? "").trim().toLowerCase();
  const bad = slugError(slug);
  if (bad) return { error: bad };
  built.row.slug = slug;
  const { error } = await sb.from("sites").update(built.row).eq("id", site.id);
  if (error) return { error: error.code === "23505" ? "Đường dẫn này đã có người dùng, hãy chọn tên khác." : error.message };
  revalidatePath("/", "layout");
  return {};
}

export async function setWishApproved(id: string, approved: boolean): Promise<Result> {
  const { sb, site } = await mySite();
  const { error } = await sb.from("wishes").update({ approved }).eq("id", id).eq("site_id", site.id);
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  return {};
}

export async function deleteWish(id: string): Promise<Result> {
  const { sb, site } = await mySite();
  const { error } = await sb.from("wishes").delete().eq("id", id).eq("site_id", site.id);
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  return {};
}

export async function deleteRsvp(id: string): Promise<Result> {
  const { sb, site } = await mySite();
  const { error } = await sb.from("rsvps").delete().eq("id", id).eq("site_id", site.id);
  if (error) return { error: error.message };
  revalidatePath("/admin", "layout");
  return {};
}

export async function login(_prev: Result, formData: FormData): Promise<Result> {
  const sb = await createClient();
  const { error } = await sb.auth.signInWithPassword({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });
  if (error) return { error: "Sai email hoặc mật khẩu" };
  redirect("/admin");
}

export async function logout() {
  const sb = await createClient();
  await sb.auth.signOut();
  redirect("/admin/login");
}

async function insertSite(ownerId: string, slug: string, groom: string, bride: string): Promise<Result> {
  const bad = slugError(slug);
  if (bad) return { error: bad };
  const { error } = await serviceClient().from("sites").insert({ owner_id: ownerId, slug, groom_name: groom, bride_name: bride });
  if (error) return { error: error.code === "23505" ? "Đường dẫn này đã có người dùng, hãy chọn tên khác." : error.message };
  return {};
}

const field = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

/** Self-service sign-up: creates the account and the couple's site. */
export async function signup(_prev: Result, formData: FormData): Promise<Result> {
  const email = field(formData, "email"), password = String(formData.get("password") ?? "");
  const groom = field(formData, "groom"), bride = field(formData, "bride");
  const slug = field(formData, "slug").toLowerCase() || slugify(`${groom}-${bride}`);
  if (!email || password.length < 8) return { error: "Email hợp lệ và mật khẩu tối thiểu 8 ký tự." };
  if (!groom || !bride) return { error: "Vui lòng nhập tên cô dâu và chú rể." };
  if (rateLimited(`signup:${clientIp(new Request("http://x", { headers: await headers() }))}`, 5, 60 * 60_000)) return { error: "Bạn thao tác quá nhiều lần, vui lòng thử lại sau." };
  const bad = slugError(slug);
  if (bad) return { error: bad };

  const svc = serviceClient();
  const { data: taken } = await svc.from("sites").select("id").eq("slug", slug).maybeSingle();
  if (taken) return { error: "Đường dẫn này đã có người dùng, hãy chọn tên khác." };

  const { data: created, error } = await svc.auth.admin.createUser({ email, password, email_confirm: true });
  if (error || !created.user) return { error: error?.message.includes("already") ? "Email này đã được đăng ký." : "Không tạo được tài khoản." };
  const made = await insertSite(created.user.id, slug, groom, bride);
  if (made.error) { await svc.auth.admin.deleteUser(created.user.id); return made; }

  const sb = await createClient();
  const { error: signErr } = await sb.auth.signInWithPassword({ email, password });
  if (signErr) return { error: "Đã tạo tài khoản, hãy đăng nhập." };
  redirect("/admin/settings");
}

/** For a signed-in user who has no site yet. */
export async function createMySite(_prev: Result, formData: FormData): Promise<Result> {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/admin/login");
  const groom = field(formData, "groom"), bride = field(formData, "bride");
  const slug = field(formData, "slug").toLowerCase() || slugify(`${groom}-${bride}`);
  if (!groom || !bride) return { error: "Vui lòng nhập tên cô dâu và chú rể." };
  const made = await insertSite(user.id, slug, groom, bride);
  if (made.error) return made;
  redirect("/admin/settings");
}
