from pathlib import Path
import json
p=Path(__file__).parent
d=json.loads((p/'narration.json').read_text('utf8'))[:-1]
d += [['skill','Đấy, từ khâu làm giọng đọc, dựng bản đồ, cho đến kiểm tra video, mình gom hết vào một bộ kỹ năng này.'],['git','Anh em nào muốn tự làm thử thì mình có để đường dẫn Gít Hắp ở phần mô tả nhé.'],['endcard','Còn anh em nào muốn mình làm video cho thì cứ liên hệ với mình qua số điện thoại mình để ở phần tiêu đề nha.']]
(p/'narration.json').write_text(json.dumps(d,ensure_ascii=False),'utf8')
