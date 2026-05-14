// database.js - Khởi tạo SQLite in-memory database bằng sql.js (thuần JavaScript)

const initSqlJs = require('sql.js');

let db; // biến lưu instance database

async function initDB() {
  const SQL = await initSqlJs();
  db = new SQL.Database(); // tạo database trong RAM

  // Tạo bảng users
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id    INTEGER PRIMARY KEY AUTOINCREMENT,
      name  TEXT NOT NULL,
      phone TEXT NOT NULL
    )
  `);

  // Thêm dữ liệu mẫu
  const users = [
    ['Nguyễn Văn An',   '0901234567'],
    ['Trần Thị Bình',   '0912345678'],
    ['Lê Văn Cường',    '0923456789'],
    ['Phạm Thị Dung',   '0934567890'],
    ['Hoàng Văn Em',    '0945678901'],
    ['Đỗ Thị Phương',   '0956789012'],
    ['Vũ Văn Giang',    '0967890123'],
    ['Ngô Thị Hoa',     '0978901234'],
  ];

  users.forEach(([name, phone]) => {
    db.run('INSERT INTO users (name, phone) VALUES (?, ?)', [name, phone]);
  });

  console.log('✅ Database đã sẵn sàng với dữ liệu mẫu');
}

// Hàm query trả về mảng object
function query(sql, params = []) {
  const result = db.exec(sql, params);
  if (!result.length) return [];
  const { columns, values } = result[0];
  return values.map(row => {
    const obj = {};
    columns.forEach((col, i) => { obj[col] = row[i]; });
    return obj;
  });
}

// Hàm query lấy 1 dòng
function queryOne(sql, params = []) {
  const rows = query(sql, params);
  return rows[0] || null;
}

module.exports = { initDB, query, queryOne };
