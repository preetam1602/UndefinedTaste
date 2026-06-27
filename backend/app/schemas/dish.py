"""Boilerplate for backend/app/schemas/dish.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from pydantic import BaseModel

__all__ = ["DishSchema"]


class DishSchema(BaseModel):
	"""Placeholder pydantic schema for a dish."""

	id: int | None = None
	name: str | None = None

