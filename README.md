# iWedding — nền tảng thiệp cưới online (nhiều cặp đôi) + admin

Next.js 16 (App Router) · Tailwind 4 · Supabase (Postgres, Auth, Storage) · framer-motion.

## Mô hình
Mỗi cặp đôi có một **site** riêng tại `/<slug>` (vd `/minh-khang-quynh-chi`) với ảnh, mẫu thiệp, sự kiện, album, RSVP, lưu bút và khách mời **tách biệt hoàn toàn** (RLS theo `owner_id`).
- `/` giới thiệu + danh sách thiệp, `/signup` tạo tài khoản + thiệp, `/admin` quản trị thiệp của chính mình.
- Link khách mời: `/<slug>/<mã-khách>` (tạo ở Admin → Khách mời) hoặc `/<slug>?to=Tên`.
- Ảnh tải lên được lưu tại `media/<user-id>/…`; chỉ chủ site mới ghi được vào thư mục của mình.

## Cài đặt

1. Tạo project trên [supabase.com](https://supabase.com).
2. SQL editor: chạy lần lượt các file trong `supabase/migrations/` (`0001` → `0006`).
3. `cp .env.example .env.local` và điền:
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (chỉ server, KHÔNG public) — dùng cho form RSVP/lưu bút, tra cứu khách mời và đăng ký
   - `NEXT_PUBLIC_SITE_URL` — domain thật (cho ảnh chia sẻ)
4. `npm install && npm run dev` → mở `/signup` để tạo thiệp đầu tiên.

## Cách dùng (Admin)

| Việc | Ở đâu |
|---|---|
| Đường dẫn thiệp, mẫu thiệp (4 mẫu), tên, ngày cưới, lời mời, ảnh bìa, **ảnh nền màn mở thiệp**, nhạc, ảnh chia sẻ | `/admin/settings` |
| Sự kiện (lễ/tiệc, địa điểm, bản đồ) | `/admin/events` |
| Chuyện tình yêu, Album (tải nhiều ảnh), Mừng cưới (QR) | `/admin/story`, `/photos`, `/bank` |
| Khách mời → link riêng | `/admin/guests` |
| Xem/lọc/xuất CSV phản hồi | `/admin/rsvps` |
| Duyệt lời chúc (mặc định ẩn đến khi duyệt) | `/admin/wishes` |

## Bảo mật
- RLS: khách chỉ đọc nội dung + lời chúc đã duyệt. RSVP/lời chúc **chỉ ghi qua API server** (service role) có honeypot + rate limit; danh sách khách và RSVP chỉ chủ site đọc được. Mỗi user chỉ ghi được dữ liệu của site mình.
- Rate limit là in-memory theo instance (đủ chặn spam thông thường; thay bằng Upstash/Redis nếu cần chặt hơn).
- Đăng ký tự do (có rate limit theo IP). Bật xác minh email/captcha nếu mở công khai.
- Ảnh được nén về ≤1920px trước khi upload. Ảnh mẫu từ Unsplash chỉ để xem thử — hãy dùng ảnh cưới của bạn.

## Deploy
Vercel: import repo, đặt 4 biến môi trường ở trên **trước khi build**, deploy.
