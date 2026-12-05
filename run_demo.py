from astar import load_floor_plan, route_for_request

graph, rooms, exits = load_floor_plan("floor_plan.json")
demo_requests = [
    {"start_room": "Bedroom 1", "hazardous_rooms": []},
    {"start_room": "Bedroom 2", "hazardous_rooms": ["Kitchen"]},
    {"start_room": "Family Living Room", "hazardous_rooms": ["Hallway"]},
    {"start_room": "Guest Reception Room", "hazardous_rooms": []},
    {"start_room": "Bedroom 2", "hazardous_rooms": ["Hallway", "Family Living Room"]},
]
for request in demo_requests:
    print("\nREQUEST:", request)
    print("RESPONSE:", route_for_request(request, graph, rooms, exits))