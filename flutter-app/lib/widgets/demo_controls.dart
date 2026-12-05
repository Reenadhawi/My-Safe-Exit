import 'package:flutter/material.dart';

import '../app.dart';
import '../models/simulation.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';

/// Demo controls for testing the application states (simulation only; they
/// replace the physical sensors / ESP32 that are future work).
class DemoControlsButton extends StatelessWidget {
  const DemoControlsButton({super.key});

  @override
  Widget build(BuildContext context) {
    return TextButton.icon(
      key: const Key('demoControls'),
      onPressed: () => showDemoControls(context),
      icon: const Icon(Icons.science_outlined, color: MseColors.amber),
      label: Text(context.s.t('demoControls'),
          style: const TextStyle(color: MseColors.amber, fontWeight: FontWeight.w800)),
    );
  }
}

Future<void> showDemoControls(BuildContext context) {
  return showModalBottomSheet<void>(
    context: context,
    showDragHandle: true,
    builder: (sheet) {
      final s = sheet.s;
      final app = sheet.app;
      Widget item(Key key, IconData i, String label, Color c, Future<void> Function() run) => ListTile(
            key: key,
            leading: Icon(i, color: c),
            title: Text(label, style: const TextStyle(fontWeight: FontWeight.w700)),
            onTap: () async {
              Navigator.pop(sheet);
              await run();
            },
          );
      return SafeArea(
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          Text(s.t('demoControls'), style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
          const SizedBox(height: 4),
          item(const Key('simKitchen'), Icons.local_fire_department, s.t('simKitchen'), MseColors.red,
              () => app.triggerFire(SimScenario.fireKitchen)),
          item(const Key('simHall'), Icons.local_fire_department_outlined, s.t('simHall'), MseColors.red,
              () => app.triggerFire(SimScenario.fireHallway)),
          item(const Key('simClearLocation'), Icons.location_off_outlined, s.t('simClearLocation'), MseColors.blue,
              app.clearLocation),
          item(const Key('simNormal'), Icons.verified_user_outlined, s.t('simNormal'), MseColors.green, () async {
            await app.endSimulation();
            if (context.mounted) goRoot(context, Routes.dashboard);
          }),
          const SizedBox(height: 8),
        ]),
      );
    },
  );
}
