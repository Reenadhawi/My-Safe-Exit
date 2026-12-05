import 'package:flutter/foundation.dart';

import '../models/evacuation_route.dart';
import '../models/room.dart';
import '../models/simulation.dart';
import 'app_storage.dart';

enum AppLanguage { en, ar }

/// Application state for the five implemented functions:
/// 1 home status monitoring, 2 location selection, 3 fire alert,
/// 4 emergency mode / demonstration route, 5 language switching.
///
/// Everything is simulated and stored locally. The account / home fields are
/// UI-only demo values (no production authentication).
class AppState extends ChangeNotifier {
  AppState(this._storage) {
    language = _storage.read(kLanguage) == 'ar' ? AppLanguage.ar : AppLanguage.en;
    scenario = scenarioFromId(_storage.read(kScenario));
    room = roomFromId(_storage.read(kRoom));
    final at = int.tryParse(_storage.read(kFireAt) ?? '');
    fireStartedAt = at == null ? null : DateTime.fromMillisecondsSinceEpoch(at);
    signedIn = _storage.read(kSignedIn) == '1';
    hasHome = _storage.read(kHasHome) == '1';
    userName = _storage.read(kUserName) ?? 'Reena Albogami';
    homeName = _storage.read(kHomeName) ?? 'Albogami Residence';
  }

  static const kLanguage = 'mse.language';
  static const kScenario = 'mse.scenario';
  static const kRoom = 'mse.room';
  static const kFireAt = 'mse.fireAt';
  static const kSignedIn = 'mse.signedIn';
  static const kHasHome = 'mse.hasHome';
  static const kUserName = 'mse.userName';
  static const kHomeName = 'mse.homeName';

  final AppStorage _storage;

  late AppLanguage language;
  late SimScenario scenario;
  Room? room;
  DateTime? fireStartedAt;
  late bool signedIn;
  late bool hasHome;
  late String userName;
  late String homeName;

  /// Clock used for fire timestamps (overridable in tests).
  DateTime Function() now = DateTime.now;

  bool get isArabic => language == AppLanguage.ar;
  bool get isFire => scenario.isFire;
  Room? get hazardRoom => scenario.hazardRoom;
  List<Sensor> get sensors => simulatedSensors(scenario);

  /// Function 4: predefined demonstration route from the last selected room.
  EvacuationRoute get route => planDemoRoute(scenario, room);

  // ---- Function 5: language ------------------------------------------------
  Future<void> setLanguage(AppLanguage l) async {
    if (language == l) return;
    language = l;
    notifyListeners();
    await _storage.write(kLanguage, l.name);
  }

  Future<void> toggleLanguage() =>
      setLanguage(isArabic ? AppLanguage.en : AppLanguage.ar);

  // ---- Function 2: location ------------------------------------------------
  Future<void> selectRoom(Room r) async {
    room = r;
    notifyListeners();
    await _storage.write(kRoom, roomIds[r]);
  }

  /// Demo control: clear the location to show the Location Unknown state.
  Future<void> clearLocation() async {
    room = null;
    notifyListeners();
    await _storage.write(kRoom, null);
  }

  // ---- Functions 1 and 3: status and fire alert ---------------------------
  Future<void> triggerFire([SimScenario kind = SimScenario.fireKitchen]) async {
    assert(kind.isFire);
    if (scenario != kind) {
      scenario = kind;
      fireStartedAt = now();
    }
    notifyListeners();
    await _storage.write(kScenario, scenarioIds[kind]);
    await _storage.write(kFireAt, fireStartedAt?.millisecondsSinceEpoch.toString());
  }

  // ---- Function 4: end simulation ------------------------------------------
  Future<void> endSimulation() async {
    scenario = SimScenario.normal;
    fireStartedAt = null;
    notifyListeners();
    await _storage.write(kScenario, scenarioIds[SimScenario.normal]);
    await _storage.write(kFireAt, null);
  }

  // ---- UI-only demo account / home (no real authentication) ---------------
  Future<void> signIn({String? name}) async {
    signedIn = true;
    if (name != null && name.trim().isNotEmpty) userName = name.trim();
    notifyListeners();
    await _storage.write(kSignedIn, '1');
    await _storage.write(kUserName, userName);
  }

  Future<void> setHome({String? name}) async {
    hasHome = true;
    if (name != null && name.trim().isNotEmpty) homeName = name.trim();
    notifyListeners();
    await _storage.write(kHasHome, '1');
    await _storage.write(kHomeName, homeName);
  }

  /// Logs out of the demo account. Language is intentionally kept.
  Future<void> signOut() async {
    signedIn = false;
    notifyListeners();
    await _storage.write(kSignedIn, null);
  }
}
