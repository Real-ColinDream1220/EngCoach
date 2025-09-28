from .db_connection import db_cursor


DDL_PRODUCTS = """
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price REAL NOT NULL DEFAULT 0,
  cost REAL NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  image TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
"""

DDL_SALES = """
CREATE TABLE IF NOT EXISTS sales (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  price REAL NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (product_id) REFERENCES products (id)
);
"""

DDL_INDEXES = """
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_products_stock ON products(stock);
CREATE INDEX IF NOT EXISTS idx_sales_product_id ON sales(product_id);
CREATE INDEX IF NOT EXISTS idx_sales_created_at ON sales(created_at);
"""

DDL_TRIGGER_UPDATED_AT = """
CREATE TRIGGER IF NOT EXISTS trg_products_updated_at
AFTER UPDATE ON products
FOR EACH ROW
BEGIN
  UPDATE products SET updated_at = datetime('now') WHERE id = NEW.id;
END;
"""


def init_schema() -> None:
    with db_cursor() as cur:
        cur.executescript(DDL_PRODUCTS)
        cur.executescript(DDL_SALES)
        cur.executescript(DDL_INDEXES)
        cur.executescript(DDL_TRIGGER_UPDATED_AT)
        
        # 数据库迁移：为现有表添加成本字段
        try:
            cur.execute("ALTER TABLE products ADD COLUMN cost REAL DEFAULT 0")
            print("已为products表添加cost字段")
        except Exception as e:
            # 如果字段已存在，忽略错误
            if "duplicate column name" not in str(e).lower():
                print(f"添加cost字段时出现警告: {e}")


