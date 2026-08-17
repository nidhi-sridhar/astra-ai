from flask import Flask
from flask_cors import CORS
from pymongo import MongoClient
from dotenv import load_dotenv
import os

from routes.auth import auth_bp
from routes.startup import startup_bp
from routes.recommendation import recommendation_bp
from routes.collaboration import collaboration_bp
from routes.message import message_bp
from routes.contact import contact_bp
from routes.dashboard import dashboard_bp
from routes.settings import settings_bp

load_dotenv()

app = Flask(__name__)
CORS(app)

client = MongoClient(os.getenv("MONGO_URI"))
db = client["astra_ai"]

# Make the database available to routes
app.config["db"] = db

# Register routes
app.register_blueprint(auth_bp)
app.register_blueprint(startup_bp)
app.register_blueprint(recommendation_bp)
app.register_blueprint(collaboration_bp)
app.register_blueprint(message_bp)
app.register_blueprint(contact_bp)
app.register_blueprint(dashboard_bp)
app.register_blueprint(settings_bp)

@app.route("/")
def home():
    return {
        "message": "Flask backend is running!",
        "database": "Connected to MongoDB Atlas ✅"
    }

if __name__ == "__main__":
    app.run(debug=True)