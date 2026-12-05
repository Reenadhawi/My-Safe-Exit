import 'package:flutter/material.dart';

import '../models/room.dart';
import '../models/simulation.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';

/// Soft card shadow used by the original design
/// (0 1px 2px rgba(16,32,24,.05), 0 6px 20px rgba(16,32,24,.06)).
const List<BoxShadow> mseCardShadow = [
  BoxShadow(color: Color(0x0D102018), blurRadius: 2, offset: Offset(0, 1)),
  BoxShadow(color: Color(0x0F102018), blurRadius: 20, offset: Offset(0, 6)),
];

/// Maximum width of the mobile interface (logical pixels).
const double kMobileMaxWidth = 430;

/// Shows the app as a centred mobile-sized screen on wide (desktop) browsers
/// and uses the full width on phones. Dialogs, bottom sheets and snack bars
/// are inside the frame because the whole Navigator is wrapped.
class MobileFrame extends StatelessWidget {
  const MobileFrame({super.key, required this.child});
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(builder: (context, c) {
      if (!c.hasBoundedWidth || c.maxWidth <= kMobileMaxWidth + 24) return child;
      final mq = MediaQuery.of(context);
      return ColoredBox(
        key: const Key('desktopFrame'),
        color: MseColors.desktop,
        child: Center(
          child: Container(
            width: kMobileMaxWidth,
            height: c.maxHeight,
            decoration: const BoxDecoration(
              color: MseColors.page,
              boxShadow: [BoxShadow(color: Color(0x1A102018), blurRadius: 40, offset: Offset(0, 12))],
            ),
            clipBehavior: Clip.hardEdge,
            child: MediaQuery(
              data: mq.copyWith(size: Size(kMobileMaxWidth, c.maxHeight)),
              child: child,
            ),
          ),
        ),
      );
    });
  }
}

class MseCard extends StatelessWidget {
  const MseCard({
    super.key,
    required this.child,
    this.color = Colors.white,
    this.borderColor = MseColors.border,
    this.onTap,
    this.padding = const EdgeInsets.all(16),
    this.shadow = true,
  });
  final Widget child;
  final Color color;
  final Color borderColor;
  final VoidCallback? onTap;
  final EdgeInsets padding;
  final bool shadow;

  @override
  Widget build(BuildContext context) {
    final radius = BorderRadius.circular(22);
    return DecoratedBox(
      decoration: BoxDecoration(borderRadius: radius, boxShadow: shadow ? mseCardShadow : null),
      child: Material(
        color: color,
        shape: RoundedRectangleBorder(borderRadius: radius, side: BorderSide(color: borderColor)),
        clipBehavior: Clip.antiAlias,
        child: InkWell(onTap: onTap, child: Padding(padding: padding, child: child)),
      ),
    );
  }
}

/// Square 44×44 header button of the original design.
class HeaderIconButton extends StatelessWidget {
  const HeaderIconButton({super.key, required this.icon, required this.onPressed, this.tooltip, this.onRed = false});
  final IconData icon;
  final VoidCallback? onPressed;
  final String? tooltip;
  final bool onRed;

  @override
  Widget build(BuildContext context) {
    final btn = Material(
      color: onRed ? const Color(0x29FFFFFF) : MseColors.field,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(14),
          side: BorderSide(color: onRed ? const Color(0x40FFFFFF) : MseColors.border)),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onPressed,
        child: SizedBox(
            width: 44, height: 44, child: Icon(icon, size: 21, color: onRed ? Colors.white : MseColors.ink)),
      ),
    );
    return tooltip == null ? btn : Tooltip(message: tooltip!, child: btn);
  }
}

/// Header used on every screen: optional back button, left-aligned title
/// (20 px, extra bold) with optional subtitle, and square action buttons.
class MseAppBar extends StatelessWidget implements PreferredSizeWidget {
  const MseAppBar({
    super.key,
    required this.title,
    this.subtitle,
    this.eyebrow,
    this.actions = const [],
    this.showBack = true,
    this.leadingDot,
    this.onRed = false,
    this.titleKey,
  });

  final String title;
  final String? subtitle;
  final String? eyebrow;
  final List<Widget> actions;
  final bool showBack;
  final Color? leadingDot;
  final bool onRed;
  final Key? titleKey;

  @override
  Size get preferredSize => const Size.fromHeight(72);

