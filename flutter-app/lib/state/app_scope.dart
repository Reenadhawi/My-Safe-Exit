import 'package:flutter/widgets.dart';

import '../l10n/strings.dart';
import 'app_state.dart';

/// Makes [AppState] available to the widget tree and rebuilds dependants
/// whenever it changes (built-in Flutter API, no state-management package).
class AppScope extends InheritedNotifier<AppState> {
  const AppScope({super.key, required AppState state, required super.child})
      : super(notifier: state);

  static AppState of(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<AppScope>()!.notifier!;

  /// Reads the state without subscribing (for callbacks).
  static AppState read(BuildContext context) =>
      context.getInheritedWidgetOfExactType<AppScope>()!.notifier!;
}

extension AppContext on BuildContext {
  AppState get app => AppScope.of(this);
  AppState get appRead => AppScope.read(this);
  S get s => S(AppScope.of(this).isArabic);
}
