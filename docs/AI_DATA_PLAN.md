# Kế hoạch AI và Data cho DermaTriage AI

Ngày viết: 29/12/2026. Mục tiêu: nộp trước 15/01/2027 (hạn nội bộ).
Nhãn: **[ĐÃ CÓ]** có trong repo · **[SẼ XÂY]** nên làm trước hạn · **[ĐỂ SAU]** nêu trong lộ trình, không làm trước hạn · **[CHƯA XÁC MINH]** nguồn chưa đọc bản chính.

## 0. Hiện trạng thật (để không nói quá)

| Phần | Đang có trong `main` | Thiếu |
|---|---|---|
| Quy tắc Xanh/Vàng/Đỏ | `src/engine.js`, 26 test | bác sĩ chưa duyệt |
| Truy xuất | BM25 trên `knowledge/chunks.json` (5 đoạn, chưa xác minh) | không có bộ câu hỏi để đo truy xuất đúng hay sai |
| LLM | Ollama `qwen2.5:3b` chỉ diễn giải, có bộ lọc đầu ra | không có số liệu chất lượng; bản thử: 8/8 hợp lệ sau khi rút gọn prompt, 1/4 lần gọi sau đó trả về rỗng |
| Chất lượng ảnh | `src/quality.js` (ngưỡng chưa kiểm chứng) + trang `bench.html` | chưa đo trên tình nguyện viên |
| Data | không có bảng thành phần, không có pipeline, không có phân tích sử dụng | toàn bộ phần Data Engineer / Data Analyst |
| NVIDIA | không có | đề thi là L'Oréal × NVIDIA nên cần có chỗ đứng rõ ràng |

Kết luận: phần AI hiện chỉ là "quy tắc + RAG nhỏ + LLM diễn giải". Điều thiếu nhất không phải mô hình lớn hơn, mà là **đo được** (bộ đánh giá) và **dữ liệu thành phần** cho combo.

## 1. Nguyên tắc chọn (vì sao không train mô hình chẩn đoán ảnh)