  @override
  Widget build(BuildContext context) {
    final canPop = showBack && (ModalRoute.of(context)?.canPop ?? false);
    final fg = onRed ? Colors.white : MseColors.ink;
    return SafeArea(
      bottom: false,
      child: Container(
        height: 72,
        color: onRed ? MseColors.redDark : MseColors.page,
        padding: const EdgeInsets.fromLTRB(16, 10, 16, 8),
        child: Row(children: [
          if (canPop) ...[
            HeaderIconButton(
              // Same tooltip as Flutter's BackButton ("Back"), so it is announced
              // correctly and found by tester.pageBack().
              tooltip: MaterialLocalizations.of(context).backButtonTooltip,
              icon: Icons.arrow_back_rounded,
              onRed: onRed,
              onPressed: () => Navigator.maybePop(context),
            ),
            const SizedBox(width: 12),
          ],
          if (leadingDot != null) ...[
            Container(width: 9, height: 9, decoration: BoxDecoration(color: leadingDot, shape: BoxShape.circle)),
            const SizedBox(width: 8),
          ],
          Expanded(
            child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
              if (eyebrow != null)
                Text(eyebrow!,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: MseColors.greenMid)),
              Text(title,
                  key: titleKey,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(fontSize: eyebrow != null ? 17 : 20, fontWeight: FontWeight.w800, color: fg, height: 1.3)),
              if (subtitle != null)
                Text(subtitle!,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(fontSize: 12.5, color: onRed ? const Color(0xE6FFFFFF) : MseColors.muted)),
            ]),
          ),
          for (final a in actions) ...[const SizedBox(width: 8), a],
        ]),
      ),
    );
  }
}

/// "DEMO" tag used on every simulated value (original k119 / k151).
class DemoBadge extends StatelessWidget {
  const DemoBadge({super.key, this.onRed = false});
  final bool onRed;
  @override
  Widget build(BuildContext context) {
    return Container(
      height: 20,
      alignment: Alignment.center,
      padding: const EdgeInsets.symmetric(horizontal: 7),
      decoration: BoxDecoration(
        color: onRed ? const Color(0x38FFFFFF) : MseColors.amberSoft,
        borderRadius: BorderRadius.circular(6),
      ),
      child: Text(context.s.t('demo'),
          style: TextStyle(
              fontSize: 10,
              letterSpacing: 0.6,
              fontWeight: FontWeight.w800,
              color: onRed ? Colors.white : MseColors.amber)),
    );
  }
}

/// Small notice that marks mock data / simulated guidance / UI-only screens.
class NoticeBanner extends StatelessWidget {
  const NoticeBanner(this.text,
      {super.key, this.icon = Icons.info_outline_rounded, this.color = MseColors.amber, this.bg = MseColors.amberSoft});
  final String text;
  final IconData icon;
  final Color color;
  final Color bg;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(16)),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Padding(padding: const EdgeInsets.only(top: 1), child: Icon(icon, size: 18, color: color)),
        const SizedBox(width: 10),
        Expanded(
            child: Text(text,
                style: TextStyle(fontSize: 12.5, height: 1.4, fontWeight: FontWeight.w600, color: color))),
      ]),
    );
  }
}

class UiOnlyBanner extends StatelessWidget {
  const UiOnlyBanner({super.key, this.auth = false});
  final bool auth;
  @override
  Widget build(BuildContext context) => NoticeBanner(
        context.s.t(auth ? 'uiOnlyAuth' : 'uiOnly'),
        icon: Icons.visibility_outlined,
        color: MseColors.muted,
        bg: const Color(0xFFF1F4F2),
      );
}

/// Language button used in headers (Function 5).
class LanguageButton extends StatelessWidget {
  const LanguageButton({super.key, this.color});

  /// White variant on red backgrounds.
  final Color? color;

  @override
  Widget build(BuildContext context) {
    final onRed = color == Colors.white;
    return Material(
      color: onRed ? const Color(0x29FFFFFF) : MseColors.field,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(14),
          side: BorderSide(color: onRed ? const Color(0x40FFFFFF) : MseColors.border)),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        key: const Key('languageButton'),
        onTap: () => context.appRead.toggleLanguage(),
        child: Container(
          height: 44,
          padding: const EdgeInsets.symmetric(horizontal: 12),
          alignment: Alignment.center,
          child: Row(mainAxisSize: MainAxisSize.min, children: [
            Icon(Icons.language_rounded, size: 18, color: onRed ? Colors.white : MseColors.green),
            const SizedBox(width: 6),
            Text(context.s.t('langSwitch'),
                style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w800, color: onRed ? Colors.white : MseColors.green)),
          ]),
        ),
      ),
    );
  }
}

