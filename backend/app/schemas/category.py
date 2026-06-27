"""Boilerplate for backend/app/schemas/category.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from pydantic import BaseModel

__all__ = ["CategorySchema"]


class CategorySchema(BaseModel):
	"""Placeholder pydantic schema for a category."""

	id: int | None = None
	title: str | None = None

