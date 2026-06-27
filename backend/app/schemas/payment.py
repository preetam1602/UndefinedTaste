"""Boilerplate for backend/app/schemas/payment.py

This module contains only placeholders and no implementation.
"""

from __future__ import annotations

from pydantic import BaseModel

__all__ = ["PaymentSchema"]


class PaymentSchema(BaseModel):
	"""Placeholder pydantic schema for a payment."""

	id: int | None = None
	amount: float | None = None

