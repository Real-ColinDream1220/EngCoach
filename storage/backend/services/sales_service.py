from typing import Any, Dict, List, Optional
from database.db_connection import db_cursor


def list_sales() -> List[Dict[str, Any]]:
    with db_cursor() as cur:
        cur.execute("SELECT * FROM sales ORDER BY created_at DESC")
        rows = cur.fetchall()
        return [dict(row) for row in rows]


def get_sale(sale_id: int) -> Optional[Dict[str, Any]]:
    with db_cursor() as cur:
        cur.execute("SELECT * FROM sales WHERE id = ?", (sale_id,))
        row = cur.fetchone()
        return dict(row) if row else None


def create_sale(data: Dict[str, Any]) -> int:
    with db_cursor() as cur:
        # 先检查产品库存
        cur.execute("SELECT stock FROM products WHERE id = ?", (data.get('product_id'),))
        product = cur.fetchone()
        if not product:
            raise ValueError("产品不存在")
        
        if product['stock'] < data.get('quantity', 0):
            raise ValueError("库存不足")
        
        # 创建销售记录
        cur.execute(
            """
            INSERT INTO sales(product_id, quantity, price, notes)
            VALUES(?,?,?,?)
            """,
            (
                data.get('product_id'),
                int(data.get('quantity', 1)),
                float(data.get('price', 0)),
                data.get('notes', ''),
            ),
        )
        sale_id = cur.lastrowid
        
        # 减少产品库存
        cur.execute(
            "UPDATE products SET stock = stock - ?, updated_at = datetime('now') WHERE id = ?",
            (int(data.get('quantity', 1)), data.get('product_id'))
        )
        
        return sale_id


def update_sale(sale_id: int, data: Dict[str, Any]) -> bool:
    with db_cursor() as cur:
        # 获取原销售记录信息
        cur.execute("SELECT product_id, quantity FROM sales WHERE id = ?", (sale_id,))
        old_sale = cur.fetchone()
        if not old_sale:
            return False
        
        # 获取产品当前库存
        cur.execute("SELECT stock FROM products WHERE id = ?", (old_sale['product_id'],))
        product = cur.fetchone()
        if not product:
            raise ValueError("产品不存在")
        
        new_quantity = int(data.get('quantity', 1))
        old_quantity = old_sale['quantity']
        
        # 计算库存变化
        stock_change = old_quantity - new_quantity
        
        # 检查库存是否足够
        if product['stock'] + stock_change < 0:
            raise ValueError("库存不足")
        
        # 更新销售记录
        cur.execute(
            """
            UPDATE sales 
            SET quantity = ?, price = ?, notes = ?
            WHERE id = ?
            """,
            (
                new_quantity,
                float(data.get('price', 0)),
                data.get('notes', ''),
                sale_id
            )
        )
        
        if cur.rowcount == 0:
            return False
        
        # 更新产品库存
        cur.execute(
            "UPDATE products SET stock = stock + ?, updated_at = datetime('now') WHERE id = ?",
            (stock_change, old_sale['product_id'])
        )
        
        return True


def delete_sale(sale_id: int) -> bool:
    with db_cursor() as cur:
        # 获取销售记录信息
        cur.execute("SELECT product_id, quantity FROM sales WHERE id = ?", (sale_id,))
        sale = cur.fetchone()
        if not sale:
            return False
        
        # 删除销售记录
        cur.execute("DELETE FROM sales WHERE id = ?", (sale_id,))
        if cur.rowcount == 0:
            return False
        
        # 恢复产品库存
        cur.execute(
            "UPDATE products SET stock = stock + ?, updated_at = datetime('now') WHERE id = ?",
            (sale['quantity'], sale['product_id'])
        )
        
        return True
