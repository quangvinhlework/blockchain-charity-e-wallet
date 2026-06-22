# Blockchain Charity E-Wallet

Ứng dụng ví điện tử từ thiện dựa trên blockchain, cho phép người dùng quyên góp và theo dõi các chiến dịch từ thiện.

## Tính năng chính

### 1. Trang chính (Fund Campaigns)
- Hiển thị danh sách tất cả các fund campaigns của user đã đăng nhập
- Mỗi campaign hiển thị:
  - Thông tin cơ bản (tiêu đề, mô tả, trạng thái)
  - Tiến độ quyên góp với thanh progress bar
  - Số tiền đã quyên góp và mục tiêu
  - Số dư khả dụng
- Pull-to-refresh để cập nhật dữ liệu
- Giao diện đẹp với card design và màu sắc thân thiện

### 2. Trang chi tiết Campaign
- Hiển thị thông tin chi tiết của campaign được chọn
- Thanh tiến độ quyên góp trực quan
- Chức năng chuyển tiền (quyên góp):
  - Modal nhập số tiền và ghi chú
  - Validation số tiền và số dư
  - Loading state khi xử lý giao dịch
- Lịch sử giao dịch:
  - Hiển thị các giao dịch đã thực hiện
  - Phân loại giao dịch (gửi/nhận)
  - Trạng thái giao dịch (hoàn thành/đang xử lý/thất bại)
  - Thời gian và mô tả giao dịch

### 3. Hệ thống giao dịch
- Hook `useTransaction` để quản lý giao dịch
- Service `transactionService` để giao tiếp với API
- Xử lý lỗi và fallback data
- Cập nhật real-time số dư và lịch sử

## Cấu trúc dự án

```
├── app/
│   ├── (tabs)/
│   │   └── index.tsx          # Trang chính hiển thị fund campaigns
│   └── campaign-detail.tsx    # Trang chi tiết campaign
├── components/                 # Các component UI
├── hooks/
│   ├── useFundCampaign.ts     # Hook quản lý fund campaigns
│   └── useTransaction.ts      # Hook quản lý giao dịch
├── services/
│   ├── fundCampaignService.ts # Service cho fund campaigns
│   └── transactionService.ts  # Service cho giao dịch
└── types/                     # TypeScript type definitions
```

## Cài đặt và chạy

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy ứng dụng:
```bash
npx expo start
```

## Cấu hình API

Cập nhật URL API trong các service files:
- `services/fundCampaignService.ts`
- `services/transactionService.ts`

## Tính năng sắp tới

- [ ] Tích hợp blockchain thực tế
- [ ] Push notification cho giao dịch
- [ ] Báo cáo và thống kê
- [ ] Đa ngôn ngữ
- [ ] Dark mode
- [ ] Offline support

## Đóng góp

Mọi đóng góp đều được chào đón! Vui lòng tạo issue hoặc pull request.

## License

MIT License
