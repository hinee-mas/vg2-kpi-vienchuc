# Đặc tả hệ thống SMART KPI 2026 Vĩnh Gia 2

Cập nhật: 27/12/2026. Căn cứ: Quy chế đánh giá, xếp loại chất lượng viên chức và người lao động (QĐ của Hiệu trưởng ngày 25/11/2026), Nghị định 233/2026/NĐ-CP, Công văn 5912/UBND-TH ngày 20/11/2026 của UBND tỉnh An Giang; mẫu phiếu Phụ lục II NĐ 233/2026.

## Kiến trúc
- Máy chủ: Google Apps Script gắn Google Trang tính riêng tư (tệp `Code.gs`, `DanhMuc.gs`).
- Giao diện: một tệp `index.html` trên Vercel, địa chỉ máy chủ trong `config.js`.
- Kỳ: Quý 4/2026 và Học kỳ 1 năm học 2026–2027 (một kỳ chung, mã HK1-2026-2027, 05/09–31/12/2026), Quý 1–4/2027; xếp loại năm tổng hợp từ các kỳ (Điều 11), kết quả kỳ dùng để theo dõi (Điều 14).

## Chấm điểm
- 100 điểm = Phần A 30 (Điều 5; nhóm I 15, II 10, III 5) + Phần B 70.
- Phần B viên chức không quản lý (Phụ lục 2): 1.1 (15), 1.2 (10), 2.1 (15), 2.2 (10), 3.1 (15), 3.2 (5).
- Phần B viên chức quản lý — HT, PHT, tổ trưởng, tổ phó, tổ trưởng văn phòng (Phụ lục 3): I.1–I.4 (8/8/6/3), II.1–II.4 (10/7/4/4), III.1–III.4 (3 mỗi tiêu chí), IV.1–IV.4 (3/2/2/1).
- Người lao động hợp đồng vận dụng Phụ lục 2 (Điều 12).
- Xếp loại (Điều 8): ≥90 xuất sắc; 70–<90 tốt; 50–<70 hoàn thành; <50 hoặc khoản 4 không hoàn thành; cảnh báo tỷ lệ xuất sắc >20% (25% nếu trường xuất sắc). Chưa đủ 06 tháng không xếp loại (Điều 9).
- Tiêu chí định lượng Phần B tự quy đổi từ nhiệm vụ đã duyệt, không nhập tay.

