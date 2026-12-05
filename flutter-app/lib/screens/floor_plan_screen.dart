import 'package:flutter/material.dart';

import '../app.dart';
import '../models/room.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';
import '../widgets/common.dart';
import '../widgets/floor_plan_view.dart';

/// Floor Plan screen: the original plan with the current hazard and the
/// user's saved location. Tapping a room lets the user set it as location.
class FloorPlanScreen extends StatefulWidget {
  const FloorPlanScreen({super.key});
  @override
  State<FloorPlanScreen> createState() => _FloorPlanScreenState();
}

class _FloorPlanScreenState extends State<FloorPlanScreen> {
  Room? _view;

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    final sel = _view ?? app.room;
    return Scaffold(
      appBar: MseAppBar(title: s.t('floorPlan'), actions: const [LanguageButton()]),
      body: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
        MseCard(
          padding: const EdgeInsets.all(8),
          child: FloorPlanView(
            arabic: app.isArabic,
            user: app.room,
            selected: sel,
            hazard: app.hazardRoom,
            onPick: (r) => setState(() => _view = r),
          ),
        ),
        const SizedBox(height: 8),
        Text(s.t('planApproved'), style: const TextStyle(color: MseColors.muted)),
        const SizedBox(height: 16),
        if (sel != null)
          MseCard(
            child: Row(children: [
              Expanded(child: Text(s.room(sel), style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800))),
              if (sel != app.room)
                FilledButton(
                  style: FilledButton.styleFrom(backgroundColor: MseColors.green),
                  onPressed: () => context.appRead.selectRoom(sel),
                  child: Text(s.t('setAsMyLocation')),
                )
              else
                Text(s.t('myLocation'), style: const TextStyle(color: MseColors.blue, fontWeight: FontWeight.w700)),
            ]),
          ),
        if (app.isFire) ...[
          const SizedBox(height: 12),
          ElevatedButton(
            style: ElevatedButton.styleFrom(backgroundColor: MseColors.red),
            onPressed: () => Navigator.pushNamed(context, Routes.emergency),
            child: Text(s.t('openRoute')),
          ),
        ],
      ]),
    );
  }
}
