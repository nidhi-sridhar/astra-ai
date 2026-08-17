from flask import Blueprint, jsonify, current_app

from ml.recommendation import recommend_startups

recommendation_bp = Blueprint("recommendation", __name__)


@recommendation_bp.route("/recommend/<startup_name>", methods=["GET"])
def recommend(startup_name):

    db = current_app.config["db"]

    startups = list(db.startups.find({}, {"_id": 0}))

    recommendations = recommend_startups(startups, startup_name)

    return jsonify(recommendations)