## Trục nhiệm vụ
- Giáo viên 7 nhóm (GV01 giảng dạy; GV02 kiểm tra, đánh giá; GV03 giáo dục, quản lý học sinh; GV04 sinh hoạt chuyên môn; GV05 tự học, bồi dưỡng; GV06 hoạt động chung; GV07 phát sinh — tự tính vào tiêu chí 1.2). Giáo viên kiêm tổ trưởng thêm TT01–TT03 (10 nhóm). Mỗi nhóm gắn 7 chỉ số KPI giáo viên.
- Quy trình (từ 29/12/2026, duyệt MỘT cấp): đăng ký → cấp trên trực tiếp duyệt là xong (tổ viên: tổ trưởng; tổ trưởng: PHT; PHT: HT; thiếu cấp nào thì HT duyệt thay) → nộp (link minh chứng, báo cáo, số sản phẩm) → chốt tiến độ → nghiệm thu chất lượng (số sản phẩm đạt, biên bản) → viên chức xác nhận.
- Nhiệm vụ Chi đoàn: MỘT nhóm chung, không tách mã theo chức vụ Đoàn, gộp vào nhiệm vụ của mọi người có cột Doan trong NhanSu (BT, PBT, UV, DV; chỉ để ghi chức vụ). Mã lưu nội bộ DV01, không hiện trên giao diện. Duyệt như nhiệm vụ khác, do cấp trên trực tiếp; Bí thư không có quyền duyệt riêng.
- Giáo viên chủ nhiệm (cột CN của NhanSu = tên lớp, quản trị phân công ở Tài khoản): CỘNG THÊM 5 nhóm CN01–CN05 vào 7 nhóm giáo viên, theo điểm b khoản 2 và khoản 3 Điều 26 Điều lệ kèm Thông tư 15/2026/TT-BGDĐT. Mỗi lớp một GVCN. CN06 và vị trí chính "CN" là cách cũ, chỉ giữ cho nhiệm vụ đã đăng ký.
- Tổ trưởng Tổ Văn phòng: cộng thêm TVP01–TVP03 (Điều 14 Điều lệ).
- Giáo viên làm Tổng phụ trách Đội (Huỳnh Thanh Phước) hoặc Phụ trách hoạt động Đội (Nguyễn Minh Triết), nhận biết theo chức vụ: cộng thêm TPT01–TPT03.
- Ba nhóm vị trí việc làm theo Nghị định 232/2026/NĐ-CP (cột Nhom của ViTri): quản lý (HT, PHT, TT, TP; Tổ trưởng Tổ Văn phòng là tương đương); chuyên môn, nghiệp vụ (GV, CN, thư viện); hỗ trợ (văn thư, kế toán, thiết bị, y tế, tư vấn học sinh, bảo vệ). Bảo vệ là lao động hợp đồng, tạm xếp nhóm hỗ trợ.
- Bản nâng cấp 2026-12-27j: điền chủ nhiệm 24 lớp (20 lớp tiểu học; 6A Thái Tú Linh, 7A Lưu Ngọc Xuân, 8A Nguyễn Thị Bích Hợp, 9A Mạc Tố Nguyên) theo Danh sách nhân sự 52 người (DS_CN), chỉ điền ô trống, không trùng lớp, tên khớp nhiều người thì báo lại, không đoán.
- Nhân sự toàn trường 52 người: quản lý 3 (HT 1, PHT 2); chuyên môn, nghiệp vụ 41 (tiểu học 33, THCS 6, thư viện 2); hỗ trợ 8 (văn thư 1, kế toán 1, thiết bị – CNTT 1, y tế 1, tư vấn và hỗ trợ 2, bảo vệ 2). Kiêm nhiệm không cộng trùng.
- Danh mục 13 vị trí (DanhMuc.gs, trang NhomKPI): mỗi nhóm có cột CongViec (công việc cụ thể) và SanPham; hàm capNhatDanhMuc cập nhật trang tính, giữ nguyên dòng nhà trường tự sửa. Thông tư 20/2023 đã được thay bằng Thông tư 100/2026/TT-BGDĐT (30/11/2026). Công việc của nhân viên là bản soạn theo Điều 14, 27 Điều lệ và bản mô tả vị trí việc làm tham khảo, cần nhà trường rà soát.
- Đăng ký: chọn sản phẩm từ danh sách xổ xuống của nhóm (tách từ cột SanPham của NhomKPI, thêm được sản phẩm khác); chọn bao nhiêu sản phẩm thì số lượng là bấy nhiêu và có bấy nhiêu ô minh chứng (cột SPCT của CongViec: [{t,u}]). Nhiệm vụ đăng ký trước 27/12/2026 không có SPCT, vẫn nộp theo cách cũ.
- Người chấm tiến độ, chất lượng: hệ thống tự điền theo phân cấp và khóa; máy chủ bỏ qua giá trị gửi lên.
- Việc đột xuất kèm theo (Có/Không): chọn Có thì nhập tên việc và tải minh chứng; lưu thành nhiệm vụ phát sinh riêng, tính ở tiêu chí 1.2.
- Duyệt nhiệm vụ và Nghiệm thu sản phẩm: danh sách theo tên từng người; bấm tên mở bảng nhiệm vụ của người đó, duyệt hoặc chốt tiến độ nhiều nhiệm vụ một lần (cvNhieu, chỉ trong phạm vi một người), nghiệm thu chất lượng vẫn làm từng nhiệm vụ; có nút chuyển người tiếp theo.
- Nhiệm vụ cấp thẩm quyền giao: bắt buộc tải thông báo kết luận/biên bản; duyệt ngay.
- Thay đổi nhiệm vụ tự cập nhật điểm Phần B đã lưu của người thực hiện và của tổ trưởng/HT/PHT phụ trách.

## Phiếu và xuất phiếu
- Phiếu dạng bảng như phụ lục + mục I–IV như mẫu Phụ lục II. Tải minh chứng ngay tại từng nhóm tiêu chí của phiếu: nhóm tính từ nhiệm vụ (số lượng, chất lượng, tiến độ) tải theo từng sản phẩm, lưu chung một chỗ với trang Nhiệm vụ; Phần A và các nhóm chấm mức tải trực tiếp cho nhóm (cột MCNhom). Gửi phiếu cần có minh chứng.
- Khung "Điểm Phần B được tính như thế nào?" đặt giữa, ngay dưới tiêu đề Phần B, không in: bảng 3 cột (phần điểm, đếm cái gì, ví dụ bằng số cụ thể), không nhắc đến Hiệu trưởng; dưới mỗi tiêu chí ghi phép chia và các bậc điểm, bậc đang đạt được tô đậm; cột điểm ghi điểm và số liệu (ví dụ 9/10 sản phẩm = 90%) hoặc "Chưa tính" kèm lý do. Đầu phiếu chỉ còn họ tên, trạng thái, điểm và một dòng nhắc việc; nút xuất, in ở cuối phiếu.
- Mọi tài khoản có phiếu (kể cả HT) tự xuất phiếu Word đúng mẫu Phụ lục II, kèm bảng chấm chi tiết và danh sách nhiệm vụ; HT/quản trị xuất hàng loạt .zip; In/Ctrl+P in đúng mẫu.
- Xuất tổng hợp nhiệm vụ đăng ký của một kỳ thành 1 file Excel (nvAll, xuatNV; 30/12/2026): 3 trang Nhiệm vụ đăng ký, Theo từng người (có cả người chưa đăng ký), Theo tổ. Quản trị ở Kỳ và hạn nộp (chọn kỳ); quản trị, HT, PHT, tổ trưởng ở Tổng hợp, xếp loại (tổ trưởng chỉ lấy tổ mình).

