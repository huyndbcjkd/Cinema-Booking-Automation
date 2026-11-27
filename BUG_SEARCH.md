# BUG SEARCH – Booking Management

Hai lỗi dưới đây dựa trên kết quả chạy và thao tác Manual người thực hành đã cung cấp trong quá trình học, không phải kết quả Regression mới của bản đóng gói. Không suy đoán nguyên nhân backend. Trạng thái hiện tại cần Retest khi website hoạt động.

## BUG_MGR_025 – Tìm Booking ID trả về ID không khớp
- Test Case: TC_005.
- Tiền điều kiện: đăng nhập Manager; xác nhận Booking ID `40` tồn tại trong danh sách gốc hoặc nguồn dữ liệu được phép trước Retest.
- Bước tái hiện: mở Booking Management, nhập `40`, nhấn Search, kiểm tra Booking ID trong bảng.
- Expected: trả đúng Booking ID `40` (một Booking theo yêu cầu test).
- Actual đã ghi nhận: trả Booking ID `31`.
- Automation: FAIL tại `toHaveText(data.expected)`; log Expected `40`, Received `31`.
- Trạng thái: đã ghi nhận trong quá trình học, cần Retest. Mức độ nghiêm trọng/ưu tiên chưa được xác nhận bởi nhóm dự án.

## BUG_MGR_026 – Tìm Show Date tồn tại không trả dữ liệu
- Test Case: TC_012.
- Tiền điều kiện: đăng nhập Manager; danh sách gốc có ShowTime `2026-11-21 14:29:00` như ảnh Manual đã gửi.
- Bước tái hiện: mở Booking Management, nhập `2026-11-21 14:29:00` vào Search, nhấn Search, quan sát bảng.
- Expected: có ít nhất một Booking phù hợp với Show Date đã nhập; ngày chiếu của kết quả phải khớp Expected.
- Actual đã ghi nhận: `NO DATA DISPLAYED ! PLEASE CHECK AGAIN !`.
- Automation: FAIL tại `bookingRows.first().toBeVisible()` do không tìm thấy hàng Booking thực tế; chưa chạy đến bước so sánh ngày.
- Trạng thái: đã tái hiện thủ công trong quá trình học, cần Retest. Mức độ nghiêm trọng/ưu tiên chưa được xác nhận.
- Ảnh hưởng: TC_014 có thể PASS về Assertion không có dữ liệu nhưng chưa chứng minh chức năng Show Date xử lý đúng ngày không tồn tại. Xem xét Blocked trong báo cáo Manual khi lỗi còn tồn tại.

## Quy trình Retest
```powershell
npm.cmd test -- -g "TC_005"
npm.cmd test -- -g "TC_012"
```
Xác nhận dữ liệu tiền điều kiện trước khi chạy. Giữ nguyên Expected khi lỗi còn tồn tại; lưu screenshot/video/trace và log mới ở nơi được phép. Không đưa dữ liệu khách hàng, mật khẩu hoặc trace chưa kiểm tra lên repository.
