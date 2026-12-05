import 'package:flutter/material.dart';

import '../app.dart';
import '../state/app_scope.dart';
import '../state/app_state.dart';
import '../theme/mse_theme.dart';
import '../widgets/common.dart';

/// Members & Permissions — UI-only (production permission management is
/// future work). Names are the demo members of the original prototype;
/// each person keeps a fixed avatar colour.
class MembersScreen extends StatelessWidget {
  const MembersScreen({super.key});

  static const _palette = [
    [Color(0xFFE7F5EC), Color(0xFF0B5A1E)],
    [Color(0xFFE8F1FB), Color(0xFF1D5FD3)],
    [Color(0xFFF3ECFB), Color(0xFF6D3FB5)],
    [Color(0xFFFDF0E7), Color(0xFFB54708)],
    [Color(0xFFEAF4F1), Color(0xFF0E7A66)],
  ];

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    final people = <(String, String, bool)>[
      (app.userName, s.ar ? 'رينا البقمي' : 'Reena Albogami', true),
      ('Rolan', 'رولان', false),
      ('Hanan', 'حنان', false),
      ('Haneen', 'حنين', false),
      ('Mashael', 'مشاعل', false),
    ];
    final perms = ['Home status', 'Sensors', 'Floor plan', 'Location selection', 'Alerts & route'];
    final permsAr = ['حالة المنزل', 'الحساسات', 'المخطط', 'تحديد الموقع', 'التنبيهات والمسار'];
    return Scaffold(
      appBar: MseAppBar(title: s.t('membersPermissions'), actions: const [LanguageButton()]),
      body: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
        const UiOnlyBanner(),
        SectionTitle(app.homeName),
        MseCard(
          padding: const EdgeInsets.symmetric(vertical: 4),
          child: Column(children: [
            for (var i = 0; i < people.length; i++)
              ListTile(
                leading: CircleAvatar(
                  backgroundColor: _palette[i % _palette.length][0],
                  child: Text((s.ar ? people[i].$2 : people[i].$1).characters.first,
                      style: TextStyle(color: _palette[i % _palette.length][1], fontWeight: FontWeight.w800)),
                ),
                title: Text(i == 0 ? app.userName : (s.ar ? people[i].$2 : people[i].$1),
                    style: const TextStyle(fontWeight: FontWeight.w700)),
                subtitle: Text(people[i].$3 ? s.t('homeOwner') : s.t('members')),
                trailing: people[i].$3
                    ? null
                    : TextButton(onPressed: null, child: Text(s.ar ? 'إزالة' : 'Remove')),
              ),
          ]),
        ),
        SectionTitle(s.ar ? 'صلاحيات العضو' : 'Member permissions'),
        MseCard(
          child: Column(children: [
            for (var i = 0; i < perms.length; i++)
              Row(children: [
                const Icon(Icons.check_circle, size: 18, color: MseColors.green),
                const SizedBox(width: 8),
                Expanded(child: Text(s.ar ? permsAr[i] : perms[i])),
              ]),
          ]),
        ),
      ]),
    );
  }
}

/// Guest Access — UI-only (production guest access is future work).
class GuestAccessScreen extends StatefulWidget {
  const GuestAccessScreen({super.key});
  @override
  State<GuestAccessScreen> createState() => _GuestAccessScreenState();
}

class _GuestAccessScreenState extends State<GuestAccessScreen> {
  int _dur = 0;

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final opts = s.ar ? ['ساعة', '3 ساعات', 'يوم', 'مدة مخصصة'] : ['1 hour', '3 hours', '1 day', 'Custom duration'];
    return Scaffold(
      appBar: MseAppBar(title: s.t('guestAccess'), actions: const [LanguageButton()]),
      body: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
        const UiOnlyBanner(),
        SectionTitle(s.t('newGuestInvitation')),
        Text(s.t('accessDuration'), style: const TextStyle(color: MseColors.muted)),
        const SizedBox(height: 8),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (var i = 0; i < opts.length; i++)
            ChoiceChip(label: Text(opts[i]), selected: _dur == i, onSelected: (_) => setState(() => _dur = i)),
        ]),
        const SizedBox(height: 20),
        ElevatedButton.icon(
          onPressed: () => ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(s.t('uiOnly')))),
          icon: const Icon(Icons.qr_code_2),
          label: Text(s.t('generateQr')),
        ),
      ]),
    );
  }
}

/// Settings. Language selection is functional (Function 5); the other
/// entries are UI-only previews.
class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    Widget langTile(AppLanguage l, String label) => ListTile(
          key: Key('lang-${l.name}'),
          onTap: () => context.appRead.setLanguage(l),
          title: Text(label, style: const TextStyle(fontWeight: FontWeight.w700)),
          trailing: app.language == l
              ? const Icon(Icons.check_circle, color: MseColors.green)
              : const Icon(Icons.circle_outlined, color: MseColors.border),
        );
    return Scaffold(
      appBar: MseAppBar(title: s.t('settings'), actions: const [LanguageButton()]),
      body: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
        MseCard(
          child: Row(children: [
            CircleAvatar(
              radius: 26,
              backgroundColor: MseColors.greenSoft,
              child: Text(app.userName.characters.first,
                  style: const TextStyle(color: MseColors.green, fontWeight: FontWeight.w800, fontSize: 20)),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(app.userName, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
                Text('${app.homeName} · ${s.t('homeOwner')}', style: const TextStyle(color: MseColors.muted)),
              ]),
            ),
          ]),
        ),
        SectionTitle(s.t('language')),
        MseCard(
          padding: EdgeInsets.zero,
          child: Column(children: [
            langTile(AppLanguage.en, 'English'),
            langTile(AppLanguage.ar, 'العربية'),
          ]),
        ),
        SectionTitle(s.ar ? 'عام' : 'General'),
        MseCard(
          padding: EdgeInsets.zero,
          child: Column(children: [
            ListTile(
                leading: const Icon(Icons.group_outlined),
                title: Text(s.t('membersPermissions')),
                onTap: () => Navigator.pushNamed(context, Routes.members)),
            ListTile(
                leading: const Icon(Icons.qr_code_2),
                title: Text(s.t('guestAccess')),
                onTap: () => Navigator.pushNamed(context, Routes.guestAccess)),
            ListTile(
                leading: const Icon(Icons.person_outline),
                title: Text(s.t('profile')),
                subtitle: Text(s.t('uiOnly'))),
            ListTile(
                leading: const Icon(Icons.info_outline),
                title: Text(s.t('about')),
                subtitle: Text(s.ar ? 'جامعة جدة · مشروع تخرج — 2026' : 'University of Jeddah · Graduation Project — 2026')),
          ]),
        ),
        const SizedBox(height: 16),
        OutlinedButton.icon(
          key: const Key('logOut'),
          style: OutlinedButton.styleFrom(foregroundColor: MseColors.redDark, side: const BorderSide(color: MseColors.redDark)),
          onPressed: () async {
            await context.appRead.signOut();
            if (context.mounted) goRoot(context, Routes.welcome);
          },
          icon: const Icon(Icons.logout),
          label: Text(s.t('logOut')),
        ),
      ]),
    );
  }
}
