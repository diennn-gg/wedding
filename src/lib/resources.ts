export type FieldType = "text" | "textarea" | "datetime" | "number" | "image" | "audio" | "select" | "template";
export interface Field {
  name: string; label: string; type: FieldType; required?: boolean;
  options?: { value: string; label: string }[];
}
export interface Resource {
  table: string; title: string; fields: Field[];
  sortable: boolean; orderBy: string;
  titleField: string; subtitleField?: string; imageField?: string;
  bulkImageField?: string; linkField?: string;
}

export const SETTINGS_FIELDS: Field[] = [
  { name: "slug", label: "Đường dẫn thiệp (vd: minh-khang-quynh-chi)", type: "text", required: true },
  { name: "template", label: "Mẫu thiệp", type: "template" },
  { name: "groom_name", label: "Tên chú rể", type: "text", required: true },
  { name: "bride_name", label: "Tên cô dâu", type: "text", required: true },
  { name: "wedding_date", label: "Ngày giờ cưới (đếm ngược)", type: "datetime" },
  { name: "invitation_text", label: "Lời mời", type: "textarea" },
  { name: "hero_image_url", label: "Ảnh bìa (ảnh chính, nên là ảnh đôi dọc)", type: "image" },
  { name: "cover_image_url", label: "Ảnh nền màn mở thiệp (nên khác ảnh bìa, ảnh ngang)", type: "image" },
  { name: "music_url", label: "Nhạc nền (mp3)", type: "audio" },
  { name: "og_image_url", label: "Ảnh chia sẻ (Zalo/Facebook)", type: "image" },
];

export const RESOURCES: Record<string, Resource> = {
  events: {
    table: "events", title: "Sự kiện", sortable: true, orderBy: "sort_order",
    titleField: "title", subtitleField: "venue_name",
    fields: [
      { name: "title", label: "Tên sự kiện (vd: Lễ thành hôn)", type: "text", required: true },
      { name: "type", label: "Loại", type: "select", options: [
        { value: "ceremony", label: "Lễ" }, { value: "party", label: "Tiệc" }, { value: "other", label: "Khác" },
      ] },
      { name: "starts_at", label: "Thời gian", type: "datetime", required: true },
      { name: "venue_name", label: "Tên địa điểm", type: "text" },
      { name: "address", label: "Địa chỉ", type: "text" },
      { name: "map_url", label: "Link Google Maps", type: "text" },
      { name: "note", label: "Ghi chú", type: "textarea" },
    ],
  },
  story_items: {
    table: "story_items", title: "Chuyện tình yêu", sortable: true, orderBy: "sort_order",
    titleField: "title", subtitleField: "date_label", imageField: "image_url",
    fields: [
      { name: "date_label", label: "Mốc thời gian (vd: 03/2019)", type: "text" },
      { name: "title", label: "Tiêu đề", type: "text", required: true },
      { name: "content", label: "Nội dung", type: "textarea" },
      { name: "image_url", label: "Ảnh", type: "image" },
    ],
  },
  photos: {
    table: "photos", title: "Album ảnh", sortable: true, orderBy: "sort_order",
    titleField: "caption", imageField: "url", bulkImageField: "url",
    fields: [
      { name: "url", label: "Ảnh", type: "image", required: true },
      { name: "caption", label: "Chú thích", type: "text" },
    ],
  },
  bank_accounts: {
    table: "bank_accounts", title: "Mừng cưới", sortable: false, orderBy: "owner_role",
    titleField: "account_holder", subtitleField: "bank_name", imageField: "qr_url",
    fields: [
      { name: "owner_role", label: "Của", type: "select", required: true, options: [
        { value: "groom", label: "Chú rể" }, { value: "bride", label: "Cô dâu" },
      ] },
      { name: "bank_name", label: "Ngân hàng", type: "text", required: true },
      { name: "account_number", label: "Số tài khoản", type: "text", required: true },
      { name: "account_holder", label: "Chủ tài khoản", type: "text", required: true },
      { name: "qr_url", label: "Ảnh QR", type: "image" },
    ],
  },
  guests: {
    table: "guests", title: "Khách mời", sortable: false, orderBy: "display_name",
    titleField: "display_name", subtitleField: "group_tag", linkField: "slug",
    fields: [
      { name: "display_name", label: "Tên hiển thị trên thiệp (vd: Anh Minh)", type: "text", required: true },
      { name: "group_tag", label: "Nhóm (vd: Bạn đại học)", type: "text" },
      { name: "slug", label: "Slug (để trống để tự tạo)", type: "text" },
    ],
  },
};
