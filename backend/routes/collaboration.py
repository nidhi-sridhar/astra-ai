from flask import Blueprint, request, jsonify, current_app

collaboration_bp = Blueprint("collaboration", __name__)


@collaboration_bp.route("/collaboration/request", methods=["POST"])
def send_request():

    db = current_app.config["db"]

    data = request.get_json()

    request_data = {
        "from_startup": data.get("from_startup"),
        "to_startup": data.get("to_startup"),
        "message": data.get("message"),
        "status": "Pending"
    }

    db.collaboration_requests.insert_one(request_data)

    return jsonify({
        "message": "Collaboration request sent successfully!"
    }), 201


@collaboration_bp.route("/collaboration/<startup_name>", methods=["GET"])
def get_requests(startup_name):

    db = current_app.config["db"]

    requests = list(
        db.collaboration_requests.find(
            {"to_startup": startup_name},
            {"_id": 0}
        )
    )

    return jsonify(requests), 200


@collaboration_bp.route("/collaboration/update", methods=["POST"])
def update_request():

    db = current_app.config["db"]

    data = request.get_json()

    db.collaboration_requests.update_one(
        {
            "from_startup": data["from_startup"],
            "to_startup": data["to_startup"]
        },
        {
            "$set": {
                "status": data["status"]
            }
        }
    )

    return jsonify({
        "message": "Status updated successfully!"
    }), 200