# Việc cần tự nghiên cứu: 2 điểm trước khi nộp

Hai việc này không thể giao cho AI vì cần văn bản gốc hoặc chuyên gia. Mỗi việc có: mục tiêu, tìm ở đâu, cần lấy gì, cách đưa vào dự án, và khi nào coi là xong.

---

## Việc 1. Xác minh QĐ 4416 và tìm nguồn gốc cho kho tri thức

### Vì sao quan trọng
Slide và proposal đang nhắc "QĐ 4416/QĐ-BYT". Tôi tìm trên web nhưng **không tìm thấy văn bản chính thức**, nên chưa xác nhận được số hiệu, ngày ban hành, hay nội dung. Nếu số hiệu sai, đây là lỗi dễ bị giám khảo bắt. Hiện kho tri thức (`knowledge/chunks.json`) chỉ có 5 ghi chú diễn giải từ bài báo của bệnh viện và nhà thuốc, tất cả đang gắn "chưa xác minh".

### Cần trả lời 4 câu
1. Văn bản đúng số hiệu nào, do ai ban hành, ngày nào, còn hiệu lực không?
2. Nó có phần nói về da nhiễm corticoid hoặc viêm da do corticoid bôi không? Nằm ở chương, mục nào?
3. Nội dung nào có thể dùng cho 3 mục: dấu hiệu nhận biết, khi nào cần đi khám, hướng dẫn không tự ngưng đột ngột?
4. Nếu số 4416 sai, văn bản đúng là gì (có thể là quyết định khác về hướng dẫn chẩn đoán và điều trị bệnh da liễu)?

### Tìm ở đâu (theo thứ tự tin cậy)
- Cơ sở dữ liệu văn bản của Chính phủ: `vbpl.vn`, mục tìm theo số hiệu "4416/QĐ-BYT".
- Cổng thông tin của Bộ Y tế (`moh.gov.vn`) và Cục Quản lý Khám, chữa bệnh (`kcb.vn`), mục văn bản và hướng dẫn chuyên môn.
- `thuvienphapluat.vn` chỉ dùng để tìm nhanh, vì là trang thứ cấp. Sau đó phải đối chiếu lại với bản trên cổng chính thức hoặc bản PDF có dấu của Bộ.
- Từ khóa: `4416/QĐ-BYT`, `hướng dẫn chẩn đoán và điều trị bệnh da liễu`, `viêm da do corticoid`, `da nhiễm corticoid`, `bệnh da do thuốc bôi`.
- Hỏi trực tiếp: một dược sĩ hoặc bác sĩ da liễu (ví dụ qua buổi phỏng vấn PNTU đã lên kế hoạch) thường biết đúng tên văn bản.

### Cần lấy ra
Với mỗi đoạn dùng được, ghi lại đủ để trích dẫn: số hiệu, ngày ban hành, chương/mục/trang, và đoạn gốc chép nguyên văn. **Không tóm tắt khi dán vào kho**, vì phần diễn giải do mô hình làm.

### Đưa vào dự án
1. Tạo file `knowledge/sources/qd-<số-hiệu>.txt`.
2. Dán đoạn gốc, mỗi ý cách nhau một dòng trống (mỗi đoạn thành một mục tri thức, tự gắn nhãn "đã xác minh" và nguồn là tên file).
3. Ở đầu file, ghi một dòng nguồn (số hiệu, ngày, link). Dòng này cũng thành một đoạn, nên giữ nó ngắn và đúng chính tả.
4. Với 5 ghi chú trong `knowledge/chunks.json`: ghi chú `can-return` (MHRA) đang thiếu `url`. Tìm trang MHRA gốc (từ khóa: `MHRA topical corticosteroids withdrawal reactions`), dán link vào trường `url`. Nếu không tìm được thì xóa ghi chú đó.
5. Nếu tìm được văn bản chính thức, các ghi chú thứ cấp có thể giữ lại làm bổ trợ hoặc xóa đi, tùy bạn.
6. Chạy `npm test`. Bài test kiểm tra mọi văn bản phải là tiếng Việt hợp lệ có thể báo lỗi với từ kỹ thuật lạ; thêm từ đó vào danh sách `ALLOW` trong `src/engine.js`.

### Xong khi
- Có một câu chắc chắn: "QĐ số X ngày Y của Bộ Y tế, Chương/Mục Z nói về ...", có link hoặc PDF.
- Hoặc kết luận rõ ràng: "không xác nhận được", và khi đó **bỏ chữ "QĐ 4416" khỏi slide, proposal và README**, chỉ ghi "dựa trên tài liệu tham khảo y khoa công khai".

### Thêm: các số liệu khác cũng chưa kiểm chứng (nên kiểm cùng lúc)
Long Châu, liên minh ngày 09/10/2026, 2.517 nhà thuốc, số người dùng Zalo. Nếu không có nguồn, đừng đưa lên slide dưới dạng sự thật.

---

## Việc 2. Nhờ bác sĩ da liễu duyệt các ngưỡng quy tắc

### Vì sao quan trọng
Toàn bộ mức Xanh/Vàng/Đỏ và lịch theo dõi là **giá trị khởi đầu do tôi đặt**, không có bằng chứng lâm sàng đi kèm. Đây là chỗ rủi ro an toàn lớn nhất: nếu quy tắc cho "Xanh" nhầm ở người cần đi khám, hậu quả là người dùng trì hoãn.

