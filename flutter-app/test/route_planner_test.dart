// Unit tests: predefined demonstration routes (Function 4) and mock
// sensor data (Function 1).


import 'package:flutter_test/flutter_test.dart';
import 'package:my_safe_exit/models/evacuation_route.dart';
import 'package:my_safe_exit/models/room.dart';
import 'package:my_safe_exit/models/simulation.dart';

void main() {
  group('planDemoRoute', () {
    test('TC-U01 no saved room gives Location Unknown and no route', () {
      final r = planDemoRoute(SimScenario.fireKitchen, null);
      expect(r.state, RouteState.unknown);
      expect(r.hasRoute, isFalse);
      expect(r.points, isEmpty);
    });

    test('TC-U02 kitchen fire from Bedroom 2 uses Exit 1 through the hallway', () {
      final r = planDemoRoute(SimScenario.fireKitchen, Room.bed2);
      expect(r.state, RouteState.ok);
      expect(r.exit, Exit.exit1);
      expect(r.steps, [Room.bed2, Room.hall]);
      expect(r.points.first, rooms[Room.bed2]!.anchor);
      expect(r.points.last, const Offset(70, 405));
    });

    test('TC-U03 kitchen fire from the Family Living Room uses Exit 2', () {
      final r = planDemoRoute(SimScenario.fireKitchen, Room.lounge);
      expect(r.exit, Exit.exit2);
      expect(r.steps, [Room.lounge]);
      expect(r.points.last, const Offset(551, 748));
    });

    test('TC-U04 hallway fire: No Route Available from every room except the lounge', () {
      for (final room in Room.values) {
        final r = planDemoRoute(SimScenario.fireHallway, room);
        if (room == Room.lounge) {
          expect(r.state, RouteState.ok, reason: '$room');
          expect(r.exit, Exit.exit2);
        } else {
          expect(r.state, RouteState.none, reason: '$room');
          expect(r.hasRoute, isFalse, reason: 'no route may be drawn for $room');
        }
      }
    });

    test('TC-U05 every predefined route starts in the selected room', () {
      for (final sc in SimScenario.values) {
        for (final room in Room.values) {
          final r = planDemoRoute(sc, room);
          if (r.state == RouteState.ok) {
            expect(r.points.first, rooms[room]!.anchor);
            expect(r.points.length, greaterThan(1));
          }
        }
      }
    });
  });

  group('simulated sensors', () {
    test('TC-U06 normal state: all 7 sensors normal', () {
      final s = simulatedSensors(SimScenario.normal);
      expect(s, hasLength(7));
      expect(s.every((x) => x.level == SensorLevel.normal), isTrue);
    });

    test('TC-U07 kitchen fire raises HD-01 and GD-01', () {
      final s = simulatedSensors(SimScenario.fireKitchen);
      final high = s.where((x) => x.level == SensorLevel.high).map((x) => x.id).toSet();
      expect(high, {'HD-01', 'GD-01'});
      expect(SimScenario.fireKitchen.hazardRoom, Room.kitchen);
    });

    test('TC-U08 hallway fire raises SD-03', () {
      final s = simulatedSensors(SimScenario.fireHallway);
      expect(s.where((x) => x.level == SensorLevel.high).map((x) => x.id), ['SD-03']);
      expect(SimScenario.fireHallway.hazardRoom, Room.hall);
    });
  });
}
