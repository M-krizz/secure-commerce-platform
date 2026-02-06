"""Initialize the database - create all tables and seed data"""
import os

# Set environment variables
os.environ.setdefault("DATABASE_URL", "postgresql://postgres:MohanSQL@localhost:5432/shopping_app")
os.environ.setdefault("ENCRYPTION_KEY", "VGhpc0lzQVRlc3RLZXlGb3JFbmNyeXB0aW9u")
os.environ.setdefault("SECRET_KEY", "super-secret-key")
os.environ.setdefault("JWT_SECRET_KEY", "jwt-secret-key")
os.environ.setdefault("OTP_BYPASS", "true")

from app import create_app
from database.db import db
from database.models import Role, User, Product, SellerProfile
from auth.password_utils import hash_password

app = create_app()

with app.app_context():
    print("Creating database tables...")
    db.create_all()
    print("Tables created successfully!")
    
    # Seed roles if they don't exist
    if Role.query.count() == 0:
        print("Seeding roles...")
        roles = [
            Role(role_id=1, role_name="USER"),
            Role(role_id=2, role_name="ADMIN"),
            Role(role_id=3, role_name="SELLER")
        ]
        db.session.add_all(roles)
        db.session.commit()
        print("Roles seeded successfully.")
    else:
        print("Roles already exist.")

    # Seed demo users if they don't exist
    if User.query.count() == 0:
        print("Seeding demo users...")
        admin = User(
            name="Admin",
            email="admin@paramashop.com",
            password_hash=hash_password("Admin123!"),
            role_id=2,
        )
        seller = User(
            name="Demo Seller",
            email="seller@paramashop.com",
            password_hash=hash_password("Seller123!"),
            role_id=3,
        )
        user = User(
            name="Demo User",
            email="user@paramashop.com",
            password_hash=hash_password("User123!"),
            role_id=1,
        )
        db.session.add_all([admin, seller, user])
        db.session.commit()

        # Create seller profile
        profile = SellerProfile(
            user_id=seller.user_id,
            shop_name="Parama Tech Store",
            phone="9999999999",
            address="123 Market Road, City Center",
            category="Electronics",
            status="APPROVED"
        )
        db.session.add(profile)
        db.session.commit()
        print("Demo users seeded.")
    else:
        print("Users already exist.")
    
    print("\n✅ Database initialization complete!")
    print("\nDemo accounts:")
    print("  Admin:  admin@paramashop.com / Admin123!")
    print("  Seller: seller@paramashop.com / Seller123!")
    print("  User:   user@paramashop.com / User123!")
