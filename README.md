# miizuha.github.io

Trang cá nhân học thuật của Nguyễn Hoàng Long: lý lịch học tập và tài liệu học phần. Site dựng bằng Jekyll thuần, không dùng theme, và tự deploy lên GitHub Pages qua GitHub Actions mỗi khi push lên `main`.

## Cấu trúc site

| Trang | Đường dẫn | Dành cho |
|---|---|---|
| Giới thiệu | `/` (`index.html`) | Mọi người: ảnh, giới thiệu, mạng xã hội, học vấn, kinh nghiệm |
| Lý lịch học tập phổ thông | `/hoc-tap/` (`hoc-tap.html`) | Xin làm gia sư: môn nhận dạy, thành tích HSG, kết quả các kỳ thi |
| Lý lịch học tập – nghiên cứu | `/nghien-cuu/` (`nghien-cuu.html`) | Xin vào lab, thực tập: lĩnh vực quan tâm, kinh nghiệm, dự án, kỹ năng, thành tích |
| Tài liệu học phần | `/tai-lieu/` (`tai-lieu.html`) | Sinh viên: bài giảng, bài tập, đề thi |

Đường dẫn cũ `/portfolio/` tự chuyển sang `/hoc-tap/`.

## Sửa nội dung ở đâu

| Muốn sửa | File |
|---|---|
| Giới thiệu, mạng xã hội, học vấn, kinh nghiệm, môn nhận dạy, kết quả thi, dự án, kỹ năng, giải thưởng | `_data/profile.yml` (mỗi phần có mẫu ghi chú sẵn; để `[]` thì trang ghi "Đang cập nhật") |
| Tên site, mô tả, menu và mô tả các thẻ "Xem thêm" ở trang chủ, ảnh đại diện | `_config.yml` |
| Thêm tài liệu học phần | tạo file `_posts/YYYY-MM-DD-ma-mon.md` (xem mẫu bên dưới) |
| Màu sắc, font, giao diện | `assets/css/main.css` (bốn màu nhấn ở đầu file) |

### Mẫu bài tài liệu

```markdown
---
title: "Tên học phần"
code: UET.MÃMÔN
credits: 4
instructor: TS. ...
unit: Viện Trí tuệ Nhân tạo, Trường Đại học Công nghệ, ĐHQGHN
date: 2026-12-19 00:00:00 +0700
description: "Bài giảng, bài tập, đề thi học phần ..."
tags: [Tên học phần, UET.MÃMÔN]
---
## Tài liệu học phần

- **Bài giảng:** [thư mục Google Drive](https://drive.google.com/...)

## Tài liệu tham khảo

1. Họ, A. B. (Năm). *Tên sách* (ấn bản). Nhà xuất bản. [[PDF]](https://...)
```

Mã học phần, số tín chỉ và giảng viên tự hiện trong bảng thông tin đầu bài và thẻ học phần.

### Upload bài giảng lên thẳng repo

1. Tạo thư mục `files/<mã học phần>/`, ví dụ `files/UET.MAT1050/`, rồi chép file PDF vào (trên GitHub: mở thư mục, chọn **Add file → Upload files**).
2. Trong bài học phần, thêm dòng liên kết tới file:

   ```markdown
   - **Bài giảng 1. Giới hạn và liên tục:** [PDF](/files/UET.MAT1050/bai-giang-01.pdf)
   ```

GitHub không nhận file lớn hơn 100 MB và cảnh báo với file trên 50 MB; file lớn nên để trên Google Drive rồi dán link như các bài hiện có.

### Ảnh đại diện

Đặt ảnh vào `assets/img/` (ví dụ `assets/img/avatar.jpg`), rồi trong `_config.yml` sửa `avatar: /assets/img/avatar.jpg`. Nên dùng ảnh vuông. Để trống thì site hiển thị chữ "NHL".

## Chạy thử trên máy

```bash
bundle install
bundle exec jekyll serve
```
