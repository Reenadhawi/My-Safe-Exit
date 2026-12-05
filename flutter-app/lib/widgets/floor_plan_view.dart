import 'package:flutter/material.dart';

import '../models/evacuation_route.dart';
import '../models/room.dart';

/// Flutter port of the original floor plan (frontend-prototype/FloorPlan.dc.html).
/// Walls, windows, doors, exits, sensors and room positions use the same
/// coordinates as the original SVG (viewBox -52 42 1090 784). Nothing is
/// redesigned: no room, door or exit has been added, moved or reconnected.
class FloorPlanView extends StatelessWidget {
  const FloorPlanView({
    super.key,
    required this.arabic,
    this.user,
    this.hazard,
    this.route,
    this.selected,
    this.onPick,
  });

  final bool arabic;
  final Room? user;
  final Room? hazard;
  final EvacuationRoute? route;
  final Room? selected;
  final ValueChanged<Room>? onPick;

  static const double vbX = -52, vbY = 42, vbW = 1090, vbH = 784;

  /// Maps a tap in widget coordinates to a room (null when outside rooms).
  static Room? roomAt(Offset local, Size size) {
    final k = size.width / vbW;
    final p = Offset(local.dx / k + vbX, local.dy / k + vbY);
    for (final e in rooms.entries) {
      if (_path(e.value.floor).contains(p)) return e.key;
    }
    return null;
  }

  @override
  Widget build(BuildContext context) {
    final painter = _FloorPlanPainter(this);
    return Semantics(
      label: arabic ? 'مخطط المنزل: 7 غرف، مخرجان، 7 حساسات' : 'Home floor plan: 7 rooms, 2 exits, 7 sensors',
      child: AspectRatio(
        aspectRatio: vbW / vbH,
        child: LayoutBuilder(builder: (context, c) {
          final size = Size(c.maxWidth, c.maxWidth * vbH / vbW);
          return GestureDetector(
            key: const Key('floorPlan'),
            behavior: HitTestBehavior.opaque,
            onTapUp: onPick == null
                ? null
                : (d) {
                    final r = roomAt(d.localPosition, size);
                    if (r != null) onPick!(r);
                  },
            child: CustomPaint(size: size, painter: painter),
          );
        }),
      ),
    );
  }
}

Path _path(List<Offset> pts) => Path()..addPolygon(pts, true);

class _FloorPlanPainter extends CustomPainter {
  _FloorPlanPainter(this.v);
  final FloorPlanView v;

  static const wall = Color(0xFF0B5A1E);
  static const floor = Color(0xFFFAF7F1);
  static const exitFill = Color(0xFF0A5A1E);
  static const sensorGrey = Color(0xFF7A8781);
  static const red = Color(0xFFC8322B);

