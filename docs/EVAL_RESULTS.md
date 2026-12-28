# Kết quả đo (29/12/2026)

Máy: Ollama cục bộ, mô hình `qwen2.5:3b`. Chạy lại bằng `node scripts/eval-explain.mjs 40 out.csv` và `node scripts/eval-retrieval.mjs`.

## Lớp giải thích (40 ca do quy tắc sinh ra, mỗi mức đều có)

| | Lần 1 (trước khi sửa) | Lần 2 (sau khi sửa) |
|---|---|---|
| Qua bộ lọc ngay từ lần gọi đầu | 40/40 | 34/38 lần gọi (0,92) |
| Có đoạn giải thích AI | 40/40 | 35/40 (0,88) |
| Rơi về câu cố định | 0 | 5/40: 4 ca Xanh (chủ ý) + 1 ca Đỏ |
| Đổi mức so với quy tắc | 0 | 0 (hiển nhiên: máy chủ chạy lại quy tắc, AI không có đường đổi mức) |
| Thời gian trung bình mỗi lần gọi | 0,87 s | 0,88 s |

**Phát hiện của lần 1:** "100% qua bộ lọc" che một lỗi. Đọc tay thấy mô hình bảo người dùng mức **Xanh** "nên gặp bác sĩ", và 2 đoạn viết "da đã bị tổn thương từ corticoid" (khẳng định không được phép). Bộ lọc chỉ chặn cụm cấm, không kiểm tra độ nhất quán với mức. Đã sửa: (1) mức Xanh không gọi AI nữa; (2) thêm "đã bị", "bị tổn thương" vào cụm cấm. Có test cho cả hai.

**Chưa làm:** hai người chấm "đúng nguồn" 1–5. File `data/eval/explain_qwen2.5-3b.csv` có sẵn hai cột trống cho việc này; con số trên chỉ đo bộ lọc và tỉ lệ rơi về câu cố định, **không** đo chất lượng nội dung. Vài câu AI còn chung chung ("nên đi khám bác sĩ") và chưa bám nguồn. File `..._before-fix.csv` là kết quả lần 1.

## Truy xuất BM25
15 câu hỏi do kỹ sư AI viết, 5 đoạn tri thức: recall@3 = 1,00. **Số này gần như vô nghĩa** (trả về 3 trong 5 đoạn). Cần kho ≥ 30 đoạn (PR #6 thêm 4 đoạn QĐ 4416) và bộ câu hỏi do người khác gán nhãn.

## Combo
Chưa đo độ chính xác: cần 30 combo do hai chuyên gia gán nhãn. Quy tắc trong `data/*.csv` đều ghi mức bằng chứng và `reviewed=no`.
