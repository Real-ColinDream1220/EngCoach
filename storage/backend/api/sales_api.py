from flask import Blueprint, jsonify, request
from flask_cors import CORS
from services.sales_service import (
    list_sales,
    get_sale,
    create_sale,
    update_sale,
    delete_sale,
)


bp = Blueprint('sales', __name__, url_prefix='/api/sales')
CORS(bp)


@bp.get('')
def api_list_sales():
    data = list_sales()
    return jsonify(data)


@bp.get('/<int:sale_id>')
def api_get_sale(sale_id: int):
    sale = get_sale(sale_id)
    if not sale:
        return jsonify({'error': 'Not found'}), 404
    return jsonify(sale)


@bp.post('')
def api_create_sale():
    payload = request.get_json(force=True, silent=True) or {}
    if not payload.get('product_id'):
        return jsonify({'error': 'product_id is required'}), 400
    if not payload.get('quantity'):
        return jsonify({'error': 'quantity is required'}), 400
    if not payload.get('price'):
        return jsonify({'error': 'price is required'}), 400
    
    try:
        sale_id = create_sale(payload)
        return jsonify({'id': sale_id}), 201
    except ValueError as e:
        return jsonify({'error': str(e)}), 400


@bp.put('/<int:sale_id>')
def api_update_sale(sale_id: int):
    payload = request.get_json(force=True, silent=True) or {}
    if not payload.get('quantity'):
        return jsonify({'error': 'quantity is required'}), 400
    if not payload.get('price'):
        return jsonify({'error': 'price is required'}), 400
    
    try:
        ok = update_sale(sale_id, payload)
        if not ok:
            return jsonify({'error': 'Not found'}), 404
        return jsonify({'ok': True})
    except ValueError as e:
        return jsonify({'error': str(e)}), 400


@bp.delete('/<int:sale_id>')
def api_delete_sale(sale_id: int):
    ok = delete_sale(sale_id)
    if not ok:
        return jsonify({'error': 'Not found'}), 404
    return jsonify({'ok': True})
