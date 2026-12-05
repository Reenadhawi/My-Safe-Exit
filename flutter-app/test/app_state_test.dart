// Unit tests: application state and local persistence (Functions 1–5).
import 'package:flutter_test/flutter_test.dart';
import 'package:my_safe_exit/models/evacuation_route.dart';
import 'package:my_safe_exit/models/room.dart';
import 'package:my_safe_exit/models/simulation.dart';
import 'package:my_safe_exit/state/app_state.dart';
import 'package:my_safe_exit/state/app_storage.dart';

void main() {
  test('TC-S01 defaults: English, Normal, no location', () {
    final s = AppState(MemoryStorage());
    expect(s.language, AppLanguage.en);
    expect(s.scenario, SimScenario.normal);
    expect(s.isFire, isFalse);
    expect(s.room, isNull);
  });

  test('TC-S02 selecting a room is saved and restored', () async {
    final store = MemoryStorage();
    final s = AppState(store);
    await s.selectRoom(Room.bed2);
    expect(store.data[AppState.kRoom], 'bed2');
    expect(AppState(store).room, Room.bed2);
  });

  test('TC-S03 changing the location replaces the saved room', () async {
    final store = MemoryStorage();
    final s = AppState(store);
    await s.selectRoom(Room.bed2);
    await s.selectRoom(Room.lounge);
    expect(AppState(store).room, Room.lounge);
  });

  test('TC-S04 fire alert activation updates status, time and notifies', () async {
    final store = MemoryStorage();
    final s = AppState(store)..now = () => DateTime(2026, 12, 2, 18, 5);
    var notified = 0;
    s.addListener(() => notified++);
    await s.triggerFire(SimScenario.fireKitchen);
    expect(s.isFire, isTrue);
    expect(s.hazardRoom, Room.kitchen);
    expect(s.fireStartedAt, DateTime(2026, 12, 2, 18, 5));
    expect(notified, greaterThan(0));
    expect(AppState(store).scenario, SimScenario.fireKitchen);
  });

  test('TC-S05 emergency route uses the last selected location', () async {
    final s = AppState(MemoryStorage());
    await s.selectRoom(Room.bed1);
    await s.triggerFire(SimScenario.fireKitchen);
    expect(s.route.state, RouteState.ok);
    expect(s.route.steps.first, Room.bed1);
    await s.clearLocation();
    expect(s.route.state, RouteState.unknown);
  });

  test('TC-S06 ending the simulation returns to Normal and is saved', () async {
    final store = MemoryStorage();
    final s = AppState(store);
    await s.triggerFire(SimScenario.fireHallway);
    await s.endSimulation();
    expect(s.isFire, isFalse);
    expect(s.fireStartedAt, isNull);
    expect(AppState(store).scenario, SimScenario.normal);
  });

  test('TC-S07 language is saved, restored and kept after log out', () async {
    final store = MemoryStorage();
    final s = AppState(store);
    await s.toggleLanguage();
    expect(s.isArabic, isTrue);
    await s.signOut();
    final reopened = AppState(store);
    expect(reopened.language, AppLanguage.ar);
  });

  test('TC-S08 unknown stored values fall back safely', () {
    final s = AppState(MemoryStorage({AppState.kScenario: 'bogus', AppState.kRoom: 'garage'}));
    expect(s.scenario, SimScenario.normal);
    expect(s.room, isNull);
  });
}
