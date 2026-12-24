# Map Shorts Maker

Skill cho Codex và bộ công cụ dựng video bản đồ dọc từ storyboard JSON. Bạn có thể chạy bản mẫu bằng dòng lệnh, sau đó dùng Codex để thay địa điểm, nhịp zoom và lời đọc.

## Chọn skill

| Dạng video | Hướng dẫn | Tài liệu chi tiết |
| --- | --- | --- |
| Dọc 9:16 | [Map Shorts Maker](.agents/skills/map-shorts-maker/SKILL.md) | [Storyboard](.agents/skills/map-shorts-maker/references/storyboard.md) · [Âm thanh và xuất video](.agents/skills/map-shorts-maker/references/render.md) |
| Ngang 16:9 | [Map Longform Maker](.agents/skills/map-longform-maker/SKILL.md) | [Chia chương](.agents/skills/map-longform-maker/references/chapters.md) · [Cảnh và nhân vật](.agents/skills/map-longform-maker/references/scenes.md) |

[Tải các bản render](https://github.com/trieu123454/map-shorts-maker/releases/tag/v1.1.0) · [Video review mới nhất 1080p](https://github.com/trieu123454/map-shorts-maker/releases/download/v1.1.0/Review_Skill_V2_1080p.mp4)

## Cấu trúc dự án

- Hai skill nằm trong [.agents/skills](.agents/skills), gồm Map Shorts Maker và Map Longform Maker.
- Mã dựng chính nằm ở thư mục gốc. Các kịch bản và mã dựng từng dự án nằm trong [jobs](jobs).
- Chạy thử bằng [jobs/demo](jobs/demo). Các dự án cũ lưu mã nguồn để tham khảo, có thể cần đường dẫn Windows, thư viện hoặc tư liệu riêng. Các tệp thời gian, hình, giọng, bản thu và dữ liệu phát sinh không đi kèm.
- Đặt tài nguyên của bạn trong assets/, branding/ và references/. Danh mục sfx_catalog.json chỉ liệt kê đường dẫn. Thư mục publish/ dành cho đóng gói cục bộ.
- Bản chụp `node_modules/` và `__pycache__/` đi kèm từ máy Windows dùng Python 3.12. Nên cài lại bằng `npm.cmd ci` nếu đổi môi trường. Python có thể tự tạo lại tệp .pyc.
- Tiện ích patch_capcut.py phụ thuộc dự án aieditvideo bên ngoài (audio.audio_ops, capcut.patcher và config). Đặt AIEDITVIDEO_HOME tới thư mục đó nếu cần. Bản demo không dùng CapCut.

## Chạy thử trên Windows

Cài Git, Node.js (đã thử với bản 26), Google Chrome và FFmpeg có bộ mã hóa libx264. Mở PowerShell và chạy từng lệnh sau.

```powershell
git clone https://github.com/trieu123454/map-shorts-maker.git
cd map-shorts-maker
npm.cmd ci
npm.cmd run preview
npm.cmd run demo
```

Mở `jobs/demo/contact_preview.jpg` để xem bố cục và `jobs/demo/demo.mp4` để xem chuyển động. Bản mẫu dài 3 giây, 1080 × 1920, 30 fps, chủ đích không có âm thanh. Bản đồ hoạt hình dùng dữ liệu world-atlas cài cùng npm.

Nếu Chrome hoặc FFmpeg nằm ngoài đường dẫn mặc định, đặt biến môi trường trước khi chạy. Thay hai đường dẫn ví dụ bằng đường dẫn trên máy bạn.

```powershell
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$env:FFMPEG_PATH = 'C:\ffmpeg\bin\ffmpeg.exe'
```

## Dùng skill trong Codex

Mở thư mục vừa tải bằng Codex. Skill nằm ở [.agents/skills/map-shorts-maker/SKILL.md](.agents/skills/map-shorts-maker/SKILL.md). Thử nhập yêu cầu sau.

> Dùng $map-shorts-maker tạo một video 5 giây. Từ toàn cảnh Đông Nam Á, zoom từ từ vào Việt Nam. Dùng bản đồ hoạt hình. Cho mình xem trước 6 khung hình rồi mới xuất MP4.

## Thêm lời đọc tiếng Việt

Các công cụ Python là tùy chọn. Dùng môi trường ảo riêng và Python 3.12. Đặt bản thu của bạn tại `jobs/demo/voice.wav`. Nếu muốn tạo câu đọc mới bằng VieNeu, dùng tệp mẫu mà bạn được phép sử dụng tại `jobs/demo/sample.wav` và chạy bước tạo giọng trước khi căn thời gian. Lần đầu dùng có thể cần tải mô hình.

```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install faster-whisper soundfile
```

Chỉ chạy hai lệnh này khi cần tạo giọng từ mẫu. Mỗi lần dùng một câu ngắn.

```powershell
.venv\Scripts\python.exe -m pip install vieneu==3.8.7
.venv\Scripts\python.exe jobs/demo/voice.py jobs/demo/sample.wav "Cùng nhìn vào bản đồ nhé." jobs/demo/voice.wav
```

Căn thời gian theo lời đọc rồi xuất video.

```powershell
.venv\Scripts\python.exe prep_audio.py jobs/demo/voice.wav jobs/demo/words.json --lang vi
```

Trong `jobs/demo/storyboard.json`, thêm trường `"words_json": "words.json"`, sửa `duration_s` theo thời lượng bản thu và điều chỉnh các mốc `camera` theo câu thoại. Giữ `basemap` là `cartoon` nếu muốn dùng bản đồ như hình mẫu.

```powershell
node render.mjs jobs/demo/storyboard.json --preview
node render.mjs jobs/demo/storyboard.json --out jobs/demo/final.mp4
```

## Phạm vi bản chia sẻ

- Bộ công cụ gồm skill, mã dựng hình, ví dụ JSON, tiện ích căn lời đọc và tạo giọng. Để dùng công cụ tách nền xanh `cutout.py`, cài thêm opencv-python, numpy và Pillow.
- Bạn tự cung cấp giọng, ảnh, nhạc và hiệu ứng có quyền sử dụng. Các video dự án, mẫu giọng cá nhân, kho âm thanh và trọng số mô hình không đi kèm.
- Chế độ vệ tinh cần kết nối mạng. Kiểm tra quyền sử dụng và ghi nguồn phù hợp với nhà cung cấp dữ liệu trước khi đăng.
- Chỉ chạy storyboard đáng tin cậy. Dùng thư mục dự án riêng để tránh đưa dữ liệu riêng tư vào bản chia sẻ.
