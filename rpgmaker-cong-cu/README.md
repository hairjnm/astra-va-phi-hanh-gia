Các tập lệnh đã dùng để dựng thư mục `rpgmaker/` từ bản web.

- `build.js`: bản đồ, sự kiện và lời thoại của cả ba chapter.
- `assets.js`, `nen.py`: xuất hình và âm thanh từ `index.html`.
- `mini.js`, `AstraMini.js`: gói phần nhắn tin, xem đồ vật và trò chơi nhỏ của `index.html` thành plugin `AstraMini.js`, chạy được trên Chromium 65 đi kèm RPG Maker MV 1.6.
- `motfile.js`: gói thư mục `rpgmaker/` thành một file HTML để người chơi tải về.
- `exe/`: cửa sổ Electron và tập lệnh gắn tên, biểu tượng cho bản Windows.
- `play.js`, `play23.js`, `het.sh`, `menu.js`, `phim.js`: tự chơi thử.

Chạy lại `build.js` sẽ tạo mới dữ liệu và ghi đè mọi sửa đổi làm trong RPG Maker, nên chỉ dùng để tham khảo hoặc làm chapter mới.
Cần thêm mã nguồn [corescript](https://github.com/rpgtkoolmv/corescript) (giấy phép MIT), phông Patrick Hand (giấy phép OFL) và [esbuild](https://esbuild.github.io).
