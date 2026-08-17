from flask import Blueprint, request, jsonify, current_app
import bcrypt

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/register", methods=["POST"])
def register():

    db = current_app.config["db"]

    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:
        return jsonify({"message": "All fields are required"}), 400

    # Check if email already exists
    if db.users.find_one({"email": email}):
        return jsonify({"message": "Email already registered"}), 400

    # Hash password
    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    )

    user = {
        "name": name,
        "email": email,
        "password": hashed_password.decode("utf-8")
    }

    db.users.insert_one(user)

    return jsonify({
        "message": "User registered successfully!"
    }), 201
@auth_bp.route("/login", methods=["POST"])
def login():

    db = current_app.config["db"]

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    # Find user
    user = db.users.find_one({"email": email})

    if not user:
        return jsonify({
            "message": "User not found"
        }), 404

    # Compare entered password with hashed password
    if bcrypt.checkpw(
        password.encode("utf-8"),
        user["password"].encode("utf-8")
    ):
       return jsonify({
    "message": "Login Successful",
    "name": user["name"],
    "email": user["email"]
}), 200

    return jsonify({
        "message": "Invalid Password"
    }), 401