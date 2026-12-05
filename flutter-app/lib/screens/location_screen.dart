import 'package:flutter/material.dart';

import '../app.dart';
import '../models/room.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';
import '../widgets/common.dart';
import '../widgets/floor_plan_view.dart';

/// Location Selection — Function 2. The user picks a room on the original
/// floor plan or from the room list; "Set as My Location" saves it locally
/// (shared_preferences) and it is reused by Emergency Mode.
class SelectLocationScreen extends StatefulWidget {
  const SelectLocationScreen({super.key});
  @override
  State<SelectLocationScreen> createState() => _SelectLocationScreenState();
}

class _SelectLocationScreenState extends State<SelectLocationScreen> {
  Room? _pending;
  bool _init = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_init) {
      _pending = context.app.room;
      _init = true;
    }
  }

  Future<void> _confirm() async {
    final r = _pending;
    if (r == null) return;
    await context.appRead.selectRoom(r);
    if (!mounted) return;
    final nav = Navigator.of(context);
    if (nav.canPop()) {
      nav.pop();
    } else {
      goRoot(context, Routes.dashboard);
    }
  }

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    final emergency = app.isFire;
    return Scaffold(
      appBar: MseAppBar(
        title: s.t('selectMyLocation'),
        subtitle: emergency ? s.t('emergencyMode') : null,
        leadingDot: emergency ? MseColors.red : null,
        actions: const [LanguageButton()],
      ),
      body: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
        Text(s.t('selectLocationHint'), style: const TextStyle(color: MseColors.muted, fontWeight: FontWeight.w600)),
        const SizedBox(height: 12),
        MseCard(
          padding: const EdgeInsets.all(10),
          child: FloorPlanView(
            arabic: app.isArabic,
            user: _pending,
            selected: _pending,
            hazard: app.hazardRoom,
            onPick: (r) => setState(() => _pending = r),
          ),
        ),
        const SizedBox(height: 14),
        Text(s.t('roomsLabel'), style: const TextStyle(fontWeight: FontWeight.w800)),
        const SizedBox(height: 8),
        RoomChips(selected: _pending, onPick: (r) => setState(() => _pending = r)),
        const SizedBox(height: 20),
        ElevatedButton(
          key: const Key('confirmLocation'),
          onPressed: _pending == null ? null : _confirm,
          child: Text(s.t('setAsMyLocation')),
        ),
      ]),
    );
  }
}
