---
name: map-longform-maker
description: Dựng video lịch sử, địa lý ngang 16:9 theo chương. Dùng khi cần chia lời đọc dài, tạo bản đồ, ghép chương bằng FFmpeg hoặc chuyển dự án sang CapCut.
---

# Map Longform Maker

1. Làm việc từ thư mục gốc. Chia lời đọc thành các chương trong `jobs/<ten-du-an>/`. Mặc định dùng 1920 × 1080, 24 fps, `no_captions: true` và `no_glow: true`.
2. Chọn bản đồ hoạt hình cho lịch sử hoặc bản đồ vệ tinh cho địa lý. Xem [cảnh và nhân vật](references/scenes.md) khi đặt ảnh, nhân vật, đạo cụ và lời thoại.
3. Dùng [quy trình theo chương](references/chapters.md) để đặt thời gian, xem trước từng chương rồi xuất các đoạn không tiếng. Giữ cùng kích thước và tốc độ khung hình.
4. Ghép các đoạn bằng FFmpeg và đồng bộ với giọng gốc. Kiểm tra điểm nối, nhãn địa danh, độ dài và âm thanh đầu cuối. Nếu dùng CapCut, kiểm tra thư viện ngoài trong README trước khi sửa bản nháp.
