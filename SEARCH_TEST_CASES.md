# Danh sách Test Case – bản thực hành hiện tại

Dữ liệu lấy từ `test-data/search-data.json` của bản RAR mới nhất. Cột kết quả phản ánh log trước đây người học gửi, không phải lần Regression mới. Thứ tự sắp xếp theo ID để dễ đối chiếu.

| ID | Tên trong JSON | Search | Expected trong JSON | Type | Kết quả trước đây |
|---|---|---|---|---|---|
| TC_003 | Seach Customer Name | `yyyy` | `yyyy` | customer | PASS trước đây |
| TC_004 | Seach ZZZ_NOT_EXIST | `ZZZ_NOT_EXIST` | `No data displayed ! Please check again !` | noData | PASS trước đây |
| TC_005 | Seach bookingid | `40` | `40` | bookingid | FAIL – BUG_MGR_025 |
| TC_006 | Seach bookingid | `999999` | `No data displayed ! Please check again !` | noData | PASS trước đây |
| TC_007 | Search Movie Name | `Ant-Man and The Wasp : Quantumania` | `Ant-Man` | movie | PASS trước đây; chỉ kiểm tra tên rút gọn |
| TC_008 | Search Movie Name not found | `ZZZ_NOT_EXIST` | `No data displayed ! Please check again !` | noData | Đã khai báo; chưa có log riêng |
| TC_009 | Search Booking Date | `2026-11-21 13:31:22` | `2026-11-21 13:31:22` | bookingDate | PASS trước đây |
| TC_010 | Search Booking Date invalid format | `10/08/2026` | `No data displayed ! Please check again !` | noData | PASS trước đây |
| TC_011 | Search Booking Date not found | `2000-01-01 00:00:00` | `No data displayed ! Please check again !` | noData | PASS trước đây |
| TC_012 | Search Show Date | `2026-11-21 14:29:00` | `2026-11-21 14:29:00` | showDate | FAIL – BUG_MGR_026 |
| TC_013 | Search Show Date invalid format | `11-08-2026` | `No data displayed ! Please check again !` | noData | Chưa có log riêng |
| TC_014 | Search Show Date not found | `2000-01-01 00:00:00` | `No data displayed ! Please check again !` | noData | Chưa có log riêng; xem xét Blocked |
| TC_015 | Search with empty keyword | `""` | `defaultList` | empty | PASS trước đây; ID trước/sau giống nhau |
| TC_016 | Search keyword not found | `ZZZ_NOT_EXIST` | `No data displayed ! Please check again !` | noData | Đã khai báo; chưa có log riêng |
| TC_AUTO_001 | Search partial Movie Name | `Mini` | `Mini` | movie | Bài Mini cũ PASS; bản DDT cần chạy lại |

## Cần hoàn thiện khi website hoạt động
- Xác minh dữ liệu dương vẫn tồn tại; đồng bộ Manual với dữ liệu thực hành nếu đã được phép thay đổi.
- TC_007: xác minh tên phim đầy đủ, tránh PASS nhầm do `toContainText('Ant-Man')`.
- TC_004/008/016 trùng và TC_011/014 trùng; không khẳng định 15 kịch bản khác biệt.
- TC_015: `defaultList` là mô tả Expected; Assertion thực tế lấy danh sách ID trước Search làm baseline.
- Chạy `npm.cmd test`, ghi lại số PASS/FAIL thực tế, phân loại lỗi môi trường, lỗi test và bug ứng dụng. Không ghi kết quả dự đoán thành kết quả thực tế.
