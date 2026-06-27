# UndefinedTaste Backend

Fully working high-performance Python backend server built using FastAPI and SQLAlchemy (SQLite).

## Features
- **Dynamic Menu Management:** Category and Dish explorer with CRUD controls.
- **Table Reservations:** Place table bookings with secure simulated advance deposit checkout payments.
- **Admin Dashboard Auth:** JSON Web Token (JWT) secured administrative login.
- **Seeded Data:** Starts loaded with beautiful sample Indian cuisine items!

## Setup
1. Create virtual environment:
   `python -m venv .venv`
2. Activate environment:
   - Windows: `.venv\Scripts\activate`
3. Install dependencies:
   `pip install -r requirements.txt`
4. Run server:
   `uvicorn app.main:app --reload`
