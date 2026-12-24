---
name: map-shorts-maker
description: Dựng và sửa video bản đồ dọc 9:16 bằng storyboard JSON, đồng bộ chuyển động, phụ đề và hiệu ứng với giọng đọc. Dùng khi làm YouTube Shorts địa lý hoặc lịch sử.
---

# Map Shorts Maker

1. Làm việc từ thư mục gốc. Tạo dự án riêng trong `jobs/<ten-du-an>/`. Tham khảo `jobs/demo/storyboard.json` cho ví dụ không tiếng.
2. Dùng giọng đọc đã được phép sử dụng. Bám mốc từ trong `words.json` để đặt phụ đề, chuyển cảnh và hiệu ứng. Xem [âm thanh và xuất video](references/render.md) khi xử lý lời đọc, tách nền hoặc chọn bộ mã hóa.
3. Dựng `storyboard.json` ở 1080 × 1920, mặc định 60 fps. Xem [bố cục và chuyển động](references/storyboard.md) khi tạo đường đi, nhãn, nhân vật và hiệu ứng camera.
4. Chạy `node render.mjs jobs/<ten-du-an>/storyboard.json --preview`. Kiểm tra chữ, địa danh, vị trí vật thể và các khung trước, sau điểm cắt trong `contact_preview.jpg`.
5. Xuất MP4 theo hướng dẫn render. Kiểm tra âm thanh đầu và cuối, khung đen, hình đứng, độ nét và đồng bộ trước khi giao. Giữ lại tệp gốc.
