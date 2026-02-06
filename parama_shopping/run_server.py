import os
import sys

# Set environment variables
os.environ["DATABASE_URL"] = "postgresql://postgres:MohanSQL@localhost:5432/shopping_app"
os.environ['ENCRYPTION_KEY'] = 'uEBpM9wa3MzKTzp90J_O6lidGZRzOsXgzpWZOK4bEU4='
os.environ['SECRET_KEY'] = '2d2oZX5w4_2l3j2RT1DgMVT29o1rB-5Ivc962QosoojMRtGdyrqAq8n5bWHHr92-'
os.environ['JWT_SECRET_KEY'] = 'rCjxxwQ2hsBmT83xQhjuz8RIbcKau3UbhD_Mx6zPOFtrAPqbbeIKdY8LoH7GFmZ2'
os.environ['OTP_BYPASS'] = 'true'

# Add backend to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

from app import create_app

app = create_app()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
