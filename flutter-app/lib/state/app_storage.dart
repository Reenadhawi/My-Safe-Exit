import 'package:shared_preferences/shared_preferences.dart';

/// Small key-value store used for local persistence. The app uses
/// [PrefsStorage] (browser localStorage on Flutter Web); tests use
/// [MemoryStorage]. No backend or production database is involved.
abstract class AppStorage {
  String? read(String key);
  Future<void> write(String key, String? value);
}

class PrefsStorage implements AppStorage {
  PrefsStorage._(this._prefs);
  final SharedPreferences _prefs;

  static Future<PrefsStorage> open() async =>
      PrefsStorage._(await SharedPreferences.getInstance());

  @override
  String? read(String key) => _prefs.getString(key);

  @override
  Future<void> write(String key, String? value) async {
    if (value == null) {
      await _prefs.remove(key);
    } else {
      await _prefs.setString(key, value);
    }
  }
}

class MemoryStorage implements AppStorage {
  MemoryStorage([Map<String, String>? initial]) : data = {...?initial};
  final Map<String, String> data;

  @override
  String? read(String key) => data[key];

  @override
  Future<void> write(String key, String? value) async {
    if (value == null) {
      data.remove(key);
    } else {
      data[key] = value;
    }
  }
}
