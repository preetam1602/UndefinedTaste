"""Boilerplate for backend/app/models/admin.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from dataclasses import dataclass

__all__ = ["Admin"]


@dataclass
class Admin:
	"""Placeholder dataclass for an admin model."""

	id: int | None = None
	username: str | None = None

