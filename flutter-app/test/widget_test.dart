// Widget tests for the five implemented functions. They run the real app
// widget tree with an in-memory store (no plugins, no network).
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:my_safe_exit/app.dart';
import 'package:my_safe_exit/state/app_state.dart';
import 'package:my_safe_exit/state/app_storage.dart';

const _home = {AppState.kSignedIn: '1', AppState.kHasHome: '1'};

Future<MemoryStorage> _start(WidgetTester tester, [Map<String, String> extra = const {}]) async {
  tester.view.physicalSize = const Size(1200, 2400);
  tester.view.devicePixelRatio = 2.0;
  addTearDown(tester.view.reset);
  final store = MemoryStorage({..._home, ...extra});
  await tester.pumpWidget(MseApp(state: AppState(store), splashDelay: Duration.zero));
  await tester.pumpAndSettle();
  return store;
}

Future<void> _tap(WidgetTester tester, Finder f) async {
  await tester.ensureVisible(f);
  await tester.pumpAndSettle();
  await tester.tap(f);
  await tester.pumpAndSettle();
}

String? _text(WidgetTester tester, String key) => tester.widget<Text>(find.byKey(Key(key))).data;

void main() {
  testWidgets('TC-W01 Normal home status is shown on the dashboard with demo labels', (tester) async {
    await _start(tester);
    expect(find.byKey(const Key('dashboard')), findsOneWidget);
    expect(_text(tester, 'statusTitle'), 'Normal');
    expect(find.text('No Active Fire Alert'), findsOneWidget);
    expect(find.text('DEMO'), findsWidgets);
    expect(find.textContaining('Mock data'), findsOneWidget);
  });

  testWidgets('TC-W02 simulated fire updates status and opens the Fire Alert', (tester) async {
    await _start(tester);
   
   await tester.scrollUntilVisible(
   find.byKey(const Key('demoControls')),
    200.0,
);
   await _tap(tester, find.byKey(const Key('demoControls')));
    await _tap(tester, find.byKey(const Key('simKitchen')));
    expect(find.byKey(const Key('fireAlert')), findsOneWidget);
    expect(_text(tester, 'affectedRoom'), 'Kitchen · HD-01, GD-01');
    await _tap(tester, find.byKey(const Key('openEmergency')));
    expect(find.byKey(const Key('emergencyMode')), findsOneWidget);
  });

  testWidgets('TC-W03 room selection is saved and kept across navigation', (tester) async {
    final store = await _start(tester);
    await _tap(tester, find.byKey(const Key('dashChangeLocation')));
    await _tap(tester, find.byKey(const Key('roomChip-bed2')));
    await _tap(tester, find.byKey(const Key('confirmLocation')));
    expect(_text(tester, 'dashLocation'), 'Bedroom 2');
    expect(store.data[AppState.kRoom], 'bed2');
    await _tap(tester, find.byTooltip('Settings'));
    await tester.pageBack();
    await tester.pumpAndSettle();
    expect(_text(tester, 'dashLocation'), 'Bedroom 2');
  });

  testWidgets('TC-W04 opening the app during a fire goes straight to Emergency Mode with the route', (tester) async {
    await _start(tester, {AppState.kScenario: 'fire', AppState.kRoom: 'bed2'});
    expect(find.byKey(const Key('emergencyMode')), findsOneWidget);
    expect(find.byKey(const Key('dashboard')), findsNothing);
    expect(_text(tester, 'emergencyLocation'), 'Bedroom 2');
    expect(find.byKey(const Key('routeOk')), findsOneWidget);
    expect(find.text('Exit 1'), findsOneWidget);
    expect(find.textContaining('not validated'), findsWidgets);
  });

  testWidgets('TC-W05 Location Unknown when no room is saved', (tester) async {
    await _start(tester, {AppState.kScenario: 'fire'});
    expect(find.byKey(const Key('routeUnknown')), findsOneWidget);
    expect(find.byKey(const Key('routeOk')), findsNothing);
  });

  testWidgets('TC-W06 No Route Available shows no route', (tester) async {
    await _start(tester, {AppState.kScenario: 'fireHall', AppState.kRoom: 'bed1'});
    expect(find.byKey(const Key('routeNone')), findsOneWidget);
    expect(find.text('No Route Available'), findsOneWidget);
    expect(find.byKey(const Key('routeOk')), findsNothing);
  });

  testWidgets('TC-W07 changing location during the simulation updates the route', (tester) async {
    final store = await _start(tester, {AppState.kScenario: 'fireHall', AppState.kRoom: 'bed1'});
    await _tap(tester, find.byKey(const Key('changeLocation')));
    await _tap(tester, find.byKey(const Key('roomChip-lounge')));
    await _tap(tester, find.byKey(const Key('confirmLocation')));
    expect(find.byKey(const Key('emergencyMode')), findsOneWidget);
    expect(find.byKey(const Key('routeOk')), findsOneWidget);
    expect(find.text('Exit 2'), findsOneWidget);
    expect(store.data[AppState.kRoom], 'lounge');
  });

  testWidgets('TC-W08 End Simulation returns to the normal dashboard', (tester) async {
    final store = await _start(tester, {AppState.kScenario: 'fire', AppState.kRoom: 'bed2'});
    await _tap(tester, find.byKey(const Key('endSimulation')));
    expect(find.byKey(const Key('dashboard')), findsOneWidget);
    expect(_text(tester, 'statusTitle'), 'Normal');
    expect(store.data[AppState.kScenario], 'normal');
  });

  testWidgets('TC-W09 Arabic switch: RTL layout, translated text, saved and restored', (tester) async {
    final store = await _start(tester);
    BuildContext ctx() => tester.element(find.byKey(const Key('dashboard')));
    expect(Directionality.of(ctx()), TextDirection.ltr);
    await _tap(tester, find.byKey(const Key('languageButton')));
    expect(Directionality.of(ctx()), TextDirection.rtl);
    expect(_text(tester, 'statusTitle'), 'طبيعي');
    expect(store.data[AppState.kLanguage], 'ar');

    // Language is kept across navigation.
    await _tap(tester, find.byKey(const Key('dashChangeLocation')));
    expect(find.text('تحديد موقعي'), findsOneWidget);
    Navigator.of(tester.element(find.text('تحديد موقعي'))).pop();
    await tester.pumpAndSettle();

    // Reopening the app restores Arabic.
    await tester.pumpWidget(const SizedBox());
    await tester.pumpWidget(MseApp(state: AppState(store), splashDelay: Duration.zero));
    await tester.pumpAndSettle();
    expect(Directionality.of(ctx()), TextDirection.rtl);
    expect(_text(tester, 'statusTitle'), 'طبيعي');

    // Switching back to English gives LTR.
    await _tap(tester, find.byKey(const Key('languageButton')));
    expect(Directionality.of(ctx()), TextDirection.ltr);
    expect(store.data[AppState.kLanguage], 'en');
  });
}
