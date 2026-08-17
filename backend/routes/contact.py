from flask import Blueprint, request, jsonify, current_app

contact_bp = Blueprint("contact", __name__)

@contact_bp.route("/contact", methods=["POST"])
def contact():

    db = current_app.config["db"]

    data = request.get_json()

    db.contact_messages.insert_one(data)

    return jsonify({
        "message": "Message received successfully!"
    }), 201