### Cách làm
Gửi bác sĩ (hoặc dược sĩ lâm sàng) bảng dưới đây, in ra hoặc gửi ảnh chụp. Nhờ họ đánh dấu từng dòng: **đồng ý / đổi thành ... / bỏ**, và ghi lý do ngắn. Hỏi thêm 3 câu cuối bảng. Một buổi 20 đến 30 phút là đủ.

### Bảng quy tắc hiện tại (nguồn: `src/engine.js`)

| # | Quy tắc hiện tại | Mức | Câu hỏi cho bác sĩ |
|---|---|---|---|
| 1 | Có bất kỳ dấu hiệu nguy hiểm: sưng môi/mặt/mí mắt hoặc khó thở; đau mắt, nhìn mờ, da đỏ sát mắt kèm đau; mủ lan rộng, loét, sốt, đau nhiều | Đỏ ngay | Danh sách này đủ chưa? Có dấu hiệu nào thừa hoặc thiếu? Có cần chuyển cấp cứu thay vì "đi khám sớm" không? |
| 2 | Đã dùng (hoặc không chắc) kem trộn **và** da bùng lại khi giảm/ngưng | Đỏ | Đây có phải dấu hiệu nên đi khám sớm không? Nên nói gì với người dùng về việc ngưng kem? |
| 3 | Đã dùng (hoặc không chắc) **và** dùng trên 6 tháng **và** da mỏng hoặc giãn mạch | Đỏ | Mốc 6 tháng hợp lý không? Có nên là 3 tháng hoặc 12 tháng? |
| 4 | Đã dùng (hoặc không chắc) và có ít nhất 1 biểu hiện (đỏ, rát, ngứa, mụn viêm, mỏng, giãn mạch) | Vàng | Mức Vàng ("hỏi dược sĩ hoặc bác sĩ") có phù hợp không, hay một số biểu hiện nên là Đỏ? |
| 5 | Đã dùng từ 1 tháng trở lên, không có biểu hiện | Vàng | Mốc 1 tháng có hợp lý? Người dùng lâu nhưng chưa có triệu chứng có cần cảnh báo không? |
| 6 | Không dùng kem trộn, nhưng da mỏng hoặc giãn mạch, hoặc từ 3 biểu hiện trở lên | Vàng | Ngưỡng "3 biểu hiện" có ý nghĩa không? |
| 7 | Còn lại (gồm: dùng dưới 1 tháng, không biểu hiện, không bùng lại; hoặc không dùng và biểu hiện nhẹ) | Xanh | **Quan trọng nhất:** có nhóm nào trong đây bác sĩ lo ngại bị bỏ sót không? Kể cả "dùng dưới 1 tháng và bùng lại" đã rơi vào Đỏ theo dòng 2, bác sĩ thấy hợp lý chưa? |
| 8 | Lịch theo dõi: ngày 3, 7, 14 sau Day 0 | - | Lịch này có cơ sở không? Nên là mốc nào? Triệu chứng có thể quay lại sau vài ngày đến vài tuần sau khi ngưng, nên "Xanh sau 7 ngày" có nguy cơ gây an tâm giả không? |

### Ngưỡng chất lượng ảnh (nguồn: `src/quality.js`, chỉ để tham khảo)
Độ nét tối thiểu 60 (phương sai Laplacian), độ sáng trung bình từ 70 đến 200 (thang 0 đến 255), tối đa 8% điểm ảnh cháy sáng hoặc đen tối. Đây **không cần bác sĩ duyệt**, mà cần đo bằng mini-benchmark (6 đến 10 tình nguyện viên, 3 đến 4 điện thoại, ghi lại số đo, không giữ ảnh, có nhãn tông da tự khai theo Fitzpatrick hoặc Monk). Mục tiêu: xem ngưỡng có loại ảnh da sẫm màu nhiều hơn không, vì độ nét Laplacian có nguy cơ thiên lệch giữa các tông da.

### 3 câu hỏi cuối cho bác sĩ
1. Công cụ này nên **không bao giờ** nói điều gì với người dùng (ngoài các cụm đã cấm: "bạn bị", "chẩn đoán là", "kê đơn", "liều")?
2. Câu "không tự ngưng đột ngột trước khi được thăm khám" có phù hợp cho mọi trường hợp không, hay có ngoại lệ (ví dụ dị ứng cấp)?
3. Với người da sẫm màu, các biểu hiện "đỏ" có khác không, và câu hỏi nào nên đổi?

### Đưa kết quả vào dự án
- Ghi ý kiến vào file `docs/clinical-review.md`: tên người duyệt (nếu họ đồng ý), chức danh, ngày, và từng dòng đồng ý hay đổi.
- Sửa quy tắc ở `src/engine.js` (hàm `triage`) rồi sửa test tương ứng ở `test/engine.test.js`, chạy `npm test`.
- Sửa lịch ở `SCHEDULE` trong `src/followup.js` nếu cần.
- Trên slide chỉ được nói "đã được bác sĩ tham vấn" khi thật sự có người duyệt và đồng ý để ghi nhận. Nếu chưa, ghi đúng hiện trạng: "quy tắc đang chờ thẩm định lâm sàng".

### Xong khi
Có ít nhất một chuyên gia y tế đã xem toàn bộ 8 dòng, và mọi thay đổi họ yêu cầu đã vào code kèm test.
