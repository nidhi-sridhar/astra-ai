from flask import Blueprint, request, jsonify, current_app

startup_bp = Blueprint("startup", __name__)

@startup_bp.route("/startup/create", methods=["POST"])
def create_startup():
    db = current_app.config["db"]
    data = request.get_json()

    def to_list(value):
        if isinstance(value, list):
            return value
        if isinstance(value, str):
            return [item.strip() for item in value.split(",") if item.strip()]
        return []

    startup = {
        "startup_name": data.get("startup_name"),
        "owner_email": data.get("owner_email", "").strip().lower(),
        "industry": data.get("industry"),
        "description": data.get("description"),
        "services_offered": to_list(data.get("services_offered")),
        "services_needed": to_list(data.get("services_needed")),
        "funding_stage": data.get("funding_stage"),
        "location": data.get("location")
    }

    db.startups.insert_one(startup)

    return jsonify({
        "message": "Startup profile created successfully!"
    }), 201

@startup_bp.route("/startup/<startup_name>", methods=["GET"])
def get_startup(startup_name):

    db = current_app.config["db"]

    startup = db.startups.find_one(
        {"startup_name": startup_name},
        {"_id": 0}
    )

    if startup:
        return jsonify(startup), 200

    return jsonify({
        "message": "Startup not found"
    }), 404
@startup_bp.route("/startups", methods=["GET"])
def get_all_startups():

    db = current_app.config["db"]

    startups = list(
        db.startups.find({}, {"_id": 0})
    )

    return jsonify(startups), 200
@startup_bp.route("/startup/by-owner/<path:email>", methods=["GET"])
def get_startup_by_owner(email):

    db = current_app.config["db"]

    email = email.strip().lower()

    print("LOOKING FOR OWNER EMAIL:", repr(email))

    startup = db.startups.find_one(
        {"owner_email": email},
        {"_id": 0}
    )

    print("FOUND STARTUP:", startup)

    if startup:
        return jsonify(startup), 200

    return jsonify({
        "message": "Startup profile not found"
    }), 404
@startup_bp.route("/startup/update", methods=["PUT"])
def update_startup():

    db = current_app.config["db"]

    data = request.get_json()

    owner_email = data.get("owner_email")

    if not owner_email:
        return jsonify({
            "message": "Owner email is required"
        }), 400

    owner_email = owner_email.strip().lower()

    update_data = {
        "startup_name": data.get("startup_name"),
        "industry": data.get("industry"),
        "description": data.get("description"),
        "services_offered": data.get("services_offered", []),
        "services_needed": data.get("services_needed", []),
        "funding_stage": data.get("funding_stage"),
        "location": data.get("location")
    }

    result = db.startups.update_one(
        {"owner_email": owner_email},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        return jsonify({
            "message": "Startup profile not found"
        }), 404

    updated_startup = db.startups.find_one(
        {"owner_email": owner_email},
        {"_id": 0}
    )

    return jsonify({
        "message": "Startup profile updated successfully!",
        "startup": updated_startup
    }), 200
@startup_bp.route("/marketplace/services", methods=["GET"])
def get_marketplace_services():

    db = current_app.config["db"]

    startups = list(
        db.startups.find(
            {
                "services_offered": {
                    "$exists": True,
                    "$ne": []
                }
            },
            {
                "_id": 0,
                "startup_name": 1,
                "owner_email": 1,
                "industry": 1,
                "location": 1,
                "description": 1,
                "services_offered": 1
            }
        )
    )

    services = []

    for startup in startups:

        offered_services = startup.get("services_offered", [])

        for service in offered_services:

            services.append({
                "service_name": service,
                "provider": startup.get("startup_name"),
                "provider_email": startup.get("owner_email"),
                "category": startup.get("industry"),
                "location": startup.get("location"),
                "provider_description": startup.get("description")
            })

    return jsonify(services), 200
@startup_bp.route("/marketplace/request-service", methods=["POST"])
def request_service():

    db = current_app.config["db"]

    data = request.get_json()

    requester_email = data.get("requester_email")
    provider_email = data.get("provider_email")
    service_name = data.get("service_name")

    if not requester_email or not provider_email or not service_name:
        return jsonify({
            "message": "Missing required service request details"
        }), 400

    requester_email = requester_email.strip().lower()
    provider_email = provider_email.strip().lower()

    # Find the startup making the request
    requester_startup = db.startups.find_one(
        {"owner_email": requester_email},
        {"_id": 0}
    )

    if not requester_startup:
        return jsonify({
            "message": "Your startup profile was not found"
        }), 404

    # Find the startup providing the service
    provider_startup = db.startups.find_one(
        {"owner_email": provider_email},
        {"_id": 0}
    )

    if not provider_startup:
        return jsonify({
            "message": "Service provider startup was not found"
        }), 404

    # Prevent requesting your own service
    if requester_startup["startup_name"] == provider_startup["startup_name"]:
        return jsonify({
            "message": "You cannot request a service from your own startup"
        }), 400

    service_request = {
        "service_name": service_name,
        "from_startup": requester_startup["startup_name"],
        "from_email": requester_email,
        "to_startup": provider_startup["startup_name"],
        "to_email": provider_email,
        "status": "Pending"
    }

    db.service_requests.insert_one(service_request)

    return jsonify({
        "message": "Service request sent successfully!"
    }), 201
@startup_bp.route("/marketplace/service-requests/<path:startup_name>", methods=["GET"])
def get_service_requests(startup_name):

    db = current_app.config["db"]

    requests = list(
        db.service_requests.find(
            {
                "to_startup": startup_name,
                "status": "Pending"
            },
            {
                "_id": 0
            }
        )
    )

    return jsonify(requests), 200
@startup_bp.route("/marketplace/service-request/update", methods=["POST"])
def update_service_request():

    db = current_app.config["db"]

    data = request.get_json()

    service_name = data.get("service_name")
    from_startup = data.get("from_startup")
    to_startup = data.get("to_startup")
    status = data.get("status")

    if not service_name or not from_startup or not to_startup or not status:
        return jsonify({
            "message": "Missing required request details"
        }), 400

    if status not in ["Accepted", "Declined"]:
        return jsonify({
            "message": "Invalid status"
        }), 400

    result = db.service_requests.update_one(
        {
            "service_name": service_name,
            "from_startup": from_startup,
            "to_startup": to_startup,
            "status": "Pending"
        },
        {
            "$set": {
                "status": status
            }
        }
    )

    if result.matched_count == 0:
        return jsonify({
            "message": "Service request not found"
        }), 404

    return jsonify({
        "message": f"Service request {status.lower()} successfully"
    }), 200