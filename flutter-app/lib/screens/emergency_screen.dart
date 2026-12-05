import 'package:flutter/material.dart';

import '../app.dart';
import '../models/evacuation_route.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';
import '../widgets/common.dart';
import '../widgets/demo_controls.dart';
import '../widgets/floor_plan_view.dart';
import 'fire_alert_screen.dart';

/// Emergency Mode and Evacuation Route — Function 4.
///
/// Uses the last selected location, highlights the simulated hazard area on
/// the original floor plan and shows the PREDEFINED demonstration route for
/// the scenario. Shows "Location Unknown" when no room is saved and
/// "No Route Available" (with no route drawn) when the scenario has no valid
/// predefined route from that room. Not validated for real-world evacuation.
class EmergencyScreen extends StatelessWidget {
  const EmergencyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    final route = app.route;
    final room = app.room;
    final at = app.fireStartedAt;
    return Scaffold(
      key: const Key('emergencyMode'),
      backgroundColor: Colors.white,
      appBar: MseAppBar(
        title: s.t('emergencyMode'),
        leadingDot: MseColors.red,
        showBack: false,
        actions: [
          const LanguageButton(),
          HeaderIconButton(
            key: const Key('emergencyHome'),
            tooltip: s.t('home'),
            icon: Icons.home_outlined,
            onPressed: () => goRoot(context, Routes.dashboard),
          ),
        ],
      ),
      body: ListView(padding: const EdgeInsets.fromLTRB(20, 4, 20, 28), children: [
        if (app.isFire) ...[
          _FireHero(at: at),
          const SizedBox(height: 12),
          _BigRedButton(
            icon: Icons.call_rounded,
            label: s.t('callCivil'),
            onPressed: () => showCivilDefenseDialog(context),
          ),
          const SizedBox(height: 14),
        ],
        MseCard(
          padding: const EdgeInsets.all(10),
          child: FloorPlanView(
            key: const Key('emergencyPlan'),
            arabic: app.isArabic,
            user: room,
            selected: room,
            hazard: app.hazardRoom,
            route: route.hasRoute ? route : null,
          ),
        ),
        const SizedBox(height: 10),
        _Legend(),
        const SizedBox(height: 14),
        if (room != null) MseCard(
          child: Row(children: [
            const IconTile(Icons.my_location_rounded, color: MseColors.blue, bg: MseColors.blueSoft),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(s.t('myLocation'), style: const TextStyle(fontSize: 12.5, color: MseColors.muted, fontWeight: FontWeight.w600)),
                Text(s.room(room),
                    key: const Key('emergencyLocation'),
                    style: const TextStyle(fontSize: 16.5, fontWeight: FontWeight.w800)),
              ]),
            ),
            Flexible(
              child: TextButton(
                key: const Key('changeLocation'),
                onPressed: () => Navigator.pushNamed(context, Routes.selectLocation),
                child: Text(s.t('changeLocation'), textAlign: TextAlign.end),
              ),
            ),
          ]),
        ),
        const SizedBox(height: 12),
        _RoutePanel(route: route),
        const SizedBox(height: 18),
        OutlinedButton.icon(
          key: const Key('endSimulation'),
          onPressed: () async {
            await context.appRead.endSimulation();
            if (context.mounted) goRoot(context, Routes.dashboard);
          },
          icon: const Icon(Icons.stop_circle_outlined),
          label: Text(s.t('endSimulation')),
        ),
        const SizedBox(height: 8),
        const Center(child: DemoControlsButton()),
      ]),
    );
  }
}

/// Red gradient status card of the original Emergency Mode screen.
class _FireHero extends StatelessWidget {
  const _FireHero({required this.at});
  final DateTime? at;

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    const white = TextStyle(color: Colors.white);
    return Container(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        gradient: const LinearGradient(
            begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [MseColors.redLight, MseColors.redDark]),
        boxShadow: const [BoxShadow(color: Color(0x4DB42318), blurRadius: 30, offset: Offset(0, 14))],
      ),
      clipBehavior: Clip.antiAlias,
      child: Stack(children: [
        PositionedDirectional(
          end: -24,
          top: -24,
          child: Container(
              width: 120, height: 120, decoration: const BoxDecoration(color: Color(0x14FFFFFF), shape: BoxShape.circle)),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(18, 16, 18, 16),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [
              Container(
                width: 50,
                height: 50,
                decoration: BoxDecoration(color: const Color(0x2EFFFFFF), borderRadius: BorderRadius.circular(17)),
                child: const Icon(Icons.local_fire_department_rounded, color: Colors.white, size: 28),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Wrap(spacing: 8, runSpacing: 4, crossAxisAlignment: WrapCrossAlignment.center, children: [
                    Text(s.t('homeStatus'), style: white.copyWith(fontSize: 12, fontWeight: FontWeight.w700)),
                    const DemoBadge(onRed: true),
                  ]),
                  Text(s.t('fireRisk'), style: white.copyWith(fontSize: 23, fontWeight: FontWeight.w800, height: 1.35)),
                ]),
              ),
            ]),
            const SizedBox(height: 10),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
              decoration: BoxDecoration(color: const Color(0x26FFFFFF), borderRadius: BorderRadius.circular(13)),
              child: Row(children: [
                const Icon(Icons.place_outlined, size: 16, color: Colors.white),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(s.statusSub(app.scenario),
                      key: const Key('emergencyHazard'),
                      style: white.copyWith(fontSize: 13.5, fontWeight: FontWeight.w700)),
                ),
                if (at != null)
                  Text('${s.t('since')} ${clock(at!)}', style: white.copyWith(fontSize: 12)),
              ]),
            ),
            const SizedBox(height: 10),
            Text(s.t('simulatedGuidance'), style: white.copyWith(fontSize: 11.5, height: 1.4)),
          ]),
        ),
      ]),
    );
  }
}

