export interface SiteSettings {
  id: string;
  slug: string;
  groom_name: string;
  bride_name: string;
  wedding_date: string | null;
  hero_image_url: string | null;
  cover_image_url: string | null;
  music_url: string | null;
  invitation_text: string;
  template: string;
  og_image_url: string | null;
}
export interface EventRow {
  id: string; title: string; type: string; starts_at: string;
  venue_name: string; address: string; map_url: string | null; note: string | null; sort_order: number;
}
export interface StoryItem {
  id: string; date_label: string; title: string; content: string; image_url: string | null; sort_order: number;
}
export interface Photo { id: string; url: string; caption: string | null; sort_order: number }
export interface BankAccount {
  id: string; owner_role: "groom" | "bride"; bank_name: string; account_number: string;
  account_holder: string; qr_url: string | null;
}
export interface Wish { id: string; name: string; message: string; approved: boolean; created_at: string }
export interface Rsvp {
  id: string; guest_id: string | null; name: string; attending: boolean;
  party_size: number; message: string | null; created_at: string;
}
export interface Guest { id: string; slug: string; display_name: string; group_tag: string | null }
