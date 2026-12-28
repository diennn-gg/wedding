export interface TemplateInfo {
  id: string; label: string; description: string;
  swatch: [string, string, string]; // bg, ink, accent
}

export const TEMPLATES: TemplateInfo[] = [
  { id: "trang-tho", label: "Trang Thơ Trắng", description: "Tạp chí hiện đại: nền trắng, ảnh đôi tràn viền, chữ thư pháp", swatch: ["#ffffff", "#262626", "#333333"] },
  { id: "nhat-bao", label: "Nhật Báo Tình Yêu", description: "Tờ báo xưa: nền kem, tiêu đề đỏ gạch, khung ảnh Polaroid", swatch: ["#f1e9d8", "#2b221f", "#9a3b26"] },
  { id: "nau-vang", label: "Nâu Vàng Cổ Điển", description: "Ảnh toàn màn hình, chữ serif hoa, tông nâu vàng sang trọng", swatch: ["#f6f3ee", "#4a4036", "#8c7853"] },
  { id: "suong-som", label: "Sương Sớm Hạnh Phúc", description: "Ảnh phủ sương, chữ \"We get married!\", nền xám trắng thanh lịch", swatch: ["#f7f5f2", "#3b2f1e", "#7a5c2e"] },
];

export const DEFAULT_TEMPLATE = TEMPLATES[0].id;
export const isTemplate = (id: string) => TEMPLATES.some((t) => t.id === id);