- Không có bộ dữ liệu công khai về da tổn thương do corticoid (tìm trong phiên này không thấy). Mô hình phân loại ảnh sẽ không có nhãn đúng để học.
- Các bộ ảnh da liễu công khai lệch tông da: Fitzpatrick17k chủ yếu da sáng; PAD-UFES-20 chủ yếu loại II–III; DDI (656 ảnh) và SCIN cân bằng hơn ([nguồn SCIN](https://research.google/blog/scin-a-new-resource-for-representative-dermatology-images/), [DDI](https://aimi.stanford.edu/datasets/ddi-diverse-dermatology-images), [PASSION](https://arxiv.org/pdf/2411.04584)). **Giấy phép các bộ này chưa xác minh**: đọc trang chính thức trước khi tải.
- Vì vậy: **quy tắc quyết định, AI chỉ hỗ trợ** vẫn là thiết kế đúng. Giá trị AI nằm ở (a) giải thích có nguồn, (b) hiểu thành phần, (c) đo công bằng giữa các tông da.

## 2. Phần AI: đề xuất xếp theo giá trị / công sức

### A1. Bộ đánh giá cho lớp giải thích [SẼ XÂY] (làm đầu tiên)
- 40 ca gồm mọi tổ hợp câu trả lời quan trọng (mỗi mức Xanh/Vàng/Đỏ ≥ 10 ca) chạy qua `explain()`.
- Đo: (1) tỉ lệ qua bộ lọc ngay lần đầu, (2) tỉ lệ rơi về câu cố định, (3) có cụm bị cấm không, (4) có đổi mức không (phải 0), (5) hai người đọc chấm "đúng nguồn" 1–5.
- Không dựa vào điểm RAGAS: bài so sánh cho thấy điểm faithfulness có thể gần 1 khi không có ngữ cảnh ([nguồn](https://arxiv.org/pdf/2605.02520)), và chưa có bằng chứng RAGAS chạy tốt trên tiếng Việt y tế. Chấm tay mẫu nhỏ là đủ và trung thực.
- Kết quả đưa vào slide dưới dạng con số đo thật.

### A2. Chuyên viên combo: phân tích thành phần [SẼ XÂY]
- Pipeline: chuẩn hóa chuỗi INCI (hạ chữ thường, bỏ dấu, tách dấu phẩy, bảng bí danh) → khớp CosIng/bảng của đội (khớp chính xác, rồi khớp gần đúng bằng `rapidfuzz` với ngưỡng cao) → nhóm chức năng → quy tắc đôi → 3 nhãn.
- **Thành phần không khớp phải trả "CHƯA NHẬN DIỆN"**, không đoán. CosIng không chứa mọi thứ (hương liệu nhiều chất không có tên INCI) và chỉ mang tính tham khảo, không quyết định hợp pháp ([nguồn](https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-ingredient-database_en)). Chưa tìm thấy bộ phân tích INCI mã nguồn mở dùng được ngay, nên tự viết (≈100 dòng).
- LLM chỉ viết lại lý do bằng tiếng Việt, qua cùng bộ lọc đầu ra.
- Tùy chọn nếu còn thời gian: đọc nhãn sản phẩm bằng OCR để khỏi gõ tay [ĐỂ SAU].

### A3. Truy xuất [SẼ XÂY, nhỏ]
- Với ≤ 50 đoạn, BM25 hiện tại có thể đã đủ. **Đo trước khi nâng cấp**: viết 30 câu hỏi kèm đoạn đúng, tính recall@3.
- Nếu recall@3 < 0,9: thêm bge-m3 (đã nằm trong bộ công cụ cục bộ của bạn) làm tìm kiếm ngữ nghĩa, trộn với BM25. Một dự án mã nguồn mở tiếng Việt dùng bge-m3 cho embedding và rerank, lấy top-20, xếp lại top-5 ([ví dụ](https://www.github.com/pynterest83/VDT-UniversalRAG)); đó là mẫu cấu hình, không phải số liệu hiệu năng.

### A4. Đo công bằng của cổng ảnh theo tông da [SẼ XÂY]
- Dùng `bench.html` với 15–30 tình nguyện viên có tông da khác nhau (ghi số, không ghi ảnh) và `scripts/analyze-bench.mjs`.
- Bổ sung (nếu giấy phép cho phép): chạy `quality.js` trên ảnh DDI/SCIN đã có nhãn Fitzpatrick, chỉ cục bộ, để xem tỉ lệ bị loại theo nhóm. Đây là cách dùng bộ ảnh công khai **mà không cần huấn luyện bệnh**. [CHƯA XÁC MINH giấy phép]
- Kết quả cho thẳng vào KPI "chênh lệch giữa các tông da".

### A5. Góc NVIDIA [SẼ XÂY một phần; phần còn lại nêu là lộ trình]
Tìm thấy: NeMo Guardrails có mẫu RAG y tế với lớp chặn đầu vào/đầu ra ([blog NVIDIA](https://developer.nvidia.com/blog/develop-secure-reliable-medical-apps-with-rag-and-nvidia-nemo-guardrails/)), và hướng dẫn thêm guardrail an toàn nội dung đa ngôn ngữ ([tài liệu](https://docs.nvidia.com/nim/llama-3-1-nemotron-safety-guard-8b/1.10.1/integrate-guardrails)). Nemotron embedding đa ngôn ngữ nêu 26 ngôn ngữ nhưng **chưa xác nhận có tiếng Việt**.

Đề xuất thực tế:
1. **Giữ lõi cục bộ** (Ollama) làm mặc định vì lý do riêng tư.
2. Máy chủ chỉ nhận mã lựa chọn, không ảnh, không văn bản tự do, nên về mặt dữ liệu có thể gọi LLM ngoài mà không lộ thông tin cá nhân. Thêm một cấu hình `LLM_BACKEND` (Ollama hoặc điểm cuối tương thích OpenAI, như NVIDIA NIM) và **chạy cùng bộ đánh giá A1 trên cả hai**; trình bày bảng so sánh đo thật (tỉ lệ qua lọc, độ trễ). Không khẳng định NIM tốt hơn trước khi đo.
3. Thử NeMo Guardrails như lớp bổ sung song song với bộ lọc hiện có (không thay thế), đo xem chặn thêm được gì, bỏ sót gì, với câu tiếng Việt. Nếu không hỗ trợ tiếng Việt tốt thì ghi đúng như vậy.
4. Kiểm tra điều kiện và giá của NVIDIA API/NIM trên trang chính thức trước khi đưa vào kế hoạch chi phí. [CHƯA XÁC MINH]

## 3. Phần Data

### D1. Bảng thành phần có nguồn [SẼ XÂY] (việc lớn nhất của Data Engineer)
Cột đề xuất: `inci`, `alias`, `function_group` (retinoid, AHA, BHA, BPO, vitamin C, hương liệu, cồn, chất giữ ẩm, chống nắng…), `irritant_level`, `fragrance_allergen` (có/không), `cosing_ref`, `source`, `evidence_level` (AAD / ý kiến chuyên gia / suy luận), `reviewed_by`, `reviewed_at`.
- 150–300 dòng, ưu tiên hoạt chất hay gặp trong kem trộn và routine người Việt.
- Nguồn: CosIng (xuất CSV từng phần; chưa thấy kho tải hàng loạt chính thức), danh sách chất gây dị ứng hương liệu theo Quy định EU 2023/1545 (số lượng khác nhau giữa các nguồn, lấy từ văn bản gốc), Open Beauty Facts.
- **Giấy phép:** Open Beauty Facts dùng ODbL (chia sẻ tương tự). Nếu nhập dữ liệu vào bảng công khai, bảng đó cũng phải theo ODbL. Với bảng tự tuyển chọn, ghi nguồn từng dòng.
- Không có CSDL thành phần tiếng Việt công khai (đã tìm); phần bí danh tiếng Việt ("axit salicylic", "vitamin A") do đội tự thêm.

### D2. Kiến trúc dữ liệu gọn: bronze → silver → gold [SẼ XÂY, bản nhỏ]
- bronze: file thô và URL nguồn (CosIng CSV, trích đoạn QĐ 4416, văn bản MHRA/AAD).
- silver: bảng đã chuẩn hóa (tên chữ thường, khử trùng).
- gold: `ingredients.csv`, `pair_rules.csv`, `products.csv` mà ứng dụng nạp lúc chạy.
- Với ~300 dòng, **CSV trong repo + script chuẩn hóa + kiểm tra** là đủ; dbt/DuckDB chỉ thêm khi dữ liệu lớn hơn hoặc nhiều nguồn cập nhật định kỳ [ĐỂ SAU]. Bài kiểm tra tự động: không trùng khóa, mọi quy tắc đôi tham chiếu nhóm có thật, mọi dòng có `source`.

### D3. Bộ nhãn chuyên gia cho combo [SẼ XÂY]
- 30 combo, hai dược sĩ/bác sĩ gán nhãn độc lập (Nên / Không nên / Trùng / Không đủ thông tin), tính độ đồng thuận (Cohen's kappa) trước khi đo độ chính xác.
- Chia: 10 để hiệu chỉnh quy tắc, 20 giữ lại để báo số cuối. Không báo số nếu chưa có nhãn chuyên gia.

### D4. Phân tích sử dụng, giữ riêng tư [SẼ XÂY, nhỏ] (việc của Data Analyst)
- Sự kiện chỉ gồm: thời điểm (làm tròn ngày), mã mức, số câu trả lời được chọn, có quay lại ngày 3/7/14 hay không, ảnh bị loại hay không, tông da **chỉ khi người dùng tự nguyện khai trong bài đo**. Không ID cá nhân, không ảnh, không văn bản.
- Chỉ số: tỉ lệ hoàn thành, phân bố Xanh/Vàng/Đỏ, tỉ lệ quay lại, chênh lệch tỉ lệ bị loại ảnh theo nhóm tông da, tỉ lệ nhấn "đã đi khám/hỏi dược sĩ" (tự khai).
- Bảng điều khiển: một trang Streamlit hoặc notebook đọc CSV. Không làm hệ thống phân tích lớn.
- Dữ liệu sức khỏe là nhạy cảm theo Luật BVDLCN 91/2025: đồng ý rõ ràng, nút xóa, thời hạn lưu.

## 4. Phân công đề xuất (3 người, 17 ngày)

| Người | Việc chính |
|---|---|
| AI Engineer | A1 bộ đánh giá, A2 bộ phân tích combo, A3 đo truy xuất, A5 cấu hình LLM backend + thử NeMo Guardrails |
| Data Engineer | D1 bảng thành phần, D2 script chuẩn hóa + kiểm tra, quan hệ giấy phép dữ liệu |
| Data Analyst | D3 bộ nhãn + hẹn chuyên gia, A4 tổ chức đo tông da, D4 sự kiện + bảng điều khiển, KPI cho slide |

Mốc: 31/12 chốt schema bảng thành phần và danh sách 40 ca đánh giá · 05/01 có bản chạy combo · 10/01 có nhãn chuyên gia và số đo A1/A3/A4 · 13/01 cập nhật slide bằng số thật · 15/01 nộp.

## 5. Việc nên cắt nếu thiếu thời gian
Cắt trước: NeMo Guardrails (giữ bảng so sánh backend), OCR nhãn, dbt/DuckDB, dense retrieval nếu recall@3 đã ≥ 0,9. Không cắt: A1, D1, D3, A4, vì đó là phần cho phép nói "đã đo".

## 6. Chưa xác minh
Giấy phép SCIN/DDI/PAD-UFES-20/Fitzpatrick17k · Nemotron/Guardrails có hỗ trợ tiếng Việt không · điều kiện NVIDIA API · số lượng chất dị ứng hương liệu theo EU · hiệu năng RAGAS trên tiếng Việt. Các nguồn trên đến từ kết quả tìm kiếm tóm tắt, chưa đọc bản chính.

## 7. Trạng thái thực hiện (cập nhật 30/12/2026, xem PR #9)
- A1 bộ đánh giá: **đã có script và kết quả lần đầu** (40 ca), chưa có điểm chấm tay. Đo thấy và sửa 1 lỗi bộ lọc.
- A2 combo: **đã có bản thử** chạy được trên trình duyệt (110 thành phần, 12 quy tắc cặp, 7 quy tắc đơn); chưa có nhãn chuyên gia nên chưa có độ chính xác.
- A3 truy xuất: có script và 15 câu hỏi; kết quả vô nghĩa với 5 đoạn, chạy lại khi kho ≥ 30 đoạn.
- A4 đo tông da: công cụ (PR #5) đã gộp; chưa đo với tình nguyện viên.
- A5 NVIDIA: có công tắc `LLM_BACKEND=openai` (chỉ thử bằng giả lập); chưa thử NIM thật, chưa thử NeMo Guardrails.
- D1 bảng thành phần: 110/150–300 dòng, tất cả `reviewed=no`. D2 chuẩn hóa: dùng CSV + test kiểm tra, chưa có script chuẩn hóa từ CosIng.
- D3 bộ nhãn chuyên gia, D4 phân tích sử dụng: chưa làm.