/// Home status hero card (Function 1): green gradient when Normal, red
/// gradient during a simulated fire risk — as in the original dashboard.
class StatusCard extends StatelessWidget {
  const StatusCard({super.key, required this.scenario, this.onTap, this.since});
  final SimScenario scenario;
  final VoidCallback? onTap;
  final DateTime? since;

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final fire = scenario.isFire;
    final colors = fire
        ? const [MseColors.redLight, MseColors.redDark]
        : const [MseColors.greenLight, MseColors.green];
    final shadow = fire ? const Color(0x52B42318) : const Color(0x400B5A1E);
    const white = TextStyle(color: Colors.white);
    return Container(
      key: const Key('statusCard'),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(26),
        gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: colors),
        boxShadow: [BoxShadow(color: shadow, blurRadius: 30, offset: const Offset(0, 14))],
      ),
      child: Material(
        type: MaterialType.transparency,
        child: InkWell(
          borderRadius: BorderRadius.circular(26),
          onTap: onTap,
          child: Stack(children: [
            PositionedDirectional(
              end: -30,
              top: -30,
              child: Container(
                  width: 150,
                  height: 150,
                  decoration: const BoxDecoration(color: Color(0x14FFFFFF), shape: BoxShape.circle)),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(18, 18, 18, 16),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [
                  Flexible(
                    child: Text(s.t('homeStatus'),
                        style: white.copyWith(fontSize: 12.5, fontWeight: FontWeight.w700)),
                  ),
                  const SizedBox(width: 8),
                  const DemoBadge(onRed: true),
                  const SizedBox(width: 8),
                  Expanded(
                    child: fire && since != null
                        ? Text('${s.t('since')} ${clock(since!)}',
                            textAlign: TextAlign.end, style: white.copyWith(fontSize: 12))
                        : const SizedBox.shrink(),
                  ),
                ]),
                const SizedBox(height: 14),
                Row(children: [
                  Container(
                    width: 58,
                    height: 58,
                    decoration: BoxDecoration(color: const Color(0x2EFFFFFF), borderRadius: BorderRadius.circular(20)),
                    child: Icon(fire ? Icons.local_fire_department_rounded : Icons.verified_user_outlined,
                        color: Colors.white, size: 30),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(s.statusTitle(scenario),
                          key: const Key('statusTitle'),
                          style: white.copyWith(fontSize: 27, fontWeight: FontWeight.w800, height: 1.3)),
                      Text(s.statusSub(scenario), style: white.copyWith(fontSize: 14, height: 1.45)),
                    ]),
                  ),
                ]),
                const SizedBox(height: 14),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                  decoration: BoxDecoration(color: const Color(0x24FFFFFF), borderRadius: BorderRadius.circular(14)),
                  child: Row(children: [
                    Icon(fire ? Icons.warning_amber_rounded : Icons.sensors_rounded, size: 16, color: Colors.white),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(fire ? s.t('simulatedGuidance') : s.t('sensorsConnected'),
                          style: white.copyWith(fontSize: 13, fontWeight: FontWeight.w600)),
                    ),
                  ]),
                ),
              ]),
            ),
          ]),
        ),
      ),
    );
  }
}

/// Room chips used by Location Selection (Function 2).
class RoomChips extends StatelessWidget {
  const RoomChips({super.key, required this.selected, required this.onPick});
  final Room? selected;
  final ValueChanged<Room> onPick;

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    return Wrap(spacing: 8, runSpacing: 8, children: [
      for (final r in Room.values)
        ChoiceChip(
          key: Key('roomChip-${roomIds[r]}'),
          label: Text(s.room(r)),
          selected: selected == r,
          onSelected: (_) => onPick(r),
          backgroundColor: Colors.white,
          selectedColor: MseColors.blueSoft,
          labelStyle: TextStyle(
              fontSize: 13.5, fontWeight: FontWeight.w700, color: selected == r ? MseColors.blue : MseColors.ink),
          side: BorderSide(color: selected == r ? MseColors.blue : MseColors.border, width: selected == r ? 1.5 : 1),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 6),
          showCheckmark: false,
        ),
    ]);
  }
}

class SectionTitle extends StatelessWidget {
  const SectionTitle(this.text, {super.key, this.trailing});
  final String text;
  final String? trailing;
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(top: 20, bottom: 10),
        child: Row(children: [
          Expanded(
              child: Text(text,
                  style: const TextStyle(fontSize: 16.5, fontWeight: FontWeight.w800, color: MseColors.ink))),
          if (trailing != null)
            Text(trailing!, style: const TextStyle(fontSize: 12.5, color: MseColors.muted)),
        ]),
      );
}

/// Rounded icon tile used at the start of list cards.
class IconTile extends StatelessWidget {
  const IconTile(this.icon, {super.key, this.color = MseColors.green, this.bg = MseColors.greenSoft, this.size = 44});
  final IconData icon;
  final Color color;
  final Color bg;
  final double size;
  @override
  Widget build(BuildContext context) => Container(
        width: size,
        height: size,
        decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(size * 0.32)),
        child: Icon(icon, color: color, size: size * 0.5),
      );
}

String twoDigits(int v) => v.toString().padLeft(2, '0');
String clock(DateTime t) => '${twoDigits(t.hour)}:${twoDigits(t.minute)}';
