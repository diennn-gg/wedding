import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Invitation from "@/components/invitation/Invitation";
import { buildMetadata, getInvitationData } from "@/lib/data";

export const dynamic = "force-dynamic";

const guestFrom = async (sp: PageProps<"/[slug]">["searchParams"]) => {
  const to = (await sp).to;
  const raw = Array.isArray(to) ? to[0] : to;
  return raw?.trim().slice(0, 60) || undefined;
};

export async function generateMetadata({ params, searchParams }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getInvitationData(slug);
  return data ? buildMetadata(data.settings, await guestFrom(searchParams)) : {};
}

export default async function Page({ params, searchParams }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const [data, guestName] = await Promise.all([getInvitationData(slug), guestFrom(searchParams)]);
  if (!data) notFound();
  return <Invitation data={data} guestName={guestName} />;
}
