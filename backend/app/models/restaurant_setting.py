"""Boilerplate for backend/app/models/restaurant_setting.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from dataclasses import dataclass

__all__ = ["RestaurantSetting"]


@dataclass
class RestaurantSetting:
	"""Placeholder dataclass for restaurant settings."""

	id: int | None = None
	key: str | None = None
	value: str | None = None

