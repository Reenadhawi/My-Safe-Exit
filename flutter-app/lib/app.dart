import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

import 'screens/auth_screens.dart';
import 'screens/dashboard_screen.dart';
import 'screens/emergency_screen.dart';
import 'screens/fire_alert_screen.dart';
import 'screens/floor_plan_screen.dart';
import 'screens/home_setup_screens.dart';
import 'screens/location_screen.dart';
import 'screens/more_screens.dart';
import 'screens/splash_screen.dart';
import 'state/app_scope.dart';
import 'state/app_state.dart';
import 'theme/mse_theme.dart';
import 'widgets/common.dart';

class Routes {
  static const splash = '/';
  static const welcome = '/welcome';
  static const createAccount = '/create-account';
  static const logIn = '/log-in';
  static const setup = '/set-up-home';
  static const createHome = '/create-home';
  static const joinHome = '/join-home';
  static const homeReady = '/home-ready';
  static const dashboard = '/dashboard';
  static const selectLocation = '/select-location';
  static const fireAlert = '/fire-alert';
  static const emergency = '/emergency';
  static const floorPlan = '/floor-plan';
  static const members = '/members';
  static const guestAccess = '/guest-access';
  static const settings = '/settings';

  /// Where the app goes after the splash or after logging in.
  /// Function 4: an active simulated fire opens Emergency Mode directly,
  /// bypassing the normal dashboard.
  static String startTarget(AppState s) {
    if (!s.signedIn) return welcome;
    if (!s.hasHome) return setup;
    if (s.isFire) return emergency;
    return dashboard;
  }
}

/// Replaces the whole stack with [route] (used for Emergency Mode and for
/// returning to the dashboard after ending a simulation).
void goRoot(BuildContext context, String route) =>
    Navigator.of(context).pushNamedAndRemoveUntil(route, (_) => false);

class MseApp extends StatefulWidget {
  const MseApp({super.key, required this.state, this.splashDelay = const Duration(milliseconds: 1200)});
  final AppState state;
  final Duration splashDelay;

  @override
  State<MseApp> createState() => _MseAppState();
}

class _MseAppState extends State<MseApp> {
  final _nav = GlobalKey<NavigatorState>();
  final _observer = _RouteTracker();
  late bool _wasFire;

  @override
  void initState() {
    super.initState();
    _wasFire = widget.state.isFire;
    widget.state.addListener(_onState);
  }

  @override
  void dispose() {
    widget.state.removeListener(_onState);
    super.dispose();
  }

  /// Function 3: when a simulated fire starts while the app is in use,
  /// show the Fire Alert screen (unless Emergency Mode is already open).
  void _onState() {
    final fire = widget.state.isFire;
    if (fire && !_wasFire) {
      final current = _observer.current;
      if (current != Routes.emergency && current != Routes.fireAlert && current != Routes.splash) {
        _nav.currentState?.pushNamed(Routes.fireAlert);
      }
    }
    _wasFire = fire;
  }

  @override
  Widget build(BuildContext context) {
    return AppScope(
      state: widget.state,
      child: ListenableBuilder(
        listenable: widget.state,
        builder: (context, _) => MaterialApp(
          title: 'My Safe Exit',
          debugShowCheckedModeBanner: false,
          navigatorKey: _nav,
          navigatorObservers: [_observer],
          theme: buildMseTheme(),
          locale: Locale(widget.state.language.name),
          supportedLocales: const [Locale('en'), Locale('ar')],
          localizationsDelegates: const [
            GlobalMaterialLocalizations.delegate,
            GlobalWidgetsLocalizations.delegate,
            GlobalCupertinoLocalizations.delegate,
          ],
          // Centred mobile-sized frame (max 430 px) on desktop browsers;
          // full width on phones.
          builder: (context, child) => MobileFrame(child: child ?? const SizedBox.shrink()),
          initialRoute: Routes.splash,
          routes: {
            Routes.splash: (_) => SplashScreen(delay: widget.splashDelay),
            Routes.welcome: (_) => const WelcomeScreen(),
            Routes.createAccount: (_) => const CreateAccountScreen(),
            Routes.logIn: (_) => const LogInScreen(),
            Routes.setup: (_) => const SetUpHomeScreen(),
            Routes.createHome: (_) => const CreateHomeScreen(),
            Routes.joinHome: (_) => const JoinHomeScreen(),
            Routes.homeReady: (_) => const HomeReadyScreen(),
            Routes.dashboard: (_) => const DashboardScreen(),
            Routes.selectLocation: (_) => const SelectLocationScreen(),
            Routes.fireAlert: (_) => const FireAlertScreen(),
            Routes.emergency: (_) => const EmergencyScreen(),
            Routes.floorPlan: (_) => const FloorPlanScreen(),
            Routes.members: (_) => const MembersScreen(),
            Routes.guestAccess: (_) => const GuestAccessScreen(),
            Routes.settings: (_) => const SettingsScreen(),
          },
        ),
      ),
    );
  }
}

/// Tracks the name of the top route (for the fire-alert decision).
class _RouteTracker extends NavigatorObserver {
  final List<String?> _stack = [];
  String? get current => _stack.isEmpty ? null : _stack.last;

  @override
  void didPush(Route route, Route? previousRoute) => _stack.add(route.settings.name);
  @override
  void didPop(Route route, Route? previousRoute) {
    if (_stack.isNotEmpty) _stack.removeLast();
  }

  @override
  void didRemove(Route route, Route? previousRoute) => _stack.remove(route.settings.name);
  @override
  void didReplace({Route? newRoute, Route? oldRoute}) {
    final i = _stack.lastIndexOf(oldRoute?.settings.name);
    if (i >= 0) {
      _stack[i] = newRoute?.settings.name;
    } else {
      _stack.add(newRoute?.settings.name);
    }
  }
}
