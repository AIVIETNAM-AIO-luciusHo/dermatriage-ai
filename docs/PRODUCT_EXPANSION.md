# Mở rộng đề tài: dinh dưỡng, UX, bán sản phẩm và chuyên viên tư vấn combo

Tài liệu nghiên cứu và khuyến nghị (28/12/2026). Quy ước: ✅ = đọc được nội dung trong phiên research (qua kết quả tìm kiếm, phần lớn là bản tóm tắt, chưa đọc toàn văn); ⚠️ = ý kiến chuyên gia, bài báo phổ thông hoặc chưa kiểm chứng; 🧭 = phán đoán thiết kế của tôi, không phải bằng chứng.

---

## 1. Kết luận ngắn: nên làm gì

Hạn nội bộ là **15/01/2027, còn khoảng 18 ngày**. Không thể xây cả bốn thứ. Khuyến nghị:

| Hạng mục | Làm đến đâu | Vì sao |
|---|---|---|
| **Chuyên viên tư vấn combo** (3 nhãn Nên / Không nên / Trùng) | **Xây thật** một bản chạy được, dựa trên bảng thành phần do đội tự biên soạn | Đây là phần mới, khác biệt, kiểm thử được bằng quy tắc, cùng kiểu với bộ quy tắc hiện có |
| **UX** | Nghiên cứu và làm **prototype có kiểm thử với người dùng thật** | Tiêu chí Inclusive/Feasible của cuộc thi, và là nơi dự án dễ gây hại nhất (người dùng đang lo lắng) |
| **Bán sản phẩm** | **Thiết kế và minh họa trên slide**, chỉ xây khung đơn giản "gợi ý theo tiêu chí" | Rủi ro pháp lý và đạo đức cao nhất; cần chốt cổng an toàn trước khi viết code |
| **Tư vấn dinh dưỡng cụ thể theo bệnh** | **Không làm "theo bệnh"**. Chỉ làm lời khuyên lối sống chung, gắn nhãn mức bằng chứng | Bằng chứng yếu, và với da nhiễm corticoid tôi **không tìm thấy** nghiên cứu về chế độ ăn |

**Nguyên tắc xuyên suốt (🧭):** thứ tự luôn là *an toàn, rồi hiểu, rồi mới đề xuất*. Thẻ Đỏ không bao giờ dẫn sang mua hàng. Thẻ Vàng chỉ gợi ý chăm sóc da dịu nhẹ, không gợi ý hoạt chất mạnh. Chỉ thẻ Xanh hoặc người dùng chủ động mở mục routine mới thấy gợi ý sản phẩm đầy đủ.

---

## 2. Dinh dưỡng: bằng chứng nói gì