  @override
  void paint(Canvas canvas, Size size) {
    final k = size.width / FloorPlanView.vbW;
    canvas.save();
    canvas.scale(k);
    canvas.translate(-FloorPlanView.vbX, -FloorPlanView.vbY);
    final fill = Paint()..style = PaintingStyle.fill;

    canvas.drawRect(const Rect.fromLTWH(-52, 42, 1090, 784), fill..color = Colors.white);

    // Room floors and state overlays (hazard / warning / user / selected).
    for (final e in rooms.entries) {
      final p = _path(e.value.floor);
      canvas.drawPath(p, fill..color = floor);
      Color? over;
      if (v.hazard == e.key) {
        over = const Color(0x4DE5483F);
      } else if (v.user == e.key) {
        over = const Color(0x121F5FD6);
      }
      if (over != null) canvas.drawPath(p, fill..color = over);
    }

    // Hazard pulse (static).
    final hz = {Room.kitchen: const Offset(840, 570), Room.hall: const Offset(560, 385)}[v.hazard];
    if (hz != null) {
      canvas.drawCircle(hz, 70, fill..color = const Color(0x22D92D20));
      canvas.drawCircle(hz, 40, fill..color = const Color(0x59D92D20));
    }

    // Walls.
    const walls = [
      [68, 62, 937, 20], [985, 62, 20, 693], [68, 62, 20, 305], [68, 425, 20, 330],
      [68, 735, 427, 20], [608, 735, 397, 20], [438, 82, 19, 260], [640, 82, 17, 260],
      [88, 328, 264, 14], [415, 328, 23, 14], [457, 280, 108, 14], [628, 280, 12, 14],
      [657, 328, 25, 14], [745, 328, 240, 14], [88, 427, 200, 18], [345, 427, 80, 18],
      [642, 427, 90, 18], [790, 427, 195, 18], [375, 445, 15, 290], [695, 445, 15, 290],
    ];
    fill.color = wall;
    for (final w in walls) {
      canvas.drawRect(Rect.fromLTWH(w[0].toDouble(), w[1].toDouble(), w[2].toDouble(), w[3].toDouble()), fill);
    }

    // Windows.
    const windows = [[170, 68, 180], [515, 68, 70], [715, 68, 170], [160, 741, 175], [760, 741, 175]];
    final winStroke = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5
      ..color = const Color(0xFF9FB8AC);
    for (final w in windows) {
      final r = Rect.fromLTWH(w[0].toDouble(), w[1].toDouble(), w[2].toDouble(), 8);
      canvas.drawRect(r, fill..color = const Color(0xFFEEF4F1));
      canvas.drawRect(r, winStroke);
    }

    // Door swings: (hinge line end, arc start, arc end, radius, clockwise).
    final door = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2.5
      ..strokeCap = StrokeCap.round
      ..color = const Color(0xFF7C8C84);
    void swing(double hx, double hy, double lx, double ly, double ax, double ay, double r, bool cw) {
      canvas.drawLine(Offset(hx, hy), Offset(lx, ly), door);
      final p = Path()
        ..moveTo(ax, ay)
        ..arcToPoint(Offset(lx, ly), radius: Radius.circular(r), clockwise: cw);
      canvas.drawPath(p, door);
    }

    swing(415, 328, 415, 265, 352, 328, 63, true);
    swing(565, 280, 565, 217, 628, 280, 63, false);
    swing(682, 328, 682, 265, 745, 328, 63, false);
    swing(345, 445, 345, 502, 288, 445, 57, false);
    swing(732, 445, 732, 503, 790, 445, 58, true);
    // Exit 1 door: line then arc from (146,367) to (88,425).
    canvas.drawLine(const Offset(88, 367), const Offset(146, 367), door);
    canvas.drawPath(
        Path()
          ..moveTo(146, 367)
          ..arcToPoint(const Offset(88, 425), radius: const Radius.circular(58), clockwise: true),
        door);
    swing(495, 735, 495, 679, 551, 735, 56, false);
    swing(608, 735, 608, 679, 552, 735, 56, true);

    // Route (predefined demonstration route only).
    final route = v.route;
    if (route != null && route.hasRoute) {
      final path = Path()..addPolygon(route.points, false);
      final base = Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 22
        ..strokeCap = StrokeCap.round
        ..strokeJoin = StrokeJoin.round
        ..color = const Color(0x3816A34A);
      canvas.drawPath(path, base);
      canvas.drawPath(path, base..strokeWidth = 9..color = const Color(0xFF16A34A));
      final end = route.points.last;
      canvas.drawCircle(end, 13, fill..color = const Color(0xFF16A34A));
      canvas.drawCircle(
          end,
          13,
          Paint()
            ..style = PaintingStyle.stroke
            ..strokeWidth = 4
            ..color = Colors.white);
    }

    // Sensors (colour follows the simulated hazard, as in the prototype).
    final dc = <String, Color>{for (final id in _sensors.keys) id: sensorGrey};
    if (v.hazard == Room.kitchen) {
      dc['HD-01'] = red;
      dc['GD-01'] = red;
    }
    if (v.hazard == Room.hall) {
      dc['SD-03'] = red;
    }
    for (final e in _sensors.entries) {
      final c = e.value;
      final col = dc[e.key]!;
      canvas.drawCircle(c, 17, fill..color = Colors.white);
      canvas.drawCircle(
          c,
          17,
          Paint()
            ..style = PaintingStyle.stroke
            ..strokeWidth = 2.4
            ..color = col);
      canvas.drawCircle(c, 4, fill..color = col);
      _pill(canvas, e.key, c + const Offset(0, 34), col == sensorGrey ? exitFill : col);
    }

    // Exits.
    _exit(canvas, const Rect.fromLTWH(-36, 381, 100, 48), route?.exit == Exit.exit1 && route!.hasRoute);
    _exit(canvas, const Rect.fromLTWH(501, 758, 100, 48), route?.exit == Exit.exit2 && route!.hasRoute);
    _text(canvas, v.arabic ? 'مخرج 1' : 'Exit 1', const Offset(14, 458), 20, exitFill);
    _text(canvas, v.arabic ? 'مخرج 2' : 'Exit 2', const Offset(676, 782), 20, exitFill);

    // Selected room outline.
    if (v.selected != null) {
      canvas.drawPath(
          _path(rooms[v.selected]!.floor),
          Paint()
            ..style = PaintingStyle.stroke
            ..strokeWidth = 6
            ..color = const Color(0xFF1F5FD6));
    }

    // User location.
    if (v.user != null) {
      final u = rooms[v.user]!.anchor;
      canvas.drawCircle(u, 34, fill..color = const Color(0x291D5FD3));
      canvas.drawCircle(u, 15, fill..color = const Color(0xFF1D5FD3));
      canvas.drawCircle(
          u,
          15,
          Paint()
            ..style = PaintingStyle.stroke
            ..strokeWidth = 5
            ..color = Colors.white);
    }

    // Room labels.
    for (final e in rooms.entries) {
      _text(canvas, e.value.name(v.arabic), e.value.label, 25, const Color(0xFF13201A), halo: true);
    }
    canvas.restore();
  }

