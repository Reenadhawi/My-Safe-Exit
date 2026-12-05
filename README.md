# My Safe Exit — A* and Floor-Plan Module

This repository contains the A* route-planning module for Senior Project I.

## Scope & Current Phase Alignment
- **Current Phase (Senior Project I):** The A* routing logic has been implemented and validated using **simulated hazard data** against a predefined residential floor plan. Full end-to-end integration with live ESP32 sensors, the ML classification pipeline, the Flask backend, and the Flutter mobile application will be completed in **Senior Project II**.
- **Floor Plan & Nodes:** Seven rooms (with standardized Room IDs and names) and two exits as defined in the team's final floor-plan sheet.
- **Routing Behavior:** User manually selects the current room; A* calculates the shortest safe path to an available exit while blocking any room marked as `FIRE_RISK` by the backend.
- **Out of Scope:** Automatic occupant localization, automatic floor-plan recognition, multi-floor navigation, and dynamic occupant tracking.

## Standardized Room Naming & IDs
To ensure consistency across the Flutter UI, Backend, and A* module:
- `R1`: Bedroom 1
- `R2`: Bathroom
- `R3`: Bedroom 2
- `R4`: Hallway
- `R5`: Guest Reception Room *(updated from Guest Majlis)*
- `R6`: Family Living Room *(updated from Family Lounge)*
- `R7`: Kitchen
- `E1`: Exit 1
- `E2`: Exit 2

## Files
- `astar.py`: A* algorithm, Room ID resolver, and integration helper.
- `floor_plan.json`: Standardized room IDs/names, metadata, exits, connections, and relative costs.
- `test_astar.py`: Unit tests covering normal, hazard-avoidance, recalculation, Room ID compatibility, and no-route scenarios.
- `run_demo.py`: Example requests and responses.
- `testing_results.txt`: Clean unit test execution log (9 tests).
- `residential_floor_plan.png`: Updated floor-plan diagram with unified room names.
- `graph_representation.png`: Updated room connectivity graph with shared Room IDs.

## Run
Python 3.10+ is recommended. No third-party package is required for the algorithm or tests.

```bash
python -m unittest -v
python run_demo.py
```

## Input Contract
```json
{
  "start_room": "Bedroom 2",
  "hazardous_rooms": ["Kitchen"]
}
```

## Successful Response
```json
{
  "status": "route_found",
  "route": ["Bedroom 2", "Hallway", "Exit 1"],
  "route_ids": ["R3", "R4", "E1"],
  "destination": "Exit 1",
  "destination_id": "E1",
  "total_cost": 82.3553,
  "algorithm": "A*",
  "floor_plan_version": "my_safe_exit_single_floor_v1"
}
```

## No-Route Response
```json
{
  "status": "no_route",
  "route": [],
  "route_ids": [],
  "destination": null,
  "destination_id": null,
  "total_cost": null,
  "algorithm": "A*",
  "floor_plan_version": "my_safe_exit_single_floor_v1"
}
```