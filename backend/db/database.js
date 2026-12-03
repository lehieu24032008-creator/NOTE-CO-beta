import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.join(__dirname, "shop.db");

const db = new DatabaseSync(dbPath);
db.exec("PRAGMA foreign_keys = ON;");
db.exec("PRAGMA journal_mode = WAL;");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    brand TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT '',
    price INTEGER NOT NULL,
    unit TEXT NOT NULL DEFAULT '/ chiếc',
    tag TEXT NOT NULL DEFAULT '',
    color TEXT NOT NULL DEFAULT 'visual-white',
    stock INTEGER NOT NULL DEFAULT 50,
    image_url TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS collections (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    color TEXT NOT NULL DEFAULT '#e0edf3',
    accent TEXT NOT NULL DEFAULT '#4a8db7'
  );

  CREATE TABLE IF NOT EXISTS collection_products (
    collection_id TEXT NOT NULL,
    product_id INTEGER NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (collection_id, product_id),
    FOREIGN KEY (collection_id) REFERENCES collections(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    UNIQUE (user_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS wishlist_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    total_amount INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipping', 'completed', 'cancelled')),
    shipping_address TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    payment_method TEXT NOT NULL DEFAULT 'cod',
    shipping_fee INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price INTEGER NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS wallet_accounts (
    user_id INTEGER PRIMARY KEY,
    coins INTEGER NOT NULL DEFAULT 0,
    spin_multiplier INTEGER NOT NULL DEFAULT 1,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS wallet_transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    amount INTEGER NOT NULL,
    type TEXT NOT NULL,
    reference_id TEXT,
    description TEXT NOT NULL DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, type, reference_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS wallet_spin_sessions (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    prize_index INTEGER NOT NULL,
    label TEXT NOT NULL,
    reward_coins INTEGER NOT NULL DEFAULT 0,
    multiplier_used INTEGER NOT NULL DEFAULT 1,
    next_multiplier INTEGER NOT NULL DEFAULT 1,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS vouchers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    discount_text TEXT NOT NULL,
    cost INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 999,
    active INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS user_vouchers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    voucher_id INTEGER NOT NULL,
    code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'available',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (voucher_id) REFERENCES vouchers(id)
  );
`);

db.exec(`
  INSERT OR IGNORE INTO vouchers (id, title, description, discount_text, cost) VALUES
    (1, 'Ưu đãi cho ngày mới', 'Áp dụng cho đơn từ 199.000đ', 'Giảm 20.000đ', 200),
    (2, 'Gọn gàng hơn, vui hơn', 'Áp dụng cho đơn từ 299.000đ', 'Giảm 35.000đ', 350),
    (3, 'NOTE&CO Premium', 'Áp dụng cho đơn từ 499.000đ', 'Giảm 60.000đ', 600),
    (4, 'Giảm phí ship 5.000đ', '', 'Giảm 5.000đ', 50);
`);

// Migrations for existing databases
const orderMigrations = [
  "ALTER TABLE orders ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'cod'",
  "ALTER TABLE orders ADD COLUMN recipient_name TEXT NOT NULL DEFAULT ''",
  "ALTER TABLE orders ADD COLUMN phone TEXT NOT NULL DEFAULT ''",
  "ALTER TABLE orders ADD COLUMN voucher_code TEXT NOT NULL DEFAULT ''",
  "ALTER TABLE orders ADD COLUMN discount_amount INTEGER NOT NULL DEFAULT 0",
  "ALTER TABLE orders ADD COLUMN shipping_fee INTEGER NOT NULL DEFAULT 0",
  "ALTER TABLE products ADD COLUMN description TEXT NOT NULL DEFAULT ''",
];
for (const sql of orderMigrations) {
  try {
    db.exec(sql);
  } catch {
    // Column already exists, ignore
  }
}

const seedProducts = [
  {"id": 1, "name": "Bìa còng ABBA F4", "brand": "ABBA", "category": "Bìa hồ sơ, lưu trữ tài liệu", "price": 48000, "unit": "/ chiếc", "tag": "Bán chạy", "color": "visual-blue", "stock": 47, "image_url": "assets/products/bia-cong-abba-f4.jpg", "description": "Bìa còng ABBA khổ F4 gáy lớn, vòng còng thép mạ chống gỉ lưu trữ hàng trăm tờ tài liệu chắc chắn."},
  {"id": 2, "name": "Bìa hồ sơ", "brand": "DELI", "category": "Bìa hồ sơ, lưu trữ tài liệu", "price": 25000, "unit": "/ chiếc", "tag": "", "color": "visual-yellow", "stock": 64, "image_url": "assets/products/bia-ho-so.jpg", "description": "Bìa đựng hồ sơ khổ A4 cứng cáp, bảo vệ giấy tờ và hợp đồng gọn gàng khi di chuyển."},
  {"id": 3, "name": "Bìa hộp có lỗ Kingstar", "brand": "KINGSTAR", "category": "Bìa hồ sơ, lưu trữ tài liệu", "price": 42000, "unit": "/ chiếc", "tag": "", "color": "visual-purple", "stock": 81, "image_url": "assets/products/bia-hop-co-lo-kingstar.jpg", "description": "Bìa hộp Kingstar có lỗ gáy tiện rút trên kệ, lưu trữ chứng từ và hồ sơ văn phòng ngăn nắp."},
  {"id": 4, "name": "Bìa lá đựng hồ sơ", "brand": "PLUS", "category": "Bìa hồ sơ, lưu trữ tài liệu", "price": 32000, "unit": "/ quyển", "tag": "Được yêu thích", "color": "visual-peach", "stock": 98, "image_url": "assets/products/bia-la-dung-ho-so.jpg", "description": "Bìa nhiều lá trong suốt khổ A4 giúp phân loại và trình bày tài liệu khoa học, chống ẩm mốc."},
  {"id": 5, "name": "Bìa sơ mi trong", "brand": "DELI", "category": "Bìa hồ sơ, lưu trữ tài liệu", "price": 18000, "unit": "/ xấp 10", "tag": "Bán chạy", "color": "visual-green", "stock": 115, "image_url": "assets/products/bia-so-mi.webp", "description": "Bìa sơ mi trong suốt dày dặn, đục lỗ chuẩn còng, bảo vệ tài liệu A4 không bị nhàu hay thấm nước."},
  {"id": 6, "name": "Bìa trình ký", "brand": "DELI", "category": "Bìa hồ sơ, lưu trữ tài liệu", "price": 38000, "unit": "/ chiếc", "tag": "", "color": "visual-pink", "stock": 132, "image_url": "assets/products/bia-trinh-ky.webp", "description": "Bìa trình ký kẹp thép chắc chắn, bề mặt cứng mịn tạo điểm tựa viết thuận tiện khi họp."},
  {"id": 7, "name": "Khay tài liệu Mica 3 tầng", "brand": "NOTE&CO", "category": "Bìa hồ sơ, lưu trữ tài liệu", "price": 165000, "unit": "/ chiếc", "tag": "Mới về", "color": "visual-white", "stock": 149, "image_url": "assets/products/khay-tai-lieu-mica-3-tang.jpg", "description": "Khay đựng tài liệu Mica 3 tầng trong suốt, thiết kế trượt tiện lợi giúp bàn làm việc tối giản."},
  {"id": 8, "name": "Kệ đựng hồ sơ", "brand": "DELI", "category": "Bìa hồ sơ, lưu trữ tài liệu", "price": 85000, "unit": "/ chiếc", "tag": "", "color": "visual-blue", "stock": 166, "image_url": "assets/products/ke-dung-ho-so.jpg", "description": "Kệ nhựa lắp ghép nhiều ngăn đựng hồ sơ, tạp chí và sách vở gọn gàng, tiết kiệm diện tích."},
  {"id": 9, "name": "10 cái bao kiếng sách vở", "brand": "NOTE&CO", "category": "Dụng cụ học tập", "price": 15000, "unit": "/ xấp 10", "tag": "Giá tốt", "color": "visual-yellow", "stock": 33, "image_url": "assets/products/bao-kieng-sach-vo-10-cai.jpg", "description": "Xấp 10 bao kiếng trong suốt dẻo dai, có keo dán mép tiện lợi giúp bảo vệ bìa sách vở luôn mới."},
  {"id": 10, "name": "Bút bi parker premier 11 monchrome titanium", "brand": "PARKER", "category": "Dụng cụ học tập", "price": 4500000, "unit": "/ cây", "tag": "Premium", "color": "visual-purple", "stock": 50, "image_url": "assets/products/but-bi-parker-premier-11-monchrome-titanium.png", "description": "Bút bi cao cấp Parker Premier Monochrome Titanium chế tác tinh xảo, viết êm mượt, đẳng cấp doanh nhân."},
  {"id": 11, "name": "Bút bi tím TL-027(hộp)", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 85000, "unit": "/ hộp 20", "tag": "", "color": "visual-peach", "stock": 67, "image_url": "assets/products/but-bi-tim-tl-027-hop.webp", "description": "Hộp 20 cây bút bi Thiên Long TL-027 mực tím ngòi 0.5mm viết trơn, đều màu và tiết kiệm."},
  {"id": 12, "name": "Bút bi xanh TL-027 (Hộp)", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 85000, "unit": "/ hộp 20", "tag": "Bán chạy", "color": "visual-green", "stock": 84, "image_url": "assets/products/but-bi-xanh-tl-027-hop.webp", "description": "Hộp 20 cây bút bi Thiên Long TL-027 mực xanh quốc dân, ngòi 0.5mm viết êm và nhanh khô."},
  {"id": 13, "name": "Bút bi xanh TL-079(hộp)", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 95000, "unit": "/ hộp 20", "tag": "Bán chạy", "color": "visual-pink", "stock": 101, "image_url": "assets/products/but-bi-xanh-tl-079-hop.jpg", "description": "Hộp 20 cây bút bi Thiên Long TL-079 mực xanh thân thanh mảnh, grip cầm êm tay cho học sinh."},
  {"id": 14, "name": "Bút bi đen TL-027(hộp)", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 85000, "unit": "/ hộp 20", "tag": "", "color": "visual-white", "stock": 118, "image_url": "assets/products/but-bi-den-tl-027-hop.webp", "description": "Hộp 20 cây bút bi Thiên Long TL-027 mực đen đậm nét, phù hợp ghi chép và ký văn bản."},
  {"id": 15, "name": "Bút bi đen TL-079(hộp)", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 95000, "unit": "/ hộp 20", "tag": "", "color": "visual-blue", "stock": 135, "image_url": "assets/products/but-bi-den-tl-079-hop.jpg", "description": "Hộp 20 cây bút bi Thiên Long TL-079 mực đen đầu bi 0.5mm viết nhẹ tay, không tắc mực."},
  {"id": 16, "name": "Bút bi đen mầm cây", "brand": "NOTE&CO", "category": "Dụng cụ học tập", "price": 12000, "unit": "/ cây", "tag": "Mới về", "color": "visual-yellow", "stock": 152, "image_url": "assets/products/but-bi-den-mam-cay.png", "description": "Bút bi mực đen tạo hình mầm cây silicon dễ thương, ngòi 0.5mm viết mượt, thích hợp làm quà tặng."},
  {"id": 17, "name": "Bút bi đỏ TL-027(hộp)", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 85000, "unit": "/ hộp 20", "tag": "", "color": "visual-purple", "stock": 169, "image_url": "assets/products/but-bi-do-tl-027-hop.jpg", "description": "Hộp 20 cây bút bi Thiên Long TL-027 mực đỏ tươi rõ nét, chuyên dùng chấm bài và ghi chú."},
  {"id": 18, "name": "Bút bi đỏ TL-079(hộp)", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 95000, "unit": "/ hộp 20", "tag": "", "color": "visual-peach", "stock": 36, "image_url": "assets/products/but-bi-do-tl-079-hop.jpg", "description": "Hộp 20 cây bút bi Thiên Long TL-079 mực đỏ ra mực đều, thân nhẹ dễ cầm."},
  {"id": 19, "name": "Bút chì Hồng Hà 4B (Hộp 12 cây)", "brand": "HỒNG HÀ", "category": "Dụng cụ học tập", "price": 48000, "unit": "/ hộp 12", "tag": "", "color": "visual-green", "stock": 53, "image_url": "assets/products/but-chi-hong-ha-4b-hop-12-cay.webp", "description": "Hộp 12 bút chì gỗ Hồng Hà 4B ruột chì mềm đậm, chuyên dùng ký họa, đánh bóng và tô vẽ."},
  {"id": 20, "name": "Bút chì bấm Pentel", "brand": "PENTEL", "category": "Dụng cụ học tập", "price": 65000, "unit": "/ cây", "tag": "Được yêu thích", "color": "visual-pink", "stock": 70, "image_url": "assets/products/but-chi-bam-pentel.jpg", "description": "Bút chì bấm Pentel Nhật Bản thân cầm chắc tay, cơ chế bấm ngòi 0.5mm mượt và bền bỉ."},
  {"id": 21, "name": "Bút chì gỗ 2B GP-018(Hộp 10 cây)", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 35000, "unit": "/ hộp 10", "tag": "Bán chạy", "color": "visual-white", "stock": 87, "image_url": "assets/products/but-chi-go-2b-gp-018-hop-10-cay.webp", "description": "Hộp 10 bút chì gỗ 2B GP-018 nét đậm vừa, dễ chuốt, ít gãy ngòi cho học sinh và thi trắc nghiệm."},
  {"id": 22, "name": "Bút chì gỗ 3B deli (Hộp 12 cây)", "brand": "DELI", "category": "Dụng cụ học tập", "price": 45000, "unit": "/ hộp 12", "tag": "", "color": "visual-blue", "stock": 104, "image_url": "assets/products/but-chi-go-3b-deli-hop-12-cay.jpg", "description": "Hộp 12 bút chì gỗ 3B Deli thân lục giác chống lăn, chì mịn đậm thích hợp viết và phác thảo."},
  {"id": 23, "name": "Bút chì gỗ HB GP-026(hộp 10 cây)", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 32000, "unit": "/ hộp 10", "tag": "Giá tốt", "color": "visual-yellow", "stock": 121, "image_url": "assets/products/but-chi-go-hb-gp-026-hop-10-cay.jpg", "description": "Hộp 10 bút chì gỗ HB GP-026 nét thanh mảnh, cứng cáp, phù hợp viết chữ và vẽ kỹ thuật."},
  {"id": 24, "name": "Bút gel tím Pilot", "brand": "PILOT", "category": "Dụng cụ học tập", "price": 38000, "unit": "/ cây", "tag": "", "color": "visual-purple", "stock": 138, "image_url": "assets/products/but-gel-tim-pilot.png", "description": "Bút gel Pilot mực tím tươi sáng, ra mực đều và nhanh khô, không lem trên giấy vở."},
  {"id": 25, "name": "Bút gel xanh Pilot", "brand": "PILOT", "category": "Dụng cụ học tập", "price": 38000, "unit": "/ cây", "tag": "Bán chạy", "color": "visual-peach", "stock": 155, "image_url": "assets/products/but-gel-xanh-pilot.png", "description": "Bút gel Pilot mực xanh nét 0.5mm trơn mượt, thiết kế đệm cao su cầm viết lâu không mỏi."},
  {"id": 26, "name": "Bút gel đen Pilot", "brand": "PILOT", "category": "Dụng cụ học tập", "price": 38000, "unit": "/ cây", "tag": "Được yêu thích", "color": "visual-green", "stock": 172, "image_url": "assets/products/but-gel-den-pilot.jpg", "description": "Bút gel Pilot mực đen đậm nét, đầu bi cao cấp cho nét chữ sắc sảo và liền mạch."},
  {"id": 27, "name": "Bút gel đỏ Pilot", "brand": "PILOT", "category": "Dụng cụ học tập", "price": 38000, "unit": "/ cây", "tag": "", "color": "visual-pink", "stock": 39, "image_url": "assets/products/but-gel-do-pilot.jpg", "description": "Bút gel Pilot mực đỏ nổi bật, dùng ghi chú tiêu đề, đánh dấu ý quan trọng."},
  {"id": 28, "name": "Bút highlight FLEX OFFICE", "brand": "FLEX OFFICE", "category": "Dụng cụ học tập", "price": 14000, "unit": "/ cây", "tag": "", "color": "visual-white", "stock": 56, "image_url": "assets/products/but-highlight-flex-office.jpg", "description": "Bút dạ quang Flex Office đầu vát êm, mực sáng rõ không thấm ngược qua mặt sau trang giấy."},
  {"id": 29, "name": "Bút lông bảng Thiên Long WB03", "brand": "THIÊN LONG", "category": "Dụng cụ học tập", "price": 12000, "unit": "/ cây", "tag": "Bán chạy", "color": "visual-blue", "stock": 73, "image_url": "assets/products/but-long-bang-thien-long-wb03.jpg", "description": "Bút lông viết bảng trắng Thiên Long WB03 mực đậm, dễ xóa sạch và có thể bơm thêm mực."},
  {"id": 30, "name": "Bút máy LAMY SAFARI", "brand": "LAMY", "category": "Dụng cụ học tập", "price": 890000, "unit": "/ cây", "tag": "Premium", "color": "visual-yellow", "stock": 90, "image_url": "assets/products/but-may-lamy-safari.webp", "description": "Bút máy Lamy Safari nhập khẩu Đức, ngòi thép viết trơn mượt, thiết kế công thái học đặc trưng."},
  {"id": 31, "name": "Bảng đen cầm tay", "brand": "NOTE&CO", "category": "Dụng cụ học tập", "price": 28000, "unit": "/ chiếc", "tag": "", "color": "visual-purple", "stock": 107, "image_url": "assets/products/bang-den-cam-tay.jpg", "description": "Bảng đen học sinh gọn nhẹ, mặt bảng chống lóa ăn phấn tốt, dễ lau sạch."},
  {"id": 32, "name": "Bộ thước OfficeTex", "brand": "OFFICETEX", "category": "Dụng cụ học tập", "price": 24000, "unit": "/ bộ", "tag": "Giá tốt", "color": "visual-peach", "stock": 124, "image_url": "assets/products/bo-thuoc-officetex.jpg", "description": "Bộ thước kẻ, ê-ke và thước đo độ OfficeTex nhựa trong vạch chia sắc nét cho môn Hình học."},
  {"id": 33, "name": "Compa Deli", "brand": "DELI", "category": "Dụng cụ học tập", "price": 42000, "unit": "/ bộ", "tag": "", "color": "visual-green", "stock": 141, "image_url": "assets/products/compa-deli.jpg", "description": "Compa kim loại Deli chắc chắn, chân trụ bám giấy ổn định, vẽ đường tròn chính xác."},
  {"id": 34, "name": "Gôm Pentel", "brand": "PENTEL", "category": "Dụng cụ học tập", "price": 18000, "unit": "/ viên", "tag": "Bán chạy", "color": "visual-pink", "stock": 158, "image_url": "assets/products/gom-pentel.jpg", "description": "Gôm tẩy Pentel cao cấp tẩy sạch nhẹ nhàng, ít bụi vụn và không làm rách bề mặt giấy."},
  {"id": 35, "name": "Gọt bút chì hình mèo", "brand": "DELI", "category": "Dụng cụ học tập", "price": 22000, "unit": "/ chiếc", "tag": "Mới về", "color": "visual-white", "stock": 175, "image_url": "assets/products/got-but-chi-hinh-meo.jpg", "description": "Chuốt bút chì hình mèo dễ thương, lưỡi thép sắc bén kèm hộp đựng vụn sạch sẽ."},
  {"id": 36, "name": "Mực bút máy Queen tím", "brand": "QUEEN", "category": "Dụng cụ học tập", "price": 15000, "unit": "/ lọ", "tag": "", "color": "visual-blue", "stock": 42, "image_url": "assets/products/muc-but-may-queen-tim.jpg", "description": "Lọ mực bút máy Queen màu tím truyền thống, không lắng cặn và an toàn cho ngòi bút."},
  {"id": 37, "name": "Mực bút máy Queen xanh", "brand": "QUEEN", "category": "Dụng cụ học tập", "price": 15000, "unit": "/ lọ", "tag": "Bán chạy", "color": "visual-yellow", "stock": 59, "image_url": "assets/products/muc-but-may-queen-xanh.png", "description": "Lọ mực bút máy Queen màu xanh tươi sáng, mực ra đều giúp học sinh luyện viết chữ đẹp."},
  {"id": 38, "name": "Mực bút máy Queen đen", "brand": "QUEEN", "category": "Dụng cụ học tập", "price": 15000, "unit": "/ lọ", "tag": "", "color": "visual-purple", "stock": 76, "image_url": "assets/products/muc-but-may-queen-den.png", "description": "Lọ mực bút máy Queen màu đen đậm rõ nét, nhanh khô và ít phai màu."},
  {"id": 39, "name": "Mực bút máy Queen đỏ", "brand": "QUEEN", "category": "Dụng cụ học tập", "price": 15000, "unit": "/ lọ", "tag": "", "color": "visual-peach", "stock": 93, "image_url": "assets/products/muc-but-may-queen-do.webp", "description": "Lọ mực bút máy Queen màu đỏ dùng cho giáo viên và học sinh ghi chú nổi bật."},
  {"id": 40, "name": "Phấn Hagoromo Fulltouch 6 màu, 72 viên", "brand": "HAGOROMO", "category": "Dụng cụ học tập", "price": 390000, "unit": "/ hộp 72", "tag": "Premium", "color": "visual-green", "stock": 110, "image_url": "assets/products/phan-hagoromo-fulltouch-6-mau-72-vien.webp", "description": "Phấn Hagoromo Fulltouch huyền thoại của Nhật Bản, 6 màu rực rỡ, ít bụi và lớp phủ bảo vệ tay."},
  {"id": 41, "name": "Phấn màu MIC", "brand": "MIC", "category": "Dụng cụ học tập", "price": 18000, "unit": "/ hộp", "tag": "Giá tốt", "color": "visual-pink", "stock": 127, "image_url": "assets/products/phan-mau-mic.webp", "description": "Phấn màu MIC không bụi, màu sắc tươi sáng giúp bài giảng và bảng vẽ sinh động hơn."},
  {"id": 42, "name": "Phấn trắng Hagoromo Fulltouch 12 viên", "brand": "HAGOROMO", "category": "Dụng cụ học tập", "price": 95000, "unit": "/ hộp 12", "tag": "Được yêu thích", "color": "visual-white", "stock": 144, "image_url": "assets/products/phan-trang-hagoromo-fulltouch-12-vien.jpg", "description": "Hộp 12 viên phấn trắng Hagoromo Fulltouch viết siêu êm, nét rõ từ xa và cực kỳ ít bụi."},
  {"id": 43, "name": "Phấn trắng MIC", "brand": "MIC", "category": "Dụng cụ học tập", "price": 12000, "unit": "/ hộp", "tag": "", "color": "visual-blue", "stock": 161, "image_url": "assets/products/phan-trang-mic.jpg", "description": "Phấn trắng MIC mịn, ít gãy, bám bảng tốt và không gây khô rát tay."},
  {"id": 44, "name": "Ruột bút chì 0.3mm", "brand": "PENTEL", "category": "Dụng cụ học tập", "price": 22000, "unit": "/ ống", "tag": "", "color": "visual-yellow", "stock": 178, "image_url": "assets/products/ruot-but-chi-0-3mm.jpg", "description": "Ống ruột chì bấm 0.3mm độ cứng chuẩn, nét mảnh sắc sảo cho vẽ kỹ thuật và ghi chú nhỏ."},
  {"id": 45, "name": "Ruột bút chì 0.5mm", "brand": "PENTEL", "category": "Dụng cụ học tập", "price": 20000, "unit": "/ ống", "tag": "Bán chạy", "color": "visual-purple", "stock": 45, "image_url": "assets/products/ruot-but-chi-0-5mm.jpg", "description": "Ống ruột chì bấm 0.5mm dẻo dai ít gãy, nét đậm mịn cho viết và vẽ hàng ngày."},
  {"id": 46, "name": "Ruột bút chì 0.7mm", "brand": "PENTEL", "category": "Dụng cụ học tập", "price": 20000, "unit": "/ ống", "tag": "", "color": "visual-peach", "stock": 62, "image_url": "assets/products/ruot-but-chi-0-7mm.jpg", "description": "Ống ruột chì bấm 0.7mm ngòi to chắc chắn, phù hợp phác thảo và ghi chép nhanh."},
  {"id": 47, "name": "Xóa kéo Whiper V", "brand": "PLUS", "category": "Dụng cụ học tập", "price": 28000, "unit": "/ chiếc", "tag": "Được yêu thích", "color": "visual-green", "stock": 79, "image_url": "assets/products/xoa-keo-whiper-v.jpg", "description": "Băng xóa kéo Plus Whiper V che phủ tức thì, băng kéo êm mượt và viết đè lên ngay."},
  {"id": 48, "name": "Băng keo 2 mặt xốp bề ngang 2,4cm", "brand": "NOTE&CO", "category": "Dụng cụ văn phòng", "price": 18000, "unit": "/ cuộn", "tag": "", "color": "visual-pink", "stock": 96, "image_url": "assets/products/bang-keo-2-mat-xop-2-4cm.jpg", "description": "Băng keo xốp 2 mặt bản 2,4cm độ bám dính cao, dùng dán tranh ảnh, mô hình và trang trí."},
  {"id": 49, "name": "Băng keo trong bề ngang 4,8cm", "brand": "NOTE&CO", "category": "Dụng cụ văn phòng", "price": 22000, "unit": "/ cuộn", "tag": "Bán chạy", "color": "visual-white", "stock": 113, "image_url": "assets/products/bang-keo-trong-4-8cm.png", "description": "Băng keo trong bản rộng 4,8cm dai chắc, bám dính tốt để đóng gói thùng hàng và tài liệu."},
  {"id": 50, "name": "Bịch dây thun", "brand": "NOTE&CO", "category": "Dụng cụ văn phòng", "price": 15000, "unit": "/ bịch", "tag": "Giá tốt", "color": "visual-blue", "stock": 130, "image_url": "assets/products/bich-day-thun.jpg", "description": "Bịch dây thun cao su tự nhiên độ đàn hồi cao, dùng buộc tiền, giấy tờ và đóng gói."},
  {"id": 51, "name": "Dao rọc giấy deli", "brand": "DELI", "category": "Dụng cụ văn phòng", "price": 25000, "unit": "/ chiếc", "tag": "", "color": "visual-yellow", "stock": 147, "image_url": "assets/products/dao-roc-giay-deli.jpg", "description": "Dao rọc giấy Deli lưỡi thép sắc bén, có khóa an toàn cố định lưỡi khi cắt giấy và bìa."},
  {"id": 52, "name": "Dập ghim deli", "brand": "DELI", "category": "Dụng cụ văn phòng", "price": 48000, "unit": "/ chiếc", "tag": "Được yêu thích", "color": "visual-purple", "stock": 164, "image_url": "assets/products/dap-ghim-deli.webp", "description": "Dập ghim văn phòng Deli trợ lực nhẹ tay, đóng được nhiều tờ giấy cùng lúc, bền bỉ."},
  {"id": 53, "name": "Hồ khô Double A", "brand": "DOUBLE A", "category": "Dụng cụ văn phòng", "price": 16000, "unit": "/ thỏi", "tag": "", "color": "visual-peach", "stock": 31, "image_url": "assets/products/ho-kho-double-a.jpg", "description": "Keo dán khô dạng thỏi Double A sạch sẽ, không làm nhăn giấy và an toàn cho trẻ em."},
  {"id": 54, "name": "Hồ nước điểm 10", "brand": "THIÊN LONG", "category": "Dụng cụ văn phòng", "price": 7000, "unit": "/ chai", "tag": "Giá tốt", "color": "visual-green", "stock": 48, "image_url": "assets/products/ho-nuoc-diem-10.jpg", "description": "Hồ nước Điểm 10 có đầu lưới thoa đều, khô nhanh và dán chắc giấy thủ công, tài liệu."},
  {"id": 55, "name": "Keo sữa WinQ", "brand": "WINQ", "category": "Dụng cụ văn phòng", "price": 18000, "unit": "/ chai", "tag": "", "color": "visual-pink", "stock": 65, "image_url": "assets/products/keo-sua-winq.jpg", "description": "Keo sữa WinQ độ kết dính cao trên giấy, bìa cứng và đồ handmade, khô trong suốt."},
  {"id": 56, "name": "Kim băng cài", "brand": "NOTE&CO", "category": "Dụng cụ văn phòng", "price": 10000, "unit": "/ vỉ", "tag": "", "color": "visual-white", "stock": 82, "image_url": "assets/products/kim-bang-cai.jpg", "description": "Vỉ kim băng kim loại mạ sáng chống gỉ, đầu gài chắc chắn cho văn phòng và may mặc."},
  {"id": 57, "name": "Kim bấm", "brand": "DELI", "category": "Dụng cụ văn phòng", "price": 12000, "unit": "/ hộp", "tag": "Bán chạy", "color": "visual-blue", "stock": 99, "image_url": "assets/products/kim-bam.webp", "description": "Hộp kim bấm số 10 thép cứng cáp, không gỉ sét, đóng giấy mượt không bị cong kim."},
  {"id": 58, "name": "Kéo deli", "brand": "DELI", "category": "Dụng cụ văn phòng", "price": 32000, "unit": "/ chiếc", "tag": "", "color": "visual-yellow", "stock": 116, "image_url": "assets/products/keo-deli.webp", "description": "Kéo văn phòng Deli lưỡi thép không gỉ sắc bén, tay cầm bọc nhựa êm ái chống trượt."},
  {"id": 59, "name": "Kìm bấm lỗ tròn", "brand": "DELI", "category": "Dụng cụ văn phòng", "price": 55000, "unit": "/ chiếc", "tag": "", "color": "visual-purple", "stock": 133, "image_url": "assets/products/kim-bam-lo-tron.jpg", "description": "Kìm bấm 1 lỗ tròn gọn nhẹ bằng kim loại chắc chắn, đục lỗ đều đẹp cho thẻ và giấy."},
  {"id": 60, "name": "Kẹp tài liệu Echoolax", "brand": "ECHOOLAX", "category": "Dụng cụ văn phòng", "price": 25000, "unit": "/ hộp", "tag": "", "color": "visual-peach", "stock": 150, "image_url": "assets/products/kep-tai-lieu-echoolax.jpg", "description": "Hộp kẹp bướm Echoolax sơn tĩnh điện chống gỉ, lực kẹp mạnh giữ gọn xấp tài liệu dày."},
  {"id": 61, "name": "Mực của con dấu mộc Shiny", "brand": "SHINY", "category": "Dụng cụ văn phòng", "price": 38000, "unit": "/ chai", "tag": "", "color": "visual-green", "stock": 167, "image_url": "assets/products/muc-cua-con-dau-moc-shiny.jpg", "description": "Mực chuyên dụng châm khay con dấu Shiny, màu sắc sắc nét, lâu phai và bảo vệ mặt dấu."},
  {"id": 62, "name": "Tampon Shiny SP3", "brand": "SHINY", "category": "Dụng cụ văn phòng", "price": 45000, "unit": "/ hộp", "tag": "", "color": "visual-pink", "stock": 34, "image_url": "assets/products/tampon-shiny-sp3.webp", "description": "Khay mực dấu Tampon Shiny SP3 thấm mực đều, đóng dấu rõ nét cho văn phòng và kế toán."},
  {"id": 63, "name": "Bút chì màu artmate", "brand": "ARTMATE", "category": "Mỹ thuật", "price": 78000, "unit": "/ hộp", "tag": "Mới về", "color": "visual-white", "stock": 51, "image_url": "assets/products/but-chi-mau-artmate.jpg", "description": "Bộ bút chì màu Artmate sắc nét, màu lên tươi và mịn, dễ phối chuyển sắc khi vẽ."},
  {"id": 64, "name": "Bút màu Acrylic", "brand": "NOTE&CO", "category": "Mỹ thuật", "price": 95000, "unit": "/ bộ", "tag": "Mới về", "color": "visual-blue", "stock": 68, "image_url": "assets/products/but-mau-acrylic.webp", "description": "Bộ bút màu Acrylic vẽ được trên nhiều chất liệu như giấy, gỗ, đá, gốm với độ phủ cao."},
  {"id": 65, "name": "Bút sáp màu ColoKit Doraemon", "brand": "COLOKIT", "category": "Mỹ thuật", "price": 45000, "unit": "/ hộp", "tag": "Bán chạy", "color": "visual-yellow", "stock": 85, "image_url": "assets/products/but-sap-mau-colokit-doraemon.jpg", "description": "Bộ bút sáp màu ColoKit Doraemon an toàn, không độc hại, màu rực rỡ cho bé tập tô."},
  {"id": 66, "name": "Bộ 5 cọ vẽ Colormate", "brand": "COLORMATE", "category": "Mỹ thuật", "price": 55000, "unit": "/ bộ 5", "tag": "Được yêu thích", "color": "visual-purple", "stock": 102, "image_url": "assets/products/bo-5-co-ve-colormate.jpg", "description": "Bộ 5 cọ vẽ Colormate nhiều kích thước đầu cọ mềm mịn, giữ màu tốt cho màu nước và acrylic."},
  {"id": 67, "name": "Giá đỡ tranh vẽ", "brand": "NOTE&CO", "category": "Mỹ thuật", "price": 120000, "unit": "/ chiếc", "tag": "", "color": "visual-peach", "stock": 119, "image_url": "assets/products/gia-do-tranh-ve.jpg", "description": "Giá đỡ tranh để bàn bằng gỗ gọn nhẹ, điều chỉnh độ nghiêng linh hoạt cho người vẽ."},
  {"id": 68, "name": "Giấy gấp thủ công Origami (100 tờ_xấp)", "brand": "NOTE&CO", "category": "Mỹ thuật", "price": 28000, "unit": "/ xấp 100", "tag": "", "color": "visual-green", "stock": 136, "image_url": "assets/products/giay-gap-thu-cong-origami-100-to-xap.webp", "description": "Xấp 100 tờ giấy gấp Origami vuông nhiều màu sắc tươi tắn, độ dày vừa phải dễ tạo nếp."},
  {"id": 69, "name": "Hộp màu nước Acrylic", "brand": "NOTE&CO", "category": "Mỹ thuật", "price": 115000, "unit": "/ hộp", "tag": "Mới về", "color": "visual-pink", "stock": 153, "image_url": "assets/products/hop-mau-nuoc-acrylic.jpg", "description": "Hộp màu Acrylic nhiều tông màu rực rỡ, nhanh khô và bám màu bền đẹp trên canvas."},
  {"id": 70, "name": "Khay pha màu Colormate", "brand": "COLORMATE", "category": "Mỹ thuật", "price": 24000, "unit": "/ chiếc", "tag": "", "color": "visual-white", "stock": 170, "image_url": "assets/products/khay-pha-mau-colormate.webp", "description": "Khay pha màu Colormate nhiều ô chia tiện lợi, bề mặt nhựa nhẵn dễ vệ sinh sau khi vẽ."},
  {"id": 71, "name": "Đất nặng khô", "brand": "NOTE&CO", "category": "Mỹ thuật", "price": 35000, "unit": "/ gói", "tag": "", "color": "visual-blue", "stock": 37, "image_url": "assets/products/dat-nang-kho.jpg", "description": "Đất nặn tự khô siêu nhẹ, mềm dẻo dễ tạo hình mô hình, móc khóa và đồ trang trí."},
  {"id": 72, "name": "Bộ sách kết nối tri thức 1", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 185000, "unit": "/ bộ", "tag": "", "color": "visual-yellow", "stock": 54, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-1.jpg", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 1 theo chương trình GDPT mới."},
  {"id": 73, "name": "Bộ sách kết nối tri thức 10", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 240000, "unit": "/ bộ", "tag": "", "color": "visual-purple", "stock": 71, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-10.webp", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 10 bậc THPT."},
  {"id": 74, "name": "Bộ sách kết nối tri thức 11", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 245000, "unit": "/ bộ", "tag": "", "color": "visual-peach", "stock": 88, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-11.webp", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 11 đầy đủ môn học."},
  {"id": 75, "name": "Bộ sách kết nối tri thức 12", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 255000, "unit": "/ bộ", "tag": "Mới về", "color": "visual-green", "stock": 105, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-12.jpg", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 12 chuẩn chương trình mới."},
  {"id": 76, "name": "Bộ sách kết nối tri thức 2", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 190000, "unit": "/ bộ", "tag": "", "color": "visual-pink", "stock": 122, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-2.jpg", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 2 in màu sắc nét, giấy đẹp."},
  {"id": 77, "name": "Bộ sách kết nối tri thức 3", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 195000, "unit": "/ bộ", "tag": "", "color": "visual-white", "stock": 139, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-3.webp", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 3 đầy đủ các môn học."},
  {"id": 78, "name": "Bộ sách kết nối tri thức 4", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 200000, "unit": "/ bộ", "tag": "", "color": "visual-blue", "stock": 156, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-4.jpg", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 4 chuẩn chương trình mới."},
  {"id": 79, "name": "Bộ sách kết nối tri thức 5", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 205000, "unit": "/ bộ", "tag": "Bán chạy", "color": "visual-yellow", "stock": 173, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-5.jpg", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 5 giấy đẹp bảo vệ mắt học sinh."},
  {"id": 80, "name": "Bộ sách kết nối tri thức 6", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 215000, "unit": "/ bộ", "tag": "", "color": "visual-purple", "stock": 40, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-6.webp", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 6 bậc THCS."},
  {"id": 81, "name": "Bộ sách kết nối tri thức 7", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 220000, "unit": "/ bộ", "tag": "", "color": "visual-peach", "stock": 57, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-7.webp", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 7 đầy đủ các môn."},
  {"id": 82, "name": "Bộ sách kết nối tri thức 8", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 225000, "unit": "/ bộ", "tag": "", "color": "visual-green", "stock": 74, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-8.webp", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 8 chuẩn NXB Giáo Dục."},
  {"id": 83, "name": "Bộ sách kết nối tri thức 9", "brand": "NXB GIÁO DỤC", "category": "Sách giáo khoa", "price": 230000, "unit": "/ bộ", "tag": "", "color": "visual-pink", "stock": 91, "image_url": "assets/products/bo-sach-ket-noi-tri-thuc-9.jpg", "description": "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 9 ôn thi chuyển cấp."},
  {"id": 84, "name": "Cây cam ngọt của tôi", "brand": "JOSÉ MAURO DE VASCONCELOS", "category": "Sách văn học", "price": 108000, "unit": "/ quyển", "tag": "Bán chạy", "color": "visual-white", "stock": 108, "image_url": "assets/products/cay-cam-ngot-cua-toi.jpg", "description": "Câu chuyện cảm động về cậu bé Zezé thông minh, nhạy cảm và cây cam ngọt trong khu vườn tuổi thơ."},
  {"id": 85, "name": "Lord of the Rings", "brand": "J.R.R. TOLKIEN", "category": "Sách văn học", "price": 280000, "unit": "/ quyển", "tag": "Premium", "color": "visual-blue", "stock": 125, "image_url": "assets/products/lord-of-the-rings.jpg", "description": "Thiên sử thi kỳ ảo kinh điển Chúa Tể Những Chiếc Nhẫn về hành trình tại vùng đất Trung Địa."},
  {"id": 86, "name": "Nhà giả kim", "brand": "PAULO COELHO", "category": "Sách văn học", "price": 79000, "unit": "/ quyển", "tag": "Được yêu thích", "color": "visual-yellow", "stock": 142, "image_url": "assets/products/nha-gia-kim.jpg", "description": "Hành trình phiêu lưu của chàng chăn cừu Santiago đi tìm kho báu và lắng nghe tiếng gọi trái tim."},
  {"id": 87, "name": "Rừng Na Uy", "brand": "HARUKI MURAKAMI", "category": "Sách văn học", "price": 129000, "unit": "/ quyển", "tag": "", "color": "visual-purple", "stock": 159, "image_url": "assets/products/rung-na-uy.jpg", "description": "Tiểu thuyết nổi tiếng của Haruki Murakami về tuổi trẻ, nỗi cô đơn, tình yêu và sự mất mát."},
  {"id": 88, "name": "Số đỏ", "brand": "VŨ TRỌNG PHỤNG", "category": "Sách văn học", "price": 68000, "unit": "/ quyển", "tag": "Giá tốt", "color": "visual-peach", "stock": 176, "image_url": "assets/products/so-do.jpg", "description": "Tác phẩm trào phúng kiệt xuất của văn học Việt Nam xoay quanh nhân vật Xuân Tóc Đỏ."},
  {"id": 89, "name": "The Godfather", "brand": "MARIO PUZO", "category": "Sách văn học", "price": 139000, "unit": "/ quyển", "tag": "Bán chạy", "color": "visual-green", "stock": 43, "image_url": "assets/products/the-godfather.jpg", "description": "Tiểu thuyết kinh điển Bố Già về gia tộc mafia Corleone, quyền lực, danh dự và tình thân."},
  {"id": 90, "name": "Truyện cổ Grimm tái bản 2018", "brand": "ANH EM NHÀ GRIMM", "category": "Sách văn học", "price": 145000, "unit": "/ quyển", "tag": "", "color": "visual-pink", "stock": 60, "image_url": "assets/products/truyen-co-grimm.jpg", "description": "Tuyển tập những câu chuyện cổ tích kinh điển thế giới được biên soạn và minh họa trang nhã."},
  {"id": 91, "name": "Đồi Gió Hú", "brand": "EMILY BRONTË", "category": "Sách văn học", "price": 115000, "unit": "/ quyển", "tag": "", "color": "visual-white", "stock": 77, "image_url": "assets/products/doi-gio-hu.webp", "description": "Kiệt tác văn học Anh về mối tình dữ dội, day dứt giữa Heathcliff và Catherine trên vùng đồng hoang."},
  {"id": 92, "name": "Hannibal trỗi dậy", "brand": "THOMAS HARRIS", "category": "Sách văn học", "price": 149000, "unit": "/ quyển", "tag": "", "color": "visual-blue", "stock": 94, "image_url": "assets/products/hannibal-troi-day.jpg", "description": "Phần tiền truyện hé lộ tuổi thơ đầy ám ảnh và quá trình hình thành thiên tài Hannibal Lecter."},
  {"id": 93, "name": "Hannibal", "brand": "THOMAS HARRIS", "category": "Sách văn học", "price": 165000, "unit": "/ quyển", "tag": "", "color": "visual-yellow", "stock": 111, "image_url": "assets/products/hannibal.jpg", "description": "Cuộc truy đuổi nghẹt thở giữa đặc vụ Clarice Starling và bác sĩ Hannibal Lecter tại Florence."},
  {"id": 94, "name": "Rồng Đỏ", "brand": "THOMAS HARRIS", "category": "Sách văn học", "price": 155000, "unit": "/ quyển", "tag": "", "color": "visual-purple", "stock": 128, "image_url": "assets/products/rong-do.jpg", "description": "Tác phẩm mở đầu loạt tiểu thuyết Hannibal, nơi điều tra viên Will Graham phải nhờ đến trí tuệ Lecter."},
  {"id": 95, "name": "Sự im lặng của bầy cừu", "brand": "THOMAS HARRIS", "category": "Sách văn học", "price": 145000, "unit": "/ quyển", "tag": "Bán chạy", "color": "visual-peach", "stock": 145, "image_url": "assets/products/su-im-lang-cua-bay-cuu.jpg", "description": "Kiệt tác trinh thám tâm lý kinh điển về cuộc đấu trí cân não giữa Clarice Starling và Hannibal Lecter."},
  {"id": 96, "name": "Harry Potter và Bảo Bối Tử Thần", "brand": "J.K. ROWLING", "category": "Sách văn học", "price": 295000, "unit": "/ quyển", "tag": "Premium", "color": "visual-green", "stock": 162, "image_url": "assets/products/harry-potter-7-bao-boi-tu-than.webp", "description": "Tập 7 khép lại thiên anh hùng ca phép thuật bằng trận đại chiến quyết định tại Hogwarts."},
  {"id": 97, "name": "Harry Potter và Chiếc Cốc Lửa", "brand": "J.K. ROWLING", "category": "Sách văn học", "price": 245000, "unit": "/ quyển", "tag": "", "color": "visual-pink", "stock": 179, "image_url": "assets/products/harry-potter-4-chiec-coc-lua.webp", "description": "Tập 4 xoay quanh Giải đấu Tam Pháp Thuật đầy hiểm nguy và sự trở lại của Chúa tể Hắc ám."},
  {"id": 98, "name": "Harry Potter và Hoàng Tử Lai", "brand": "J.K. ROWLING", "category": "Sách văn học", "price": 235000, "unit": "/ quyển", "tag": "", "color": "visual-white", "stock": 46, "image_url": "assets/products/harry-potter-6-hoang-tu-lai.webp", "description": "Tập 6 vén màn những mảnh ký ức về Trường Sinh Linh Giá trước trận chiến cuối cùng."},
  {"id": 99, "name": "Harry Potter và Hòn Đá Phù Thủy", "brand": "J.K. ROWLING", "category": "Sách văn học", "price": 150000, "unit": "/ quyển", "tag": "Được yêu thích", "color": "visual-blue", "stock": 63, "image_url": "assets/products/harry-potter-1-hon-da-phu-thuy.webp", "description": "Tập 1 mở ra thế giới phép thuật kỳ diệu của trường Hogwarts và hành trình đầu tiên của Harry Potter."},
  {"id": 100, "name": "Harry Potter và Hội Phượng Hoàng", "brand": "J.K. ROWLING", "category": "Sách văn học", "price": 285000, "unit": "/ quyển", "tag": "", "color": "visual-yellow", "stock": 80, "image_url": "assets/products/harry-potter-5-hoi-phuong-hoang.webp", "description": "Tập 5 kể về cuộc chiến ngầm bảo vệ thế giới phù thủy và sự trưởng thành của Đoàn quân Dumbledore."},
  {"id": 101, "name": "Harry Potter và Phòng Chứa Bí Mật", "brand": "J.K. ROWLING", "category": "Sách văn học", "price": 160000, "unit": "/ quyển", "tag": "", "color": "visual-purple", "stock": 97, "image_url": "assets/products/harry-potter-2-phong-chua-bi-mat.webp", "description": "Tập 2 theo chân Harry khám phá bí mật cổ xưa ẩn giấu dưới lòng lâu đài Hogwarts."},
  {"id": 102, "name": "Harry Potter và Tên Tù Nhân Ngục Azkaban", "brand": "J.K. ROWLING", "category": "Sách văn học", "price": 180000, "unit": "/ quyển", "tag": "", "color": "visual-peach", "stock": 114, "image_url": "assets/products/harry-potter-3-ten-tu-nhan-nguc-azkaban.webp", "description": "Tập 3 hé lộ sự thật về quá khứ gia đình Harry và cuộc đào tẩu chấn động của Sirius Black."},
  {"id": 103, "name": "Cosette", "brand": "VICTOR HUGO", "category": "Sách văn học", "price": 135000, "unit": "/ quyển", "tag": "", "color": "visual-green", "stock": 131, "image_url": "assets/products/cosette.jpg", "description": "Phần Cosette trong kiệt tác Những Người Khốn Khổ của Victor Hugo về cuộc gặp gỡ định mệnh với Jean Valjean."},
  {"id": 104, "name": "Fantine", "brand": "VICTOR HUGO", "category": "Sách văn học", "price": 135000, "unit": "/ quyển", "tag": "", "color": "visual-pink", "stock": 148, "image_url": "assets/products/fantine.png", "description": "Phần mở đầu Fantine trong Những Người Khốn Khổ khắc họa số phận bi thương và tình mẫu tử thiêng liêng."},
  {"id": 105, "name": "Jean Valjean", "brand": "VICTOR HUGO", "category": "Sách văn học", "price": 145000, "unit": "/ quyển", "tag": "", "color": "visual-white", "stock": 165, "image_url": "assets/products/jean-valjean.jpg", "description": "Phần kết Jean Valjean khép lại bản trường ca bất hủ về lòng vị tha, công lý và sự cứu rỗi."},
  {"id": 106, "name": "Marius", "brand": "VICTOR HUGO", "category": "Sách văn học", "price": 135000, "unit": "/ quyển", "tag": "", "color": "visual-blue", "stock": 32, "image_url": "assets/products/marius.jpg", "description": "Phần Marius trong Những Người Khốn Khổ kể về tuổi trẻ nhiệt huyết, tình yêu và lý tưởng cách mạng."},
  {"id": 107, "name": "Tình ca phố Plumet và anh hùng ca phố Saint-Denis", "brand": "VICTOR HUGO", "category": "Sách văn học", "price": 140000, "unit": "/ quyển", "tag": "", "color": "visual-yellow", "stock": 49, "image_url": "assets/products/tinh-ca-pho-plumet-va-anh-hung-ca-pho-saint-denis.jpg", "description": "Phần 4 trong bộ Những Người Khốn Khổ tái hiện chuyện tình trên phố Plumet và chiến lũy Saint-Denis."},
  {"id": 108, "name": "Biên lai thu tiền", "brand": "NOTE&CO", "category": "Sản phẩm giấy", "price": 18000, "unit": "/ quyển", "tag": "", "color": "visual-purple", "stock": 66, "image_url": "assets/products/bien-lai-thu-tien.webp", "description": "Quyển biên lai thu tiền 2 liên in rõ nét, đường xé răng cưa dễ tách, phù hợp cửa hàng và văn phòng."},
  {"id": 109, "name": "Giấy a4 80gs Double A", "brand": "DOUBLE A", "category": "Sản phẩm giấy", "price": 88000, "unit": "/ ream", "tag": "Bán chạy", "color": "visual-peach", "stock": 83, "image_url": "assets/products/giay-a4-80gs-double-a.jpg", "description": "Giấy in A4 Double A định lượng 80gsm trắng sáng, bề mặt siêu mịn chống kẹt giấy khi in 2 mặt."},
  {"id": 110, "name": "Giấy in carbon khổ A5 (500 tờ)", "brand": "NOTE&CO", "category": "Sản phẩm giấy", "price": 95000, "unit": "/ xấp 500", "tag": "", "color": "visual-green", "stock": 100, "image_url": "assets/products/giay-in-carbon-kho-a5-500-to.jpg", "description": "Xấp 500 tờ giấy in liên tục/carbon khổ A5 mực in sắc nét, phù hợp in hóa đơn và phiếu xuất kho."},
  {"id": 111, "name": "Giấy in nhiệt", "brand": "NOTE&CO", "category": "Sản phẩm giấy", "price": 18000, "unit": "/ cuộn", "tag": "", "color": "visual-pink", "stock": 117, "image_url": "assets/products/giay-in-nhiet.jpg", "description": "Cuộn giấy in nhiệt in hóa đơn rõ chữ, không cần mực, tương thích hầu hết máy in bill."},
  {"id": 112, "name": "Nhãn vở Bộ Môn", "brand": "HẢI TIẾN", "category": "Sản phẩm giấy", "price": 12000, "unit": "/ xấp", "tag": "Giá tốt", "color": "visual-white", "stock": 134, "image_url": "assets/products/nhan-vo-bo-mon.jpg", "description": "Nhãn vở phân loại bộ môn in sẵn sắc nét, keo dán bám chắc giúp phân biệt sách vở nhanh chóng."},
  {"id": 113, "name": "Note số trang Pronoti", "brand": "PRONOTI", "category": "Sản phẩm giấy", "price": 18000, "unit": "/ xấp", "tag": "", "color": "visual-blue", "stock": 151, "image_url": "assets/products/note-so-trang-pronoti.jpg", "description": "Giấy note đánh dấu trang Pronoti nhiều màu nổi bật, dễ dán và bóc lại không làm rách trang."},
  {"id": 114, "name": "Note vuông ghi chú", "brand": "NOTE&CO", "category": "Sản phẩm giấy", "price": 20000, "unit": "/ xấp", "tag": "Được yêu thích", "color": "visual-yellow", "stock": 168, "image_url": "assets/products/note-vuong-ghi-chu.jpg", "description": "Giấy note vuông 76x76mm màu dịu mắt, keo dính vừa phải để ghi chú nhắc việc hàng ngày."},
  {"id": 115, "name": "Phong bì (100 cái)", "brand": "NOTE&CO", "category": "Sản phẩm giấy", "price": 45000, "unit": "/ xấp 100", "tag": "", "color": "visual-purple", "stock": 35, "image_url": "assets/products/phong-bi-100-cai.webp", "description": "Xấp 100 phong bì giấy trắng dày dặn có keo chờ tiện lợi cho thư từ và chứng từ văn phòng."},
  {"id": 116, "name": "Sổ tay bìa da A5", "brand": "NOTE&CO", "category": "Sản phẩm giấy", "price": 89000, "unit": "/ quyển", "tag": "Mới về", "color": "visual-peach", "stock": 52, "image_url": "assets/products/so-tay-bia-da-a5.webp", "description": "Sổ tay bìa da PU khổ A5 sang trọng, giấy dày 100gsm chống thấm mực, phù hợp ghi chép và quà tặng."},
  {"id": 117, "name": "Vở 200 trang Hồng Hà", "brand": "HỒNG HÀ", "category": "Sản phẩm giấy", "price": 24000, "unit": "/ quyển", "tag": "Bán chạy", "color": "visual-green", "stock": 69, "image_url": "assets/products/vo-200-trang-hong-ha.jpg", "description": "Vở Hồng Hà 200 trang giấy trắng tự nhiên chống lóa mắt, gáy may chắc chắn cho học sinh sinh viên."},
  {"id": 118, "name": "Vở Campus 200 trang B5", "brand": "CAMPUS", "category": "Sản phẩm giấy", "price": 32000, "unit": "/ quyển", "tag": "Được yêu thích", "color": "visual-pink", "stock": 86, "image_url": "assets/products/vo-campus-200-trang-b5.webp", "description": "Vở Campus Kokuyo khổ B5 200 trang giấy mịn mượt Nhật Bản, kẻ ngang có chấm dễ căn lề."},
  {"id": 119, "name": "Vở còng 20 chấu Futurebook A5", "brand": "FUTUREBOOK", "category": "Sản phẩm giấy", "price": 48000, "unit": "/ quyển", "tag": "Mới về", "color": "visual-white", "stock": 103, "image_url": "assets/products/vo-cong-20-chau-futurebook-a5.webp", "description": "Vở còng 20 chấu Futurebook khổ A5 dễ dàng thêm bớt và sắp xếp lại giấy ghi chú."},
  {"id": 120, "name": "Vở ô ly 96 trang", "brand": "HẢI TIẾN", "category": "Sản phẩm giấy", "price": 11000, "unit": "/ quyển", "tag": "Giá tốt", "color": "visual-blue", "stock": 120, "image_url": "assets/products/vo-o-ly-96-trang.webp", "description": "Vở ô ly 96 trang giấy dày không lem mực, phù hợp cho học sinh tiểu học luyện chữ."},
  {"id": 121, "name": "Bao đựng thẻ", "brand": "NOTE&CO", "category": "Thiết bị và phụ kiện", "price": 18000, "unit": "/ chiếc", "tag": "", "color": "visual-yellow", "stock": 137, "image_url": "assets/products/bao-dung-the.jpg", "description": "Bao đựng thẻ nhựa cứng kèm dây đeo gọn nhẹ, bảo vệ thẻ nhân viên và thẻ sinh viên."},
  {"id": 122, "name": "Bút trình chiếu UGREEN", "brand": "UGREEN", "category": "Thiết bị và phụ kiện", "price": 320000, "unit": "/ chiếc", "tag": "Premium", "color": "visual-purple", "stock": 154, "image_url": "assets/products/but-trinh-chieu-ugreen.jpg", "description": "Bút trình chiếu không dây UGREEN kết nối ổn định, tích hợp tia laser đỏ hỗ trợ thuyết trình."},
  {"id": 123, "name": "Casio 580VN", "brand": "CASIO", "category": "Thiết bị và phụ kiện", "price": 690000, "unit": "/ chiếc", "tag": "Bán chạy", "color": "visual-peach", "stock": 171, "image_url": "assets/products/casio-580vn.webp", "description": "Máy tính khoa học Casio FX-580VN X màn hình độ phân giải cao, được phép mang vào phòng thi."},
  {"id": 124, "name": "Casio 880", "brand": "CASIO", "category": "Thiết bị và phụ kiện", "price": 790000, "unit": "/ chiếc", "tag": "Mới về", "color": "visual-green", "stock": 38, "image_url": "assets/products/casio-880.webp", "description": "Máy tính Casio FX-880BTG thế hệ mới giao diện trực quan, hỗ trợ tính toán và học tập tối ưu."},
  {"id": 125, "name": "Flexio 799VN", "brand": "FLEXIO", "category": "Thiết bị và phụ kiện", "price": 265000, "unit": "/ chiếc", "tag": "", "color": "visual-pink", "stock": 55, "image_url": "assets/products/flexio-799vn.jpg", "description": "Máy tính khoa học Flexio 799VN màn hình LCD sắc nét, phím bấm nhạy, hỗ trợ đầy đủ tính năng."},
  {"id": 126, "name": "Keo nến 5mmx28cm", "brand": "NOTE&CO", "category": "Thiết bị và phụ kiện", "price": 25000, "unit": "/ bịch", "tag": "", "color": "visual-white", "stock": 72, "image_url": "assets/products/keo-nen-5mmx28cm.jpg", "description": "Bịch keo nến đường kính 5mm dài 28cm nóng chảy đều, kết dính nhanh trên nhiều chất liệu thủ công."},
  {"id": 127, "name": "Máy hủy tài liệu", "brand": "DELI", "category": "Thiết bị và phụ kiện", "price": 1250000, "unit": "/ chiếc", "tag": "Premium", "color": "visual-blue", "stock": 89, "image_url": "assets/products/may-huy-tai-lieu.jpg", "description": "Máy hủy tài liệu văn phòng vận hành êm ái, hủy vụn bảo mật thông tin hồ sơ quan trọng."},
  {"id": 128, "name": "Mực in Canon", "brand": "CANON", "category": "Thiết bị và phụ kiện", "price": 145000, "unit": "/ chai", "tag": "", "color": "visual-yellow", "stock": 106, "image_url": "assets/products/muc-in-canon.jpg", "description": "Mực in Canon chính hãng cho bản in sắc nét, đều màu và bảo vệ đầu phun máy in bền lâu."},
  {"id": 129, "name": "Pin AA", "brand": "PANASONIC", "category": "Thiết bị và phụ kiện", "price": 28000, "unit": "/ vỉ 4", "tag": "Giá tốt", "color": "visual-purple", "stock": 123, "image_url": "assets/products/pin-aa.webp", "description": "Vỉ 4 viên pin AA hiệu năng ổn định, cung cấp nguồn điện bền bỉ cho chuột, đồng hồ và điều khiển."},
  {"id": 130, "name": "Súng bắn keo 20W", "brand": "DELI", "category": "Thiết bị và phụ kiện", "price": 95000, "unit": "/ chiếc", "tag": "", "color": "visual-peach", "stock": 140, "image_url": "assets/products/sung-ban-keo-20w.jpg", "description": "Súng bắn keo nến công suất 20W gia nhiệt nhanh, có chân đế dựng an toàn cho đồ handmade."},
  {"id": 131, "name": "Dây trang trí Kraft", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 18000, "unit": "/ cuộn", "tag": "", "color": "visual-green", "stock": 157, "image_url": "assets/products/day-trang-tri-kraft.jpg", "description": "Cuộn dây thừng Kraft tự nhiên mộc mạc, dùng buộc hộp quà, thiệp handmade và trang trí."},
  {"id": 132, "name": "Giấy gói quà", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 25000, "unit": "/ xấp", "tag": "Bán chạy", "color": "visual-pink", "stock": 174, "image_url": "assets/products/giay-goi-qua.webp", "description": "Giấy gói quà họa tiết tinh tế, bề mặt mịn dai dễ gấp nếp giúp món quà thêm trang trọng."},
  {"id": 133, "name": "Giấy rơm", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 22000, "unit": "/ bịch", "tag": "", "color": "visual-white", "stock": 41, "image_url": "assets/products/giay-rom.webp", "description": "Giấy rơm cắt sợi mềm xốp dùng lót hộp quà, vừa trang trí đẹp mắt vừa chống sốc cho quà tặng."},
  {"id": 134, "name": "Hộp giấy Kraft", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 35000, "unit": "/ chiếc", "tag": "Được yêu thích", "color": "visual-blue", "stock": 58, "image_url": "assets/products/hop-giay-kraft.png", "description": "Hộp quà giấy Kraft cứng cáp phong cách tối giản, dễ phối ruy băng và thiệp chúc mừng."},
  {"id": 135, "name": "Mút xốp cam", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 12000, "unit": "/ tờ", "tag": "", "color": "visual-yellow", "stock": 75, "image_url": "assets/products/mut-xop-cam.jpg", "description": "Tấm mút xốp EVA màu cam tươi sáng, mềm dẻo dễ cắt dán làm đồ thủ công và trang trí."},
  {"id": 136, "name": "Mút xốp hồng", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 12000, "unit": "/ tờ", "tag": "", "color": "visual-purple", "stock": 92, "image_url": "assets/products/mut-xop-hong.jpg", "description": "Tấm mút xốp EVA màu hồng ngọt ngào, thích hợp làm hoa handmade, thiệp nổi và mô hình."},
  {"id": 137, "name": "Mút xốp trắng", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 12000, "unit": "/ tờ", "tag": "", "color": "visual-peach", "stock": 109, "image_url": "assets/products/mut-xop-trang.jpg", "description": "Tấm mút xốp EVA màu trắng tinh khôi, dễ phối màu khi cắt chữ và làm đồ trang trí."},
  {"id": 138, "name": "Mút xốp tím", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 12000, "unit": "/ tờ", "tag": "", "color": "visual-green", "stock": 126, "image_url": "assets/products/mut-xop-tim.webp", "description": "Tấm mút xốp EVA màu tím nhẹ nhàng, bền đẹp cho các dự án mỹ thuật và thủ công."},
  {"id": 139, "name": "Mút xốp vàng", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 12000, "unit": "/ tờ", "tag": "", "color": "visual-pink", "stock": 143, "image_url": "assets/products/mut-xop-vang.jpg", "description": "Tấm mút xốp EVA màu vàng rực rỡ, an toàn và dễ tạo hình cho học sinh."},
  {"id": 140, "name": "Mút xốp xanh dương", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 12000, "unit": "/ tờ", "tag": "", "color": "visual-white", "stock": 160, "image_url": "assets/products/mut-xop-xanh-duong.webp", "description": "Tấm mút xốp EVA màu xanh dương dịu mắt, phù hợp làm nền bảng trang trí và thủ công."},
  {"id": 141, "name": "Mút xốp xanh lá", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 12000, "unit": "/ tờ", "tag": "", "color": "visual-blue", "stock": 177, "image_url": "assets/products/mut-xop-xanh-la.webp", "description": "Tấm mút xốp EVA màu xanh lá tự nhiên, thường dùng cắt lá cây, mô hình và thiệp."},
  {"id": 142, "name": "Mút xốp đỏ", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 12000, "unit": "/ tờ", "tag": "", "color": "visual-yellow", "stock": 44, "image_url": "assets/products/mut-xop-do.jpg", "description": "Tấm mút xốp EVA màu đỏ nổi bật, lý tưởng trang trí dịp lễ, Giáng sinh và làm quà tặng."},
  {"id": 143, "name": "Ruy băng gói quà", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 28000, "unit": "/ cuộn", "tag": "Bán chạy", "color": "visual-purple", "stock": 61, "image_url": "assets/products/ruy-bang-goi-qua.jpg", "description": "Cuộn dây ruy băng lụa mềm mịn ánh nhẹ sang trọng, tạo điểm nhấn tinh tế cho hộp quà."},
  {"id": 144, "name": "Thiệp quà", "brand": "NOTE&CO", "category": "Trang trí quà", "price": 15000, "unit": "/ chiếc", "tag": "Mới về", "color": "visual-peach", "stock": 78, "image_url": "assets/products/thiep-qua.jpg", "description": "Thiệp chúc mừng giấy mỹ thuật dày dặn kèm phong bì, phù hợp gửi lời chúc mọi dịp."},
];

const seedCollections = [
  {
    id: "back-to-school",
    name: "Back to School 2026",
    description: "Những món cần thiết cho năm học mới — từ bút viết, vở 200 trang đến máy tính Casio và sách giáo khoa.",
    color: "#e0edf3",
    accent: "#4a8db7",
    productIds: [20, 32, 117, 123, 75, 12],
  },
  {
    id: "minimal-desk",
    name: "Minimal Desk Setup",
    description: "Gọn gàng, tối giản — bàn làm việc đẹp bắt đầu từ khay mica, kệ hồ sơ, sổ tay và giấy note.",
    color: "#e9e8dc",
    accent: "#7c8a6e",
    productIds: [7, 8, 52, 116, 114, 109],
  },
  {
    id: "art-studio",
    name: "Sách hay & Mỹ thuật",
    description: "Góc đọc sách kinh điển cùng họa cụ màu nước, cọ vẽ cho những giờ thư giãn và sáng tạo.",
    color: "#f5e4e0",
    accent: "#c97856",
    productIds: [63, 66, 69, 84, 86, 99],
  },
];

function seedIfEmpty() {
  const { count } = db.prepare("SELECT COUNT(*) AS count FROM products").get();
  if (count === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (id, name, brand, category, price, unit, tag, color, stock, image_url, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of seedProducts) {
      insertProduct.run(p.id, p.name, p.brand, p.category, p.price, p.unit, p.tag, p.color, p.stock, p.image_url, p.description || "");
    }
  }

  const { colCount } = db.prepare("SELECT COUNT(*) AS colCount FROM collections").get();
  if (colCount === 0) {
    const insertCol = db.prepare(
      "INSERT INTO collections (id, name, description, color, accent) VALUES (?, ?, ?, ?, ?)"
    );
    const insertColProd = db.prepare(
      "INSERT INTO collection_products (collection_id, product_id, sort_order) VALUES (?, ?, ?)"
    );
    for (const c of seedCollections) {
      insertCol.run(c.id, c.name, c.description, c.color, c.accent);
      c.productIds.forEach((pid, idx) => insertColProd.run(c.id, pid, idx));
    }
  }
}

try {
  db.exec("ALTER TABLE wallet_accounts ADD COLUMN spin_multiplier INTEGER NOT NULL DEFAULT 1");
} catch {
  // Column already exists, ignore
}

seedIfEmpty();

export default db;
