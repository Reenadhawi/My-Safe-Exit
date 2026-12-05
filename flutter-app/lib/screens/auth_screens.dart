import 'package:flutter/material.dart';

import '../app.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';
import '../widgets/common.dart';

/// Welcome, Create Account and Log In.
/// UI-only: input is checked for format, but no account is created, stored
/// or verified (production authentication is future work). Passwords are
/// never saved.
class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    Widget feat(IconData i, String a, String b) => Padding(
          padding: const EdgeInsets.only(bottom: 10),
          child: MseCard(
            child: Row(children: [
              Container(
                width: 42,
                height: 42,
                decoration: BoxDecoration(color: MseColors.greenSoft, borderRadius: BorderRadius.circular(12)),
                child: Icon(i, color: MseColors.green),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(s.t(a), style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15)),
                  Text(s.t(b), style: const TextStyle(color: MseColors.muted, fontSize: 13)),
                ]),
              ),
            ]),
          ),
        );
    return Scaffold(
      appBar: const MseAppBar(title: '', showBack: false, actions: [LanguageButton()]),
      body: SafeArea(
        child: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
          Center(child: Image.asset('assets/images/logo-full.png', height: 120)),
          const SizedBox(height: 12),
          Text(s.t('welcomeTitle'),
              textAlign: TextAlign.center, style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w800)),
          const SizedBox(height: 6),
          Text(s.t('welcomeSub'),
              textAlign: TextAlign.center, style: const TextStyle(fontSize: 14.5, color: MseColors.muted)),
          const SizedBox(height: 20),
          feat(Icons.sensors, 'feat1', 'feat1s'),
          feat(Icons.map_outlined, 'feat2', 'feat2s'),
          feat(Icons.alt_route, 'feat3', 'feat3s'),
          const SizedBox(height: 12),
          ElevatedButton(
              key: const Key('getStarted'),
              onPressed: () => Navigator.pushNamed(context, Routes.createAccount),
              child: Text(s.t('getStarted'))),
          const SizedBox(height: 10),
          OutlinedButton(
              key: const Key('welcomeLogIn'),
              onPressed: () => Navigator.pushNamed(context, Routes.logIn),
              child: Text(s.t('logIn'))),
        ]),
      ),
    );
  }
}

String? _required(String? v, String msg) => (v == null || v.trim().isEmpty) ? msg : null;
String? _email(String? v, String msg) =>
    _required(v, msg) ?? (RegExp(r'^[^@\s]+@[^@\s]+\.[^@\s]+$').hasMatch(v!.trim()) ? null : msg);

class CreateAccountScreen extends StatefulWidget {
  const CreateAccountScreen({super.key});
  @override
  State<CreateAccountScreen> createState() => _CreateAccountScreenState();
}

class _CreateAccountScreenState extends State<CreateAccountScreen> {
  final _form = GlobalKey<FormState>();
  final _name = TextEditingController();
  final _email2 = TextEditingController();
  final _pw = TextEditingController();

  @override
  void dispose() {
    _name.dispose();
    _email2.dispose();
    _pw.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final req = s.t('required');
    return Scaffold(
      appBar: MseAppBar(title: s.t('createAccount'), actions: const [LanguageButton()]),
      body: Form(
        key: _form,
        child: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
          Text(s.t('createAccountTitle'), style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
          Text(s.t('createAccountSub'), style: const TextStyle(color: MseColors.muted)),
          const SizedBox(height: 12),
          const UiOnlyBanner(auth: true),
          const SizedBox(height: 16),
          TextFormField(
              controller: _name,
              decoration: InputDecoration(labelText: s.t('fullName')),
              validator: (v) => _required(v, req)),
          const SizedBox(height: 12),
          TextFormField(
              controller: _email2,
              keyboardType: TextInputType.emailAddress,
              decoration: InputDecoration(labelText: s.t('email')),
              validator: (v) => _email(v, req)),
          const SizedBox(height: 12),
          TextFormField(
              controller: _pw,
              obscureText: true,
              decoration: InputDecoration(labelText: s.t('password')),
              validator: (v) => (v == null || v.length < 8) ? req : null),
          const SizedBox(height: 20),
          ElevatedButton(
            onPressed: () async {
              if (!_form.currentState!.validate()) return;
              await context.appRead.signIn(name: _name.text);
              if (context.mounted) goRoot(context, Routes.setup);
            },
            child: Text(s.t('createAccount')),
          ),
          TextButton(
              onPressed: () => Navigator.pushReplacementNamed(context, Routes.logIn), child: Text(s.t('logIn'))),
        ]),
      ),
    );
  }
}

class LogInScreen extends StatefulWidget {
  const LogInScreen({super.key});
  @override
  State<LogInScreen> createState() => _LogInScreenState();
}

class _LogInScreenState extends State<LogInScreen> {
  final _form = GlobalKey<FormState>();
  final _email2 = TextEditingController();
  final _pw = TextEditingController();

  @override
  void dispose() {
    _email2.dispose();
    _pw.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    final req = s.t('required');
    return Scaffold(
      appBar: MseAppBar(title: s.t('logIn'), actions: const [LanguageButton()]),
      body: Form(
        key: _form,
        child: ListView(padding: const EdgeInsets.fromLTRB(20, 6, 20, 28), children: [
          Text(s.t('welcomeBack'), style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
          Text(s.t('logInSub'), style: const TextStyle(color: MseColors.muted)),
          const SizedBox(height: 12),
          const UiOnlyBanner(auth: true),
          const SizedBox(height: 16),
          TextFormField(
              key: const Key('loginEmail'),
              controller: _email2,
              keyboardType: TextInputType.emailAddress,
              decoration: InputDecoration(labelText: s.t('email')),
              validator: (v) => _email(v, req)),
          const SizedBox(height: 12),
          TextFormField(
              key: const Key('loginPassword'),
              controller: _pw,
              obscureText: true,
              decoration: InputDecoration(labelText: s.t('password')),
              validator: (v) => _required(v, req)),
          const SizedBox(height: 20),
          ElevatedButton(
            key: const Key('loginSubmit'),
            onPressed: () async {
              if (!_form.currentState!.validate()) return;
              final app = context.appRead;
              await app.signIn();
              if (context.mounted) goRoot(context, Routes.startTarget(app));
            },
            child: Text(s.t('logIn')),
          ),
        ]),
      ),
    );
  }
}
