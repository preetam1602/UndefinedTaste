"""Boilerplate for backend/app/models/payment.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from dataclasses import dataclass

__all__ = ["Payment"]


@dataclass
class Payment:
	"""Placeholder dataclass for a payment model."""

	id: int | None = None
	amount: float | None = None

