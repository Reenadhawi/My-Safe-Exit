import unittest
from astar import load_floor_plan, astar_to_nearest_exit, validate_route, route_for_request


class AStarTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.graph, cls.rooms, cls.exits = load_floor_plan("floor_plan.json")

    def run_route(self, start, hazards=()):
        return astar_to_nearest_exit(self.graph, self.rooms, self.exits, start, hazards)

    def test_normal_condition(self):
        result = self.run_route("Bedroom 1")
        self.assertEqual(result["status"], "route_found")
        self.assertEqual(result["route"][0], "Bedroom 1")
        self.assertIn(result["destination"], self.exits)
        self.assertTrue(validate_route(result, self.graph, [], "Bedroom 1", self.exits))

    def test_simulated_hazard_is_avoided(self):
        result = self.run_route("Bedroom 2", ["Kitchen"])
        self.assertEqual(result["status"], "route_found")
        self.assertNotIn("Kitchen", result["route"])
        self.assertTrue(validate_route(result, self.graph, ["Kitchen"], "Bedroom 2", self.exits))

    def test_change_user_location(self):
        result = self.run_route("Kitchen", [])
        self.assertEqual(result["status"], "route_found")
        self.assertEqual(result["route"][0], "Kitchen")
        self.assertIn(result["destination"], self.exits)

    def test_blocked_route_uses_alternative_exit(self):
        result = self.run_route("Family Living Room", ["Hallway"])
        self.assertEqual(result["status"], "route_found")
        self.assertEqual(result["destination"], "Exit 2")
        self.assertNotIn("Hallway", result["route"])

    def test_no_route_available(self):
        result = self.run_route("Bedroom 2", ["Hallway", "Family Living Room"])
        self.assertEqual(result["status"], "no_route")
        self.assertEqual(result["route"], [])
        self.assertIsNone(result["destination"])

    def test_route_recalculated_when_hazard_location_changes(self):
        first = self.run_route("Bedroom 2", ["Kitchen"])
        second = self.run_route("Bedroom 2", ["Hallway"])
        self.assertEqual(first["status"], "route_found")
        self.assertEqual(second["status"], "no_route")
        self.assertNotEqual(first["route"], second["route"])

    def test_hazardous_start_can_be_left(self):
        result = self.run_route("Kitchen", ["Kitchen"])
        self.assertEqual(result["status"], "route_found")
        self.assertEqual(result["route"][0], "Kitchen")
        self.assertNotIn("Kitchen", result["route"][1:])

    def test_unknown_start_is_rejected(self):
        with self.assertRaises(ValueError):
            self.run_route("Unknown Room")

    def test_room_id_compatibility(self):
        res = route_for_request({"start_room": "R5", "hazardous_rooms": ["R4"]}, self.graph, self.rooms, self.exits)
        self.assertEqual(res["status"], "no_route")
        res_ok = route_for_request({"start_room": "R6", "hazardous_rooms": ["R4"]}, self.graph, self.rooms, self.exits)
        self.assertEqual(res_ok["status"], "route_found")
        self.assertEqual(res_ok["route"], ["Family Living Room", "Exit 2"])
        self.assertEqual(res_ok["route_ids"], ["R6", "E2"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
