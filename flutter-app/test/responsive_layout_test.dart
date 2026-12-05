// Additional tests (v7): mobile layout, desktop frame, removal of the
// Warning Area and unchanged floor-plan geometry. The original 25 tests in
// app_state_test.dart, route_planner_test.dart and widget_test.dart are
// unchanged.


import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:my_safe_exit/app.dart';
import 'package:my_safe_exit/models/evacuation_route.dart';
import 'package:my_safe_exit/models/room.dart';
import 'package:my_safe_exit/state/app_state.dart';
import 'package:my_safe_exit/state/app_storage.dart';

const _home = {AppState.kSignedIn: '1', AppState.kHasHome: '1'};

Future<MemoryStorage> _open(WidgetTester tester, double width, Map<String, String> extra,
    {double height = 800}) async {
  tester.view.physicalSize = Size(width * 3, height * 3);
  tester.view.devicePixelRatio = 3.0;
  addTearDown(tester.view.reset);
  final store = MemoryStorage({..._home, ...extra});
  await tester.pumpWidget(MseApp(state: AppState(store), splashDelay: Duration.zero));
  await tester.pumpAndSettle();
  return store;
}

/// Scrolls the screen's main list to the end so every item is laid out.
Future<void> _scrollThrough(WidgetTester tester) async {
  final list = find.byType(Scrollable).first;
  for (var i = 0; i < 8; i++) {
    await tester.drag(list, const Offset(0, -400));
    await tester.pump();
  }
  await tester.pumpAndSettle();
}

void main() {
  const widths = [360.0, 390.0, 430.0];
  const scenarios = <String, Map<String, String>>{
    'dashboard (normal)': {},
    'emergency route': {AppState.kScenario: 'fire', AppState.kRoom: 'bed2'},
    'no route available': {AppState.kScenario: 'fireHall', AppState.kRoom: 'bed1'},
    'location unknown': {AppState.kScenario: 'fire'},
  };

  for (final lang in ['en', 'ar']) {
    for (final w in widths) {
      for (final sc in scenarios.entries) {
        testWidgets('TC-R01 no overflow · $lang · ${w.toInt()} px · ${sc.key}', (tester) async {
          await _open(tester, w, {...sc.value, AppState.kLanguage: lang});
          await _scrollThrough(tester);
          expect(tester.takeException(), isNull);
          expect(find.byKey(const Key('desktopFrame')), findsNothing);
        });
      }
    }
  }

  testWidgets('TC-R02 Location Selection fits 360 px in Arabic during a fire', (tester) async {
    await _open(tester, 360, {AppState.kLanguage: 'ar', AppState.kScenario: 'fire', AppState.kRoom: 'bed2'});
    await tester.ensureVisible(find.byKey(const Key('changeLocation')));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('changeLocation')));
    await tester.pumpAndSettle();
    await _scrollThrough(tester);
    expect(tester.takeException(), isNull);
    expect(find.byKey(const Key('confirmLocation')), findsOneWidget);
  });

  testWidgets('TC-R03 desktop browser shows a centred 430 px mobile frame', (tester) async {
    await _open(tester, 1280, {});
    expect(find.byKey(const Key('desktopFrame')), findsOneWidget);
    final rect = tester.getRect(find.byKey(const Key('dashboard')));
    expect(rect.width, 430);
    expect(rect.center.dx, closeTo(640, 1));
  });

  testWidgets('TC-R04 phone width uses the full screen', (tester) async {
    await _open(tester, 390, {});
    expect(tester.getRect(find.byKey(const Key('dashboard'))).width, 390);
  });

  testWidgets('TC-R05 Warning Area no longer appears in Emergency Mode', (tester) async {
    await _open(tester, 390, {AppState.kScenario: 'fire', AppState.kRoom: 'bed2'});
    expect(find.textContaining('Warning Area'), findsNothing);
    expect(find.text('Recommended Route'), findsWidgets);
    expect(find.text('Hazard Area'), findsOneWidget);
    expect(find.text('Selected Location'), findsOneWidget);
  });

  test('TC-R06 floor-plan geometry, doors and exits are unchanged', () {
    expect(rooms[Room.bed1]!.floor, const [Offset(88, 82), Offset(438, 82), Offset(438, 328), Offset(88, 328)]);
    expect(rooms[Room.kitchen]!.floor, const [Offset(710, 445), Offset(985, 445), Offset(985, 735), Offset(710, 735)]);
    expect(rooms[Room.hall]!.floor.length, 8);
    expect({for (final e in rooms.entries) e.key: e.value.doorX}, {
      Room.bed1: 383,
      Room.bath: 596,
      Room.bed2: 713,
      Room.hall: null,
      Room.majlis: 316,
      Room.lounge: null,
      Room.kitchen: 760,
    });
    expect(exitMarkers[Exit.exit1], const Offset(14, 405));
    expect(exitMarkers[Exit.exit2], const Offset(551, 782));
    expect(rooms.values.map((r) => r.nameEn).toList(), [
      'Bedroom 1',
      'Bathroom',
      'Bedroom 2',
      'Hallway',
      'Guest Reception Room',
      'Family Living Room',
      'Kitchen',
    ]);
  });
}
