from pymongo import MongoClient
from bson.objectid import ObjectId
import urllib.parse

class AnimalShelter(object):
    """
    CRUD operations for the AAC animals collection in MongoDB.
    Enhanced for CS-499 Milestone Four:
    - Input validation
    - Error handling
    - Duplicate prevention
    - Improved read() with projection and sorting
    """

    def __init__(self, user, password):
        HOST = 'nv-desktop-services.apporto.com'
        PORT = 33818
        DB = 'AAC'
        COL = 'animals'

        # Encode credentials
        user = urllib.parse.quote_plus(user)
        password = urllib.parse.quote_plus(password)

        # Initialize connection
        self.client = MongoClient(
            f'mongodb://{user}:{password}@{HOST}:{PORT}/{DB}?authSource={DB}'
        )
        self.database = self.client[DB]
        self.collection = self.database[COL]

    # ---------------------------------------------------------
    # CREATE
    # ---------------------------------------------------------
    def create(self, data):
        """
        Insert a new animal document.
        Includes validation and duplicate checking.
        """
        if data is None or not isinstance(data, dict):
            print("Create failed: data must be a dictionary.")
            return False

        # Required fields for data integrity
        required_fields = ["animal_id", "name", "breed", "age_upon_outcome"]
        for field in required_fields:
            if field not in data:
                print(f"Create failed: missing required field '{field}'.")
                return False

        # Prevent duplicate animal_id
        if self.collection.find_one({"animal_id": data["animal_id"]}):
            print("Create failed: duplicate animal_id.")
            return False

        try:
            result = self.collection.insert_one(data)
            return True if result.inserted_id else False
        except Exception as e:
            print("Create error:", e)
            return False

    # ---------------------------------------------------------
    # READ
    # ---------------------------------------------------------
    def read(self, query={}, projection=None, sort=None):
        """
        Retrieve documents from the database.
        Supports projection and sorting.
        """
        try:
            cursor = self.collection.find(query, projection)
            if sort:
                cursor = cursor.sort(sort)
            return list(cursor)
        except Exception as e:
            print("Read error:", e)
            return []

    # ---------------------------------------------------------
    # UPDATE
    # ---------------------------------------------------------
    def update(self, query, new_values):
        """
        Update documents matching a query.
        Includes validation and error handling.
        """
        if not query or not new_values:
            print("Update failed: query and new_values required.")
            return False

        try:
            result = self.collection.update_many(query, {"$set": new_values})
            return result.modified_count > 0
        except Exception as e:
            print("Update error:", e)
            return False

    # ---------------------------------------------------------
    # DELETE
    # ---------------------------------------------------------
    def delete(self, query):
        """
        Delete documents matching a query.
        Includes validation and error handling.
        """
        if not query:
            print("Delete failed: query required.")
            return False

        try:
            result = self.collection.delete_many(query)
            return result.deleted_count > 0
        except Exception as e:
            print("Delete error:", e)
            return False
