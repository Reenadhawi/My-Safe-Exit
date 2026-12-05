import 'room.dart';

/// Simulated home scenarios (prototype `sc.scenario`): no physical sensors,
/// no ESP32 and no backend are involved — every value here is mock data.
enum SimScenario {
  /// "Normal · No Active Fire Alert" (the Home Safe state).
  normal,

  /// Fire risk in the Kitchen (HD-01, GD-01) — prototype `fire`.
  fireKitchen,

  /// Fire risk in the Hallway (SD-03) — prototype `fireHall`.
  fireHallway,
}

const Map<SimScenario, String> scenarioIds = {
  SimScenario.normal: 'normal',
  SimScenario.fireKitchen: 'fire',
  SimScenario.fireHallway: 'fireHall',
};

SimScenario scenarioFromId(String? id) {
  for (final e in scenarioIds.entries) {
    if (e.value == id) return e.key;
  }
  return SimScenario.normal;
}

extension SimScenarioX on SimScenario {
  bool get isFire => this != SimScenario.normal;

  /// Room shown as the hazard area on the floor plan.
  Room? get hazardRoom => switch (this) {
        SimScenario.fireKitchen => Room.kitchen,
        SimScenario.fireHallway => Room.hall,
        SimScenario.normal => null,
      };
}

enum SensorKind { smoke, gas, heat }

enum SensorLevel { normal, high }

class Sensor {
  const Sensor(this.id, this.kind, this.room, this.value, this.unit, this.level);
  final String id;
  final SensorKind kind;
  final Room room;
  final int value;
  final String unit;
  final SensorLevel level;
}

/// Mock sensor readings, copied from the prototype's `base` and `ov` tables.
List<Sensor> simulatedSensors(SimScenario s) {
  const base = <Sensor>[
    Sensor('SD-01', SensorKind.smoke, Room.bed1, 4, '%', SensorLevel.normal),
    Sensor('SD-02', SensorKind.smoke, Room.bed2, 3, '%', SensorLevel.normal),
    Sensor('SD-03', SensorKind.smoke, Room.hall, 5, '%', SensorLevel.normal),
    Sensor('SD-04', SensorKind.smoke, Room.majlis, 4, '%', SensorLevel.normal),
    Sensor('SD-05', SensorKind.smoke, Room.lounge, 6, '%', SensorLevel.normal),
    Sensor('GD-01', SensorKind.gas, Room.kitchen, 120, 'ppm', SensorLevel.normal),
    Sensor('HD-01', SensorKind.heat, Room.kitchen, 24, '°C', SensorLevel.normal),
  ];
  final Map<String, (int, SensorLevel)> ov = switch (s) {
    SimScenario.fireKitchen => {
        'HD-01': (68, SensorLevel.high),
        'GD-01': (1850, SensorLevel.high),
        'SD-05': (12, SensorLevel.normal),
      },
    SimScenario.fireHallway => {
        'SD-03': (61, SensorLevel.high),
        'SD-01': (9, SensorLevel.normal),
        'SD-02': (8, SensorLevel.normal),
      },
    SimScenario.normal => const <String, (int, SensorLevel)>{},
  };
  return base.map((b) {
    final o = ov[b.id];
    return o == null ? b : Sensor(b.id, b.kind, b.room, o.$1, b.unit, o.$2);
  }).toList();
}
