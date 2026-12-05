import 'dart:ui';

import 'room.dart';
import 'simulation.dart';

/// Result of the predefined demonstration route lookup.
///
/// These are the PREDEFINED outcomes from the prototype (`rt` in
/// MSEApp.dc.html and `P` in FloorPlan.dc.html). They are simulations, not a
/// computed or validated evacuation plan. The hazard-aware A* integration is
/// future work and is NOT implemented here.
enum RouteState { ok, unknown, none }

enum Exit { exit1, exit2 }

/// Door markers of the two exits in floor-plan coordinates.
const Map<Exit, Offset> exitMarkers = {
  Exit.exit1: Offset(14, 405),
  Exit.exit2: Offset(551, 782),
};

class EvacuationRoute {
  const EvacuationRoute._(this.state, this.exit, this.steps, this.points);

  const EvacuationRoute.unknown() : this._(RouteState.unknown, null, const [], const []);
  const EvacuationRoute.none() : this._(RouteState.none, null, const [], const []);

  final RouteState state;
  final Exit? exit;

  /// Rooms passed in order (the final exit is [exit]).
  final List<Room> steps;

  /// Polyline through real doors/openings, in floor-plan coordinates.
  final List<Offset> points;

  bool get hasRoute => state == RouteState.ok && points.length > 1;
}

/// Predefined demonstration route for [scenario] from the user's [room].
EvacuationRoute planDemoRoute(SimScenario scenario, Room? room) {
  if (room == null) return const EvacuationRoute.unknown();
  // Hallway fire: only the Family Living Room has a valid predefined route.
  if (scenario == SimScenario.fireHallway && room != Room.lounge) {
    return const EvacuationRoute.none();
  }
  final Exit exit = switch (scenario) {
    SimScenario.fireKitchen => room == Room.lounge ? Exit.exit2 : Exit.exit1,
    SimScenario.fireHallway => Exit.exit2,
    SimScenario.normal => const {
        Room.bed1: Exit.exit1,
        Room.bath: Exit.exit2,
        Room.bed2: Exit.exit2,
        Room.hall: Exit.exit1,
        Room.majlis: Exit.exit1,
        Room.lounge: Exit.exit2,
        Room.kitchen: Exit.exit2,
      }[room]!,
  };
  return EvacuationRoute._(RouteState.ok, exit, _steps(room, exit), _points(room, exit));
}

List<Room> _steps(Room room, Exit exit) {
  final s = <Room>[room];
  if (room != Room.hall && room != Room.lounge) s.add(Room.hall);
  if (exit == Exit.exit2 && room != Room.lounge) s.add(Room.lounge);
  if (room == Room.lounge && exit == Exit.exit1) s.add(Room.hall);
  return s;
}

List<Offset> _points(Room room, Exit exit) {
  const y = 405.0;
  final info = rooms[room]!;
  final a = info.anchor;
  final p = <Offset>[a];
  if (room == Room.lounge) {
    if (exit == Exit.exit2) {
      p.addAll(const [Offset(630, 690), Offset(551, 690), Offset(551, 748)]);
    } else {
      p.addAll(const [Offset(630, y), Offset(70, y)]);
    }
    return p;
  }
  final d = info.doorX;
  if (d != null) {
    p.add(Offset(d, a.dy));
    p.add(Offset(d, y));
  }
  if (exit == Exit.exit1) {
    p.add(const Offset(70, y));
  } else {
    p.addAll(const [Offset(630, y), Offset(630, 690), Offset(551, 690), Offset(551, 748)]);
  }
  return p;
}