## Hạn và khóa
- Quy tắc chung: ngày 05 tháng đầu quý hoàn thành đánh giá quý trước (cả tự đánh giá và cấp trên) và đăng ký xong nhiệm vụ quý mới. Quản trị sửa được từng mốc của từng kỳ.
- Kỳ "Quý 4/2026" riêng của bản cũ đã gộp vào kỳ chung (Loai = gop, ẩn khỏi danh sách, không xóa dòng).
- Quản trị xem danh sách chưa đăng ký ở Kỳ và hạn nộp, mở lại riêng phần đăng ký cho từng người hoặc nhiều người (cột MoDKDen của PhieuDG, ghi lý do).
- Riêng đợt đầu (đặt lại 29/12/2026): Quý 4/2026–HK1 đăng ký nhiệm vụ, sản phẩm 31/12/2026–04/01/2027; tự chấm, tự xếp loại 05–08/01/2027; mọi sản phẩm tự đăng ký chung hạn nộp 08/01/2027 (người dùng không chọn hạn).
- Hết hạn tự chấm: tài khoản chưa gửi phiếu bị khóa; quản trị mở riêng từng người ở Quản trị → Kỳ và hạn nộp → "Chưa hoàn thành phiếu tự chấm" (chuaTC, moNhap; ghi lý do, ngày mở đến).
- Mốc Quý 1/2027 (chốt 30/12/2026): đăng ký nhiệm vụ, sản phẩm 08–10/01/2027, đánh giá đến 05/04/2027.
- Kỳ không ghi ngày mở đăng ký (Quý 2–4/2027) thì mở từ ngày đầu kỳ đến ngày 05 tháng đầu quý; kỳ chưa bắt đầu thì không đăng ký, không tự chấm được. Người dùng chỉ thấy kỳ đang diễn ra và kỳ mở đăng ký trong 31 ngày tới; quản trị thấy mọi kỳ (sửa lỗi 30/12/2026).
- Kỳ thử (mã THU): đã kết thúc 30/12/2026, bỏ khỏi giao diện; bản nâng cấp 2026-12-30b xóa hết dữ liệu có mã THU và đặt lại mốc chính thức, không đụng kỳ thật.
- Video hướng dẫn (30/12/2026): một video cho viên chức, một video cho tổ trưởng và Phó Hiệu trưởng.
- Kiểm tra hệ thống (kiemTra, cùng trang): chỉ đọc, báo khác phiên bản giao diện/máy chủ (hằng số BAN ở cả hai tệp, phải đổi cùng nhau), mốc kỳ, trùng mã, thiếu tổ trưởng, thiếu vị trí việc làm, trùng chủ nhiệm.
- Đăng ký trễ tự khóa (thêm, sửa, trình); nhiệm vụ bị trả lại vẫn sửa, trình lại được; việc cấp trên giao không bị khóa theo hạn đăng ký. Quản trị mở lại từng người (ghi lý do).
- Nhiệm vụ có hạn vào hoặc sau ngày cuối kỳ được nộp đến hết hạn tự đánh giá mà không tính trễ.