  static const Map<String, Offset> _sensors = {
    'SD-01': Offset(265, 118),
    'SD-02': Offset(808, 118),
    'SD-03': Offset(470, 372),
    'SD-04': Offset(240, 488),
    'SD-05': Offset(543, 478),
    'HD-01': Offset(800, 488),
    'GD-01': Offset(887, 488),
  };

  void _exit(Canvas canvas, Rect r, bool active) {
    if (active) {
      canvas.drawRRect(
          RRect.fromRectAndRadius(r.inflate(8), const Radius.circular(18)),
          Paint()
            ..style = PaintingStyle.stroke
            ..strokeWidth = 5
            ..color = const Color(0xFF0E8A43));
    }
    canvas.drawRRect(RRect.fromRectAndRadius(r, const Radius.circular(12)), Paint()..color = exitFill);
    final c = r.center;
    final icon = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3.5
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round
      ..color = Colors.white;
    final p = Path()
      ..moveTo(c.dx + 1, c.dy - 13)
      ..lineTo(c.dx - 9, c.dy - 13)
      ..lineTo(c.dx - 9, c.dy + 13)
      ..lineTo(c.dx + 1, c.dy + 13)
      ..moveTo(c.dx - 2, c.dy)
      ..lineTo(c.dx + 13, c.dy)
      ..moveTo(c.dx + 8, c.dy - 5)
      ..lineTo(c.dx + 13, c.dy)
      ..lineTo(c.dx + 8, c.dy + 5);
    canvas.drawPath(p, icon);
  }

  void _pill(Canvas canvas, String text, Offset c, Color bg) {
    final tp = TextPainter(
      text: TextSpan(text: text, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Colors.white)),
      textDirection: TextDirection.ltr,
    )..layout();
    final r = Rect.fromCenter(center: c, width: tp.width + 16, height: tp.height + 4);
    canvas.drawRRect(RRect.fromRectAndRadius(r, const Radius.circular(999)), Paint()..color = bg);
    tp.paint(canvas, c - Offset(tp.width / 2, tp.height / 2));
  }

  void _text(Canvas canvas, String text, Offset c, double size, Color color, {bool halo = false}) {
    TextPainter tp(Paint? stroke) => TextPainter(
          text: TextSpan(
              text: text,
              style: TextStyle(
                  fontSize: size,
                  fontWeight: FontWeight.w800,
                  color: stroke == null ? color : null,
                  foreground: stroke)),
          textDirection: v.arabic ? TextDirection.rtl : TextDirection.ltr,
          textAlign: TextAlign.center,
        )..layout(maxWidth: 260);
    if (halo) {
      final h = tp(Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 5
        ..color = Colors.white);
      h.paint(canvas, c - Offset(h.width / 2, h.height / 2));
    }
    final t = tp(null);
    t.paint(canvas, c - Offset(t.width / 2, t.height / 2));
  }

  @override
  bool shouldRepaint(covariant _FloorPlanPainter old) =>
      old.v.user != v.user ||
      old.v.hazard != v.hazard ||
      old.v.route?.points != v.route?.points ||
      old.v.selected != v.selected ||
      old.v.arabic != v.arabic;
}
