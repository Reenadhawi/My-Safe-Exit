import 'package:flutter/material.dart';

/// Colours copied from the original prototype (white and green identity,
/// red emergency interfaces).
class MseColors {
  static const green = Color(0xFF0B5A1E);
  static const greenBright = Color(0xFF16A34A);
  static const greenSoft = Color(0xFFECF7EF);
  static const ink = Color(0xFF102018);
  static const muted = Color(0xFF5B6A62);
  static const border = Color(0xFFE4EBE7);
  static const page = Color(0xFFFBFCFB);
  static const field = Color(0xFFF5F8F6);
  static const greenMid = Color(0xFF0E8A43);
  static const greenLight = Color(0xFF13994D);
  static const greenLine = Color(0xFFD4EEDB);
  static const redLight = Color(0xFFF04438);
  static const subtle = Color(0xFF8C9A92);
  /// Neutral area around the centred mobile frame on desktop browsers.
  static const desktop = Color(0xFFE7ECE9);
  static const red = Color(0xFFD92D20);
  static const redDark = Color(0xFFB42318);
  static const redSoft = Color(0xFFFEF1EF);
  static const amber = Color(0xFFB54708);
  static const amberSoft = Color(0xFFFFF6E6);
  static const blue = Color(0xFF1D5FD3);
  static const blueSoft = Color(0xFFEBF2FE);
}

/// Original fonts are Plus Jakarta Sans and IBM Plex Sans Arabic (Google
/// Fonts). They are not bundled (no network download in this build); the
/// names are listed first so they are used when installed, with system
/// fallbacks otherwise.
const _fonts = ['Plus Jakarta Sans', 'IBM Plex Sans Arabic', 'Roboto', 'Arial'];

ThemeData buildMseTheme() {
  final base = ThemeData(
    useMaterial3: true,
    colorScheme: ColorScheme.fromSeed(
      seedColor: MseColors.green,
      primary: MseColors.green,
      error: MseColors.red,
      surface: Colors.white,
    ),
    scaffoldBackgroundColor: MseColors.page,
    fontFamilyFallback: _fonts,
  );
  return base.copyWith(
    appBarTheme: const AppBarTheme(
      backgroundColor: MseColors.page,
      foregroundColor: MseColors.ink,
      elevation: 0,
      scrolledUnderElevation: 0,
      centerTitle: true,
      titleTextStyle: TextStyle(
          fontSize: 17, fontWeight: FontWeight.w800, color: MseColors.ink, fontFamilyFallback: _fonts),
    ),
    elevatedButtonTheme: ElevatedButtonThemeData(
      style: ElevatedButton.styleFrom(
        backgroundColor: MseColors.green,
        foregroundColor: Colors.white,
        minimumSize: const Size.fromHeight(54),
        elevation: 0,
        shadowColor: const Color(0x00000000),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        textStyle: const TextStyle(fontSize: 15.5, fontWeight: FontWeight.w700),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
        textStyle: const TextStyle(fontWeight: FontWeight.w700),
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(
        foregroundColor: MseColors.green,
        textStyle: const TextStyle(fontSize: 14.5, fontWeight: FontWeight.w700),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),
    ),
    chipTheme: const ChipThemeData(
      backgroundColor: Colors.white,
      side: BorderSide(color: MseColors.border),
      labelStyle: TextStyle(fontWeight: FontWeight.w700, color: MseColors.ink),
    ),
    bottomSheetTheme: const BottomSheetThemeData(
      backgroundColor: Colors.white,
      surfaceTintColor: Colors.white,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(26))),
    ),
    listTileTheme: const ListTileThemeData(
      iconColor: MseColors.green,
      titleTextStyle: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: MseColors.ink),
      subtitleTextStyle: TextStyle(fontSize: 12.5, color: MseColors.muted),
    ),
    snackBarTheme: SnackBarThemeData(
      behavior: SnackBarBehavior.floating,
      backgroundColor: MseColors.ink,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        foregroundColor: MseColors.green,
        minimumSize: const Size.fromHeight(50),
        side: const BorderSide(color: MseColors.green, width: 1.5),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        textStyle: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: MseColors.field,
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
      labelStyle: const TextStyle(color: MseColors.muted, fontWeight: FontWeight.w600),
      border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16), borderSide: const BorderSide(color: MseColors.border)),
      enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: const BorderSide(color: MseColors.border, width: 1.5)),
      focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: const BorderSide(color: MseColors.green, width: 1.5)),
    ),
  );
}