## Phân quyền (Điều 10)
- Quản trị: tài khoản, kỳ/hạn, vị trí việc làm, nhật ký, mở lại, xem và xuất phiếu; không duyệt, chấm, xếp loại.
- HT: duyệt, chấm, quyết định xếp loại kết quả cuối kỳ của toàn bộ viên chức; trong kỳ chỉ duyệt nhiệm vụ của PHT (và người chưa có cấp trên trực tiếp), giao việc; tự đánh giá để nộp UBND xã, không tự xếp loại mình.
- Mọi viên chức (kể cả HT, PHT, tổ trưởng) đều tự chấm phiếu của mình; phân cấp dưới đây là phần cấp trên chấm duyệt. HT chấm duyệt toàn bộ.
- Chấm duyệt gồm cả xếp loại: tổ trưởng xếp loại tổ viên, PHT xếp loại tổ trưởng (cột XepLoaiDX, NguoiDX của PhieuDG); HT phê duyệt từng người hoặc hàng loạt, đổi được mức; mức HT phê duyệt là mức chính thức (XepLoaiCuoi, Điều 10). Viên chức chỉ thấy kết quả sau khi HT phê duyệt.
- PHT: duyệt nhiệm vụ, đánh giá tiến độ, chất lượng và chấm phiếu của tổ trưởng; giao việc, gia hạn, nhận xem xét, trả bổ sung; không hoàn tất xếp loại. Tổ trưởng: duyệt, nghiệm thu, chấm và đề xuất cho thành viên trong tổ. HT đánh giá PHT. Viên chức: dữ liệu của mình. Không ai tự chấm mình; quyền kiểm tra ở máy chủ.

## Tài khoản, hiệu năng
- Mật khẩu băm SHA-256 có salt; đổi mật khẩu mặc định lần đầu; khóa 10 phút sau 5 lần sai. Cấp lại mật khẩu một người/nhiều người/toàn bộ (gõ RESET), hủy phiên đang mở.
- Đăng nhập trả luôn dữ liệu Trang chủ; đọc không khóa; ghi theo tên cột; ngày theo múi giờ trang tính.
- Phiên đăng nhập có chữ ký (30 ngày nếu chọn "Ghi nhớ trên máy này", 12 giờ nếu không); đổi hoặc cấp lại mật khẩu thì phiên cũ mất hiệu lực. Mở lại app hiện ngay Trang chủ đã lưu, số liệu mới tải ngầm.
- Bộ nhớ tạm trang tính 6 giờ, chia khối ≤ 90 KB; ghi qua app thì cập nhật bộ nhớ tạm ngay (không xóa), ghi nhiều dòng gộp một lượt; sửa tay trang tính thì chạy `lamMoiBoNho`. Kết quả đọc lưu tạm 10 phút theo số phiên bản dữ liệu.
- Giữ nóng: hàm `giuNong` chạy 5 phút/lần (5h–23h, mọi ngày), bật bằng `batGiuNong` hoặc `capNhatHeThong`.
- Nâng cấp 27/12/2026: hàm `capNhatHeThong` (sao lưu, đặt mốc kỳ, Trần Thị Thu Thuỷ là Tổ trưởng Tổ Văn phòng); quên chạy thì tự nâng cấp ở lần đăng nhập đầu.

## Minh chứng
- Đường dẫn lưu trong trang tính CongViec (SPCT từng sản phẩm, MinhChung, VBGiao, FileNT). PhieuDG.MCNhom lưu minh chứng của Phần A và các nhóm chấm mức.
- Từ 29/12/2026 CHỈ nhận đường link (http/https), không nhận tệp, áp dụng cho mọi ô minh chứng, biên bản, văn bản giao việc; máy chủ kiểm tra (chiLink) và từ chối H.upload. Nhiều link cách nhau bằng dấu chấm phẩy. Link và nội dung cũ giữ nguyên.
- Tệp đã tải lên trước đó vẫn nằm trong Drive của tài khoản triển khai Apps Script (không xóa thư mục này): `SMART KPI - Minh chứng / <mã kỳ> / <mã - họ tên>`, chia sẻ "ai có đường liên kết đều xem được".

## Điểm nhà trường cần quyết định
- Tiêu chí 1.2: chưa có nhiệm vụ nào được duyệt thì chưa tính; đã có nhiệm vụ mà không có việc phát sinh thì tính đủ 10 điểm. Phụ lục 2 không quy định trường hợp này.
- Nhiệm vụ do chính Hiệu trưởng đăng ký hiện chưa có người duyệt trong hệ thống.
- Hạn cấp trên chấm Quý 4/2026–HK1 đang trùng 08/01/2027; cần lùi lại để chấm người gửi phiếu ngày cuối.
- Tiêu chí 3.2 (vượt tiến độ): app tính là vượt khi nộp trước 31/12/2026, trong khi đăng ký mới mở từ 31/12; cần chốt mốc.
- PHT chấm tổ trưởng khác khoản 2b Điều 10 Quy chế (Hiệu trưởng đánh giá tổ trưởng); cần văn bản phân công, ủy quyền hoặc sửa Quy chế.
1. Quy tắc tổng hợp điểm năm (hiện: trung bình cộng các kỳ).
2. Phạm vi phụ trách của từng phó hiệu trưởng nếu có nhiều PHT (hiện: mọi PHT đánh giá được mọi tổ trưởng).
