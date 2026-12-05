import '../models/evacuation_route.dart';
import '../models/room.dart';
import '../models/simulation.dart';

/// English / Arabic strings. Texts are taken from the original prototype
/// dictionary (frontend-prototype/MSEApp.dc.html, `DICT`) wherever the same
/// text exists; the few new labels (demo controls, implementation notes)
/// are marked "new" below.
class S {
  const S(this.ar);
  final bool ar;

  String t(String key) {
    final v = _t[key];
    assert(v != null, 'missing string $key');
    return v == null ? key : v[ar ? 1 : 0];
  }

  String room(Room r) => rooms[r]!.name(ar);
  String exit(Exit e) => e == Exit.exit1 ? t('exit1') : t('exit2');

  String statusTitle(SimScenario s) => s.isFire ? t('fireRisk') : t('normal');
  String statusSub(SimScenario s) => switch (s) {
        SimScenario.normal => t('noActiveAlert'),
        SimScenario.fireKitchen => t('whereKitchen'),
        SimScenario.fireHallway => t('whereHall'),
      };

  String sensorKind(SensorKind k) => switch (k) {
        SensorKind.smoke => t('smokeDetector'),
        SensorKind.gas => t('gasSensor'),
        SensorKind.heat => t('heatSensor'),
      };

  static const Map<String, List<String>> _t = {
    'appName': ['My Safe Exit', 'مخرجي الآمن'],
    'tagline': ['Smart Fire Risk Detection and Evacuation Guidance', 'الكشف الذكي عن مخاطر الحريق وإرشاد الإخلاء'],
    'continue': ['Continue', 'متابعة'],
    'langSwitch': ['العربية', 'English'],
    'language': ['Language', 'اللغة'],
    'welcomeTitle': ['Towards a Safer Home', 'نحو منزل أكثر أمانًا'],
    'welcomeSub': ['Smart Home Monitoring, Early Alerts and Evacuation Guidance', 'مراقبة ذكية للمنزل وتنبيهات مبكرة وإرشادات للإخلاء'],
    'feat1': ['Smart Sensor Monitoring', 'مراقبة الحساسات الذكية'],
    'feat1s': ['Monitor Smoke, Gas and Temperature Readings', 'متابعة قراءات الدخان والغاز والحرارة'],
    'feat2': ['Interactive Floor Plan', 'مخطط المنزل التفاعلي'],
    'feat2s': ['View Rooms, Exits and Hazard Areas', 'عرض الغرف والمخارج ومناطق الخطر'],
    'feat3': ['Recommended Evacuation Route', 'مسار الإخلاء الموصى به'],
    'feat3s': ['Route Recommendation Based on Your Selected Location', 'اقتراح مسار بناءً على موقعك المحدد'],
    'getStarted': ['Get Started', 'ابدأ الآن'],
    'logIn': ['Log In', 'تسجيل الدخول'],
    'back': ['Back', 'رجوع'],
    'createAccountTitle': ['Create your account', 'أنشئ حسابك'],
    'createAccountSub': ['Your personal account for alerts and home access', 'حسابك الشخصي للتنبيهات والوصول إلى المنزل'],
    'fullName': ['Full Name', 'الاسم الكامل'],
    'email': ['Email Address', 'البريد الإلكتروني'],
    'password': ['Password', 'كلمة المرور'],
    'createAccount': ['Create Account', 'إنشاء الحساب'],
    'welcomeBack': ['Welcome back', 'مرحبًا بعودتك'],
    'logInSub': ['Log in to see your home status', 'سجّل الدخول لمتابعة حالة منزلك'],
    'setupTitle': ['Set up your home', 'إعداد منزلك'],
    'createHome': ['Create a Home', 'إنشاء منزل'],
    'createHomeSub': ['Become the Home Owner of a new home', 'كن مالكًا لمنزل جديد'],
    'joinHome': ['Join an Existing Home', 'الانضمام إلى منزل قائم'],
    'joinHomeSub': ['Use a Home ID and home password', 'باستخدام رقم المنزل وكلمة مروره'],
    'homeName': ['Home Name', 'اسم المنزل'],
    'homeId': ['Home ID', 'رقم المنزل'],
    'homePassword': ['Home Password', 'كلمة مرور المنزل'],
    'createHomeBtn': ['Create Home', 'إنشاء المنزل'],
    'joinHomeTitle': ['Join a Home', 'الانضمام إلى منزل'],
    'joinHomeHint': ['Enter the Home ID and home password shared by the Home Owner', 'أدخل رقم المنزل وكلمة مروره التي شاركها المالك'],
    'joinHomeBtn': ['Join Home', 'الانضمام للمنزل'],
    'homeReady': ['Your home is ready', 'منزلك جاهز'],
    'planApproved': ['Approved · 7 rooms · 2 exits', 'معتمد · 7 غرف · مخرجان'],
    'goDashboard': ['Go to Home Dashboard', 'الذهاب إلى لوحة المنزل'],
    'homeStatus': ['Home Status', 'حالة المنزل'],
    'normal': ['Normal', 'طبيعي'],
    'noActiveAlert': ['No Active Fire Alert', 'لا يوجد تنبيه حريق نشط'],
    'sensorsConnected': ['7 of 7 Sensors Connected', '7 من 7 حساسات متصلة'],
    'fireRisk': ['Fire Risk', 'خطر حريق'],
    'whereKitchen': ['Kitchen · HD-01, GD-01', 'المطبخ · HD-01، GD-01'],
    'whereHall': ['Hallway · SD-03', 'الممر · SD-03'],
    'demoData': ['Demo data', 'بيانات تجريبية'],
    'demo': ['DEMO', 'تجريبي'],
    'sensorStatus': ['Sensor Status', 'حالة الحساسات'],
    'smokeDetector': ['Smoke Detector', 'حساس دخان'],
    'gasSensor': ['Gas Sensor', 'حساس الغاز'],
    'heatSensor': ['Heat Sensor', 'حساس الحرارة'],
    'floorPlan': ['Floor Plan', 'المخطط'],
    'roomsExits': ['7 rooms · 2 exits', '7 غرف · مخرجان'],
    'myLocation': ['My Current Location', 'موقعي الحالي'],
    'selectLocationHint': ['Select your location to view the recommended route', 'حدد موقعك لعرض المسار الموصى به'],
    'changeLocation': ['Change Location', 'تغيير الموقع'],
    'selectLocation': ['Select Location', 'حدد موقعك'],
    'selectMyLocation': ['Select My Location', 'تحديد موقعي'],
    'setAsMyLocation': ['Set as My Location', 'تعيين كموقعي'],
    'recommendedRoute': ['Recommended Route', 'المسار الموصى به'],
    'selectedLocation': ['Selected Location', 'موقعك المحدد'],
    'hazardArea': ['Hazard Area', 'منطقة خطر'],
    'fireAlert': ['Fire Alert', 'تنبيه حريق'],
    'home': ['Home', 'الرئيسية'],
    'emergencyMode': ['Emergency Mode', 'وضع الطوارئ'],
    'simulatedGuidance': ['Simulated guidance — not validated for real emergencies', 'إرشاد تجريبي — غير معتمد للطوارئ الحقيقية'],
    'callCivil': ['Call Civil Defense · 998', 'الاتصال بالدفاع المدني · 998'],
    'callCivilQ': ['Call Civil Defense?', 'الاتصال بالدفاع المدني؟'],
    'callCivilNote': ['Simulated call for the academic demo — no real call will be made', 'اتصال تجريبي للعرض الأكاديمي — لن يتم إجراء اتصال حقيقي'],
    'cancel': ['Cancel', 'إلغاء'],
    'openRoute': ['Open Evacuation Route', 'فتح مسار الإخلاء'],
    'evacuationRoute': ['Evacuation Route', 'مسار الإخلاء'],
    'noRoute': ['No Route Available', 'لا يوجد مسار متاح'],
    'noRouteBody': ['The system cannot determine an evacuation route from your selected location based on the current simulated hazard conditions', 'لا يمكن للنظام تحديد مسار إخلاء من موقعك المحدد وفقًا لحالة مناطق الخطر الحالية في المحاكاة'],
    'locationUnknown': ['Location Unknown', 'الموقع غير معروف'], // new
    'exit1': ['Exit 1', 'مخرج 1'],
    'exit2': ['Exit 2', 'مخرج 2'],
    'since': ['Since', 'منذ'],
    'membersPermissions': ['Members & Permissions', 'الأعضاء والصلاحيات'],
    'homeOwner': ['Home Owner', 'مالك المنزل'],
    'members': ['Members', 'أعضاء'],
    'guestAccess': ['Guest Access', 'وصول الضيوف'],
    'newGuestInvitation': ['New guest invitation', 'دعوة ضيف جديدة'],
    'accessDuration': ['Access duration', 'مدة الوصول'],
    'generateQr': ['Generate Guest QR Code', 'إنشاء رمز QR للضيف'],
    'settings': ['Settings', 'الإعدادات'],
    'profile': ['Profile', 'الملف الشخصي'],
    'logOut': ['Log Out', 'تسجيل الخروج'],
    'about': ['About My Safe Exit', 'حول مخرجي الآمن'],
    'notifications': ['Notifications', 'الإشعارات'],
    // ---- new labels for the Flutter preliminary implementation ----
    'endSimulation': ['End Simulation', 'إنهاء المحاكاة'],
    'demoControls': ['Demo controls · simulation only', 'أدوات العرض · محاكاة فقط'],
    'simNormal': ['Set Normal state', 'ضبط الحالة الطبيعية'],
    'simKitchen': ['Simulate fire risk · Kitchen', 'محاكاة خطر حريق · المطبخ'],
    'simHall': ['Simulate fire risk · Hallway', 'محاكاة خطر حريق · الممر'],
    'simClearLocation': ['Clear my location (Location Unknown)', 'مسح موقعي (الموقع غير معروف)'],
    'mockNote': ['Mock data · simulated sensors (no physical sensors connected)', 'بيانات تجريبية · حساسات محاكاة (لا توجد حساسات فعلية متصلة)'],
    'routeNote': ['Predefined demonstration route — simulation, not validated for real-world evacuation', 'مسار عرض محدد مسبقًا — محاكاة غير معتمدة للإخلاء الفعلي'],
    'uiOnly': ['UI preview only — not implemented in this preliminary version', 'واجهة للعرض فقط — غير منفذة في هذه النسخة الأولية'],
    'uiOnlyAuth': ['Demo only — no real account is created or checked', 'للعرض فقط — لا يتم إنشاء حساب حقيقي أو التحقق منه'],
    'simulatedCall': ['Simulate Call 998', 'محاكاة الاتصال 998'],
    'required': ['Required', 'مطلوب'],
    'roomsLabel': ['Rooms', 'الغرف'],
  };
}
