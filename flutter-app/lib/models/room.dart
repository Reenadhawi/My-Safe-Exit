import 'dart:ui';

/// The seven rooms of the original approved floor plan
/// (source: frontend-prototype/FloorPlan.dc.html). Names, ids and
/// coordinates are copied from the prototype; nothing is invented.
enum Room { bed1, bath, bed2, hall, majlis, lounge, kitchen }

class RoomInfo {
  const RoomInfo({
    required this.nameEn,
    required this.nameAr,
    required this.floor,
    required this.anchor,
    required this.label,
    this.doorX,
  });

  final String nameEn;
  final String nameAr;

  /// Room outline in the floor-plan coordinate space (SVG viewBox -52 42 1090 784).
  final List<Offset> floor;

  /// Route start point inside the room (prototype constant `A`).
  final Offset anchor;

  /// Centre of the room label (prototype label positions).
  final Offset label;

  /// x position of the room's door onto the hallway (prototype constant `D`).
  final double? doorX;

  String name(bool arabic) => arabic ? nameAr : nameEn;
}

List<Offset> _rect(double l, double t, double r, double b) =>
    [Offset(l, t), Offset(r, t), Offset(r, b), Offset(l, b)];

const Map<Room, String> roomIds = {
  Room.bed1: 'bed1',
  Room.bath: 'bath',
  Room.bed2: 'bed2',
  Room.hall: 'hall',
  Room.majlis: 'majlis',
  Room.lounge: 'lounge',
  Room.kitchen: 'kitchen',
};

Room? roomFromId(String? id) {
  for (final e in roomIds.entries) {
    if (e.value == id) return e.key;
  }
  return null;
}

final Map<Room, RoomInfo> rooms = {
  Room.bed1: RoomInfo(
      nameEn: 'Bedroom 1',
      nameAr: 'غرفة نوم 1',
      floor: _rect(88, 82, 438, 328),
      anchor: const Offset(300, 220),
      label: const Offset(196, 296),
      doorX: 383),
  Room.bath: RoomInfo(
      nameEn: 'Bathroom',
      nameAr: 'دورة المياه',
      floor: _rect(457, 82, 640, 280),
      anchor: const Offset(520, 230),
      label: const Offset(548, 152),
      doorX: 596),
  Room.bed2: RoomInfo(
      nameEn: 'Bedroom 2',
      nameAr: 'غرفة نوم 2',
      floor: _rect(657, 82, 985, 328),
      anchor: const Offset(790, 220),
      label: const Offset(862, 296),
      doorX: 713),
  Room.hall: const RoomInfo(
      nameEn: 'Hallway',
      nameAr: 'الممر',
      floor: [
        Offset(88, 342),
        Offset(457, 342),
        Offset(457, 294),
        Offset(640, 294),
        Offset(640, 342),
        Offset(985, 342),
        Offset(985, 427),
        Offset(88, 427),
      ],
      anchor: Offset(250, 405),
      label: Offset(548, 322)),
  Room.majlis: RoomInfo(
      nameEn: 'Guest Reception Room',
      nameAr: 'مجلس الضيوف',
      floor: _rect(88, 445, 375, 735),
      anchor: const Offset(220, 590),
      label: const Offset(231, 676),
      doorX: 316),
  Room.lounge: RoomInfo(
      nameEn: 'Family Living Room',
      nameAr: 'الصالة العائلية',
      floor: _rect(390, 445, 695, 735),
      anchor: const Offset(630, 600),
      label: const Offset(500, 568)),
  Room.kitchen: RoomInfo(
      nameEn: 'Kitchen',
      nameAr: 'المطبخ',
      floor: _rect(710, 445, 985, 735),
      anchor: const Offset(850, 600),
      label: const Offset(850, 682),
      doorX: 760),
};
