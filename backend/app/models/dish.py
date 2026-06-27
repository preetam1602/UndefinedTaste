"""Boilerplate for backend/app/models/dish.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from dataclasses import dataclass

__all__ = ["Dish"]


@dataclass
class Dish:
	"""Placeholder dataclass for a dish model."""

	id: int | None = None
	name: str | None = None

