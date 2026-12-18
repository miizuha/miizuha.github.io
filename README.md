# miizuha.github.io

Portfolio và kho tài liệu của Nguyễn Hoàng Long (The Miz). Site dựng bằng Jekyll thuần, không dùng theme, và tự deploy lên GitHub Pages qua GitHub Actions mỗi khi push lên `main`.

## Sửa nội dung ở đâu

| Muốn sửa | File |
|---|---|
| Thông tin cá nhân, học vấn, thành tích, link mạng xã hội, nhãn dán, ô số liệu trang chủ | `_data/profile.yml` |
| Tên site, dòng tagline, mô tả, menu, ảnh đại diện | `_config.yml` |
| Thêm tài liệu môn mới | tạo file `_posts/YYYY-MM-DD-ma-mon.md` (copy một bài có sẵn làm mẫu) |
| Màu sắc, font, giao diện | `assets/css/main.css` (bốn màu nhấn ở đầu file) |

### Mẫu bài tài liệu

```markdown
---
title: "Tên môn - UET.MÃMÔN"
date: 2026-12-19 00:00:00 +0700
description: "Bài giảng, bài tập, đề thi · 4 tín chỉ · TS. ..."
tags: [Tên môn, UET.MÃMÔN]
---
Nội dung...

### Bài giảng
👉 [Nhấn vào đây để truy cập bài giảng](https://drive.google.com/...)
```

Một dòng chỉ chứa một link (kiểu "👉 [Nhấn vào đây...]") sẽ tự hiện thành nút bấm.

### Ảnh đại diện

Đặt ảnh vào `assets/img/` (ví dụ `assets/img/avatar.jpg`), rồi trong `_config.yml` sửa `avatar: /assets/img/avatar.jpg`. Để trống thì site hiển thị chữ "ML".

## Chạy thử trên máy

```bash
bundle install
bundle exec jekyll serve
```
