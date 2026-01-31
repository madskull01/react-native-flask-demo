from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

items = [
    {"id": 1, "title": "Item One", "description": "This is item one"},
    {"id": 2, "title": "Item Two", "description": "This is item two"},
]

@app.route("/items", methods=["GET"])
def get_items():
    return jsonify(items)

@app.route("/items/<int:item_id>", methods=["GET"])
def get_item(item_id):
    for item in items:
        if item["id"] == item_id:
            return jsonify(item)
    return jsonify({"error": "Item not found"}), 404

@app.route("/items", methods=["POST"])
def create_item():
    data = request.json
    new_item = {
        "id": len(items) + 1,
        "title": data.get("title"),
        "description": data.get("description"),
    }
    items.append(new_item)
    return jsonify(new_item), 201

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
