import 'package:flutter/material.dart';

import 'app.dart';
import 'state/app_state.dart';
import 'state/app_storage.dart';

/// My Safe Exit — preliminary Flutter implementation (Senior Project 1).
/// All sensor data, fire events and routes are SIMULATED.
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final storage = await PrefsStorage.open();
  runApp(MseApp(state: AppState(storage)));
}