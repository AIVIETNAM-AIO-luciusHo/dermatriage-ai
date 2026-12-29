# Nghiên cứu UI/UX của L'Oréal Dermatological Beauty (LDB) để nâng cấp chức năng hiện có

Ngày: 30/12/2026. Nguồn đến từ kết quả tìm kiếm tóm tắt, **chưa mở và kiểm tra từng trang chính thức**. Chưa có tài liệu thương hiệu chính thức nào được tìm thấy; mọi mã màu/phông bên dưới là **ước lượng không chính thức**.
Chưa biết: hệ thống nội bộ cụ thể mà dự án sẽ nâng cấp (xem mục 6).

## 1. Công cụ da liễu số hiện có của L'Oréal (đối tượng để nâng cấp hoặc tương thích)

| Công cụ | Điều tìm thấy | Nguồn |
|---|---|---|
| **La Roche-Posay Effaclar Spotscan / Spotscan+** | Dành cho da dễ mụn. Mở bằng liên kết hoặc quét mã QR (trên máy tính thì quét mã bằng điện thoại). Chụp selfie (có nơi 3 ảnh: giữa, trái, phải). Trả về điểm mụn 0 đến 4+, đếm và định vị tổn thương, rồi routine Effaclar cá nhân hóa. Có "Skin Diary" theo dõi bằng ảnh theo thời gian. Spotscan+ Coach thêm huấn luyện và hỗ trợ tinh thần. Ghi rõ "không thay thế lời khuyên của chuyên gia y tế". | [La Roche-Posay UK](https://www.laroche-posay.co.uk/en_GB/how-does-effaclar-spot-scan-work.html), [L'Oréal](https://www.loreal.com/en/articles/science-and-technology/la-roche-posay-spotscan/), [Coach](https://www.loreal.com/en/articles/science-and-technology/spotscan-coach) |
| **Vichy SkinConsultAI** (ra mắt 01/2019, Canada) | Xây trên thuật toán ModiFace: một selfie → đánh giá da. Huấn luyện trên khoảng 6.000 ảnh lâm sàng và hơn 4.500 selfie điện thoại. | [L'Oréal](https://www.loreal.com/en/news/research-innovation/loreal-and-modiface-an-artificial-intelligencepowered-skin-diagnostic), [FashionNetwork](https://us.fashionnetwork.com/news/L-Oreal-launches-AI-powered-digital-skin-diagnostic,1069863.html) |
| **Skin Genius** (L'Oréal Paris) | Hỏi tuổi và loại da, ước tính tuổi da, phân tích, gợi ý sản phẩm. Trang thông báo ghi ảnh chỉ dùng để phân tích rồi xóa tự động; đồng ý là điều kiện để dùng. | [L'Oréal](https://www.loreal.com/fr/articles/science-et-technologie/skin-genius-loreal-paris/), [Thông báo](https://www.lorealparisusa.com/skin-genius-information-notice) |
| **CeraVe** | Không thấy ứng dụng chẩn đoán. Giọng thương hiệu: "Developed with Dermatologists", "Like a derm"; trang tối giản, nền trắng; một bài phê bình UX chỉ ra luồng mua phải nhảy sang trang bên thứ ba. Có công bố trang khả năng tiếp cận (EN 301 549). | [CeraVe UK](https://www.cerave.co.uk/about-cerave/developed-with-dermatologists), [bài phê bình](https://medium.com/marketing-in-the-age-of-digital/navigating-beautiful-skin-ux-of-cerave-b1f86ddfbb25), [accessibility](https://cerave.com/accessibility-statement) |
| **La Roche-Posay Việt Nam** | Trang `larocheposay.vn` có nhắc Spotscan+. **Chưa xác nhận** công cụ có chạy ở Việt Nam hay không. | [larocheposay.vn](https://larocheposay.vn/event/when-we-look-at-skin-we-see-people) |

Cần tự kiểm tra: mở thẳng `larocheposay.vn`, thử Spotscan+ trên điện thoại và chụp lại từng màn hình. Đó là nguồn UI đáng tin hơn mọi bài viết.

## 2. Những mẫu thiết kế L'Oréal đã dùng, nên kế thừa
1. **Chuyển từ máy tính sang điện thoại bằng mã QR.** Quen thuộc với người dùng Spotscan.
2. **Một luồng ngắn, kết quả trong vài phút**: ảnh/câu hỏi → điểm hoặc mức → bước tiếp theo.
3. **Điểm theo thang rõ (0 đến 4+)** thay vì phần trăm mơ hồ. Dự án dùng 3 mức Xanh/Vàng/Đỏ, cùng ý.
4. **Nhật ký da theo thời gian.** Tương ứng với theo dõi ngày 3/7/14 của dự án.
5. **Huấn luyện kèm hỗ trợ tinh thần** (Spotscan+ Coach). Tương ứng nguyên tắc UX "công nhận cảm giác" cho người đang lo lắng.
6. **Câu miễn trừ nằm ngay trong công cụ** ("không thay thế chuyên gia y tế").
7. **Giọng da liễu:** "phát triển cùng bác sĩ da liễu", ngôn ngữ y khoa đơn giản, nền trắng, ít trang trí.

## 3. Khác biệt cần nói rõ với L'Oréal (vì sao đây là "nâng cấp", không phải bản sao)
- Spotscan nhắm **mụn** và trả về **routine mỹ phẩm**. DermaTriage nhắm **nghi ngờ da bị ảnh hưởng bởi corticoid** và trả về **bước chuyển tuyến** (dược sĩ/bác sĩ), không bán hàng với mức Đỏ.
- Spotscan phân tích ảnh bằng AI. DermaTriage quyết định bằng **câu hỏi + quy tắc có nguồn**; ảnh chỉ để theo dõi, không để chẩn đoán.
- Thêm **kiểm tra combo thành phần** (Nên / Không nên / Trùng), L'Oréal chưa thấy có trong các công cụ trên.
Câu nói an toàn: "bổ sung cho công cụ hiện có ở chỗ mà công cụ da liễu cho mụn chưa phủ tới", không nói "tốt hơn Spotscan".

## 4. Riêng tư và công bằng: mức L'Oréal đang công khai
- Skin Genius ghi: ảnh chỉ dùng cho phân tích và xóa sau đó; đồng ý là điều kiện để dùng. Một trang khác của L'Oréal Paris nói selfie không bao giờ được lưu. Hai câu không hoàn toàn khớp, có thể ứng với các công cụ khác nhau.
- Ảnh khuôn mặt độ phân giải cao có thể bị coi là dữ liệu sinh trắc ở một số luật. Dự án giữ ảnh ngay trên điện thoại, đây là lợi thế để nêu.
- Chưa tìm thấy kiểm toán thiên lệch theo tông da do L'Oréal công bố. Kết quả đo công bằng cổng ảnh của dự án (A4) là điểm có thể khác biệt, **sau khi có số liệu thật**.
- Thang Fitzpatrick tạo ra cho độ nhạy nắng, không cho chụp ảnh; nên ghi rõ giới hạn khi dùng nó để chia nhóm.

## 5. Đề xuất UI cho phần nâng cấp (áp dụng lên hệ thống có sẵn)
**Nguyên tắc: dùng thành phần và token của hệ thống thật khi có; những gì dưới đây chỉ là giá trị tạm.**
1. **Khung:** nền trắng, khoảng trắng rộng, một màu nhấn (xanh lam/xanh ngọc kiểu dược mỹ phẩm; dự án đang dùng `#0F6E6E`). Mã màu LRP trích từ bên thứ ba chỉ là ước lượng; lấy từ bộ nhận diện chính thức.
2. **Phông:** dùng phông của hệ thống có sẵn; nếu chưa có, phông không chân dễ đọc trên điện thoại phổ thông. Phông logo La Roche-Posay là nghệ thuật riêng, không dùng được.
3. **Màn hình kết quả:** thẻ lớn một màu (Xanh/Vàng/Đỏ) + **một câu hành động đầu tiên** + lý do + nút chính ("Tìm nhà thuốc/bác sĩ" cho Vàng/Đỏ). Không dùng màu làm tín hiệu duy nhất: kèm biểu tượng và chữ (khả năng tiếp cận).
4. **Luồng:** QR từ trang web của hãng → điện thoại → 5 câu hỏi (mỗi màn một câu) → thẻ kết quả → "Nhật ký da" (3/7/14).
5. **Nút mua hàng tách khỏi màn hình sức khỏe**, và ẩn hoàn toàn với mức Đỏ.
6. **Đồng ý và xóa dữ liệu:** màn hình đồng ý ngắn, nút "xóa dữ liệu của tôi" luôn thấy được. Dữ liệu sức khỏe là nhạy cảm theo luật Việt Nam.
7. **Khả năng tiếp cận:** tương phản chữ ≥ 4,5:1, cỡ chữ cơ sở ≥ 16px, nút ≥ 44px, hỗ trợ đọc màn hình (WCAG 2.2 AA). CeraVe công bố theo EN 301 549, nên đây là mức kỳ vọng hợp lý. Dự án nên tự kiểm bằng công cụ (axe/Lighthouse) trước khi nộp.
8. **Giọng văn tiếng Việt:** dịu, ngắn, không "bạn bị…", không hứa khỏi. Đã có bộ lọc đầu ra.

## 6. Câu hỏi cần xác nhận với bạn/công ty (tôi chưa biết)
1. "Hệ thống có sẵn" là gì: ứng dụng/website của thương hiệu nào (La Roche-Posay, CeraVe, Vichy, SkinCeuticals), hay công cụ nội bộ cho nhân viên tư vấn?
2. Có bộ thiết kế chính thức (Figma, design system, mã màu, phông) được phép dùng không? Nếu có, tôi sẽ thay token tạm bằng token thật.
3. Công nghệ giao diện hiện tại (React/Vue/Flutter/web thuần)? Dự án đang dùng HTML + JS thuần, không build.
4. Đối tượng chính: người tiêu dùng tự dùng, hay dược sĩ/chuyên viên tư vấn dùng cho khách?
5. Có ràng buộc pháp lý/thương hiệu về dùng tên thương hiệu và hình ảnh bác sĩ không?

## 7. Việc nên làm tiếp (tôi có thể làm khi có câu trả lời)
- Làm lại `index.html` và `combo.html` theo token thật, màn hình mỗi câu một trang, thẻ kết quả có biểu tượng + nút chính.
- Chạy kiểm tra khả năng tiếp cận tự động và sửa lỗi.
- Dựng 4 màn hình mẫu (Figma-style) cho slide/tài liệu.
