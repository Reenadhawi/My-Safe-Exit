import 'dart:async';

import 'package:flutter/material.dart';

import '../app.dart';
import '../state/app_scope.dart';
import '../theme/mse_theme.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key, required this.delay});
  final Duration delay;

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _timer = Timer(widget.delay, () {
      if (!mounted) return;
      goRoot(context, Routes.startTarget(context.appRead));
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final s = context.s;
    return Scaffold(
      backgroundColor: Colors.white,
      body: Center(
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          Image.asset('assets/images/logo-full.png', width: 200, semanticLabel: s.t('appName')),
          const SizedBox(height: 16),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 32),
            child: Text(s.t('tagline'),
                textAlign: TextAlign.center,
                style: const TextStyle(fontSize: 15, color: MseColors.muted, fontWeight: FontWeight.w600)),
          ),
        ]),
      ),
    );
  }
}
