from flask import Blueprint, jsonify, request
from flask_cors import CORS
from services.product_service import (
    list_products,
    get_product,
    create_product,
    update_product,
    delete_product,
)


bp = Blueprint('products', __name__, url_prefix='/api/products')
CORS(bp)


@bp.get('')
def api_list_products():
    keyword = request.args.get('q')
    status = request.args.get('status')
    data = list_products(keyword=keyword, status=status)
    return jsonify(data)


@bp.get('/<int:product_id>')
def api_get_product(product_id: int):
    product = get_product(product_id)
    if not product:
        return jsonify({'error': 'Not found'}), 404
    return jsonify(product)


@bp.post('')
def api_create_product():
    payload = request.get_json(force=True, silent=True) or {}
    if not payload.get('name'):
        return jsonify({'error': 'name is required'}), 400
    product_id = create_product(payload)
    return jsonify({'id': product_id}), 201


@bp.put('/<int:product_id>')
def api_update_product(product_id: int):
    payload = request.get_json(force=True, silent=True) or {}
    ok = update_product(product_id, payload)
    if not ok:
        return jsonify({'error': 'Not found'}), 404
    return jsonify({'ok': True})


@bp.delete('/<int:product_id>')
def api_delete_product(product_id: int):
    ok = delete_product(product_id)
    if not ok:
        return jsonify({'error': 'Not found'}), 404
    return jsonify({'ok': True})


