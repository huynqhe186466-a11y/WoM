# Thêm ảnh tùy chỉnh

Để thêm ảnh của bạn vào ứng dụng:

## 📁 **Cách 1: Đặt ảnh vào folder này (Khuyến nghị)**

1. **Đặt file ảnh vào folder `public/images/`**
   - Ví dụ: `public/images/my-photo.jpg`

2. **Cập nhật `greetings.ts`**
   - Thay thế URL Unsplash bằng đường dẫn local: `/images/my-photo.jpg`
   - Ví dụ:
   ```typescript
   images: [
     '/images/my-photo-1.jpg',
     '/images/my-photo-2.jpg',
     '/images/my-photo-3.jpg'
   ]
   ```

## 🌐 **Cách 2: Sử dụng URL từ internet**

- Sao chép URL ảnh từ internet (Google Photos, Imgur, Facebook, v.v.)
- Dán trực tiếp vào mảng `images` trong `greetings.ts`
- Ví dụ:
```typescript
images: [
  'https://example.com/my-image.jpg',
  'https://example.com/another-image.jpg'
]
```

## 📸 **Định dạng ảnh hỗ trợ**

- JPG/JPEG
- PNG
- WebP
- GIF

## 💾 **Kích thước ảnh khuyến nghị**

- Kích thước file: < 1-2MB mỗi ảnh
- Độ phân giải: 800x600px hoặc lớn hơn
- Tỷ lệ khung hình: 4:3 hoặc 16:9

## 🔗 **Ví dụ cập nhật greetings.ts**

```typescript
'sỹ linh': {
  name: 'Sỹ Linh',
  message: 'Chúc Sỹ Linh ngày 8/3 vui vẻ!',
  images: [
    '/images/my-photo-1.jpg',
    '/images/my-photo-2.jpg',
    '/images/my-photo-3.jpg'
  ]
}
```

---

**Lưu ý:** Sau khi thêm ảnh, hãy chạy `npm run dev` để xem thay đổi trên localhost.
