import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Invitation from "@/components/invitation/Invitation";
import { buildMetadata, getInvitationData } from "@/lib/data";
import { serviceClient } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";

async function findGuest(siteId: string, guest: string) {
  const { data } = await serviceClient().from("guests").select("display_name").eq("site_id", siteId).eq("slug", guest).maybeSingle();
  return data?.display_name as string | undefined;
}

export async function generateMetadata({ params }: PageProps<"/[slug]/[guest]">): Promise<Metadata> {
  const { slug, guest } = await params;
  const data = await getInvitationData(slug);
  if (!data) return {};
  return buildMetadata(data.settings, await findGuest(data.settings.id, guest));
}

export default async function GuestInvitation({ params }: PageProps<"/[slug]/[guest]">) {
  const { slug, guest } = await params;
  const data = await getInvitationData(slug);
  if (!data) notFound();
  const name = await findGuest(data.settings.id, guest);
  if (!name) notFound();
  return <Invitation data={data} guestName={name} guestSlug={guest} />;
}
