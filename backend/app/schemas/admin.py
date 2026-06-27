"""Boilerplate for backend/app/schemas/admin.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from pydantic import BaseModel

__all__ = ["AdminSchema"]


class AdminSchema(BaseModel):
	"""Placeholder pydantic schema for an admin."""

	id: int | None = None
	username: str | None = None