- ✅ **Mụn trứng cá:** tổng quan hệ thống 2022 (34 bài) thấy chỉ số đường huyết cao và tải đường huyết cao liên quan đến mụn và độ nặng, có thử nghiệm ngẫu nhiên hỗ trợ; sữa thì kết quả lẫn lộn. Phân tích gộp 2025: ăn kiểu Địa Trung Hải liên quan đến mụn nhẹ hơn, nhưng không liên quan đến việc có phát mụn hay không. Nguồn: [PubMed 35373155](https://pubmed.ncbi.nlm.nih.gov/35373155/), [PubMed 33462816](https://pubmed.ncbi.nlm.nih.gov/33462816/).
- ✅ **Viêm da cơ địa:** có tổng quan về bổ sung, loại trừ thực phẩm, dị ứng thực phẩm; mức bằng chứng thay đổi, dầu cá và probiotic có mức khác nhau. [PubMed 25454036](https://pubmed.ncbi.nlm.nih.gov/25454036/).
- ⚠️ **Trứng cá đỏ:** đồ cay nóng, rượu, caffeine thường được nhắc là tác nhân, nhưng tôi không tìm thấy tổng quan hệ thống kiểm chứng riêng.
- ✅ **Nhận định chung:** phần lớn bằng chứng là quan sát, dễ nhiễu, ít thử nghiệm ngẫu nhiên; ăn kiêng loại trừ chỉ có thể có ích ở một số bệnh. [PubMed 29357214](https://pubmed.ncbi.nlm.nih.gov/29357214/).
- ❌ **Da nhiễm corticoid / hội chứng ngưng corticoid bôi:** **không tìm thấy** nghiên cứu về chế độ ăn. Đừng viết rằng ăn gì sẽ giúp hồi phục.

**Khuyến nghị:**
1. Gọi là "thói quen hỗ trợ" thay vì "tư vấn dinh dưỡng theo bệnh". Mỗi lời khuyên gắn nhãn: *có bằng chứng tốt / bằng chứng hạn chế / chưa có bằng chứng*.
2. Chỉ giữ những lời khuyên an toàn và phổ quát: ngủ đủ, uống đủ nước, tránh nắng, tránh đồ rất cay nóng và rượu **nếu bạn thấy mặt đỏ bừng sau khi dùng** (như một thử nghiệm cá nhân, không phải điều trị). Đừng cấm ăn nhóm thực phẩm nào.
3. **Không bán hoặc gợi ý thực phẩm chức năng.** Quảng cáo thực phẩm bảo vệ sức khỏe có thủ tục riêng (theo một bài báo, từ 01/07 UBND cấp tỉnh cấp phép quảng cáo, ⚠️ chưa đọc văn bản gốc).
4. Bệnh nền (đái tháo đường, dị ứng thực phẩm, mang thai): chỉ nói "hỏi bác sĩ hoặc chuyên viên dinh dưỡng", không đưa chế độ ăn cụ thể.
5. Có thể nhờ một chuyên viên dinh dưỡng duyệt nội dung này (xem mục 9).

---

## 3. Tâm lý khách hàng: người dùng thật sự đang ở trạng thái nào

- ✅ Một chuỗi 19 ca (Clin Exp Dermatol 2023) cho thấy gánh nặng lo âu và trầm cảm cao, 3 người có ý nghĩ tự sát, mất ngủ rất phổ biến. [PubMed 37119282](https://pubmed.ncbi.nlm.nih.gov/37119282/). Cỡ mẫu nhỏ, hồi cứu.
- ✅ Khảo sát Thụy Điển trên nhóm mạng xã hội: ngứa, rối loạn giấc ngủ, dấu hiệu lo âu và trầm cảm là báo cáo nhiều nhất; mẫu tự chọn nên không suy ra tỉ lệ được. [PMC11697140](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11697140/).
- ✅ Nghiên cứu phỏng vấn BMJ Open 2022 (26 người, 13 người nói mình bị "nghiện/ngưng corticoid"): nỗi lo về steroid gắn với thái độ, lựa chọn thay thế và **quan hệ bác sĩ - bệnh nhân**. [BMJ Open](https://bmjopen.bmj.com/content/12/3/e060867.info).
- ✅ Tuyên bố chung năm 2024 của NES/BAD/BDNG khuyên nhân viên y tế **ủng hộ** người bệnh tin rằng mình có triệu chứng, dù bằng chứng về tình trạng này còn thiếu. [eczema.org](https://www.eczema.org.uk/news/joint-statement-on-topical-steroid-withdrawal).

**Hệ quả 🧭:** người dùng thường đã thất vọng, sợ, và đôi khi không tin bác sĩ. Công cụ phải (a) công nhận cảm giác của họ trước khi đưa lời khuyên, (b) không làm họ sợ thêm, (c) không hứa "khỏi", (d) có **đường thoát an toàn**: nếu người dùng nhắc đến ý nghĩ tự hại hoặc quá hoảng loạn, hiện thông tin hỗ trợ. Danh sách đường dây hỗ trợ ở Việt Nam đội phải tự xác minh (tôi chưa kiểm tra số nào).

---

## 4. UX: bằng chứng và nguyên tắc thiết kế

### 4.1 Bằng chứng (đều là nghiên cứu nhỏ hoặc sớm, chỉ mang tính định hướng)
- ✅ Cảnh báo y tế phụ thuộc ngữ cảnh: khảo sát vignette 2026 trên người chăm sóc thấy cảnh báo làm **tăng** tin cậy ở tình huống rủi ro cao nhưng **giảm** ở tình huống rủi ro thấp. [JMIR 2026](https://jmir.org/2026/1/e88126). Vậy cảnh báo cần tỉ lệ theo mức độ nguy cơ, không dán giống nhau ở mọi nơi.
- ✅ Giải thích tương tác (hỏi đáp) làm công cụ sàng lọc được đánh giá minh bạch và đáng tin hơn so với trang giải thích tĩnh (152 người, bản tin Penn State, chưa đọc bài gốc). [Penn State](https://www.psu.edu/news/institute-computational-and-data-sciences/story/interactivity-improves-transparency-deepens-trust).
- ✅ Câu trả lời sai giọng hoặc mơ hồ có thể gây lo âu thừa; chưa có tiêu chuẩn thống nhất cho chatbot sức khỏe tâm thần. [arXiv 2601.15412](https://arxiv.org/html/2601.15412v1).

### 4.2 Nguyên tắc 🧭 (phán đoán thiết kế, cần kiểm chứng bằng thử nghiệm với người dùng)
1. **Một việc mỗi màn hình.** Người đang lo không đọc bảng dài.
2. **Câu đầu tiên của kết quả là hành động**, không phải mô tả. Ví dụ: "Bạn nên gặp bác sĩ da liễu trong vài ngày tới", rồi mới đến lý do.
3. **Công nhận trước, hướng dẫn sau.** Một câu ngắn ghi nhận cảm giác ("Tình trạng này dễ gây lo lắng"), không dài dòng.
4. **Không có yếu tố ép mua**: không đếm ngược, không "chỉ còn X", không đánh vào nỗi sợ.
5. **Tách hẳn màn hình kết quả sức khỏe khỏi màn hình mua sắm**, có bước chuyển rõ ràng và dòng công khai "Sản phẩm của L'Oréal Dermatological Beauty".
6. **Cho người dùng quyền kiểm soát**: bỏ qua ảnh, xóa dữ liệu, thoát bất cứ lúc nào.
7. **Giải thích vì sao** ra kết quả này (đã có phần lý do), có nút "Hỏi thêm" trả lời bằng nội dung có nguồn.
8. **Chữ lớn, tương phản cao, tiếng Việt đơn giản**, hợp với điện thoại cũ; hình minh họa đủ nhiều tông da.
9. **Không dùng màu đỏ để dọa**: thẻ Đỏ vẫn phải dịu, kèm hành động cụ thể.

### 4.3 Kế hoạch nghiên cứu UX (làm được trong 2 tuần)
- **Phỏng vấn**: 5 người từng dùng kem trộn hoặc nghi ngờ da bị ảnh hưởng, qua mạng lưới PNTU đã dự kiến. Hỏi về cảm xúc, nơi họ tìm thông tin, điều họ sợ khi dùng một công cụ như vậy.
- **Thử nghiệm sử dụng**: 5 đến 8 người, kịch bản: làm Day 0, hiểu thẻ kết quả, thử kiểm tra routine, xem phần gợi ý sản phẩm.
- **Đo**: hoàn thành nhiệm vụ (có/không), thời gian, câu hỏi kiểm tra hiểu bài ("Thẻ Vàng nghĩa là gì?"), thang tin cậy 1 đến 5, mức lo lắng tự đánh giá trước và sau, câu hỏi "Bạn có cảm thấy bị thúc ép mua không?", thang SUS.
- Chỉ nói "đã thử nghiệm với N người" khi thật sự làm; ghi rõ cỡ mẫu nhỏ.

---

## 5. Bán sản phẩm: khung pháp lý và đạo đức

### 5.1 Pháp lý (chưa kết luận)
- ⚠️ Nghị định mới về quản lý mỹ phẩm (thay NĐ 93/2016) còn là **dự thảo** (bản 13/05/2026). Bộ Y tế đề xuất cấm các cụm như "trị mụn", "chữa viêm da" trong quảng cáo mỹ phẩm. [Dự thảo](https://datafiles.chinhphu.vn/cpp/files/duthaovbpl/2026/Thang5/duthaondquanlymypham.pdf), [VTC News](https://vtcnews.vn/danh-sach-cac-cum-tu-bo-y-te-de-xuat-cam-dung-khi-quang-cao-my-pham-ar944884.html). Cần xác minh bản đã ban hành.
- ⚠️ NĐ 87/2026/NĐ-CP (hiệu lực 15/05/2026) theo một nguồn có phạt quảng cáo mỹ phẩm dùng hình ảnh hoặc bài viết của bác sĩ, nhân viên y tế. Cần đọc văn bản gốc. **Hệ quả cho đội:** đừng đưa hình ảnh, lời chứng thực hay tên bác sĩ như một phần quảng cáo sản phẩm.
- ⚠️ Một bài báo ghi mốc "từ 15/2" về việc quảng cáo mỹ phẩm không được gây hiểu nhầm như thuốc; ngày và văn bản chưa xác minh.
- ✅ Thông tư 06/2011 không còn là căn cứ chắc chắn cho phần quảng cáo (xem `RESEARCH_TODO.md`).

### 5.2 Đạo đức và thiết kế
Xung đột lợi ích rõ ràng: đội đại diện cho thương hiệu bán hàng (LDB) và đồng thời nói chuyện với người đang lo về sức khỏe. Cách giảm rủi ro 🧭:
1. **Cổng an toàn**: Đỏ không có gợi ý sản phẩm; Vàng chỉ "chăm sóc dịu nhẹ chung" (làm sạch dịu, dưỡng ẩm, chống nắng), hỏi dược sĩ trước; Xanh mới có routine đầy đủ.
2. **Tiêu chí trước, sản phẩm sau**: luôn nói "tiêu chí cần có" (không hương liệu, ít hoạt chất mạnh, v.v.), rồi mới nêu sản phẩm đáp ứng. Công khai đây là sản phẩm của LDB.
3. **Ngôn từ**: chỉ nói "phù hợp với da nhạy cảm", "hỗ trợ phục hồi hàng rào bảo vệ da" ở mức mô tả chức năng; **không** nói "trị", "chữa", "hết".
4. **Minh bạch dữ liệu**: ghi rõ vì sao sản phẩm này được đề xuất (thành phần, không chứa gì).
5. **Không dùng dữ liệu sức khỏe để nhắm quảng cáo**: dữ liệu sức khỏe là dữ liệu nhạy cảm theo Luật BVDLCN 91/2025 và NĐ 356/2025 (✅ đã xác nhận ở các lượt trước). Không chia sẻ kết quả cho bên thứ ba khi chưa có đồng ý riêng.
6. Cho phép người dùng chọn **không nhận gợi ý sản phẩm**.

### 5.3 Mô hình kinh doanh (khung, không số liệu bịa)
Người dùng cuối không trả tiền. Doanh thu từ: (a) chuyển đổi sang sản phẩm LDB phù hợp, (b) nhà thuốc đối tác trả theo lượt giới thiệu, (c) dữ liệu tổng hợp ẩn danh về nhu cầu (chỉ khi có đồng ý). **[ĐIỀN: giá, tỷ lệ chuyển đổi, chi phí mỗi phiên sau khi đo thật.]**

---

## 6. Chuyên viên tư vấn combo: thiết kế

### 6.1 Ba nhãn (định nghĩa chính xác)
| Nhãn | Nghĩa | Ví dụ quy tắc |
|---|---|---|
| **NÊN** | Combo hợp lý; hoặc có thể thêm một sản phẩm để tối ưu | Chưa có kem chống nắng hoặc kem dưỡng dịu; combo gọn, ít hoạt chất |
| **KHÔNG NÊN** | Hai hoạt chất, hoặc một thành phần với tình trạng da của khách, dễ gây kích ứng hoặc vô hiệu hóa nhau | Retinoid + AHA/BHA; hương liệu khi da đang nhạy cảm |
| **TRÙNG** | Nhiều sản phẩm cùng chức năng, nên giảm hoặc cách ngày | Hai sản phẩm tẩy tế bào chết, hai sản phẩm retinoid |

### 6.2 Bảng quy tắc ban đầu và mức bằng chứng
(Phần lớn là ý kiến chuyên gia, chưa có thử nghiệm đối chứng; tôi **không tìm thấy** nghiên cứu nào đo trực tiếp kích ứng cộng dồn khi bôi chồng nhiều sản phẩm tiêu dùng.)

| Quy tắc | Nhãn | Bằng chứng |
|---|---|---|
| Retinoid + AHA/BHA cùng lúc hoặc cùng đêm | Không nên | ⚠️ Nhiều nguồn chuyên gia: hại hàng rào da, đỏ, khô. [British Skin Foundation](https://www.britishskinfoundation.org.uk/resources/which-pharmaceutical-skincare-you-shouldnt-mix-and-why) |
| Benzoyl peroxide + tretinoin (một số retinoid có thể bị bất hoạt; adapalene thì không) | Không nên (tretinoin) / ổn (adapalene) | ⚠️ Chuyên gia; nguồn gốc nghiên cứu chưa trích dẫn. Cần xác minh trước khi dùng. |
| Vitamin C + AHA/BHA (pH thấp, châm chích) | Không nên | ⚠️ Chuyên gia |
| Vitamin C + benzoyl peroxide | Không nên cùng lúc | ⚠️ Chuyên gia |
| Vitamin C nồng độ trên 20% dễ kích ứng hơn | Cảnh báo | ⚠️ Một nghiên cứu được trích trong bài báo, chưa kiểm chứng |
| Vitamin C + vitamin E | Hợp | ⚠️ Nguồn phổ thông |
| Hương liệu, tinh dầu, bạc hà, cồn, hamamelis, axit tẩy tế bào, benzoyl peroxide với da nhạy cảm kiểu trứng cá đỏ | Không nên | ✅ AAD cho trứng cá đỏ: ưu tiên sản phẩm **không hương liệu** (không phải chỉ "unscented"), tránh glycolic, lactic, salicylic, benzoyl peroxide, cồn. [AAD](https://www.aad.org/rosacea-skin-tips) |
| Chu trình đơn giản: sữa rửa mặt dịu, kem dưỡng, chống nắng SPF 30+ | Nên | ✅ AAD, cùng nguồn |
| Hai sản phẩm cùng loại hoạt chất (2 retinoid, 2 AHA...) | Trùng | 🧭 Hợp lý nhưng chưa có nguồn thử nghiệm |
| Thêm từng hoạt chất một, ngưng khi châm chích, đỏ kéo dài | Hướng dẫn chung | ⚠️ Chuyên gia |

**Với người nghi da nhiễm corticoid (🧭 chưa có hướng dẫn chính thức):** áp dụng chế độ **thận trọng nhất**: mọi hoạt chất kích ứng (retinoid, axit tẩy tế bào, benzoyl peroxide, vitamin C pH thấp, hương liệu) mặc định là *Không nên* cho đến khi bác sĩ cho phép. Đây là lựa chọn an toàn và cần bác sĩ duyệt.

### 6.3 Dữ liệu thành phần
| Nguồn | Dùng để | Lưu ý |
|---|---|---|
| ✅ [CosIng](https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-ingredient-database_en) (Ủy ban châu Âu) | Tên INCI chuẩn, chức năng, tình trạng quy định | Có thể xuất CSV theo hướng dẫn cũ (2018), giao diện hiện tại cần kiểm tra. Có trong danh sách ≠ được phép dùng |
| ✅ Quy định (EU) 2023/1545 về chất gây dị ứng hương liệu: danh sách bắt buộc ghi nhãn mở rộng lên hơn 80 chất; hạn bán sản phẩm cũ đến 31/07/2028 | Gắn cờ hương liệu gây dị ứng | Các nguồn khác nhau về số lượng (56 chất mới, 45 thêm, 17 thay, 10 xóa); lấy số liệu từ [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2023/1545) |
| ✅ [Open Beauty Facts](https://world.openbeautyfacts.org/data) | Thành phần theo mã vạch | Giấy phép ODbL (chia sẻ tương tự, ghi công); tài liệu của họ cảnh báo chưa nên dựa vào cho phân tích dị ứng/thành phần. Dữ liệu sản phẩm Việt Nam có thể thưa |
| ⚠️ Phiếu công bố mỹ phẩm (Cục Quản lý Dược) | Xác nhận sản phẩm đã công bố | Tra cứu cần tài khoản; tôi **không tìm thấy** cơ sở dữ liệu thành phần công khai. Cần kiểm tra dav.gov.vn |
| Bảng tự biên soạn của đội | Gán nhóm chức năng (retinoid, AHA, BHA, BPO, vitamin C, hương liệu...) cho khoảng 150 đến 300 thành phần phổ biến | Cần một dược sĩ hoặc chuyên gia mỹ phẩm duyệt; ghi nguồn cho từng dòng |

### 6.4 Nhập liệu và kiến trúc (🧭)
1. **Nhập**: dán hoặc gõ danh sách INCI, hoặc chụp nhãn (OCR). Đề xuất **làm dán/gõ trước**; OCR để sau.
2. **OCR**: tôi không tìm thấy nghiên cứu đo độ chính xác của OCR trên nhãn mỹ phẩm kết hợp LLM; các mẫu thử (Tesseract/EasyOCR + so khớp mờ với danh sách INCI bằng khoảng cách Levenshtein) chưa có số đo. Nếu dùng, phải tự đo trên 30 đến 50 ảnh nhãn thật.
3. **Chuẩn hóa**: tách chuỗi, so khớp mờ với danh sách INCI, gắn nhóm chức năng. **Thành phần không nhận ra** phải hiển thị "chưa nhận diện" và không được kết luận "an toàn".
4. **Quy tắc, không phải LLM, quyết định nhãn** (đúng nguyên tắc của dự án). LLM chỉ viết lời giải thích có dẫn nguồn quy tắc, qua cùng bộ lọc từ cấm và kiểm tra tiếng Việt.
5. **Đánh giá**: bộ 30 combo mẫu do chuyên gia gán nhãn đúng, đo tỉ lệ khớp; đây là thước đo "chính xác" thật cho slide.
6. **Giới hạn phải ghi**: danh sách INCI không cho biết nồng độ nên chỉ phân tích được "có mặt", không phải mức độ; cảnh báo rõ.

### 6.5 Làm sao để nối với bán hàng
Nhãn **NÊN** ("thêm một sản phẩm để tối ưu") là điểm tự nhiên nhất để gợi ý sản phẩm: kết quả phải nêu *loại* sản phẩm cần (ví dụ "kem dưỡng không hương liệu") trước, rồi mới liệt kê sản phẩm LDB phù hợp theo bảng thành phần của chính nó, đi qua cùng bộ quy tắc (một sản phẩm LDB có hương liệu thì **không** được gợi ý cho người dùng trong chế độ thận trọng).

---

## 7. Lộ trình 18 ngày đến 15/01/2027 (🧭)

| Ngày | Việc | Ai |
|---|---|---|
| 28/12 đến 31/12 | Chốt phạm vi (mục 1); hẹn 5 người phỏng vấn UX; hẹn bác sĩ/dược sĩ (dùng `QUESTIONS_FOR_EXPERTS.pdf` và các câu ở mục 9) | Cả đội |
| 28/12 đến 02/01 | Bảng thành phần (150 đến 300 dòng, có nguồn) và quy tắc combo | Data Engineer + AI Engineer |
| 02/01 đến 05/01 | Code bộ phân tích combo + test (cùng khuôn với `src/engine.js`) và trang nhập liệu | AI Engineer |
| 03/01 đến 08/01 | Phỏng vấn UX, thử nghiệm prototype | Data Analyst + cả đội |
| 05/01 đến 10/01 | Màn hình gợi ý sản phẩm (có cổng an toàn); nội dung "thói quen hỗ trợ" | AI Engineer + Data Analyst |
| 10/01 đến 13/01 | Đo độ chính xác trên 30 combo; sửa theo phản hồi bác sĩ và người dùng | Cả đội |
| 13/01 đến 15/01 | 3 slide, video, rà lại mọi con số có nguồn | Cả đội |

**Rủi ro lịch:** nếu bác sĩ không trả lời kịp, ghi rõ trên slide "quy tắc đang chờ thẩm định lâm sàng" và dùng chế độ thận trọng.

---

## 8. Tác động đến tiêu chí chấm
- **Innovative**: kết hợp sàng lọc, theo dõi, và kiểm tra routine bằng quy tắc minh bạch.
- **Inclusive**: chọn lựa chọn "da sạm/xám", đo chất lượng ảnh theo tông da, ngôn từ dịu, tiếng Việt đơn giản.
- **Sustainable**: kiểm tra routine giúp giảm lãng phí sản phẩm trùng lặp (ý này 🧭, cần số liệu mới nói được "giảm bao nhiêu").
- **Feasible**: bản chạy được, có test; phần chưa làm ghi rõ.
- **Scalable**: bảng thành phần và quy tắc tách khỏi code, đổi theo từng thị trường.

---

## 9. Câu hỏi bổ sung cho chuyên gia
1. (Dược sĩ/bác sĩ) Với da nghi nhiễm corticoid, nhóm thành phần nào là *tuyệt đối không*, nhóm nào *chấp nhận được*?
2. (Dược sĩ) Bảng quy tắc ở mục 6.2: dòng nào sai hoặc thiếu? Benzoyl peroxide với retinoid: nguồn nào đáng tin?
3. (Bác sĩ) Có nên cho gợi ý sản phẩm ở thẻ Vàng không? Nếu có thì chỉ nhóm nào (sữa rửa mặt, dưỡng ẩm, chống nắng)?
4. (Chuyên viên dinh dưỡng) Lời khuyên lối sống ở mục 2 có an toàn không? Có gì nên bỏ?
5. (Tâm lý) Cách nói với người đang lo lắng, và thông tin hỗ trợ khi có dấu hiệu khủng hoảng ở Việt Nam.
6. (Pháp chế) Gợi ý sản phẩm của một thương hiệu trong công cụ tham khảo sức khỏe có bị coi là quảng cáo mỹ phẩm không, và cần ghi gì?

---

## 10. Những gì chưa kiểm chứng
- Mọi quy tắc tương tác ở mục 6.2 ngoài AAD cho trứng cá đỏ: là ý kiến chuyên gia hoặc bài báo phổ thông, chưa có nghiên cứu gốc; phải nhờ chuyên gia duyệt.
- Con số 68% giảm kích ứng retinoid với kỹ thuật "kẹp" (sandwich) xuất hiện ở một blog thương hiệu, **không kiểm chứng được**: đừng dùng.
- Nội dung dự thảo và hiệu lực của NĐ mỹ phẩm mới, NĐ 87/2026: cần văn bản gốc.
- Các nghiên cứu UX ở mục 4.1 là cỡ mẫu nhỏ, và một số tôi chỉ đọc bản tóm tắt.
- Chưa tìm được bằng chứng về dinh dưỡng cho da nhiễm corticoid, và chưa tìm được nghiên cứu đo kích ứng cộng dồn khi bôi chồng nhiều sản phẩm.
