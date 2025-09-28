from typing import Any, Dict, List, Optional
from database.db_connection import db_cursor


def list_products(keyword: Optional[str] = None, status: Optional[str] = None) -> List[Dict[str, Any]]:
    sql = "SELECT * FROM products"
    clauses = []
    params: List[Any] = []
    if keyword:
        clauses.append("LOWER(name) LIKE ?")
        params.append(f"%{keyword.lower()}%")
    if status == 'in-stock':
        clauses.append("stock > 10")
    elif status == 'low-stock':
        clauses.append("stock BETWEEN 1 AND 10")
    elif status == 'out-of-stock':
        clauses.append("stock = 0")
    if clauses:
        sql += " WHERE " + " AND ".join(clauses)
    sql += " ORDER BY id DESC"
    with db_cursor() as cur:
        cur.execute(sql, params)
        rows = cur.fetchall()
        return [dict(row) for row in rows]


def get_product(product_id: int) -> Optional[Dict[str, Any]]:
    with db_cursor() as cur:
        cur.execute("SELECT * FROM products WHERE id = ?", (product_id,))
        row = cur.fetchone()
        return dict(row) if row else None


def create_product(data: Dict[str, Any]) -> int:
    with db_cursor() as cur:
        cur.execute(
            """
            INSERT INTO products(name, price, cost, stock, notes, image)
            VALUES(?,?,?,?,?,?)
            """,
            (
                data.get('name'),
                float(data.get('price', 0)),
                float(data.get('cost', 0)),
                int(data.get('stock', 0)),
                data.get('notes'),
                data.get('image'),
            ),
        )
        return cur.lastrowid


def update_product(product_id: int, data: Dict[str, Any]) -> bool:
    with db_cursor() as cur:
        cur.execute(
            """
            UPDATE products
            SET name = ?, price = ?, cost = ?, stock = ?, notes = ?, image = ?, updated_at = datetime('now')
            WHERE id = ?
            """,
            (
                data.get('name'),
                float(data.get('price', 0)),
                float(data.get('cost', 0)),
                int(data.get('stock', 0)),
                data.get('notes'),
                data.get('image'),
                product_id,
            ),
        )
        return cur.rowcount > 0


def delete_product(product_id: int) -> bool:
    with db_cursor() as cur:
        cur.execute("DELETE FROM products WHERE id = ?", (product_id,))
        return cur.rowcount > 0


