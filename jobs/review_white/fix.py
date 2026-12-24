from pathlib import Path
import json
p=Path(__file__).parent/'narration.json'
d=dict(json.loads(p.read_text('utf8')))
d.update(intro="Anh em thấy video vừa rồi thế nào? Đẹp phết đúng không?",reveal="Cái video này mình làm bằng một bộ kỹ năng mình tự viết cho Codex.",talk="Bình thường, muốn sửa đoạn này, mình chỉ cần nói thế này thôi.",prompt="Giữ nguyên cú xoay bản đồ. Khi nào kính vào đúng chỗ, mới cho hai con chuột túi xuất hiện.",compare="Còn đây là giọng sau khi mình nhân bản.",joke="Khoan đã. Một tay, hai tay... Ủa? Tay thứ ba ở đâu ra vậy?",endcard="Anh em muốn mình chia sẻ cách làm phần nào trước? Dựng bản đồ, hay nhân bản giọng nói?")
p.write_text(json.dumps(list(d.items()),ensure_ascii=False),'utf8')
