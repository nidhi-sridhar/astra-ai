from flask import Blueprint, request, jsonify, current_app

message_bp = Blueprint("message", __name__)


@message_bp.route("/message/send", methods=["POST"])
def send_message():

    db = current_app.config["db"]

    data = request.get_json() or {}

    from_startup = data.get("from_startup")
    to_startup = data.get("to_startup")
    message_text = data.get("message")

    if not from_startup or not to_startup or not message_text:
        return jsonify({
            "message": "from_startup, to_startup and message are required"
        }), 400

    message = {
        "from_startup": from_startup,
        "to_startup": to_startup,
        "message": message_text
    }

    db.messages.insert_one(message)

    return jsonify({
        "message": "Message sent successfully!"
    }), 201


@message_bp.route("/messages/<startup_name>", methods=["GET"])
def get_messages(startup_name):

    db = current_app.config["db"]

    messages = list(
        db.messages.find(
            {
                "$or": [
                    {"from_startup": startup_name},
                    {"to_startup": startup_name}
                ]
            },
            {"_id": 0}
        )
    )

    return jsonify(messages), 200


@message_bp.route("/messages/recent", methods=["GET"])
def recent_messages():

    db = current_app.config["db"]

    messages = list(
        db.messages.find(
            {},
            {"_id": 0}
        )
        .sort("_id", -1)
        .limit(5)
    )

    return jsonify(messages), 200