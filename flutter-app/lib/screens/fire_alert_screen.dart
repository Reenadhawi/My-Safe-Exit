import 'package:flutter/material.dart';

import '../app.dart';
import '../models/simulation.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';
import '../widgets/common.dart';

/// Fire Alert — Function 3. Shown when a simulated fire-risk event starts.
/// Identifies the affected room and gives access to Emergency Mode.
class FireAlertScreen extends StatelessWidget {
  const FireAlertScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    final hz = app.hazardRoom;
    final high = app.sensors.where((x) => x.level == SensorLevel.high).toList();
    final at = app.fireStartedAt;
    return Scaffold(
      key: const Key('fireAlert'),
      backgroundColor: MseColors.redDark,
      appBar: MseAppBar(
        title: s.t('fireAlert'),
        onRed: true,
        actions: const [LanguageButton(color: Colors.white)],
      ),
      body: DecoratedBox(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
              begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [MseColors.redDark, MseColors.redLight]),
        ),
        child: ListView(padding: const EdgeInsets.fromLTRB(20, 12, 20, 28), children: [
          const SizedBox(height: 8),
          Center(
            child: Container(
              width: 112,
              height: 112,
              decoration: const BoxDecoration(color: Color(0x26FFFFFF), shape: BoxShape.circle),
              child: const Icon(Icons.local_fire_department_rounded, size: 64, color: Colors.white),
            ),
          ),
          const SizedBox(height: 8),
          Wrap(alignment: WrapAlignment.center, crossAxisAlignment: WrapCrossAlignment.center, spacing: 8, children: [
            Text(s.t('fireRisk'),
                key: const Key('fireAlertTitle'),
                style: const TextStyle(color: Colors.white, fontSize: 30, fontWeight: FontWeight.w800)),
            const DemoBadge(onRed: true),
          ]),
          const SizedBox(height: 6),
          if (hz != null)
            Text(s.statusSub(app.scenario),
                key: const Key('affectedRoom'),
                textAlign: TextAlign.center,
                style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w700)),
          if (at != null)
            Text('${s.t('since')} ${clock(at)}',
                textAlign: TextAlign.center, style: const TextStyle(color: Color(0xE6FFFFFF))),
          const SizedBox(height: 14),
          if (high.isNotEmpty)
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
              decoration: BoxDecoration(color: const Color(0x24FFFFFF), borderRadius: BorderRadius.circular(16)),
              child: Column(children: [
                for (final x in high)
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 3),
                    child: Text('${x.id} · ${s.sensorKind(x.kind)}: ${x.value} ${x.unit}',
                        textAlign: TextAlign.center,
                        style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700)),
                  ),
              ]),
            ),
          const SizedBox(height: 18),
          NoticeBanner(s.t('simulatedGuidance'),
              icon: Icons.warning_amber_rounded, color: Colors.white, bg: const Color(0x33FFFFFF)),
          const SizedBox(height: 18),
          ElevatedButton.icon(
            key: const Key('openEmergency'),
            style: ElevatedButton.styleFrom(
                backgroundColor: Colors.white,
                foregroundColor: MseColors.redDark,
                minimumSize: const Size.fromHeight(58),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
                textStyle: const TextStyle(fontSize: 16.5, fontWeight: FontWeight.w800)),
            onPressed: () => goRoot(context, Routes.emergency),
            icon: const Icon(Icons.alt_route),
            label: Text(s.t('openRoute')),
          ),
          const SizedBox(height: 10),
          OutlinedButton.icon(
            style: OutlinedButton.styleFrom(foregroundColor: Colors.white, side: const BorderSide(color: Colors.white)),
            onPressed: () => showCivilDefenseDialog(context),
            icon: const Icon(Icons.call),
            label: Text(s.t('callCivil')),
          ),
          TextButton(
            onPressed: () => goRoot(context, Routes.dashboard),
            child: Text(s.t('home'), style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700)),
          ),
        ]),
      ),
    );
  }
}

/// Simulated call dialog (original k313–k315). No real call is placed.
Future<void> showCivilDefenseDialog(BuildContext context) {
  final s = context.s;
  return showDialog<void>(
    context: context,
    builder: (d) => AlertDialog(
      backgroundColor: Colors.white,
      surfaceTintColor: Colors.white,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
      icon: const Icon(Icons.call_rounded, color: MseColors.redDark),
      title: Text(s.t('callCivilQ')),
      content: Text(s.t('callCivilNote')),
      actions: [
        TextButton(onPressed: () => Navigator.pop(d), child: Text(s.t('cancel'))),
        FilledButton(
          style: FilledButton.styleFrom(backgroundColor: MseColors.red),
          onPressed: () => Navigator.pop(d),
          child: Text(s.t('simulatedCall')),
        ),
      ],
    ),
  );
}
