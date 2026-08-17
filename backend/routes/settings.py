from flask import Blueprint, request, jsonify, current_app
import bcrypt

settings_bp = Blueprint("settings", __name__)


# ==========================================
# GET SETTINGS
# ==========================================

@settings_bp.route("/settings/<path:email>", methods=["GET"])
def get_settings(email):

    db = current_app.config["db"]

    email = email.strip().lower()

    user = db.users.find_one(
        {"email": email},
        {"_id": 0, "password": 0}
    )

    if not user:
        return jsonify({
            "message": "User not found"
        }), 404

    startup = db.startups.find_one(
        {"owner_email": email},
        {"_id": 0}
    )

    # Remove MongoDB-specific fields if present
    if startup:
        startup.pop("_id", None)

    return jsonify({
        "user": user,
        "startup": startup
    }), 200


# ==========================================
# UPDATE PROFILE
# ==========================================

@settings_bp.route("/settings/profile", methods=["PUT"])
def update_profile():

    db = current_app.config["db"]

    data = request.get_json()

    current_email = data.get("currentEmail")
    new_email = data.get("email", current_email)

    if not current_email:
        return jsonify({
            "message": "Current email is required"
        }), 400

    current_email = current_email.strip().lower()
    new_email = new_email.strip().lower()

    # ------------------------------
    # Update user
    # ------------------------------

    user_update = {
        "name": data.get("companyName", ""),
        "phone": data.get("phone", ""),
        "website": data.get("website", ""),
        "location": data.get("location", ""),
        "bio": data.get("bio", "")
    }

    if new_email != current_email:

        existing = db.users.find_one({
            "email": new_email
        })

        if existing:
            return jsonify({
                "message": "That email is already registered"
            }), 400

        user_update["email"] = new_email

    db.users.update_one(
        {"email": current_email},
        {"$set": user_update}
    )

    # ------------------------------
    # Update startup
    # ------------------------------

    startup_update = {}

    if data.get("companyName") is not None:
        startup_update["startup_name"] = data.get(
            "companyName"
        )

    if data.get("location") is not None:
        startup_update["location"] = data.get(
            "location"
        )

    if data.get("bio") is not None:
        startup_update["description"] = data.get(
            "bio"
        )

    if startup_update:

        startup_update["owner_email"] = new_email

        db.startups.update_one(
            {"owner_email": current_email},
            {"$set": startup_update}
        )

    return jsonify({
        "message": "Profile updated successfully",
        "email": new_email
    }), 200


# ==========================================
# CHANGE PASSWORD
# ==========================================

@settings_bp.route("/settings/password", methods=["PUT"])
def change_password():

    db = current_app.config["db"]

    data = request.get_json()

    email = data.get("email")
    current_password = data.get("currentPassword")
    new_password = data.get("newPassword")

    if not email or not current_password or not new_password:
        return jsonify({
            "message": "All password fields are required"
        }), 400

    if len(new_password) < 6:
        return jsonify({
            "message": "New password must be at least 6 characters"
        }), 400

    user = db.users.find_one({
        "email": email.strip().lower()
    })

    if not user:
        return jsonify({
            "message": "User not found"
        }), 404

    # Check old password
    if not bcrypt.checkpw(
        current_password.encode("utf-8"),
        user["password"].encode("utf-8")
    ):
        return jsonify({
            "message": "Current password is incorrect"
        }), 401

    # Hash new password
    hashed_password = bcrypt.hashpw(
        new_password.encode("utf-8"),
        bcrypt.gensalt()
    )

    db.users.update_one(
        {"email": email.strip().lower()},
        {
            "$set": {
                "password": hashed_password.decode("utf-8")
            }
        }
    )

    return jsonify({
        "message": "Password updated successfully"
    }), 200


# ==========================================
# PRIVACY SETTINGS
# ==========================================