class _BigRedButton extends StatelessWidget {
  const _BigRedButton({required this.icon, required this.label, required this.onPressed});
  final IconData icon;
  final String label;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) => DecoratedBox(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(18),
          boxShadow: const [BoxShadow(color: Color(0x47B42318), blurRadius: 22, offset: Offset(0, 10))],
        ),
        child: Material(
          color: MseColors.redDark,
          borderRadius: BorderRadius.circular(18),
          clipBehavior: Clip.antiAlias,
          child: InkWell(
            onTap: onPressed,
            child: Container(
              constraints: const BoxConstraints(minHeight: 58),
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
              child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                Container(
                  width: 34,
                  height: 34,
                  decoration: const BoxDecoration(color: Color(0x2EFFFFFF), shape: BoxShape.circle),
                  child: Icon(icon, color: Colors.white, size: 19),
                ),
                const SizedBox(width: 12),
                Flexible(
                  child: Text(label,
                      style: const TextStyle(color: Colors.white, fontSize: 16.5, fontWeight: FontWeight.w800)),
                ),
              ]),
            ),
          ),
        ),
      );
}

class _RoutePanel extends StatelessWidget {
  const _RoutePanel({required this.route});
  final EvacuationRoute route;

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    switch (route.state) {
      case RouteState.unknown:
        return MseCard(
          key: const Key('routeUnknown'),
          borderColor: MseColors.blue,
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(s.t('locationUnknown'),
                style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800, color: MseColors.blue)),
            const SizedBox(height: 4),
            Text(s.t('selectLocationHint')),
            const SizedBox(height: 10),
            ElevatedButton(
              key: const Key('unknownSelectLocation'),
              style: ElevatedButton.styleFrom(backgroundColor: MseColors.blue),
              onPressed: () => Navigator.pushNamed(context, Routes.selectLocation),
              child: Text(s.t('selectLocation')),
            ),
          ]),
        );
      case RouteState.none:
        return MseCard(
          key: const Key('routeNone'),
          color: MseColors.redSoft,
          borderColor: MseColors.red,
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(s.t('noRoute'),
                style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800, color: MseColors.redDark)),
            const SizedBox(height: 4),
            Text(s.t('noRouteBody')),
          ]),
        );
      case RouteState.ok:
        final labels = [for (final r in route.steps) s.room(r), s.exit(route.exit!)];
        return MseCard(
          key: const Key('routeOk'),
          borderColor: MseColors.greenLine,
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(s.t('recommendedRoute'), style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
            const SizedBox(height: 8),
            Wrap(spacing: 4, runSpacing: 6, crossAxisAlignment: WrapCrossAlignment.center, children: [
              for (var i = 0; i < labels.length; i++) ...[
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  decoration: BoxDecoration(
                    color: i == 0
                        ? MseColors.blueSoft
                        : i == labels.length - 1
                            ? MseColors.greenSoft
                            : const Color(0xFFF5F8F6),
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(labels[i],
                      style: TextStyle(
                          fontWeight: FontWeight.w700,
                          color: i == 0
                              ? MseColors.blue
                              : i == labels.length - 1
                                  ? MseColors.green
                                  : MseColors.ink)),
                ),
                if (i < labels.length - 1)
                  // arrow_forward mirrors automatically in RTL.
                  const Icon(Icons.arrow_forward, size: 16, color: MseColors.muted),
              ],
            ]),
            const SizedBox(height: 10),
            Text(s.t('routeNote'), style: const TextStyle(fontSize: 12, color: MseColors.muted)),
          ]),
        );
    }
  }
}

class _Legend extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final s = context.s;
    Widget item(Color c, String k) => Row(mainAxisSize: MainAxisSize.min, children: [
          Container(width: 12, height: 12, decoration: BoxDecoration(color: c, borderRadius: BorderRadius.circular(3))),
          const SizedBox(width: 4),
          Text(s.t(k), style: const TextStyle(fontSize: 12, color: MseColors.muted)),
        ]);
    return Wrap(spacing: 12, runSpacing: 4, children: [
      item(MseColors.greenBright, 'recommendedRoute'),
      item(MseColors.blue, 'selectedLocation'),
      item(const Color(0xFFE5483F), 'hazardArea'),
    ]);
  }
}
