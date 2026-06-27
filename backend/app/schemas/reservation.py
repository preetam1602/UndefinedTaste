"""Boilerplate for backend/app/schemas/reservation.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from pydantic import BaseModel

__all__ = ["ReservationSchema"]


class ReservationSchema(BaseModel):
	"""Placeholder pydantic schema for a reservation."""

	id: int | None = None
	guest_name: str | None = None

