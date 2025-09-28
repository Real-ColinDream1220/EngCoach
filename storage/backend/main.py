from flask import Flask
from flask_cors import CORS
from database.schema import init_schema
from api.product_api import bp as products_bp
from api.sales_api import bp as sales_bp


def create_app() -> Flask:
    app = Flask(__name__)
    CORS(app)
    app.register_blueprint(products_bp)
    app.register_blueprint(sales_bp)
    return app


def main() -> None:
    init_schema()
    app = create_app()
    # 本地开发环境，使用127.0.0.1
    app.run(host="127.0.0.1", port=5000, debug=True)


if __name__ == "__main__":
    main()


