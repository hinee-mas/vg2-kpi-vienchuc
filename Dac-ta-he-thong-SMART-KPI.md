# Đặc tả hệ thống SMART KPI 2026 Vĩnh Gia 2

Cập nhật: 22/12/2026. Căn cứ: Quy chế đánh giá, xếp loại chất lượng viên chức và người lao động (QĐ của Hiệu trưởng ngày 25/11/2026), Nghị định 233/2026/NĐ-CP, Công văn 5912/UBND-TH ngày 20/11/2026 của UBND tỉnh An Giang; mẫu phiếu Phụ lục II NĐ 233/2026.

## Kiến trúc
- Máy chủ: Google Apps Script gắn Google Trang tính riêng tư (tệp `Code.gs`, `DanhMuc.gs`).
- Giao diện: một tệp `index.html` trên Vercel, địa chỉ máy chủ trong `config.js`.
- Kỳ: Học kỳ 1 năm học 2026–2027 (chấm tháng 01/2027), Quý 1–4/2027; xếp loại năm tổng hợp từ các kỳ (Điều 11), kết quả kỳ dùng để theo dõi (Điều 14).

## Chấm điểm
- 100 điểm = Phần A 30 (Điều 5; nhóm I 15, II 10, III 5) + Phần B 70.
- Phần B viên chức không quản lý (Phụ lục 2): 1.1 (15), 1.2 (10), 2.1 (15), 2.2 (10), 3.1 (15), 3.2 (5).
- Phần B viên chức quản lý — HT, PHT, tổ trưởng, tổ phó, tổ trưởng văn phòng (Phụ lục 3): I.1–I.4 (8/8/6/3), II.1–II.4 (10/7/4/4), III.1–III.4 (3 mỗi tiêu chí), IV.1–IV.4 (3/2/2/1).
- Người lao động hợp đồng vận dụng Phụ lục 2 (Điều 12).
- Xếp loại (Điều 8): ≥90 xuất sắc; 70–<90 tốt; 50–<70 hoàn thành; <50 hoặc khoản 4 không hoàn thành; cảnh báo tỷ lệ xuất sắc >20% (25% nếu trường xuất sắc). Chưa đủ 06 tháng không xếp loại (Điều 9).
- Tiêu chí định lượng Phần B tự quy đổi từ nhiệm vụ đã duyệt, không nhập tay.

## Trục nhiệm vụ
- Giáo viên 7 nhóm (GV01 giảng dạy; GV02 kiểm tra, đánh giá; GV03 giáo dục, quản lý học sinh; GV04 sinh hoạt chuyên môn; GV05 tự học, bồi dưỡng; GV06 hoạt động chung; GV07 phát sinh — tự tính vào tiêu chí 1.2). Giáo viên kiêm tổ trưởng thêm TT01–TT03 (10 nhóm). Mỗi nhóm gắn 7 chỉ số KPI giáo viên.
- Quy trình: đăng ký → tổ trưởng duyệt → HT phê duyệt → nộp (link minh chứng, báo cáo, số sản phẩm) → chốt tiến độ → nghiệm thu chất lượng (số sản phẩm đạt, biên bản) → viên chức xác nhận.
- Nhiệm vụ cấp thẩm quyền giao: bắt buộc tải thông báo kết luận/biên bản; duyệt ngay.
- Thay đổi nhiệm vụ tự cập nhật điểm Phần B đã lưu của người thực hiện và của tổ trưởng/HT/PHT phụ trách.

## Phiếu và xuất phiếu
- Phiếu dạng bảng như phụ lục + mục I–IV như mẫu Phụ lục II; mỗi nhóm tiêu chí chọn mức bắt buộc link minh chứng.
- Mọi tài khoản có phiếu (kể cả HT) tự xuất phiếu Word đúng mẫu Phụ lục II, kèm bảng chấm chi tiết và danh sách nhiệm vụ; HT/quản trị xuất hàng loạt .zip; In/Ctrl+P in đúng mẫu.

## Hạn và khóa
- Mặc định: tự đánh giá đến ngày 05 tháng kế tiếp sau kỳ; phê duyệt đến ngày 05 tháng tiếp theo nữa; quản trị sửa được từng kỳ. Quá hạn tự khóa; quản trị mở lại từng người (ghi lý do).

## Phân quyền (Điều 10)
- Quản trị: tài khoản, kỳ/hạn, vị trí việc làm, nhật ký, mở lại, xem và xuất phiếu; không duyệt, chấm, xếp loại.
- HT: phê duyệt, giao việc, chấm, quyết định xếp loại; tự đánh giá để nộp UBND xã, không tự xếp loại mình.
- PHT: giao việc, nhận xem xét, trả bổ sung. Tổ trưởng: duyệt, nghiệm thu, chấm và đề xuất cho tổ. Viên chức: dữ liệu của mình. Không ai tự chấm mình; quyền kiểm tra ở máy chủ.

## Tài khoản, hiệu năng
- Mật khẩu băm SHA-256 có salt; đổi mật khẩu mặc định lần đầu; khóa 10 phút sau 5 lần sai. Cấp lại mật khẩu một người/nhiều người/toàn bộ (gõ RESET), hủy phiên đang mở.
- Đăng nhập trả luôn dữ liệu Trang chủ; đọc không khóa; bộ nhớ tạm máy chủ 3 phút, tự xóa khi có ghi; ghi theo tên cột; ngày theo múi giờ trang tính.

## Điểm nhà trường cần quyết định
1. Quy tắc tổng hợp điểm năm (hiện: trung bình cộng các kỳ).
2. Ngày chính xác của hạn phê duyệt (hiện: ngày 05 tháng thứ hai sau kỳ).
3. Phạm vi phụ trách của từng phó hiệu trưởng (hiện: toàn trường).
