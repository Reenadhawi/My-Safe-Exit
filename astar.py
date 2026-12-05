"""
My Safe Exit - A* indoor evacuation route planner (Senior Project I).

Scope (Senior Project I):
- One predefined residential floor plan.
- The user manually selects the current room.
- The planner searches for a route to either available exit.
- Rooms classified as FIRE_RISK are excluded from traversal.
- If the selected start room is hazardous, the user is allowed to leave it,
  but the algorithm will not re-enter it.
- Current tests use simulated hazard lists; live integration with sensors,
  the ML classifier, the backend, and the Flutter app will be completed in Senior Project II.
- Sensor/network unavailability is handled by the calling application/backend:
  do not display a route based on stale hazard data.
"""

from __future__ import annotations
import heapq
import json
import math
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Tuple

Graph = Dict[str, Dict[str, float]]


def load_floor_plan(path: str | Path = "floor_plan.json") -> tuple[Graph, dict, list[str]]:
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    graph: Graph = {room: {} for room in data["rooms"]}
    for edge in data["edges"]:
        a, b = edge["from"], edge["to"]
        cost = float(edge["cost"])
        if cost <= 0:
            raise ValueError(f"Edge cost must be positive: {a} - {b}")
        graph[a][b] = cost
        graph[b][a] = cost
    return graph, data["rooms"], data["exits"]


def normalize_room_identifier(identifier: str, room_positions: dict) -> str:
    """Resolve either canonical Room Name (e.g., 'Guest Reception Room') or Room ID (e.g., 'R5')."""
    if identifier in room_positions:
        return identifier
    for room_name, meta in room_positions.items():
        if meta.get("room_id") == identifier:
            return room_name
    raise ValueError(f"Unknown room or exit identifier: {identifier}")


def euclidean_heuristic(room: str, goal: str, room_positions: dict) -> float:
    """Admissible when each edge cost is the Euclidean distance between its endpoints."""
    x1, y1 = room_positions[room]["x"], room_positions[room]["y"]
    x2, y2 = room_positions[goal]["x"], room_positions[goal]["y"]
    return math.hypot(x1 - x2, y1 - y2)


def astar_to_nearest_exit(
    graph: Graph,
    room_positions: dict,
    exits: Iterable[str],
    start: str,
    hazardous_rooms: Optional[Iterable[str]] = None,
) -> dict:
    """Return the least-cost valid route to any reachable, non-hazardous exit."""
    exits_set = set(exits)
    start_node = normalize_room_identifier(start, room_positions)
    hazards = {normalize_room_identifier(h, room_positions) for h in (hazardous_rooms or [])}

    if start_node not in graph:
        raise ValueError(f"Unknown start room: {start}")
    if not exits_set or not exits_set.issubset(graph):
        raise ValueError("Exit list is empty or contains an unknown node.")
    if start_node in exits_set:
        raise ValueError("The selected current room must be a room, not an exit.")

    blocked = hazards - {start_node}
    if all(exit_node in blocked for exit_node in exits_set):
        return {"status": "no_route", "route": [], "destination": None, "total_cost": None}

    def h(node: str) -> float:
        available_goals = [e for e in exits_set if e not in blocked]
        if not available_goals:
            return 0.0
        return min(euclidean_heuristic(node, e, room_positions) for e in available_goals)

    queue: list[tuple[float, float, str]] = [(h(start_node), 0.0, start_node)]
    best_cost = {start_node: 0.0}
    parent: dict[str, str] = {}

    while queue:
        _, current_cost, current = heapq.heappop(queue)
        if current_cost > best_cost.get(current, math.inf):
            continue

        if current in exits_set and current not in blocked:
            route = [current]
            while route[-1] in parent:
                route.append(parent[route[-1]])
            route.reverse()
            return {
                "status": "route_found",
                "route": route,
                "destination": current,
                "total_cost": round(current_cost, 4),
            }

        for neighbor, edge_cost in graph[current].items():
            if neighbor in blocked:
                continue
            new_cost = current_cost + edge_cost
            if new_cost < best_cost.get(neighbor, math.inf):
                best_cost[neighbor] = new_cost
                parent[neighbor] = current
                heapq.heappush(queue, (new_cost + h(neighbor), new_cost, neighbor))

    return {"status": "no_route", "route": [], "destination": None, "total_cost": None}


def validate_route(result: dict, graph: Graph, hazards: Iterable[str], start: str, exits: Iterable[str]) -> bool:
    """Basic post-condition checks used by tests and integration validation."""
    if result["status"] == "no_route":
        return result["route"] == [] and result["destination"] is None
    route = result["route"]
    if not route or route[0] != start or route[-1] not in set(exits):
        return False
    blocked = set(hazards) - {start}
    if any(node in blocked for node in route):
        return False
    return all(b in graph[a] for a, b in zip(route, route[1:]))


def route_for_request(request: dict, graph: Graph, room_positions: dict, exits: list[str]) -> dict:
    """Small integration boundary for the Flask/backend owner."""
    required = {"start_room", "hazardous_rooms"}
    missing = required - request.keys()
    if missing:
        raise ValueError(f"Missing request fields: {sorted(missing)}")
    result = astar_to_nearest_exit(
        graph=graph,
        room_positions=room_positions,
        exits=exits,
        start=request["start_room"],
        hazardous_rooms=request["hazardous_rooms"],
    )
    result["route_ids"] = [room_positions[node]["room_id"] for node in result["route"]]
    result["destination_id"] = room_positions[result["destination"]]["room_id"] if result["destination"] else None
    result.update({
        "algorithm": "A*",
        "floor_plan_version": "my_safe_exit_single_floor_v1",
    })
    return result
