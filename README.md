# 🌱 GreenSeed Cards — Nền Tảng Thiết Kế & Đặt In Thiệp Giấy Gieo Hạt Tích Hợp AI

> **GreenSeed Cards** là một ứng dụng Full-stack hiện đại, cho phép người dùng tự thiết kế và đặt in các loại thiệp giấy gieo hạt (plantable seed-paper cards) thân thiện với môi trường. Đặc biệt, ứng dụng được tích hợp mô hình trí tuệ nhân tạo thế hệ mới **Gemini 3.5 Flash** giúp tự động hóa và tối ưu hóa quy trình thiết kế thiệp theo yêu cầu chỉ bằng vài dòng mô tả.

---

## 🚀 Các Tính Năng Nổi Bật

*   **🤖 Thiết kế thiệp thông minh với Gemini AI**: Người dùng chỉ cần nhập chủ đề (Occasion), phong cách thiết kế mong muốn (Style), và thông điệp. Mô hình [Gemini 3.5 Flash](https://deepmind.google/technologies/gemini/) thông qua SDK [@google/genai](file:///c:/Users/KIMPC/Desktop/greenseed-cards/package.json#L14) sẽ tự động tính toán tọa độ, kích thước, lựa chọn font chữ, phối màu tự nhiên (Eco-friendly) và sắp xếp các layer thành một tác phẩm nghệ thuật hoàn chỉnh.
*   **🎨 Trình biên tập trực quan (Visual Card Editor)**: Giao diện kéo-thả, chỉnh sửa trực quan các lớp (layers) bao gồm văn bản (text), hình ảnh (image) và các hình vẽ botanical tối giản (leaf, sprout, flower, heart, branch). Hỗ trợ thay đổi kích thước, màu sắc, font chữ (`Fraunces`, `Playfair Display`, `Inter`, `JetBrains Mono`) và xoay lật.
*   **📦 Đặt in thiệp giấy gieo hạt độc đáo**: Lựa chọn các chất liệu giấy tái chế sinh học tích hợp hạt giống hoa dại (wildflower), thảo mộc (herb), cúc vạn thọ (marigold), hoặc oải hương (lavender) để sau khi sử dụng, tấm thiệp có thể được gieo xuống đất và nảy mầm thành cây xanh.
*   **📊 Trang quản trị Admin (Admin Dashboard)**: Theo dõi doanh thu thực tế, số lượng đơn hàng, thiết kế được lưu, tổng số lần sinh thiệp bằng AI và quản lý trạng thái vận chuyển (`Pending`, `Printing`, `Shipping`, `Delivered`).
*   **💾 Đồng bộ hóa dữ liệu cục bộ**: Sử dụng cơ chế lưu trữ JSON cục bộ thông qua file [db.json](file:///c:/Users/KIMPC/Desktop/greenseed-cards/db.json) tự động đồng bộ hóa dữ liệu mà không cần cài đặt các hệ quản trị cơ sở dữ liệu cồng kềnh.

---

## 🛠️ Công Nghệ Sử Dụng (Tech Stack)

*   **Frontend**: 
    *   React 19 & TypeScript
    *   Vite (Công cụ build cực nhanh)
    *   Tailwind CSS v4 (Hệ thống thiết kế tiện lợi và tối ưu)
    *   Framer Motion / Motion (Hiệu ứng animation mượt mà)
    *   Lucide React (Thư viện icon phong phú)
*   **Backend & API**:
    *   Node.js & Express API Server
    *   `tsx` & `esbuild` (Build & chạy TypeScript trực tiếp trên Node.js)
    *   SDK [@google/genai](file:///c:/Users/KIMPC/Desktop/greenseed-cards/package.json#L14) để tương tác trực tiếp với API Gemini
*   **Lưu trữ**: File DB cục bộ [db.json](file:///c:/Users/KIMPC/Desktop/greenseed-cards/db.json)

---

## 📂 Cấu Trúc Dự Án

*   [server.ts](file:///c:/Users/KIMPC/Desktop/greenseed-cards/server.ts): Express server chính, quản lý các API Routes và tích hợp Vite Middleware ở chế độ phát triển (Development).
*   [src/main.tsx](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/main.tsx): Điểm khởi đầu của ứng dụng React.
*   [src/App.tsx](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/App.tsx): Quản lý luồng điều hướng (Navigation) và phân chia màn hình (Homepage, Editor, Dashboard, My Designs, Orders, Admin).
*   [src/types.ts](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/types.ts): Định nghĩa toàn bộ kiểu dữ liệu của hệ thống ([CardLayer](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/types.ts#L3), [CardDesign](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/types.ts#L23), [Order](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/types.ts#L43)...).
*   [src/defaultTemplates.ts](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/defaultTemplates.ts): Danh sách các mẫu thiệp mặc định theo các chủ đề Wedding, Eco Story, Thank You...
*   [src/components/](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/components):
    *   [Homepage.tsx](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/components/Homepage.tsx): Trang chủ giới thiệu, thư viện template và khu vực thiết kế nhanh.
    *   [Editor.tsx](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/components/Editor.tsx): Trình thiết kế thiệp trực quan kéo thả, đổi thuộc tính layer, tích hợp AI Generator.
    *   [CardCanvas.tsx](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/components/CardCanvas.tsx): Canvas hiển thị thiệp dạng tỷ lệ tương đối (0-100) đáp ứng tốt trên mọi kích thước màn hình.
    *   [CartCheckout.tsx](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/components/CartCheckout.tsx): Giỏ hàng và quy trình thanh toán giả lập.
    *   [MyDesigns.tsx](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/components/MyDesigns.tsx): Nơi lưu trữ các tác phẩm cá nhân của người dùng.
    *   [OrdersTracker.tsx](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/components/OrdersTracker.tsx): Giao diện theo dõi trạng thái vận chuyển của các đơn hàng.
    *   [AdminPanel.tsx](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/components/AdminPanel.tsx): Giao diện quản trị hệ thống dành cho admin.

---

## ⚙️ Cài Đặt và Khởi Chạy

### 1. Yêu Cầu Hệ Thống
*   [Node.js](https://nodejs.org/) (Khuyến nghị phiên bản LTS mới nhất)
*   Tài khoản Google AI Studio để lấy API Key (Gemini API Key)

### 2. Thiết Lập Biến Môi Trường
Sao chép file [.env.example](file:///c:/Users/KIMPC/Desktop/greenseed-cards/.env.example) thành `.env` (hoặc `.env.local` ở phía local):
```env
GEMINI_API_KEY=your_gemini_api_key_here
```
> ⚠️ **LƯU Ý**: Thay đổi `your_gemini_api_key_here` bằng khóa API Gemini thực tế của bạn để tính năng sinh thiệp AI hoạt động.

### 3. Cài Đặt Thư Viện
Chạy lệnh sau tại thư mục gốc để cài đặt tất cả dependencies cần thiết:
```bash
npm install
```

### 4. Chạy Ở Chế Độ Phát Triển (Development)
Khởi chạy Express server tích hợp Vite dev-server:
```bash
npm run dev
```
Sau đó truy cập: `http://localhost:3000`

### 5. Build và Chạy Ở Chế Độ Production
Nếu muốn đóng gói ứng dụng để triển khai chính thức:
```bash
# Build mã nguồn Frontend và đóng gói Backend
npm run build

# Khởi chạy server production bằng file đã đóng gói
npm start
```

---

## 📡 Chi Tiết Hệ Thống API Endpoints

Dự án cung cấp các REST API endpoints phục vụ cho Frontend tại file [server.ts](file:///c:/Users/KIMPC/Desktop/greenseed-cards/server.ts):

| Phương Thức | Đường Dẫn | Mô Tả |
| :--- | :--- | :--- |
| `GET` | `/api/templates` | Lấy danh sách thiệp mẫu mặc định & thiệp tự tạo của admin. |
| `POST` | `/api/templates` | Thêm một mẫu thiệp mới vào bộ sưu tập (quyền admin). |
| `POST` | `/api/ai/generate` | Sinh bố cục thiệp tự động bằng Gemini AI từ prompt người dùng. |
| `GET` | `/api/designs` | Lấy danh sách các thiết kế đã lưu của người dùng. |
| `POST` | `/api/designs` | Lưu hoặc cập nhật một bản thiết kế thiệp. |
| `DELETE` | `/api/designs/:id` | Xóa một bản thiết kế thiệp theo ID. |
| `GET` | `/api/orders` | Lấy danh sách tất cả các đơn đặt in thiệp. |
| `POST` | `/api/orders` | Tạo đơn hàng đặt in thiệp mới. |
| `PUT` | `/api/orders/:id` | Cập nhật thông tin/trạng thái đơn hàng (dành cho admin). |
| `GET` | `/api/admin/stats` | Thống kê doanh thu, đơn hàng, lượt dùng AI (dành cho admin). |

---

## 🗃️ Mô Hình Dữ Liệu Chính

Các model dữ liệu được định nghĩa chi tiết tại [src/types.ts](file:///c:/Users/KIMPC/Desktop/greenseed-cards/src/types.ts):

### 1. CardLayer (Lớp hiển thị thiệp)
```typescript
interface CardLayer {
  id: string;
  type: 'text' | 'image' | 'shape';
  content: string;     // Nội dung chữ hoặc đường dẫn ảnh/SVG shape
  x: number;           // Vị trí X tỷ lệ (0 - 100)
  y: number;           // Vị trí Y tỷ lệ (0 - 100)
  width: number;       // Chiều rộng tỷ lệ (0 - 100)
  height: number;      // Chiều cao tỷ lệ (0 - 100)
  color?: string;      // Màu sắc Hex hoặc Tailwind class
  fontSize?: number;   // Cỡ chữ thiết kế
  fontFamily?: string; // Font chữ ('Fraunces', 'Playfair Display'...)
  fontWeight?: string; // Trọng lượng chữ ('normal' | 'bold')
  align?: 'left' | 'center' | 'right';
  rotation?: number;   // Góc xoay (0 - 360)
  opacity?: number;    // Độ trong suốt (0 - 1)
  zIndex: number;      // Thứ tự hiển thị đè lên nhau
}
```

### 2. CardDesign (Thiết kế thiệp hoàn chỉnh)
```typescript
interface CardDesign {
  id: string;
  userId: string;
  name: string;
  layers: CardLayer[];
  paperFormat: 'A4' | 'A5' | 'A6' | 'Square' | 'Folded';
  backgroundColor: string;
  previewUrl: string;
  createdAt: string;
}
```

### 3. Order (Đơn đặt in thiệp)
```typescript
interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  designId: string;
  designName: string;
  quantity: number;
  paperType: 'wildflower' | 'herb' | 'marigold' | 'lavender';
  shippingAddress: string;
  paymentMethod: string; // 'momo' | 'vnpay' | 'stripe'
  paymentStatus: 'Pending' | 'Paid' | 'Failed';
  trackingStatus: 'Pending' | 'Printing' | 'Shipping' | 'Delivered';
  total: number;
  createdAt: string;
}
```
