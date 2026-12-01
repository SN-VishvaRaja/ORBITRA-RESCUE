"""Base contract for specialized disaster assessment and response agents."""

from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import Any


@dataclass(slots=True)
class AgentContext:
    """Shared input context passed to specialized agents."""

    disaster_type: str = "flood"
    payload: dict[str, Any] = field(default_factory=dict)


@dataclass(slots=True)
class AgentResult:
    """Standardized output returned by an agent."""

    agent_name: str
    status: str
    data: dict[str, Any] = field(default_factory=dict)


class BaseDisasterAgent(ABC):
    """Abstract base class for all ORBITRA RESCUE AI agents."""

    name: str = "base_agent"

    @abstractmethod
    async def run(self, context: AgentContext) -> AgentResult:
        """Execute the agent's specialized reasoning or analysis step."""
