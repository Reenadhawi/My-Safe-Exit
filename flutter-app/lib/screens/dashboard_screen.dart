import 'package:flutter/material.dart';

import '../app.dart';
import '../models/simulation.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';
import '../widgets/common.dart';
import '../widgets/demo_controls.dart';
import '../widgets/floor_plan_view.dart';

/// Home Dashboard — Function 1 (home status monitoring) with mock sensors,
/// plus entry points to location, floor plan, route and settings.
class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    final fire = app.isFire;
    return Scaffold(
      appBar: MseAppBar(
        eyebrow: s.t('appName'),
        title: app.homeName,
        titleKey: const Key('homeName'),
        showBack: false,
        actions: [
          const LanguageButton(),
          HeaderIconButton(
              tooltip: s.t('settings'),
              icon: Icons.settings_outlined,
              onPressed: () => Navigator.pushNamed(context, Routes.settings)),
        ],
      ),
      body: ListView(
        key: const Key('dashboard'),
        padding: const EdgeInsets.fromLTRB(20, 6, 20, 28),
        children: [
          StatusCard(
              scenario: app.scenario,
              since: app.fireStartedAt,
              onTap: fire ? () => Navigator.pushNamed(context, Routes.emergency) : null),
          const SizedBox(height: 14),
          if (fire) ...[
            ElevatedButton.icon(
              key: const Key('dashOpenRoute'),
              style: ElevatedButton.styleFrom(backgroundColor: MseColors.redDark, minimumSize: const Size.fromHeight(58),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18))),
              onPressed: () => Navigator.pushNamed(context, Routes.emergency),
              icon: const Icon(Icons.alt_route_rounded),
              label: Text(s.t('openRoute'), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
            ),
            const SizedBox(height: 14),
          ],
          NoticeBanner(s.t('mockNote')),
          const SizedBox(height: 14),
          _LocationCard(),
          SectionTitle(s.t('floorPlan'), trailing: s.t('roomsExits')),
          MseCard(
            padding: const EdgeInsets.all(10),
            onTap: () => Navigator.pushNamed(context, Routes.floorPlan),
            child: FloorPlanView(
              arabic: app.isArabic,
              user: app.room,
              hazard: app.hazardRoom,
            ),
          ),
          SectionTitle(s.t('sensorStatus'), trailing: '${app.sensors.length}'),
          MseCard(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
            child: Column(children: [
              for (var i = 0; i < app.sensors.length; i++) ...[
                if (i > 0) const Divider(height: 1, color: MseColors.border),
                _SensorRow(app.sensors[i]),
              ],
            ]),
          ),
          const SizedBox(height: 16),
          Row(children: [
            Expanded(
              child: _QuickTile(
                  icon: Icons.group_outlined,
                  label: s.t('members'),
                  onTap: () => Navigator.pushNamed(context, Routes.members)),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: _QuickTile(
                  icon: Icons.qr_code_2_rounded,
                  label: s.t('guestAccess'),
                  onTap: () => Navigator.pushNamed(context, Routes.guestAccess)),
            ),
          ]),
          const SizedBox(height: 16),
          const Center(child: DemoControlsButton()),
        ],
      ),
    );
  }
}

class _QuickTile extends StatelessWidget {
  const _QuickTile({required this.icon, required this.label, required this.onTap});
  final IconData icon;
  final String label;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => MseCard(
        onTap: onTap,
        padding: const EdgeInsets.all(14),
        child: Row(children: [
          IconTile(icon, size: 38),
          const SizedBox(width: 10),
          Expanded(
              child: Text(label,
                  maxLines: 2, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w800))),
        ]),
      );
}

class _LocationCard extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    final room = app.room;
    return MseCard(
      child: Row(children: [
        const IconTile(Icons.my_location_rounded, color: MseColors.blue, bg: MseColors.blueSoft),
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(s.t('myLocation'), style: const TextStyle(fontSize: 12.5, color: MseColors.muted, fontWeight: FontWeight.w600)),
            Text(room == null ? s.t('selectLocationHint') : s.room(room),
                key: const Key('dashLocation'),
                style: TextStyle(
                    fontSize: room == null ? 13.5 : 16.5,
                    fontWeight: room == null ? FontWeight.w600 : FontWeight.w800)),
          ]),
        ),
        Flexible(
          child: TextButton(
            key: const Key('dashChangeLocation'),
            onPressed: () => Navigator.pushNamed(context, Routes.selectLocation),
            child: Text(room == null ? s.t('selectLocation') : s.t('changeLocation'), textAlign: TextAlign.end),
          ),
        ),
      ]),
    );
  }
}

class _SensorRow extends StatelessWidget {
  const _SensorRow(this.x);
  final Sensor x;

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final high = x.level == SensorLevel.high;
    final fg = high ? MseColors.redDark : MseColors.green;
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 11),
      child: Row(children: [
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
          decoration: BoxDecoration(color: fg, borderRadius: BorderRadius.circular(999)),
          child: Text(x.id, textDirection: TextDirection.ltr, style: const TextStyle(color: Colors.white, fontSize: 11.5, fontWeight: FontWeight.w800)),
        ),
        const SizedBox(width: 10),
        Expanded(
          child: Text('${s.sensorKind(x.kind)} · ${s.room(x.room)}',
              style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600)),
        ),
        const SizedBox(width: 8),
        Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
          Text('${x.value} ${x.unit}',
              textDirection: TextDirection.ltr,
              style: TextStyle(fontSize: 14, fontWeight: FontWeight.w800, color: high ? fg : MseColors.ink)),
          Text(high ? s.t('fireRisk') : s.t('normal'),
              style: TextStyle(fontSize: 11.5, fontWeight: FontWeight.w700, color: fg)),
        ]),
      ]),
    );
  }
}
