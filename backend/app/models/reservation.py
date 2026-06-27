"""Boilerplate for backend/app/models/reservation.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from dataclasses import dataclass

__all__ = ["Reservation"]


@dataclass
class Reservation:
	"""Placeholder dataclass for a reservation model."""

	id: int | None = None
	guest_name: str | None = None

