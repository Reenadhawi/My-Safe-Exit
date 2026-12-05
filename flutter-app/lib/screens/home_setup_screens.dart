import 'package:flutter/material.dart';

import '../app.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';
import '../widgets/common.dart';

/// Set Up Home, Create Home, Join Home and Home Ready.
/// UI-only: the home is stored locally as a demo value; no Home ID is
/// validated against a server (production database is future work).
class SetUpHomeScreen extends StatelessWidget {
  const SetUpHomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    Widget option(Key key, IconData i, String a, String b, String route) => Padding(
          padding: const EdgeInsets.only(bottom: 12),
          child: MseCard(
            key: key,
            onTap: () => Navigator.pushNamed(context, route),
            child: Row(children: [
              Container(
                width: 46,
                height: 46,
                decoration: BoxDecoration(color: MseColors.greenSoft, borderRadius: BorderRadius.circular(14)),
                child: Icon(i, color: MseColors.green),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(s.t(a), style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16.5)),
                  Text(s.t(b), style: const TextStyle(color: MseColors.muted, fontSize: 13)),
                ]),
              ),
              const Icon(Icons.chevron_right, color: Color(0xFF8C9A92)),
            ]),
          ),
        );
    return Scaffold(
      appBar: MseAppBar(title: s.t('setupTitle'), actions: const [LanguageButton()]),
      body: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
        Text('${s.ar ? 'مرحبًا، ' : 'Welcome, '}${app.userName}',
            style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
        const SizedBox(height: 16),
        option(const Key('setupCreate'), Icons.add_home_outlined, 'createHome', 'createHomeSub', Routes.createHome),
        option(const Key('setupJoin'), Icons.group_add_outlined, 'joinHome', 'joinHomeSub', Routes.joinHome),
      ]),
    );
  }
}

class CreateHomeScreen extends StatefulWidget {
  const CreateHomeScreen({super.key});
  @override
  State<CreateHomeScreen> createState() => _CreateHomeScreenState();
}

class _CreateHomeScreenState extends State<CreateHomeScreen> {
  final _form = GlobalKey<FormState>();
  final _name = TextEditingController();

  @override
  void dispose() {
    _name.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    return Scaffold(
      appBar: MseAppBar(title: s.t('createHome'), actions: const [LanguageButton()]),
      body: Form(
        key: _form,
        child: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
          const UiOnlyBanner(),
          const SizedBox(height: 16),
          TextFormField(
            controller: _name,
            decoration: InputDecoration(labelText: s.t('homeName'), hintText: s.ar ? 'مثال: منزل البقمي' : 'e.g. Albogami Residence'),
            validator: (v) => (v == null || v.trim().isEmpty) ? s.t('required') : null,
          ),
          const SizedBox(height: 12),
          InputDecorator(
            decoration: InputDecoration(labelText: s.t('homeId')),
            child: const Text('MSE-2614', textDirection: TextDirection.ltr),
          ),
          const SizedBox(height: 20),
          ElevatedButton(
            onPressed: () async {
              if (!_form.currentState!.validate()) return;
              await context.appRead.setHome(name: _name.text);
              if (context.mounted) goRoot(context, Routes.homeReady);
            },
            child: Text(s.t('createHomeBtn')),
          ),
        ]),
      ),
    );
  }
}

class JoinHomeScreen extends StatefulWidget {
  const JoinHomeScreen({super.key});
  @override
  State<JoinHomeScreen> createState() => _JoinHomeScreenState();
}

class _JoinHomeScreenState extends State<JoinHomeScreen> {
  final _form = GlobalKey<FormState>();

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    String? req(String? v) => (v == null || v.trim().isEmpty) ? s.t('required') : null;
    return Scaffold(
      appBar: MseAppBar(title: s.t('joinHomeTitle'), actions: const [LanguageButton()]),
      body: Form(
        key: _form,
        child: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
          Text(s.t('joinHomeHint'), style: const TextStyle(color: MseColors.muted)),
          const SizedBox(height: 12),
          const UiOnlyBanner(),
          const SizedBox(height: 16),
          TextFormField(decoration: InputDecoration(labelText: s.t('homeId')), validator: req),
          const SizedBox(height: 12),
          TextFormField(obscureText: true, decoration: InputDecoration(labelText: s.t('homePassword')), validator: req),
          const SizedBox(height: 20),
          ElevatedButton(
            onPressed: () async {
              if (!_form.currentState!.validate()) return;
              final app = context.appRead;
              await app.setHome();
              if (context.mounted) goRoot(context, Routes.startTarget(app));
            },
            child: Text(s.t('joinHomeBtn')),
          ),
        ]),
      ),
    );
  }
}

class HomeReadyScreen extends StatelessWidget {
  const HomeReadyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final app = context.app;
    Widget row(String k, String v) => Padding(
          padding: const EdgeInsets.symmetric(vertical: 6),
          child: Row(children: [
            Expanded(child: Text(s.t(k), style: const TextStyle(color: MseColors.muted))),
            const SizedBox(width: 12),
            Flexible(child: Text(v, textAlign: TextAlign.end, style: const TextStyle(fontWeight: FontWeight.w700))),
          ]),
        );
    return Scaffold(
      body: SafeArea(
        child: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
          const SizedBox(height: 24),
          const Icon(Icons.check_circle, color: MseColors.green, size: 72),
          const SizedBox(height: 8),
          Text(s.t('homeReady'), textAlign: TextAlign.center, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
          const SizedBox(height: 16),
          MseCard(
            child: Column(children: [
              row('homeName', app.homeName),
              row('homeId', 'MSE-2614'),
              row('homeOwner', app.userName),
              row('floorPlan', s.t('planApproved')),
            ]),
          ),
          const SizedBox(height: 20),
          ElevatedButton(
              onPressed: () => goRoot(context, Routes.startTarget(app)), child: Text(s.t('goDashboard'))),
        ]),
      ),
    );
  }
}
