# Cinema Booking – Automation Testing

## 1. Giới thiệu
Dự án thực hành Automation Testing chức năng Search Booking thuộc Booking Management của hệ thống Cinema Booking Online. Sử dụng JavaScript (CommonJS), Node.js, Playwright Test, Page Object Model (POM), Data Driven Testing (DDT), Custom Fixture và biến môi trường.

Phạm vi: TC_003–TC_016 (14 test case Manual) và TC_AUTO_001 (tìm theo một phần tên phim). Đăng nhập Manager là tiền điều kiện, không phải bộ test Login độc lập. Tổng số test Playwright nhận diện: 15.

## 2. Cấu trúc
```text
test_search_only/
├── fixtures/cinemaFixtures.js       # Cung cấp LoginPage, BookingPage
├── pages/
│   ├── CinemeLogintest.js           # Class CinemaLoginPage
│   └── BookingsPage.js              # Locator, action và method trả Locator
├── test-data/search-data.json      # 15 object dữ liệu
├── tests/booking_search.spec.js    # Hooks, DDT, Assertion
├── utils/loadTestData.js            # Đọc và kiểm tra JSON
├── .env.example                    # Mẫu cấu hình
├── .gitignore                      # Bỏ qua bí mật và file sinh tự động
├── package.json
├── package-lock.json
├── playwright.config.js
├── README.md
├── BUG_SEARCH.md
├── SEARCH_TEST_CASES.md
└── ON_TAP_BAO_VE.md
```

## 3. Cài đặt trên Windows (PowerShell)
Yêu cầu Node.js từ 20 trở lên (theo dependency Playwright trong package-lock), npm, Git nếu cần quản lý source, kết nối tới môi trường test được cấp phép.

```powershell
npm.cmd ci
npx.cmd playwright install chromium
Copy-Item .env.example .env
```

Mở `.env`, điền `CINEMA_BASE_URL` (giữ dấu `/` cuối), `CINEMA_MANAGER_EMAIL` và `CINEMA_MANAGER_PASSWORD` theo tài khoản test được cấp. Không commit, gửi hoặc công khai `.env`. Không dùng tài khoản hoặc dữ liệu thật ngoài phạm vi được phép. Nếu mật khẩu đã chia sẻ, đổi mật khẩu trước khi tiếp tục.

## 4. Chạy kiểm thử
| Lệnh | Công dụng |
|---|---|
| `npm.cmd run test:list` | Liệt kê test, không mở trình duyệt |
| `npm.cmd test` | Chạy toàn bộ suite |
| `npm.cmd test -- -g "TC_003"` | Chạy riêng TC_003 |
| `npm.cmd run test:debug -- -g "TC_005"` | Debug riêng TC_005 |
| `npm.cmd run test:failed` | Chạy lại test thất bại ở lần chạy gần nhất |
| `npm.cmd run report` | Mở HTML Report |

Config mặc định: Chromium, headed, 1 worker, timeout test 30 giây, assertion 5 giây, retries 0. Có reporter list và HTML, giữ screenshot/video/trace khi thất bại. Các thư mục kết quả được tạo tự động; nên lưu báo cáo cần thiết ở nơi riêng trước khi chạy lại.

## 5. Luồng hoạt động
1. `playwright.config.js` nạp `.env` qua `dotenv`, thiết lập `baseURL`.
2. `loadTestData()` đọc JSON bằng `fs.readFileSync`, `JSON.parse`, kiểm tra Array và xử lý lỗi qua `try...catch`.
3. `for (const data of searchdata)` tạo test độc lập cho mỗi object.
4. Fixture dùng `base.extend()` và `use()` để cung cấp Page Object cho từng test.
5. `beforeEach()` truy cập `home`, đăng nhập, mở Booking Management và xác nhận URL.
6. Test Search theo `data.search`, kiểm tra URL và chọn nhánh Assertion theo `data.type`. Vòng `for` bên trong duyệt từng hàng đối với kết quả dương.
7. Playwright tổng hợp kết quả, lưu bằng chứng thất bại và dọn tài nguyên.

## 6. Kết quả và giới hạn
- Đã kiểm tra cú pháp JavaScript và Test Discovery: 15 test trong 1 file, không có test Mini viết riêng.
- Chưa xác nhận Regression end-to-end của bản đóng gói này. Website từng không truy cập được theo báo cáo của người thực hành. Không sử dụng tỷ lệ PASS dự kiến làm kết quả thật.
- Hai lỗi từng tái hiện: BUG_MGR_025 (TC_005) và BUG_MGR_026 (TC_012). Giữ nguyên Expected Result. Xem `BUG_SEARCH.md`.
- TC_004/008/016 và TC_011/014 trùng thao tác và dữ liệu trong JSON hiện tại. 15 ID không đồng nghĩa 15 kịch bản thực thi khác biệt; có 12 tổ hợp search/type/expected khác nhau. Giữ nguyên để đối chiếu Manual; nếu yêu cầu 15 kịch bản khác biệt, cần bổ sung kịch bản được xác nhận thay vì chỉ đổi tên ID.
- TC_007 chỉ xác nhận phần tên `Ant-Man` vì tên hiển thị rút gọn; cần kiểm tra thuộc tính chứa tên đầy đủ để tăng độ chính xác. TC_012 chưa thể xác nhận Locator ShowTime ở kết quả Search vì lỗi chức năng. TC_014 cần đánh giá Blocked nếu chức năng Show Date vẫn lỗi.
- TC_015 kiểm tra ID và thứ tự danh sách đang hiển thị, không chứng minh tất cả trang phân trang đều đầy đủ. Dữ liệu môi trường có thể thay đổi, cần xác nhận tiền điều kiện cho các trường hợp dương.

## 7. Bảo mật khi nộp bài
Dùng repository Private nếu có quyền chia sẻ source và môi trường test. Không đưa `.env`, `node_modules`, `test-results`, `playwright-report`, file ghi trạng thái đăng nhập hoặc bằng chứng có thông tin khách hàng/tài khoản lên GitHub. Kiểm tra file đã stage trước commit. `.gitignore` không xóa bí mật đã commit trước đó.
