import os


# SQLite 数据库文件路径（默认放在 backend 目录下）
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "storage.db")

# 未来可扩展的配置占位符
DEFAULT_PAGE_SIZE = 20
MAX_PAGE_SIZE = 100


