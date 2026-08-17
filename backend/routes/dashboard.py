from flask import Blueprint, jsonify, current_app

dashboard_bp = Blueprint("dashboard", __name__)


@dashboard_bp.route("/dashboard/stats/<startup_name>", methods=["GET"])
def dashboard_stats(startup_name):

    db = current_app.config["db"]

    stats = {
        "startups": db.startups.count_documents({}),

        "collaborations": db.collaboration_requests.count_documents({
            "to_startup": startup_name,
            "status": "Pending"
        }),

        "messages": db.messages.count_documents({
            "to_startup": startup_name
        }),

        "recommendations": db.startups.count_documents({
            "startup_name": {
                "$ne": startup_name
            }
        })
    }

    return jsonify(stats), 200