# Triển khai VĨNH GIA 2 – SMART KPI trên Google Apps Script

1. Tạo **Google Sheets mới** (để riêng tư, chỉ chủ sở hữu và tối đa 1–2 quản trị được chia sẻ). Đặt tên "VG2 SMART KPI".
2. Tiện ích mở rộng → **Apps Script**. Xóa nội dung mặc định, dán `Code.gs` vào file Code.gs. Tạo file HTML tên đúng **Index** (không đuôi), dán `Index.html`.
3. Chọn hàm **setup** → Chạy → cấp quyền. Sheet sẽ có các tab và tài khoản `ADMIN`.
4. Triển khai → Triển khai mới → Ứng dụng web: *Thực thi bằng: Tôi*, *Người có quyền truy cập: Bất kỳ ai*. Lấy đường dẫn gửi giáo viên.
5. Đăng nhập `ADMIN` với mật khẩu `kpi@2026`, đổi mật khẩu ngay.
6. Nhập viên chức vào tab **NhanSu** (cột Ma, HoTen, To, ChucVu, Loai = QL/KQL, VaiTro = staff/head/vice/principal/council/admin, HoatDong = TRUE), để trống Salt, Hash, DoiMK. Có thể dán từ Excel.
7. Đổi năm đánh giá ở dòng đầu Code.gs (`YEAR`). Sửa mã xong phải **Triển khai → Quản lý triển khai → Sửa → Phiên bản mới**.

Lưu ý bảo mật: ai mở được file Sheets đều sửa/đọc được mọi dữ liệu (kể cả phiếu biểu quyết). Không chia sẻ Sheets cho giáo viên; định kỳ Tệp → Lịch sử phiên bản và tải bản sao lưu.