@settings_bp.route("/settings/privacy", methods=["PUT"])
def update_privacy():

    db = current_app.config["db"]

    data = request.get_json()

    email = data.get("email")

    if not email:
        return jsonify({
            "message": "Email is required"
        }), 400

    privacy = {
        "profile_visibility":
            bool(data.get("profileVisibility", True)),

        "ai_recommendations":
            bool(data.get("aiRecommendations", True)),

        "search_engine_indexing":
            bool(data.get("searchEngineIndexing", False)),

        "show_email":
            bool(data.get("showEmail", True))
    }

    result = db.users.update_one(
        {"email": email.strip().lower()},
        {
            "$set": {
                "privacy": privacy
            }
        }
    )

    if result.matched_count == 0:
        return jsonify({
            "message": "User not found"
        }), 404

    return jsonify({
        "message": "Privacy settings updated"
    }), 200


# ==========================================
# NOTIFICATION SETTINGS
# ==========================================

@settings_bp.route("/settings/notifications", methods=["PUT"])
def update_notifications():

    db = current_app.config["db"]

    data = request.get_json()

    email = data.get("email")
    notifications = data.get("notifications", {})

    if not email:
        return jsonify({
            "message": "Email is required"
        }), 400

    result = db.users.update_one(
        {"email": email.strip().lower()},
        {
            "$set": {
                "notifications": notifications
            }
        }
    )

    if result.matched_count == 0:
        return jsonify({
            "message": "User not found"
        }), 404

    return jsonify({
        "message": "Notification preferences updated"
    }), 200


# ==========================================
# SECURITY
# ==========================================

@settings_bp.route("/settings/security", methods=["PUT"])
def update_security():

    db = current_app.config["db"]

    data = request.get_json()

    email = data.get("email")
    two_factor = bool(
        data.get("twoFactorEnabled", False)
    )

    if not email:
        return jsonify({
            "message": "Email is required"
        }), 400

    result = db.users.update_one(
        {"email": email.strip().lower()},
        {
            "$set": {
                "two_factor_enabled": two_factor
            }
        }
    )

    if result.matched_count == 0:
        return jsonify({
            "message": "User not found"
        }), 404

    return jsonify({
        "message": "Security settings updated"
    }), 200


# ==========================================
# EXPORT DATA
# ==========================================

@settings_bp.route(
    "/settings/export/<path:email>",
    methods=["GET"]
)
def export_data(email):

    db = current_app.config["db"]

    email = email.strip().lower()

    user = db.users.find_one(
        {"email": email},
        {"_id": 0, "password": 0}
    )

    startup = db.startups.find_one(
        {"owner_email": email},
        {"_id": 0}
    )

    collaborations = list(
        db.collaboration_requests.find(
            {
                "$or": [
                    {"from_startup": email},
                    {"to_startup": email}
                ]
            },
            {"_id": 0}
        )
    )

    messages = list(
        db.messages.find(
            {
                "$or": [
                    {"from_startup": email},
                    {"to_startup": email}
                ]
            },
            {"_id": 0}
        )
    )

    return jsonify({
        "user": user,
        "startup": startup,
        "collaborations": collaborations,
        "messages": messages
    }), 200


# ==========================================
# DEACTIVATE ACCOUNT
# ==========================================

@settings_bp.route(
    "/settings/deactivate",
    methods=["PUT"]
)
def deactivate_account():

    db = current_app.config["db"]

    data = request.get_json()

    email = data.get("email")

    if not email:
        return jsonify({
            "message": "Email is required"
        }), 400

    result = db.users.update_one(
        {"email": email.strip().lower()},
        {
            "$set": {
                "account_active": False
            }
        }
    )

    if result.matched_count == 0:
        return jsonify({
            "message": "User not found"
        }), 404

    return jsonify({
        "message": "Account deactivated"
    }), 200


# ==========================================
# DELETE ACCOUNT
# ==========================================

@settings_bp.route(
    "/settings/delete",
    methods=["DELETE"]
)
def delete_account():

    db = current_app.config["db"]

    data = request.get_json()

    email = data.get("email")

    if not email:
        return jsonify({
            "message": "Email is required"
        }), 400

    email = email.strip().lower()

    user_result = db.users.delete_one({
        "email": email
    })

    db.startups.delete_many({
        "owner_email": email
    })

    if user_result.deleted_count == 0:
        return jsonify({
            "message": "User not found"
        }), 404

    return jsonify({
        "message": "Account deleted successfully"
    }), 200