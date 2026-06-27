"""Boilerplate for backend/app/schemas/setting.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from pydantic import BaseModel

__all__ = ["SettingSchema"]


class SettingSchema(BaseModel):
	"""Placeholder pydantic schema for a setting."""

	id: int | None = None
	key: str | None = None
	value: str | None = None

