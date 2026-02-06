@echo off
cd /d D:\Projects\ParamaShop\parama_shopping
call .venv\Scripts\activate.bat
set DATABASE_URL=postgresql://postgres:MohanSQL@localhost:5432/shopping_app
set ENCRYPTION_KEY=uEBpM9wa3MzKTzp90J_O6lidGZRzOsXgzpWZOK4bEU4=
set SECRET_KEY=2d2oZX5w4_2l3j2RT1DgMVT29o1rB-5Ivc962QosoojMRtGdyrqAq8n5bWHHr92-
set JWT_SECRET_KEY=rCjxxwQ2hsBmT83xQhjuz8RIbcKau3UbhD_Mx6zPOFtrAPqbbeIKdY8LoH7GFmZ2
set OTP_BYPASS=true
python run_server.py
