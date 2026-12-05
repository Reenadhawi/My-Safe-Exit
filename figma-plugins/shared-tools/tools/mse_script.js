<script type="text/x-dc" data-dc-script data-props='{"lang": {"editor": "enum", "options": ["en", "ar"], "default": "en"}, "screen": {"editor": "enum", "options": ["splash", "welcome", "signup", "login", "reset", "setup", "createHome", "joinHome", "joinGuest", "homeReady", "dashboard", "sensors", "floorplan", "selectRoom", "notifs", "fireAlert", "route", "members", "homeMgmt", "homePw", "guests", "guestEnded", "settings", "profile", "accountPw", "prefs", "about"], "default": "dashboard"}, "role": {"editor": "enum", "options": ["owner", "member", "guest"], "default": "owner"}, "scenario": {"editor": "enum", "options": ["normal", "warning", "fire", "fireHall"], "default": "normal"}, "room": {"editor": "enum", "options": ["bed1", "bath", "bed2", "hall", "majlis", "lounge", "kitchen", "none"], "default": "bed2"}, "offline": {"editor": "boolean", "default": false}, "visit": {"editor": "boolean", "default": false}, "firstTime": {"editor": null}, "dlg": {"editor": null}, "persist": {"editor": null}, "autoSplash": {"editor": null}, "launch": {"editor": null}, "cmd": {"editor": null}, "onState": {"editor": null}, "$preview": {"width": 390, "height": 844}}'>
const DICT = {"en": {"k1": "Continue", "k2": "Smart Fire Risk Detection and Evacuation Guidance", "k3": "Language", "k4": "English", "k5": "Towards a Safer Home", "k6": "Smart Home Monitoring, Early Alerts and Evacuation Guidance", "k7": "Smart Sensor Monitoring", "k8": "Monitor Smoke, Gas and Temperature Readings", "k9": "Interactive Floor Plan", "k10": "View Rooms, Exits and Hazard Areas", "k11": "Recommended Evacuation Route", "k12": "Route Recommendation Based on Your Selected Location", "k13": "Get Started", "k14": "Log In", "k15": "Language", "k16": "English", "k17": "Back", "k18": "Create your account", "k19": "Your personal account for alerts and home access", "k20": "Full Name", "k21": "Your full name", "k22": "Email Address", "k23": "Password", "k24": "At least 8 characters", "k25": "8+ characters with letters and numbers", "k26": "Show or hide password", "k27": "Confirm Password", "k28": "Re-enter password", "k29": "Show or hide password", "k30": "Create Account", "k31": "Already have an account?", "k32": "Log In", "k33": "Language", "k34": "English", "k35": "Back", "k36": "Welcome back", "k37": "Log in to see your home status", "k38": "Email Address", "k39": "Password", "k40": "Your password", "k41": "Show or hide password", "k42": "Keep me signed in", "k43": "Forgot password?", "k44": "Log In", "k45": "New to My Safe Exit?", "k46": "Create Account", "k47": "Back", "k48": "Reset password", "k49": "Enter your account email and we’ll send you a reset link", "k50": "Email Address", "k51": "Send Reset Link", "k52": "Back to Log In", "k53": "Back", "k54": "Set up your home", "k55": "Welcome, ", "k56": ". How would you like to start?", "k57": "Create a Home", "k58": "Become the Home Owner of a new home", "k59": "Join an Existing Home", "k60": "Use a Home ID and home password", "k61": "Join as a Temporary Guest", "k62": "Scan a QR invitation from the owner", "k63": "Create a Home", "k64": "Back", "k65": "You’ll be the Home Owner of this home", "k66": "Home Name", "k67": "e.g. Albogami Residence", "k68": "Home ID", "k69": "4–16 letters, numbers or “-”. Members use it to join.", "k70": "Home Password", "k71": "At least 6 characters", "k72": "Shared with members. Separate from your account password.", "k73": "Show or hide password", "k74": "Confirm Home Password", "k75": "Re-enter home password", "k76": "Show or hide password", "k77": "Create Home", "k78": "Join a Home", "k79": "Back", "k80": "Enter the Home ID and home password shared by the Home Owner", "k81": "Home ID", "k82": "Home Password", "k83": "Home password", "k84": "Show or hide password", "k85": "Join Home", "k86": "Guest Invitation", "k87": "Back", "k88": "Scan the QR invitation shared by the Home Owner", "k89": "Align the code inside the frame", "k90": "Scan Invitation", "k91": "Your home is ready", "k92": "Sensors and the approved floor plan are linked", "k93": "Home Name", "k94": "Home ID", "k95": "Home Owner", "k96": "Floor Plan", "k97": "Approved · 7 rooms · 2 exits", "k98": "Go to Home Dashboard", "k99": "Fire Alert Ended", "k100": "Dismiss", "k101": "Call Civil Defense · 998", "k102": "Open Evacuation Route", "k103": "Sensor Status", "k104": "View all", "k105": "Remaining Visit Time", "k106": "Guest", "k107": "Floor Plan", "k108": "7 rooms · 2 exits", "k109": "My Current Location", "k110": "Recommended Route", "k111": "Notifications", "k112": "Recent Notifications", "k113": "See all", "k114": "Unread", "k115": "No notifications", "k116": "Notifications", "k117": "Home Status", "k118": "Demo data", "k119": "DEMO", "k120": "Smoke Detectors", "k121": "Sensor Status", "k122": "Notifications", "k123": "Gas Sensor", "k124": "Heat Sensor", "k125": "Floor Plan", "k126": "Back", "k127": "Recommended Route", "k128": "Selected Location", "k129": "Hazard Area", "k130": "Warning Area", "k131": "Map legend", "k132": "Set as My Location", "k133": "My Current Location", "k134": "Select your location to view the recommended route", "k135": "Change Location", "k136": "Select Location", "k137": "Select My Location", "k138": "Back", "k139": "Notifications", "k140": "Mark all read", "k141": "Back", "k142": "Unread", "k143": "You’re all caught up", "k144": "New alerts will appear here", "k145": "Clear history", "k146": "Fire Alert", "k147": "Back", "k148": "Home", "k149": "Emergency Mode", "k150": "Demo data", "k151": "DEMO", "k152": "Fire Risk", "k153": "Simulated guidance — not validated for real emergencies", "k154": "Call Civil Defense · 998", "k155": "Recommended Route", "k156": "My Current Location", "k157": "Select your location to view the recommended route", "k158": "No Route Available", "k159": "The system cannot determine an evacuation route from your selected location based on the current simulated hazard conditions", "k160": "Recommended Route", "k161": "Selected Location", "k162": "Hazard Area", "k163": "Warning Area", "k164": "Map legend", "k165": "My Current Location", "k166": "Select your location to view the recommended route", "k167": "Confirm", "k168": "Change Location", "k169": "Select Location", "k170": "Open Evacuation Route", "k171": "Back", "k172": "Evacuation Route", "k173": "Emergency Mode", "k174": "Back", "k175": "Home", "k176": "Emergency Mode", "k177": "Demo data", "k178": "DEMO", "k179": "Fire Risk", "k180": "Simulated guidance — not validated for real emergencies", "k181": "Call Civil Defense · 998", "k182": "Recommended Route", "k183": "My Current Location", "k184": "Select your location to view the recommended route", "k185": "No Route Available", "k186": "The system cannot determine an evacuation route from your selected location based on the current simulated hazard conditions", "k187": "Recommended Route", "k188": "Selected Location", "k189": "Hazard Area", "k190": "Warning Area", "k191": "Map legend", "k192": "My Current Location", "k193": "Select your location to view the recommended route", "k194": "Confirm", "k195": "Change Location", "k196": "Select Location", "k197": "Registered users", "k198": "Home Owner", "k199": "Members", "k200": "Access active", "k201": "Remove", "k202": "Member permissions", "k203": "Home status", "k204": "Sensors", "k205": "Floor plan", "k206": "Location selection", "k207": "Alerts & route", "k208": "Manage users", "k209": "Home password", "k210": "Guest invites", "k211": "Members & Permissions", "k212": "Back", "k213": "Home Management", "k214": "Back", "k215": "Home Name", "k216": "Home name", "k217": "Home ID", "k218": "Home Owner", "k219": "Save Changes", "k220": "Change Home Password", "k221": "Back", "k222": "Members use this password to join. Your account password is not affected.", "k223": "Current Home Password", "k224": "Current password", "k225": "Show or hide password", "k226": "New Home Password", "k227": "At least 6 characters", "k228": "Show or hide password", "k229": "Confirm New Home Password", "k230": "Re-enter new password", "k231": "Show or hide password", "k232": "Cancel", "k233": "Save", "k234": "Revoke", "k235": "Guest Access", "k236": "Back", "k237": "New guest invitation", "k238": "Access duration", "k239": "Generate Guest QR Code", "k240": "Scan a New Invitation", "k241": "Set Up Your Home", "k242": "Log Out", "k243": "Profile", "k244": "Language", "k245": "English", "k246": "Notification Preferences", "k247": "Change Account Password", "k248": "Home Owner", "k249": "Home Management", "k250": "Change Home Password", "k251": "Manage Guest Access", "k252": "Guest Visit", "k253": "Visit Another Home (Guest QR)", "k254": "Guest visit", "k255": "End Guest Visit", "k256": "More", "k257": "About My Safe Exit", "k258": "Log Out", "k259": "Settings", "k260": "General", "k261": "Profile", "k262": "Back", "k263": "Full Name", "k264": "Your full name", "k265": "Email Address", "k266": "Role", "k267": "Cancel", "k268": "Save", "k269": "Change Account Password", "k270": "Back", "k271": "This is your personal login password. Your home password is not affected.", "k272": "Current Password", "k273": "Current password", "k274": "Show or hide password", "k275": "New Password", "k276": "At least 8 characters", "k277": "Show or hide password", "k278": "Confirm New Password", "k279": "Re-enter new password", "k280": "Show or hide password", "k281": "Cancel", "k282": "Save", "k283": "Notification Preferences", "k284": "Back", "k285": "About My Safe Exit", "k286": "Back", "k287": "Version 2.0", "k288": "About the Project", "k289": "My Safe Exit is a smart home safety project that integrates the Internet of Things (IoT) and Artificial Intelligence (AI) to detect potential fire risks, identify hazardous areas, and provide evacuation guidance based on the user's selected location.", "k290": "Project Objectives", "k291": "Early detection of potential fire risks.", "k292": "Smart home sensor monitoring.", "k293": "Fire risk notifications.", "k294": "Hazard visualization on the home floor plan.", "k295": "Evacuation route recommendation using the A* algorithm.", "k296": "Project Supervisor", "k297": "Dr. Aisha Blfgeh", "k298": "Project Team", "k299": "Rolan Alshamrani", "k300": "Reena Albogami", "k301": "Hanan Abdulrahman", "k302": "Haneen Aljadaani", "k303": "Mashael Alrzqi", "k304": "University of Jeddah", "k305": "College of Computer Science and Engineering", "k306": "Department of Computer Science", "k307": "Graduation Project — 2026", "k308": "Fire Risk", "k309": "Open Route", "k310": "Main", "k311": "Language", "k312": "Cancel", "k313": "Civil Defense Call", "k314": "Simulated call — no actual call will be made", "k315": "Simulate Call 998", "k316": "Close", "k317": "Remove member?", "k318": "will lose access to this home and its alerts", "k319": "Cancel", "k320": "Remove", "k321": "Revoke guest access?", "k322": "will no longer see this home or receive alerts", "k323": "Cancel", "k324": "Revoke", "k325": "Custom duration", "k326": "Duration", "k327": "Cancel", "k328": "Confirm", "k329": "Guest invitation", "k330": "Close", "k331": "Guest Number", "k332": "Invitation Duration", "k333": "Expires", "k334": "Remaining", "k335": "Done", "k336": "Successfully Joined as a Guest", "k337": "Home status", "k338": "Floor plan", "k339": "Location selection", "k340": "Alerts & route", "k341": "Continue", "k342": "now", "k343": "Fire Risk", "k344": "Tap to open the recommended route"}, "ar": {"k1": "متابعة", "k2": "الكشف الذكي عن مخاطر الحريق وإرشاد الإخلاء", "k3": "اللغة", "k4": "العربية", "k5": "نحو منزل أكثر أمانًا", "k6": "مراقبة ذكية للمنزل وتنبيهات مبكرة وإرشادات للإخلاء", "k7": "مراقبة الحساسات الذكية", "k8": "متابعة قراءات الدخان والغاز والحرارة", "k9": "مخطط المنزل التفاعلي", "k10": "عرض الغرف والمخارج ومناطق الخطر", "k11": "مسار الإخلاء الموصى به", "k12": "اقتراح مسار بناءً على موقعك المحدد", "k13": "ابدأ الآن", "k14": "تسجيل الدخول", "k15": "اللغة", "k16": "العربية", "k17": "رجوع", "k18": "أنشئ حسابك", "k19": "حسابك الشخصي للتنبيهات والوصول إلى المنزل", "k20": "الاسم الكامل", "k21": "اسمك الكامل", "k22": "البريد الإلكتروني", "k23": "كلمة المرور", "k24": "8 أحرف على الأقل", "k25": "8 أحرف أو أكثر تتضمن حروفًا وأرقامًا", "k26": "إظهار أو إخفاء كلمة المرور", "k27": "تأكيد كلمة المرور", "k28": "أعد إدخال كلمة المرور", "k29": "إظهار أو إخفاء كلمة المرور", "k30": "إنشاء الحساب", "k31": "لديك حساب بالفعل؟", "k32": "تسجيل الدخول", "k33": "اللغة", "k34": "العربية", "k35": "رجوع", "k36": "مرحبًا بعودتك", "k37": "سجّل الدخول لمتابعة حالة منزلك", "k38": "البريد الإلكتروني", "k39": "كلمة المرور", "k40": "كلمة المرور", "k41": "إظهار أو إخفاء كلمة المرور", "k42": "تذكرني", "k43": "نسيت كلمة المرور؟", "k44": "تسجيل الدخول", "k45": "جديد في مخرجي الآمن؟", "k46": "إنشاء حساب", "k47": "رجوع", "k48": "إعادة تعيين كلمة المرور", "k49": "أدخل بريد حسابك وسنرسل لك رابط إعادة التعيين", "k50": "البريد الإلكتروني", "k51": "إرسال رابط إعادة التعيين", "k52": "العودة لتسجيل الدخول", "k53": "رجوع", "k54": "إعداد منزلك", "k55": "مرحبًا، ", "k56": ". كيف تريد أن تبدأ؟", "k57": "إنشاء منزل", "k58": "كن مالكًا لمنزل جديد", "k59": "الانضمام إلى منزل قائم", "k60": "باستخدام رقم المنزل وكلمة مروره", "k61": "الانضمام كضيف مؤقت", "k62": "امسح رمز دعوة من مالك المنزل", "k63": "إنشاء منزل", "k64": "رجوع", "k65": "ستكون مالك هذا المنزل", "k66": "اسم المنزل", "k67": "مثال: منزل البقمي", "k68": "رقم المنزل", "k69": "4–16 حرفًا أو رقمًا أو «-». يستخدمه الأعضاء للانضمام.", "k70": "كلمة مرور المنزل", "k71": "6 أحرف على الأقل", "k72": "تُشارك مع الأعضاء، ومنفصلة عن كلمة مرور حسابك", "k73": "إظهار أو إخفاء كلمة المرور", "k74": "تأكيد كلمة مرور المنزل", "k75": "أعد إدخال كلمة مرور المنزل", "k76": "إظهار أو إخفاء كلمة المرور", "k77": "إنشاء المنزل", "k78": "الانضمام إلى منزل", "k79": "رجوع", "k80": "أدخل رقم المنزل وكلمة مروره التي شاركها المالك", "k81": "رقم المنزل", "k82": "كلمة مرور المنزل", "k83": "كلمة مرور المنزل", "k84": "إظهار أو إخفاء كلمة المرور", "k85": "الانضمام للمنزل", "k86": "دعوة ضيف", "k87": "رجوع", "k88": "امسح رمز الدعوة الذي شاركه مالك المنزل", "k89": "ضع الرمز داخل الإطار", "k90": "مسح الدعوة", "k91": "منزلك جاهز", "k92": "تم ربط الحساسات والمخطط المعتمد", "k93": "اسم المنزل", "k94": "رقم المنزل", "k95": "مالك المنزل", "k96": "المخطط", "k97": "معتمد · 7 غرف · مخرجان", "k98": "الذهاب إلى لوحة المنزل", "k99": "انتهى تنبيه الحريق", "k100": "إغلاق", "k101": "الاتصال بالدفاع المدني · 998", "k102": "فتح مسار الإخلاء", "k103": "حالة الحساسات", "k104": "عرض الكل", "k105": "المدة المتبقية للزيارة", "k106": "ضيف", "k107": "المخطط", "k108": "7 غرف · مخرجان", "k109": "موقعي الحالي", "k110": "المسار الموصى به", "k111": "الإشعارات", "k112": "أحدث الإشعارات", "k113": "عرض الكل", "k114": "غير مقروء", "k115": "لا توجد إشعارات", "k116": "الإشعارات", "k117": "حالة المنزل", "k118": "بيانات تجريبية", "k119": "تجريبي", "k120": "حساسات الدخان", "k121": "حالة الحساسات", "k122": "الإشعارات", "k123": "حساس الغاز", "k124": "حساس الحرارة", "k125": "المخطط", "k126": "رجوع", "k127": "المسار الموصى به", "k128": "موقعك المحدد", "k129": "منطقة خطر", "k130": "منطقة تحذير", "k131": "مفتاح المخطط", "k132": "تعيين كموقعي", "k133": "موقعي الحالي", "k134": "حدد موقعك لعرض المسار الموصى به", "k135": "تغيير الموقع", "k136": "حدد موقعك", "k137": "تحديد موقعي", "k138": "رجوع", "k139": "الإشعارات", "k140": "تعيين الكل كمقروء", "k141": "رجوع", "k142": "غير مقروء", "k143": "لا توجد إشعارات جديدة", "k144": "ستظهر التنبيهات الجديدة هنا", "k145": "مسح السجل", "k146": "تنبيه حريق", "k147": "رجوع", "k148": "الرئيسية", "k149": "وضع الطوارئ", "k150": "بيانات تجريبية", "k151": "تجريبي", "k152": "خطر حريق", "k153": "إرشاد تجريبي — غير معتمد للطوارئ الحقيقية", "k154": "الاتصال بالدفاع المدني · 998", "k155": "المسار الموصى به", "k156": "موقعي الحالي", "k157": "حدد موقعك لعرض المسار الموصى به", "k158": "لا يوجد مسار متاح", "k159": "لا يمكن للنظام تحديد مسار إخلاء من موقعك المحدد وفقًا لحالة مناطق الخطر الحالية في المحاكاة", "k160": "المسار الموصى به", "k161": "موقعك المحدد", "k162": "منطقة خطر", "k163": "منطقة تحذير", "k164": "مفتاح المخطط", "k165": "موقعي الحالي", "k166": "حدد موقعك لعرض المسار الموصى به", "k167": "تأكيد", "k168": "تغيير الموقع", "k169": "حدد موقعك", "k170": "فتح مسار الإخلاء", "k171": "رجوع", "k172": "مسار الإخلاء", "k173": "وضع الطوارئ", "k174": "رجوع", "k175": "الرئيسية", "k176": "وضع الطوارئ", "k177": "بيانات تجريبية", "k178": "تجريبي", "k179": "خطر حريق", "k180": "إرشاد تجريبي — غير معتمد للطوارئ الحقيقية", "k181": "الاتصال بالدفاع المدني · 998", "k182": "المسار الموصى به", "k183": "موقعي الحالي", "k184": "حدد موقعك لعرض المسار الموصى به", "k185": "لا يوجد مسار متاح", "k186": "لا يمكن للنظام تحديد مسار إخلاء من موقعك المحدد وفقًا لحالة مناطق الخطر الحالية في المحاكاة", "k187": "المسار الموصى به", "k188": "موقعك المحدد", "k189": "منطقة خطر", "k190": "منطقة تحذير", "k191": "مفتاح المخطط", "k192": "موقعي الحالي", "k193": "حدد موقعك لعرض المسار الموصى به", "k194": "تأكيد", "k195": "تغيير الموقع", "k196": "حدد موقعك", "k197": "مستخدمون مسجلون", "k198": "مالك المنزل", "k199": "أعضاء", "k200": "الوصول مفعّل", "k201": "إزالة", "k202": "صلاحيات العضو", "k203": "حالة المنزل", "k204": "الحساسات", "k205": "المخطط", "k206": "تحديد الموقع", "k207": "التنبيهات والمسار", "k208": "إدارة المستخدمين", "k209": "كلمة مرور المنزل", "k210": "دعوات الضيوف", "k211": "الأعضاء والصلاحيات", "k212": "رجوع", "k213": "إدارة المنزل", "k214": "رجوع", "k215": "اسم المنزل", "k216": "اسم المنزل", "k217": "رقم المنزل", "k218": "مالك المنزل", "k219": "حفظ التغييرات", "k220": "تغيير كلمة مرور المنزل", "k221": "رجوع", "k222": "يستخدم الأعضاء هذه الكلمة للانضمام. لا تتأثر كلمة مرور حسابك.", "k223": "كلمة مرور المنزل الحالية", "k224": "كلمة المرور الحالية", "k225": "إظهار أو إخفاء كلمة المرور", "k226": "كلمة مرور المنزل الجديدة", "k227": "6 أحرف على الأقل", "k228": "إظهار أو إخفاء كلمة المرور", "k229": "تأكيد كلمة المرور الجديدة", "k230": "أعد إدخال كلمة المرور الجديدة", "k231": "إظهار أو إخفاء كلمة المرور", "k232": "إلغاء", "k233": "حفظ", "k234": "إلغاء", "k235": "وصول الضيوف", "k236": "رجوع", "k237": "دعوة ضيف جديدة", "k238": "مدة الوصول", "k239": "إنشاء رمز QR للضيف", "k240": "مسح دعوة جديدة", "k241": "إعداد منزلك", "k242": "تسجيل الخروج", "k243": "الملف الشخصي", "k244": "اللغة", "k245": "العربية", "k246": "تفضيلات الإشعارات", "k247": "تغيير كلمة مرور الحساب", "k248": "مالك المنزل", "k249": "إدارة المنزل", "k250": "تغيير كلمة مرور المنزل", "k251": "إدارة وصول الضيوف", "k252": "زيارة كضيف", "k253": "زيارة منزل آخر (رمز ضيف)", "k254": "زيارة ضيف", "k255": "إنهاء الزيارة", "k256": "المزيد", "k257": "حول مخرجي الآمن", "k258": "تسجيل الخروج", "k259": "الإعدادات", "k260": "عام", "k261": "الملف الشخصي", "k262": "رجوع", "k263": "الاسم الكامل", "k264": "اسمك الكامل", "k265": "البريد الإلكتروني", "k266": "الدور", "k267": "إلغاء", "k268": "حفظ", "k269": "تغيير كلمة مرور الحساب", "k270": "رجوع", "k271": "هذه كلمة مرور دخولك الشخصية، ولا تتأثر كلمة مرور المنزل", "k272": "كلمة المرور الحالية", "k273": "كلمة المرور الحالية", "k274": "إظهار أو إخفاء كلمة المرور", "k275": "كلمة المرور الجديدة", "k276": "8 أحرف على الأقل", "k277": "إظهار أو إخفاء كلمة المرور", "k278": "تأكيد كلمة المرور الجديدة", "k279": "أعد إدخال كلمة المرور الجديدة", "k280": "إظهار أو إخفاء كلمة المرور", "k281": "إلغاء", "k282": "حفظ", "k283": "تفضيلات الإشعارات", "k284": "رجوع", "k285": "حول مخرجي الآمن", "k286": "رجوع", "k287": "الإصدار 2.0", "k288": "عن المشروع", "k289": "مخرجي الآمن هو مشروع يهدف إلى تعزيز السلامة المنزلية من خلال توظيف إنترنت الأشياء والذكاء الاصطناعي للكشف عن مؤشرات خطر الحريق، وتحديد مناطق الخطر، وتقديم إرشادات الإخلاء بناءً على موقع المستخدم المحدد.", "k290": "أهداف المشروع", "k291": "الكشف المبكر عن مؤشرات خطر الحريق.", "k292": "مراقبة الحساسات المنزلية.", "k293": "إرسال التنبيهات عند رصد الخطر.", "k294": "تحديد مناطق الخطر على مخطط المنزل.", "k295": "اقتراح مسار الإخلاء باستخدام خوارزمية A*.", "k296": "الإشراف الأكاديمي", "k297": "الدكتورة عائشة بلفقيه", "k298": "فريق المشروع", "k299": "رولان الشمراني", "k300": "رينا البقمي", "k301": "حنان عبدالرحمن", "k302": "حنين الجدعاني", "k303": "مشاعل الرزقي", "k304": "جامعة جدة", "k305": "كلية علوم وهندسة الحاسب", "k306": "قسم علوم الحاسب", "k307": "مشروع تخرج — 2026", "k308": "خطر حريق", "k309": "فتح المسار", "k310": "التنقل الرئيسي", "k311": "اللغة", "k312": "إلغاء", "k313": "الاتصال بالدفاع المدني", "k314": "اتصال تجريبي — لن يتم إجراء اتصال حقيقي", "k315": "محاكاة الاتصال 998", "k316": "إغلاق", "k317": "إزالة العضو؟", "k318": "سيفقد الوصول إلى هذا المنزل وتنبيهاته", "k319": "إلغاء", "k320": "إزالة", "k321": "إلغاء وصول الضيف؟", "k322": "لن يتمكن من رؤية المنزل أو استلام التنبيهات", "k323": "إلغاء", "k324": "إلغاء الوصول", "k325": "مدة مخصصة", "k326": "المدة", "k327": "إلغاء", "k328": "تأكيد", "k329": "دعوة ضيف", "k330": "إغلاق", "k331": "رقم الضيف", "k332": "مدة الدعوة", "k333": "تنتهي في", "k334": "المتبقي", "k335": "تم", "k336": "تم الانضمام كضيف بنجاح", "k337": "حالة المنزل", "k338": "المخطط", "k339": "تحديد الموقع", "k340": "التنبيهات والمسار", "k341": "متابعة", "k342": "الآن", "k343": "خطر حريق", "k344": "اضغط لفتح المسار الموصى به"}};
const IC = {"home": "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z", "sensors": "M3 12h4l3-8 4 16 3-8h4", "map": "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15", "users": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8", "settings": "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z", "flame": "M12 22c4 0 7-2.7 7-7 0-4-3-6-4-9-1 2-2 3-3.5 3.5C11 7 10 4 10 2 6 5 5 9 5 15c0 4.3 3 7 7 7z", "thermo": "M14 14.8V4a2 2 0 1 0-4 0v10.8a4 4 0 1 0 4 0z M12 9v8", "smoke": "M4 9h10a3 3 0 1 0-3-3 M4 15h13a3 3 0 1 1-3 3 M4 12h7", "gas": "M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z M12 18a2 2 0 0 1-2-2", "shield": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5", "alert": "M12 3.5l9.5 16.5h-19z M12 10v4.5 M12 17.5h.01", "phone": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z", "back": "M15 5l-7 7 7 7", "chev": "M9 5l7 7-7 7", "lock": "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4", "mail": "M3 5h18v14H3z M3 6l9 7 9-7", "user": "M20 21a8 8 0 0 0-16 0 M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z", "eye": "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "upload": "M12 16V4 M7 9l5-5 5 5 M4 16v4h16v-4", "check": "M5 12.5l4.5 4.5L19 7.5", "qr": "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M20 14v1 M14 20h1 M18 18h3v3", "scan": "M3 8V3h5 M16 3h5v5 M21 16v5h-5 M8 21H3v-5 M7 12h10", "clock": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2", "globe": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18", "bell": "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z M10 21h4", "logout": "M15 4h4v16h-4 M10 8l-4 4 4 4 M6 12h10", "info": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v6 M12 7.5h.01", "pin": "M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", "route": "M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7", "exit": "M13 3H5v18h8 M10 12h11 M17 8l4 4-4 4", "plus": "M12 5v14 M5 12h14", "key": "M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 11h9 M18 11v3 M21 11v4", "trash": "M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13", "refresh": "M20 11a8 8 0 1 0-2.3 6.3 M20 4v7h-7", "file": "M14 3H6v18h12V7z M14 3v4h4", "x": "M6 6l12 12 M18 6L6 18", "wifi": "M2 9a15 15 0 0 1 20 0 M5 12.5a10 10 0 0 1 14 0 M8.5 16a5 5 0 0 1 7 0 M12 19.5h.01", "copy": "M9 9h11v11H9z M5 15H4V4h11v1", "door": "M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17 M3 21h18 M14 12h.01", "list": "M8 6h13 M8 12h13 M8 18h13 M3.5 6h.01 M3.5 12h.01 M3.5 18h.01", "compare": "M7 4v16 M17 4v16 M3 8l4-4 4 4 M13 16l4 4 4-4", "eyeoff": "M3 3l18 18 M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9 M6.6 6.6C3.9 8.4 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 4.4-1.1 M9.9 9.9a3 3 0 0 0 4.2 4.2", "down": "M6 9l6 6 6-6", "offline": "M2 9a15 15 0 0 1 5-3.3 M22 9a15 15 0 0 0-9-3.9 M5 12.5a10 10 0 0 1 3.5-2.1 M19 12.5a10 10 0 0 0-2.4-1.6 M8.5 16a5 5 0 0 1 5.5-1 M12 19.5h.01 M3 3l18 18", "edit": "M4 20h4L19 9l-4-4L4 16z M14 6l4 4", "shieldx": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9.5 9.5l5 5 M14.5 9.5l-5 5", "grid": "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z", "target": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 12h.01", "sliders": "M4 6h10 M18 6h2 M4 12h4 M12 12h8 M4 18h12 M20 18h0 M14 4v4 M8 10v4 M16 16v4", "heart": "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"};
const KEY = 'mse-prototype-state-v3';
const RN = { bed1: ['Bedroom 1', 'غرفة نوم 1'], bath: ['Bathroom', 'دورة المياه'], bed2: ['Bedroom 2', 'غرفة نوم 2'], hall: ['Hallway', 'الممر'],
  majlis: ['Guest Reception Room', 'مجلس الضيوف'], lounge: ['Family Living Room', 'الصالة العائلية'], kitchen: ['Kitchen', 'المطبخ'] };
const ROOMS = ['bed1', 'bath', 'bed2', 'hall', 'majlis', 'lounge', 'kitchen'];
const HR = 3600000, DAY = 86400000, MIN = 60000;
const FIELDS = ['su_name', 'su_email', 'su_pw', 'su_pw2', 'li_email', 'li_pw', 'rp_email', 'ch_name', 'ch_id', 'ch_pw', 'ch_pw2', 'jh_id', 'jh_pw',
  'pf_name', 'pf_email', 'ap_cur', 'ap_new', 'ap_new2', 'hp_cur', 'hp_new', 'hp_new2', 'hm_name', 'cu_n'];
const E = {
  req: ['This field is required', 'هذا الحقل مطلوب'], email: ['Enter a valid email address, e.g. name@example.com', 'أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com'],
  name: ['Enter your full name', 'أدخل اسمك الكامل'], pw: ['Use 8+ characters with letters and numbers', 'استخدم 8 أحرف أو أكثر تتضمن حروفًا وأرقامًا'],
  match: ['Passwords do not match', 'كلمتا المرور غير متطابقتين'], exists: ['An account with this email already exists', 'يوجد حساب بهذا البريد بالفعل'],
  homePw: ['Use at least 6 characters', 'استخدم 6 أحرف على الأقل'], homeId: ['Use 4–16 letters, numbers or “-”', 'استخدم 4–16 حرفًا أو رقمًا أو «-»'],
  taken: ['This Home ID is already taken', 'رقم المنزل هذا مستخدم بالفعل'], cur: ['Current password is incorrect', 'كلمة المرور الحالية غير صحيحة'],
  same: ['Choose a different password', 'اختر كلمة مرور مختلفة'], dur: ['Enter a whole number from 1 to 99', 'أدخل رقمًا صحيحًا من 1 إلى 99'],
  homeName: ['Enter a home name', 'أدخل اسم المنزل'],
};
const AUTH = ['splash', 'welcome', 'signup', 'login', 'reset'];
const SETUP = ['setup', 'createHome', 'joinHome', 'joinGuest', 'homeReady'];
const OWNER_ONLY = ['members', 'homeMgmt', 'homePw', 'guests'];
const NAV_SCREENS = ['dashboard', 'sensors', 'floorplan', 'members', 'settings', 'notifs'];
const ADMIN = ['member', 'access', 'home'];
const ALL_SCREENS = ['splash', 'welcome', 'signup', 'login', 'reset', 'setup', 'createHome', 'joinHome', 'joinGuest', 'homeReady', 'dashboard', 'sensors', 'floorplan', 'selectRoom', 'notifs', 'fireAlert', 'route', 'members', 'homeMgmt', 'homePw', 'guests', 'guestEnded', 'settings', 'profile', 'accountPw', 'prefs', 'about'];
const AV = [['#E7F5EC', '#0B5A1E'], ['#E8F1FB', '#1D5FD3'], ['#F3ECFB', '#6D3FB5'], ['#FDF0E7', '#B54708'], ['#EAF4F1', '#0E7A66']];
// Status mapping: color + label + icon always change together.
const STC = { normal: ['#ECF7EF', '#0B5A1E', '#0B5A1E', ['Normal', 'طبيعي'], 'check'], warning: ['#FFF6E6', '#B54708', '#DC6803', ['Warning', 'تنبيه'], 'alert'],
  high: ['#FEF1EF', '#B42318', '#D92D20', ['Fire Risk', 'خطر حريق'], 'flame'], offline: ['#F1F3F5', '#475467', '#98A2B3', ['Disconnected', 'غير متصل'], 'offline'] };
const MAIN = 'ALBOGAMI-01', HOST = 'ALSAFA-22';

function freshSc() { return { scenario: 'normal', offline: false, offlineAt: 0, fireAt: 0, recovered: false, recoveredAt: 0 }; }
function N(home, type, t, title, body, to) { return { id: 'n' + t + Math.random().toString(36).slice(2, 6), home: home || null, to: to || null, type, t, title, body, readBy: [], hiddenBy: [] }; }
function fireNotif(home, sc, t) {
  return sc === 'fireHall' ? N(home, 'fire', t, ['Fire Risk · Hallway', 'خطر حريق · الممر'], ['SD-03 smoke 61% · open your route', 'SD-03 دخان 61% · افتح مسارك'])
    : N(home, 'fire', t, ['Fire Risk · Kitchen', 'خطر حريق · المطبخ'], ['Heat 68 °C · Gas 1,850 ppm', 'حرارة 68°م · غاز 1,850 ppm']);
}
function unitLabel(n, unit) {
  const en = { hours: ['Hour', 'Hours'], days: ['Day', 'Days'], weeks: ['Week', 'Weeks'] }[unit];
  const ar = { hours: ['ساعة', 'ساعتان', 'ساعات', 'ساعة'], days: ['يوم', 'يومان', 'أيام', 'يومًا'], weeks: ['أسبوع', 'أسبوعان', 'أسابيع', 'أسبوعًا'] }[unit];
  const enS = n + ' ' + (n === 1 ? en[0] : en[1]);
  const arS = n === 1 ? ar[0] : n === 2 ? ar[1] : n <= 10 ? (n + ' ' + ar[2]) : (n + ' ' + ar[3]);
  return [enS.charAt(0).toUpperCase() + enS.slice(1), arS];
}
function clone(o) { return JSON.parse(JSON.stringify(o)); }

function baseState(p) {
  const now = Date.now();
  const roleEmail = { owner: 'reena@example.com', member: 'rolan@example.com', guest: 'guest@example.com' };
  const s = {
    v: 3, lang: p.lang === 'ar' ? 'ar' : 'en', screen: 'dashboard', stack: [],
    accounts: {
      'reena@example.com': { name: 'Reena Albogami', nameAr: 'رينا البقمي', pw: 'Reena@123', homeId: MAIN, role: 'owner', visit: null },
      'rolan@example.com': { name: 'Rolan', nameAr: 'رولان', pw: 'Rolan@123', homeId: MAIN, role: 'member', visit: null },
      'hanan@example.com': { name: 'Hanan', nameAr: 'حنان', pw: 'Hanan@123', homeId: MAIN, role: 'member', visit: null },
      'haneen@example.com': { name: 'Haneen', nameAr: 'حنين', pw: 'Haneen@123', homeId: MAIN, role: 'member', visit: null },
      'mashael@example.com': { name: 'Mashael', nameAr: 'مشاعل', pw: 'Mashael@123', homeId: MAIN, role: 'member', visit: null },
      'guest@example.com': { name: 'Guest 1', nameAr: 'ضيف 1', pw: 'Guest@123', homeId: null, role: null, visit: { homeId: MAIN, inviteId: 'inv1' } },
      'alsafa.owner@example.com': { name: 'Al Safa Home Owner', nameAr: 'مالك منزل الصفا', pw: 'AlSafa@123', homeId: HOST, role: 'owner', visit: null },
    },
    homes: {
      [MAIN]: { id: MAIN, name: 'Albogami Residence', nameAr: 'منزل البقمي', pw: 'Home@2026', owner: 'reena@example.com',
        members: ['reena@example.com', 'rolan@example.com', 'hanan@example.com', 'haneen@example.com', 'mashael@example.com'],
        invites: [{ id: 'inv1', name: ['Guest 1', 'ضيف 1'], dur: ['24 hours', '24 ساعة'], created: now - 6 * HR, expires: now + 18 * HR, status: 'active', used: true },
                  { id: 'inv0', name: ['Guest 2', 'ضيف 2'], dur: ['3 days', '3 أيام'], created: now - 5 * DAY, expires: now - 2 * DAY, status: 'expired', used: true }],
        sc: freshSc() },
      [HOST]: { id: HOST, name: 'Al Safa House', nameAr: 'منزل الصفا', pw: 'Safa@2026', owner: 'alsafa.owner@example.com', members: ['alsafa.owner@example.com'],
        invites: [{ id: 'invS1', name: ['Guest 1', 'ضيف 1'], dur: ['24 hours', '24 ساعة'], created: now - 1 * HR, expires: now + 23 * HR, status: 'active', used: false }],
        sc: freshSc() },
    },
    reserved: ['HOME-1001', 'SAFE-HOME', 'DEMO-HOME'],
    locs: { ['reena@example.com|' + MAIN]: { room: 'bed2', at: now - 25 * MIN, conf: now - 25 * MIN } },
    email: roleEmail[p.role] || roleEmail.owner, loggedIn: true, knownDevice: true, keep: true,
    notifs: [
      N(MAIN, 'access', now - 2 * HR, ['Guest invitation created', 'تم إنشاء دعوة ضيف'], ['Guest 1 · valid for 24 hours', 'ضيف 1 · صالحة لمدة 24 ساعة']),
      N(MAIN, 'clear', now - 26 * HR, ['Warning ended · Kitchen', 'انتهى التنبيه · المطبخ'], ['Home status returned to Normal', 'عادت حالة المنزل إلى طبيعي']),
      N(MAIN, 'member', now - 3 * DAY, ['Mashael joined the home', 'انضمت مشاعل إلى المنزل'], ['Role: Member', 'الدور: عضو']),
      N(MAIN, 'self', now - 6 * HR, ['Successfully Joined as a Guest · Albogami Residence', 'تم الانضمام كضيف بنجاح · منزل البقمي'], ['Valid for 24 hours', 'صالحة لمدة 24 ساعة'], 'guest@example.com'),
      N(HOST, 'clear', now - 2 * DAY, ['Sensors checked · All Normal', 'تم فحص الحساسات · الكل طبيعي'], ['Home status: Normal', 'حالة المنزل: طبيعي']),
    ],
    prefs: {}, f: {}, err: {}, show: {}, dlg: null, dlgData: null, toast: null,
    loginErr: false, joinErr: false, scanErr: null, rpSent: false, hmSaved: false,
    dur: '24h', custom: { n: 3, unit: 'days' }, unitPick: 'days', smokeOpen: true, scanResult: 'valid', sysNotif: false, viewSel: null, pending: null,
  };
  s.notifs[0].readBy = []; s.notifs[1].readBy = ['reena@example.com', 'rolan@example.com', 'guest@example.com']; s.notifs[2].readBy = ['reena@example.com']; s.notifs[3].readBy = ['guest@example.com'];
  const sc = s.homes[MAIN].sc;
  if (['warning', 'fire', 'fireHall'].indexOf(p.scenario) >= 0) sc.scenario = p.scenario;
  if (sc.scenario === 'fire' || sc.scenario === 'fireHall') { sc.fireAt = now - 3 * MIN; s.notifs.unshift(fireNotif(MAIN, sc.scenario, sc.fireAt)); }
  if (sc.scenario === 'warning') s.notifs.unshift(N(MAIN, 'warning', now - 4 * MIN, ['Warning · Kitchen', 'تنبيه · المطبخ'], ['Gas 480 ppm · Heat 41 °C', 'غاز 480 ppm · حرارة 41°م']));
  if (p.offline) { sc.offline = true; sc.offlineAt = now - 7 * MIN; s.notifs.unshift(N(MAIN, 'conn', sc.offlineAt, ['Connection Lost · SD-04', 'انقطاع الاتصال · SD-04'], ['Guest Reception Room status unknown', 'حالة مجلس الضيوف غير معروفة'])); }
  if (p.firstTime) { s.loggedIn = false; s.knownDevice = false; s.screen = 'splash'; }
  else if (p.screen) s.screen = p.screen;
  if (AUTH.indexOf(s.screen) >= 0 && s.screen !== 'splash') s.loggedIn = false;
  if (['splash', 'welcome', 'signup'].indexOf(s.screen) >= 0) { s.loggedIn = false; s.knownDevice = false; }
  if (['setup', 'createHome', 'joinHome'].indexOf(s.screen) >= 0 || (s.screen === 'joinGuest' && p.dlg !== 'joined' && !p.visit)) {
    s.accounts['new.user@example.com'] = { name: 'New User', nameAr: 'مستخدم جديد', pw: 'NewUser@1', homeId: null, role: null, visit: null };
    s.email = 'new.user@example.com';
  }
  if (p.visit) { const a = s.accounts[s.email]; a.visit = { homeId: HOST, inviteId: 'invS1' }; s.homes[HOST].invites[0].used = true;
    s.notifs.unshift(N(HOST, 'self', now - 10 * MIN, ['Successfully Joined as a Guest · Al Safa House', 'تم الانضمام كضيف بنجاح · منزل الصفا'], ['Valid for 24 hours', 'صالحة لمدة 24 ساعة'], s.email)); }
  if (s.screen === 'guestEnded') { s.email = 'guest@example.com'; const i = s.homes[MAIN].invites[0]; i.status = 'revoked'; i.revokedAt = now - 5 * MIN; }
  if (p.dlg === 'joined') { s.email = 'guest@example.com'; s.dlg = 'joined'; }
  const lk = s.email + '|' + (s.accounts[s.email] && (s.accounts[s.email].visit ? s.accounts[s.email].visit.homeId : s.accounts[s.email].homeId));
  if (p.room === 'none') delete s.locs[lk]; else if (p.room) s.locs[lk] = { room: p.room, at: now - 20 * MIN, conf: now - 20 * MIN };
  if (s.screen === 'profile') { const a = s.accounts[s.email]; s.f.pf_name = p.lang === 'ar' ? a.nameAr : a.name; s.f.pf_email = s.email; }
  if (s.screen === 'homeMgmt') s.f.hm_name = p.lang === 'ar' ? 'منزل البقمي' : 'Albogami Residence';
  if (p.screen === 'fireAlert' || p.screen === 'route' || p.screen === 'joinGuest') s.stack = [p.screen === 'joinGuest' && s.accounts[s.email].homeId ? 'settings' : 'dashboard'];
  if (p.dlg === 'rm') { s.dlg = 'rm'; s.dlgData = 'rolan@example.com'; }
  if (p.dlg === 'custom') { s.dlg = 'custom'; s.f.cu_n = '2'; s.unitPick = 'weeks'; }
  if (p.dlg === 'lang') s.dlg = 'lang';
  if (p.dlg === 'call') s.dlg = 'call';
  if (p.dlg === 'qr') { s.dlg = 'qr'; s.dlgData = 'inv1'; }
  return s;
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    let saved = null;
    if (props.persist) { try { saved = JSON.parse(window.localStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; } }
    if (saved && saved.v === 3) {
      this.state = Object.assign(baseState(props), saved, { dlg: null, dlgData: null, toast: null, sysNotif: false, f: {}, err: {}, show: {} });
      if (props.launch !== false) { this.state.screen = this.launchTarget(this.state); this.state.stack = []; }
    } else this.state = baseState(props);
    this._sum = '';
  }
  componentDidMount() { this.report(); this.autoSplash(); this._iv = setInterval(() => this.setState({ tick: (this.state.tick || 0) + 1 }), 5000); this.recoveryTimer(); }
  componentWillUnmount() { clearTimeout(this._t); clearTimeout(this._sp); clearTimeout(this._rb); clearInterval(this._iv); }
  recoveryLeft(s) { const c = this.ctx(s); const sc = c.home ? c.home.sc : null; if (!sc || !sc.recovered || sc.scenario !== 'normal' || sc.offline) return 0; return Math.max(0, 10000 - (Date.now() - sc.recoveredAt)); }
  recoveryTimer() { clearTimeout(this._rb); const left = this.recoveryLeft(this.state); if (left > 0) this._rb = setTimeout(() => this.setState({ rbAt: Date.now() }), left + 30); }
  componentDidUpdate(prev, prevState) {
    const c = this.props.cmd;
    if (c && (!prev.cmd || prev.cmd.n !== c.n)) this.apply(c);
    if (this.props.persist) {
      try { const keep = Object.assign({}, this.state, { f: {}, err: {}, show: {}, dlg: null, dlgData: null, toast: null, sysNotif: false }); window.localStorage.setItem(KEY, JSON.stringify(keep)); } catch (e) { /* storage unavailable */ }
    }
    this.report();
    if (!prevState || prevState.screen !== this.state.screen) this.autoSplash();
    this.recoveryTimer();
  }
  autoSplash() {
    clearTimeout(this._sp);
    if (this.props.autoSplash && this.state.screen === 'splash') this._sp = setTimeout(() => { if (this.state.screen === 'splash') this.setState({ screen: this.state.loggedIn ? this.launchTarget(this.state) : 'welcome', stack: [] }); }, 1800);
  }
  report() {
    if (!this.props.onState) return;
    const s = this.state; const v = this.view(s); const sc = v.home ? v.home.sc : freshSc();
    const vis = this.visibleNotifs(s, v);
    const sum = { screen: v.scr, role: v.role || '—', lang: s.lang, scenario: sc.scenario, offline: sc.offline, room: this.loc(s, v).room || null, loggedIn: s.loggedIn,
      unread: vis.filter((n) => n.readBy.indexOf(s.email) < 0).length, home: v.home ? v.home.name : '—', visiting: v.visiting };
    const k = JSON.stringify(sum);
    if (k !== this._sum) { this._sum = k; this.props.onState(sum); }
  }
  tr(a) { return a[this.state.lang === 'ar' ? 1 : 0]; }
  locale() { return this.state.lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB'; }
  clock(t) { try { return new Date(t).toLocaleTimeString(this.locale(), { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  date(t) { try { return new Date(t).toLocaleString(this.locale(), { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  rel(t) {
    const d = Date.now() - t, ar = this.state.lang === 'ar';
    if (d < MIN) return ar ? 'الآن' : 'Just now';
    if (d < HR) { const m = Math.round(d / MIN); return ar ? ('قبل ' + m + ' د') : (m + ' min ago'); }
    if (d < DAY) { const h = Math.round(d / HR); return ar ? ('قبل ' + h + ' س') : (h + ' h ago'); }
    if (d < 2 * DAY) return (ar ? 'أمس، ' : 'Yesterday, ') + this.clock(t);
    return this.date(t);
  }
  left(ms) {
    const ar = this.state.lang === 'ar';
    if (ms <= 0) return ar ? 'منتهية' : 'Expired';
    const d = Math.floor(ms / DAY), h = Math.floor((ms % DAY) / HR), m = Math.floor((ms % HR) / MIN);
    if (d > 0) return ar ? (d + ' يوم ' + h + ' س متبقية') : (d + ' d ' + h + ' h left');
    if (h > 0) return ar ? (h + ' س ' + m + ' د متبقية') : (h + ' h ' + m + ' min left');
    return ar ? (m + ' د متبقية') : (m + ' min left');
  }
  dn(a) { return a ? (this.state.lang === 'ar' ? (a.nameAr || a.name) : a.name) : ''; }
  hn(h) { return h ? (this.state.lang === 'ar' ? h.nameAr : h.name) : ''; }
  rn(r) { return r ? this.tr(RN[r]) : ''; }

  // ---------- identity, homes & access
  ctx(s) {
    const acct = s.loggedIn ? s.accounts[s.email] : null;
    const primary = acct && acct.homeId ? s.homes[acct.homeId] : null;
    let home = primary, role = primary ? acct.role : null, inv = null, visiting = false, visitEnded = null;
    if (acct && acct.visit) {
      const vh = s.homes[acct.visit.homeId]; const vi = vh ? vh.invites.find((i) => i.id === acct.visit.inviteId) : null;
      if (vi && vi.status === 'active' && vi.expires > Date.now()) { home = vh; role = 'guest'; inv = vi; visiting = true; }
      else visitEnded = vi && vi.status === 'revoked' ? 'revoked' : 'expired';
    }
    return { acct, primary, home, role, inv, visiting, visitEnded };
  }
  allowed(role, scr) {
    if (OWNER_ONLY.indexOf(scr) >= 0) return role === 'owner';
    if (scr === 'sensors') return role === 'owner' || role === 'member';
    return true;
  }
  fireOnHome(h) { return !!h && (h.sc.scenario === 'fire' || h.sc.scenario === 'fireHall'); }
  launchTarget(s) {
    if (!s.loggedIn) return s.knownDevice ? 'login' : 'splash';
    const c = this.ctx(s);
    if (!c.home) return c.visitEnded ? 'guestEnded' : 'setup';
    return this.fireOnHome(c.home) ? 'route' : 'dashboard';
  }
  view(s) {
    const c = this.ctx(s);
    let scr = s.screen;
    if (AUTH.indexOf(scr) < 0 && SETUP.indexOf(scr) < 0 && scr !== 'guestEnded') {
      if (!s.loggedIn) scr = 'login';
      else if (!c.home) scr = c.visitEnded ? 'guestEnded' : 'setup';
      else if (!this.allowed(c.role, scr)) scr = 'dashboard';
    }
    if (scr === 'guestEnded' && c.home && !c.visitEnded) scr = 'dashboard';
    if (SETUP.indexOf(scr) >= 0 && !s.loggedIn) scr = 'login';
    return Object.assign({ scr }, c);
  }
  lkey(s, c) { return s.email + '|' + (c.home ? c.home.id : '-'); }
  loc(s, c) { return s.locs[this.lkey(s, c)] || { room: null, at: 0, conf: 0 }; }
  prefsFor(s) { return Object.assign({ warning: true, conn: true, access: true }, s.prefs[s.email] || {}); }
  // Centralized notification filter: active home + active role + personal access notices.
  visibleNotifs(s, c) {
    const pf = this.prefsFor(s);
    return s.notifs.filter((n) => {
      if (n.hiddenBy.indexOf(s.email) >= 0) return false;
      if (n.to) return n.to === s.email && (!n.home || !c.home || n.home === c.home.id);
      if (!c.home || n.home !== c.home.id) return false;
      if (ADMIN.indexOf(n.type) >= 0) return c.role === 'owner' && pf.access;
      if (n.type === 'warning') return pf.warning;
      if (n.type === 'conn' || n.type === 'connOk') return pf.conn;
      return true;
    });
  }

  // ---------- state helpers
  up(fn) { this.setState((s) => { const n = clone(s); fn(n); return n; }); }
  flash(pair) { clearTimeout(this._t); this.setState({ toast: pair }); this._t = setTimeout(() => this.setState({ toast: null }), 2600); }
  go(scr, root) {
    const s = this.state; const c = this.ctx(s);
    if (c.home && !this.allowed(c.role, scr)) { this.flash(['Owner access required', 'يتطلب صلاحية مالك المنزل']); return; }
    this.up((n) => {
      if (!root) n.stack.push(this.view(s).scr); else n.stack = [];
      n.screen = scr; n.dlg = null;
      const cc = this.ctx(n);
      if (scr === 'profile') { const a = n.accounts[n.email]; n.f.pf_name = n.lang === 'ar' ? (a.nameAr || a.name) : a.name; n.f.pf_email = n.email; n.err.pf_name = n.err.pf_email = null; }
      if (scr === 'homeMgmt' && cc.home) { n.f.hm_name = n.lang === 'ar' ? cc.home.nameAr : cc.home.name; n.hmSaved = false; n.err.hm_name = null; }
      if (scr === 'selectRoom') n.pending = null;
      if (scr === 'floorplan') n.viewSel = null;
      if (scr === 'reset') n.rpSent = false;
      if (scr === 'homePw') { n.f.hp_cur = n.f.hp_new = n.f.hp_new2 = ''; n.err = {}; }
      if (scr === 'accountPw') { n.f.ap_cur = n.f.ap_new = n.f.ap_new2 = ''; n.err = {}; }
      if (scr === 'joinGuest') n.scanErr = null;
      if (scr === 'joinHome') n.joinErr = false;
      if (scr === 'login') n.loginErr = false;
    });
  }
  back() {
    this.up((n) => {
      const c = this.ctx(n);
      let prev = n.stack.pop();
      while (prev && c.home && !this.allowed(c.role, prev)) prev = n.stack.pop();
      n.screen = prev || (n.loggedIn ? (c.home ? 'dashboard' : 'setup') : 'welcome'); n.dlg = null;
    });
  }
  input(k, v) {
    this.up((n) => {
      n.f[k] = v; n.err[k] = null;
      if (k === 'rp_email') n.rpSent = false;
      if (k.indexOf('li_') === 0) n.loginErr = false;
      if (k.indexOf('jh_') === 0) n.joinErr = false;
      if (k === 'hm_name') n.hmSaved = false;
    });
  }
  setRoom(r, msg) {
    this.up((n) => { const c = this.ctx(n); n.locs[this.lkey(n, c)] = { room: r, at: Date.now(), conf: Date.now() }; n.pending = null; n.viewSel = null; });
    if (msg) this.flash(['Location updated · ' + RN[r][0], 'تم تحديث الموقع · ' + RN[r][1]]);
  }
  // Email: local part + dotted domain whose final label is letters only (rejects ".com6", "user@example", "user@").
  validEmail(e) { return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/.test((e || '').trim()) && !/\.\./.test(e || ''); }
  strongPw(p) { return (p || '').length >= 8 && /[A-Za-z]/.test(p) && /\d/.test(p); }
  endVisitsForInvite(n, homeId, invId, reason) {
    Object.keys(n.accounts).forEach((em) => {
      const a = n.accounts[em];
      if (a.visit && a.visit.homeId === homeId && a.visit.inviteId === invId) {
        const hh = n.homes[homeId];
        n.notifs.unshift(N(a.homeId || homeId, 'self', Date.now(), reason === 'revoked' ? ['Guest Access Revoked · ' + hh.name, 'تم إلغاء وصول الضيف · ' + hh.nameAr] : ['Guest Visit Expired · ' + hh.name, 'انتهت مدة الزيارة · ' + hh.nameAr],
          this.returnBody(n, a), em));
        if (a.homeId) a.visit = null;
      }
    });
  }

  returnBody(n, a) {
    if (!a.homeId) return ['Ask the Home Owner for a new invitation', 'اطلب دعوة جديدة من مالك المنزل'];
    return this.fireOnHome(n.homes[a.homeId]) ? ['Opened Your Primary Home Evacuation Interface', 'تم فتح واجهة الإخلاء لمنزلك الأساسي'] : ['Returned to Your Primary Home Dashboard', 'تمت العودة إلى واجهة منزلك الأساسي'];
  }
  // ---------- actions
  doSignup() {
    const s = this.state, f = s.f, e = {};
    const name = (f.su_name || '').trim(), email = (f.su_email || '').trim().toLowerCase();
    if (!name) e.su_name = 'req'; else if (name.length < 2) e.su_name = 'name';
    if (!email) e.su_email = 'req'; else if (!this.validEmail(email)) e.su_email = 'email'; else if (s.accounts[email]) e.su_email = 'exists';
    if (!f.su_pw) e.su_pw = 'req'; else if (!this.strongPw(f.su_pw)) e.su_pw = 'pw';
    if (!f.su_pw2) e.su_pw2 = 'req'; else if (f.su_pw2 !== f.su_pw) e.su_pw2 = 'match';
    if (Object.keys(e).length) { this.setState({ err: Object.assign({}, s.err, e) }); return; }
    this.up((n) => { n.accounts[email] = { name, nameAr: name, pw: f.su_pw, homeId: null, role: null, visit: null }; n.email = email; n.loggedIn = true; n.knownDevice = true; n.f = {}; n.err = {}; n.screen = 'setup'; n.stack = []; });
  }
  doLogin() {
    const s = this.state, f = s.f, e = {};
    const email = (f.li_email || '').trim().toLowerCase();
    if (!email) e.li_email = 'req'; else if (!this.validEmail(email)) e.li_email = 'email';
    if (!f.li_pw) e.li_pw = 'req';
    if (Object.keys(e).length) { this.setState({ err: Object.assign({}, s.err, e) }); return; }
    const a = s.accounts[email];
    if (!a || a.pw !== f.li_pw) { this.setState({ loginErr: true }); return; }
    this.up((n) => { n.email = email; n.loggedIn = true; n.knownDevice = true; n.f = {}; n.err = {}; n.loginErr = false; n.stack = []; n.screen = this.launchTarget(n); });
  }
  doReset() {
    const s = this.state, v = (s.f.rp_email || '').trim();
    if (!v) { this.setState({ err: Object.assign({}, s.err, { rp_email: 'req' }), rpSent: false }); return; }
    if (!this.validEmail(v)) { this.setState({ err: Object.assign({}, s.err, { rp_email: 'email' }), rpSent: false }); return; }
    this.setState({ rpSent: true, rpTo: v });
  }
  doLogout() { this.up((n) => { n.loggedIn = false; n.screen = 'login'; n.stack = []; n.dlg = null; n.f = {}; n.err = {}; }); }
  endVisit() {
    const a = this.state.accounts[this.state.email]; const hasPrimary = !!(a && a.homeId);
    this.up((n) => { const acc = n.accounts[n.email]; const hh = acc.visit ? n.homes[acc.visit.homeId] : null;
      if (hh) n.notifs.unshift(N(acc.homeId || hh.id, 'self', Date.now(), ['Guest Visit Ended · ' + hh.name, 'انتهت الزيارة · ' + hh.nameAr], this.returnBody(n, acc), n.email));
      acc.visit = null; n.stack = []; n.dlg = null; n.screen = hasPrimary ? this.launchTarget(n) : 'setup'; });
    this.flash(['Guest visit ended', 'انتهت الزيارة']);
  }
  doCreateHome() {
    const s = this.state, f = s.f, e = {};
    const name = (f.ch_name || '').trim(), id = (f.ch_id || '').trim().toUpperCase();
    if (!name) e.ch_name = 'homeName';
    if (!id) e.ch_id = 'req'; else if (!/^[A-Z0-9-]{4,16}$/.test(id)) e.ch_id = 'homeId'; else if (s.homes[id] || s.reserved.indexOf(id) >= 0) e.ch_id = 'taken';
    if (!f.ch_pw) e.ch_pw = 'req'; else if (f.ch_pw.length < 6) e.ch_pw = 'homePw';
    if (!f.ch_pw2) e.ch_pw2 = 'req'; else if (f.ch_pw2 !== f.ch_pw) e.ch_pw2 = 'match';
    if (Object.keys(e).length) { this.setState({ err: Object.assign({}, s.err, e) }); return; }
    this.up((n) => {
      n.homes[id] = { id, name, nameAr: name, pw: f.ch_pw, owner: n.email, members: [n.email], invites: [], sc: freshSc() };
      const a = n.accounts[n.email]; a.homeId = id; a.role = 'owner'; a.visit = null;
      n.f = {}; n.err = {}; n.screen = 'homeReady'; n.stack = [];
      n.notifs.unshift(N(id, 'home', Date.now(), ['Home created · ' + name, 'تم إنشاء المنزل · ' + name], ['You are the Home Owner', 'أنت مالك المنزل']));
    });
  }
  doJoinHome() {
    const s = this.state, f = s.f, e = {};
    const id = (f.jh_id || '').trim().toUpperCase();
    if (!id) e.jh_id = 'req';
    if (!f.jh_pw) e.jh_pw = 'req';
    if (Object.keys(e).length) { this.setState({ err: Object.assign({}, s.err, e) }); return; }
    const h = s.homes[id];
    if (!h || h.pw !== f.jh_pw) { this.setState({ joinErr: true }); return; }
    this.up((n) => {
      const hh = n.homes[id]; if (hh.members.indexOf(n.email) < 0) hh.members.push(n.email);
      const a = n.accounts[n.email]; a.homeId = id; a.role = 'member'; a.visit = null;
      n.f = {}; n.err = {}; n.screen = 'dashboard'; n.stack = [];
      n.notifs.unshift(N(id, 'member', Date.now(), [a.name + ' joined the home', 'انضم ' + (a.nameAr || a.name) + ' إلى المنزل'], ['Role: Member', 'الدور: عضو']));
    });
    this.flash(['Joined ' + h.name, 'تم الانضمام إلى ' + h.nameAr]);
  }
  doScan() {
    const r = this.state.scanResult;
    const msgs = { expired: ['This invitation has expired. Ask the Home Owner for a new one', 'انتهت صلاحية هذه الدعوة. اطلب دعوة جديدة من مالك المنزل'],
      revoked: ['This invitation was revoked by the Home Owner', 'ألغى مالك المنزل هذه الدعوة'], invalid: ['This QR code is not a valid My Safe Exit invitation', 'هذا الرمز ليس دعوة صالحة لتطبيق مخرجي الآمن'] };
    if (r !== 'valid') { this.setState({ scanErr: msgs[r] }); return; }
    this.up((n) => {
      const a = n.accounts[n.email]; const now = Date.now();
      const hostId = a.homeId === MAIN ? HOST : (a.homeId === HOST ? MAIN : MAIN);
      const h = n.homes[hostId];
      let inv = h.invites.find((i) => i.status === 'active' && i.expires > now && !i.used);
      if (!inv) { const k = h.invites.length + 1; inv = { id: 'inv' + now, name: ['Guest ' + k, 'ضيف ' + k], dur: ['24 hours', '24 ساعة'], created: now, expires: now + DAY, status: 'active' }; h.invites.unshift(inv); }
      inv.used = true;
      a.visit = { homeId: hostId, inviteId: inv.id };
      n.notifs.unshift(N(hostId, 'self', now, ['Successfully Joined as a Guest · ' + h.name, 'تم الانضمام كضيف بنجاح · ' + h.nameAr], ['Valid for ' + inv.dur[0], 'صالحة لمدة ' + inv.dur[1]], n.email));
      n.scanErr = null; n.dlg = 'joined'; n.screen = 'joinGuest';
    });
  }
  confirmRemove() {
    const em = this.state.dlgData; const a = this.state.accounts[em];
    this.up((n) => {
      const c = this.ctx(n); const h = n.homes[c.home.id]; h.members = h.members.filter((x) => x !== em);
      if (n.accounts[em]) { n.accounts[em].homeId = null; n.accounts[em].role = null; }
      delete n.locs[em + '|' + h.id];
      n.dlg = null; n.dlgData = null;
      n.notifs.unshift(N(h.id, 'member', Date.now(), [(a ? a.name : '') + ' removed from the home', 'تمت إزالة ' + (a ? a.nameAr : '') + ' من المنزل'], ['By the Home Owner', 'بواسطة مالك المنزل']));
    });
    this.flash(['Member removed successfully', 'تمت إزالة العضو بنجاح']);
  }
  genInvite() {
    const s = this.state; const now = Date.now(); const c = this.ctx(s);
    const unitMs = { hours: HR, days: DAY, weeks: 7 * DAY };
    const map = { '24h': [DAY, ['24 hours', '24 ساعة']], '3d': [3 * DAY, ['3 days', '3 أيام']], '1w': [7 * DAY, ['1 week', 'أسبوع']] };
    const ms = s.dur === 'custom' ? s.custom.n * unitMs[s.custom.unit] : map[s.dur][0];
    const durL = s.dur === 'custom' ? unitLabel(s.custom.n, s.custom.unit) : map[s.dur][1];
    const h = c.home; const k = h.invites.length + 1; const id = 'inv' + now;
    this.up((n) => {
      n.homes[h.id].invites.unshift({ id, name: ['Guest ' + k, 'ضيف ' + k], dur: durL, created: now, expires: now + ms, status: 'active', used: false });
      n.dlg = 'qr'; n.dlgData = id;
      n.dur = '24h'; n.custom = { n: 3, unit: 'days' };   // selector returns to its default; "Custom" label resets
      n.notifs.unshift(N(h.id, 'access', now, ['Guest invitation created', 'تم إنشاء دعوة ضيف'], ['Guest ' + k + ' · ' + durL[0], 'ضيف ' + k + ' · ' + durL[1]]));
    });
  }
  confirmRevoke() {
    const id = this.state.dlgData;
    this.up((n) => {
      const c = this.ctx(n); const h = n.homes[c.home.id]; const inv = h.invites.find((i) => i.id === id);
      if (inv) { inv.status = 'revoked'; inv.revokedAt = Date.now();
        n.notifs.unshift(N(h.id, 'access', Date.now(), ['Guest access revoked', 'تم إلغاء وصول الضيف'], [inv.name[0], inv.name[1]]));
        this.endVisitsForInvite(n, h.id, id, 'revoked'); }
      n.dlg = null; n.dlgData = null;
    });
    this.flash(['Guest access revoked', 'تم إلغاء وصول الضيف']);
  }
  confirmCustom() {
    const v = (this.state.f.cu_n || '').trim(); const num = Number(v);
    if (!/^\d{1,2}$/.test(v) || num < 1 || num > 99) { this.setState({ err: Object.assign({}, this.state.err, { cu_n: 'dur' }) }); return; }
    this.setState({ dur: 'custom', custom: { n: num, unit: this.state.unitPick }, dlg: null });
  }
  saveProfile() {
    const s = this.state, f = s.f, e = {};
    const name = (f.pf_name || '').trim(), email = (f.pf_email || '').trim().toLowerCase();
    if (!name) e.pf_name = 'req'; else if (name.length < 2) e.pf_name = 'name';
    if (!email) e.pf_email = 'req'; else if (!this.validEmail(email)) e.pf_email = 'email'; else if (email !== s.email && s.accounts[email]) e.pf_email = 'exists';
    if (Object.keys(e).length) { this.setState({ err: Object.assign({}, s.err, e) }); return; }
    this.up((n) => {
      const a = n.accounts[n.email];
      if (n.lang === 'ar') a.nameAr = name; else { if ((a.nameAr || '') === (a.name || '')) a.nameAr = name; a.name = name; }
      if (email !== n.email) {
        const old = n.email;
        n.accounts[email] = a; delete n.accounts[old];
        Object.keys(n.homes).forEach((k) => { const h = n.homes[k]; h.members = h.members.map((x) => (x === old ? email : x)); if (h.owner === old) h.owner = email; });
        Object.keys(n.locs).forEach((k) => { if (k.indexOf(old + '|') === 0) { n.locs[email + k.slice(old.length)] = n.locs[k]; delete n.locs[k]; } });
        n.notifs.forEach((x) => { if (x.to === old) x.to = email; x.readBy = x.readBy.map((y) => (y === old ? email : y)); x.hiddenBy = x.hiddenBy.map((y) => (y === old ? email : y)); });
        if (n.prefs[old]) { n.prefs[email] = n.prefs[old]; delete n.prefs[old]; }
        n.email = email;
      }
      const prev = n.stack.pop(); n.screen = prev || 'settings';
    });
    this.flash(['Profile updated', 'تم تحديث الملف الشخصي']);
  }
  saveAccountPw() {
    const s = this.state, f = s.f, e = {}; const a = s.accounts[s.email];
    if (!f.ap_cur) e.ap_cur = 'req'; else if (f.ap_cur !== a.pw) e.ap_cur = 'cur';
    if (!f.ap_new) e.ap_new = 'req'; else if (!this.strongPw(f.ap_new)) e.ap_new = 'pw'; else if (f.ap_new === f.ap_cur) e.ap_new = 'same';
    if (!f.ap_new2) e.ap_new2 = 'req'; else if (f.ap_new2 !== f.ap_new) e.ap_new2 = 'match';
    if (Object.keys(e).length) { this.setState({ err: Object.assign({}, s.err, e) }); return; }
    this.up((n) => { n.accounts[n.email].pw = f.ap_new; n.f.ap_cur = n.f.ap_new = n.f.ap_new2 = ''; const prev = n.stack.pop(); n.screen = prev || 'settings'; });
    this.flash(['Account password updated', 'تم تحديث كلمة مرور الحساب']);
  }
  saveHomePw() {
    const s = this.state, f = s.f, e = {}; const h = this.ctx(s).home;
    if (!f.hp_cur) e.hp_cur = 'req'; else if (f.hp_cur !== h.pw) e.hp_cur = 'cur';
    if (!f.hp_new) e.hp_new = 'req'; else if (f.hp_new.length < 6) e.hp_new = 'homePw'; else if (f.hp_new === f.hp_cur) e.hp_new = 'same';
    if (!f.hp_new2) e.hp_new2 = 'req'; else if (f.hp_new2 !== f.hp_new) e.hp_new2 = 'match';
    if (Object.keys(e).length) { this.setState({ err: Object.assign({}, s.err, e) }); return; }
    this.up((n) => { n.homes[h.id].pw = f.hp_new; n.f.hp_cur = n.f.hp_new = n.f.hp_new2 = ''; const prev = n.stack.pop(); n.screen = prev || 'settings';
      n.notifs.unshift(N(h.id, 'access', Date.now(), ['Home password changed', 'تم تغيير كلمة مرور المنزل'], ['Share the new password with members', 'شارك كلمة المرور الجديدة مع الأعضاء'])); });
    this.flash(['Home password updated', 'تم تحديث كلمة مرور المنزل']);
  }
  saveHomeName() {
    const v = (this.state.f.hm_name || '').trim();
    if (!v) { this.setState({ err: Object.assign({}, this.state.err, { hm_name: 'homeName' }) }); return; }
    this.up((n) => { const h = n.homes[this.ctx(n).home.id]; h.name = v; h.nameAr = v; n.hmSaved = true; });
  }
  openNotif(id) {
    const s = this.state; const nt = s.notifs.find((x) => x.id === id); const c = this.ctx(s);
    this.up((n) => { const x = n.notifs.find((y) => y.id === id); if (x && x.readBy.indexOf(n.email) < 0) x.readBy.push(n.email); });
    if (nt && nt.type === 'fire' && this.fireOnHome(c.home)) this.up((n) => { n.screen = 'route'; n.stack = []; });
  }

  // ---------- evaluator commands (Demo Control Panel) — they act on the active home
  apply(c) {
    const t = c.type, a = c.arg;
    const now = Date.now();
    if (t === 'reset') { try { window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ } const b = baseState({ lang: this.state.lang }); b.screen = 'dashboard'; this.setState(b); this.flash(['Demo reset', 'تمت إعادة الضبط']); return; }
    if (t === 'firstTime') { this.setState(baseState({ lang: this.state.lang, firstTime: true })); return; }
    this.up((n) => {
      const cc = this.ctx(n);
      const hh = n.homes[(cc.home && cc.home.id) || (cc.primary && cc.primary.id) || MAIN]; const sc = hh.sc;
      const fire = sc.scenario === 'fire' || sc.scenario === 'fireHall';
      const lk = this.lkey(n, cc);
      const leaveEmergency = () => { if (['route', 'fireAlert'].indexOf(n.screen) >= 0) { n.screen = 'dashboard'; n.stack = []; } };
      const endAlert = () => { sc.recovered = true; sc.recoveredAt = now; n.notifs.unshift(N(hh.id, 'clear', now, ['Fire Alert Ended', 'انتهى تنبيه الحريق'], ['Home status: Normal', 'حالة المنزل: طبيعي'])); };
      const startFire = (kind) => { if (sc.scenario !== kind) { sc.scenario = kind; sc.fireAt = now; n.notifs.unshift(fireNotif(hh.id, kind, now)); } sc.recovered = false; };
      if (t === 'returning') { n.loggedIn = true; n.knownDevice = true; if (!n.accounts[n.email] || (!n.accounts[n.email].homeId && !n.accounts[n.email].visit)) n.email = 'reena@example.com'; n.screen = this.launchTarget(n); n.stack = []; n.sysNotif = false; }
      if (t === 'role') {
        n.email = { owner: 'reena@example.com', member: 'rolan@example.com', guest: 'guest@example.com' }[a];
        const acct = n.accounts[n.email]; const m = n.homes[MAIN];
        if (a !== 'guest' && !acct.homeId) { acct.homeId = MAIN; acct.role = a; if (m.members.indexOf(n.email) < 0) m.members.push(n.email); }
        if (a === 'guest') { let inv = acct.visit ? m.invites.find((i) => i.id === acct.visit.inviteId) : null;
          if (!inv || inv.status !== 'active' || inv.expires < now) { inv = { id: 'inv' + now, name: ['Guest 1', 'ضيف 1'], dur: ['24 hours', '24 ساعة'], created: now, expires: now + 18 * HR, status: 'active', used: true }; m.invites.unshift(inv); }
          acct.visit = { homeId: MAIN, inviteId: inv.id }; }
        n.loggedIn = true; n.knownDevice = true; n.dlg = null;
        const c2 = this.ctx(n); if (AUTH.indexOf(n.screen) >= 0 || SETUP.indexOf(n.screen) >= 0 || !this.allowed(c2.role, n.screen) || n.screen === 'guestEnded') { n.screen = this.launchTarget(n); n.stack = []; }
      }
      if (t === 'lang') n.lang = a;
      if (t === 'normal') { if (fire) { endAlert(); leaveEmergency(); } sc.scenario = 'normal'; n.sysNotif = false; }
      if (t === 'warning') { if (fire) leaveEmergency(); sc.scenario = 'warning'; sc.recovered = false; n.notifs.unshift(N(hh.id, 'warning', now, ['Warning · Kitchen', 'تنبيه · المطبخ'], ['Gas 480 ppm · Heat 41 °C', 'غاز 480 ppm · حرارة 41°م'])); }
      if (t === 'fire' || t === 'notify') { startFire('fire'); n.sysNotif = true; }
      if (t === 'lost') { if (!sc.offline) { sc.offline = true; sc.offlineAt = now; n.notifs.unshift(N(hh.id, 'conn', now, ['Connection Lost · SD-04', 'انقطاع الاتصال · SD-04'], ['Guest Reception Room status unknown', 'حالة مجلس الضيوف غير معروفة'])); } }
      if (t === 'restore') { if (sc.offline) { sc.offline = false; n.notifs.unshift(N(hh.id, 'connOk', now, ['SD-04 connected · Normal', 'SD-04 متصل · طبيعي'], ['Readings are current again', 'القراءات محدثة مجددًا'])); } }
      if (t === 'reopen') { n.sysNotif = false; n.dlg = null; n.screen = this.launchTarget(n); n.stack = []; }
      if (t === 'expireSession') { n.loggedIn = false; n.screen = 'login'; n.stack = []; n.dlg = null; n.sysNotif = false; }
      if (t === 'selectRoom') { n.screen = 'selectRoom'; n.pending = null; n.stack = n.loggedIn ? ['dashboard'] : []; }
      if (t === 'unknown' || t === 'recommended' || t === 'unavailable') {
        if (t === 'unavailable') { startFire('fireHall'); n.locs[lk] = { room: 'bed1', at: now, conf: now }; }
        else startFire('fire');
        if (t === 'unknown') delete n.locs[lk];
        if (t === 'recommended') { const cur = n.locs[lk]; if (!cur || cur.room === 'bed1') n.locs[lk] = { room: 'bed2', at: now, conf: now }; }
        n.sysNotif = false; n.screen = 'route'; n.stack = ['dashboard'];
      }
      if (t === 'recover') { if (fire) { sc.scenario = 'normal'; endAlert(); n.notifs.forEach((x) => { if (x.type === 'fire' && x.home === hh.id && x.readBy.indexOf(n.email) < 0) x.readBy.push(n.email); }); } n.sysNotif = false; leaveEmergency(); }
      if (t === 'guestAccess') { n.email = 'reena@example.com'; n.loggedIn = true; n.accounts[n.email].visit = null; n.screen = 'guests'; n.stack = ['settings']; }
      if (t === 'expireGuests') { hh.invites.forEach((i) => { if (i.status === 'active') { i.status = 'expired'; i.expires = now - MIN; this.endVisitsForInvite(n, hh.id, i.id, 'expired'); } });
        n.notifs.unshift(N(hh.id, 'access', now, ['Guest invitations expired', 'انتهت صلاحية دعوات الضيوف'], ['Guest access has ended', 'انتهى وصول الضيوف'])); }
      if (t === 'scan') n.scanResult = a;
      if (t === 'visitStart') {
        if (n.email === 'guest@example.com' || !n.accounts[n.email].homeId) n.email = 'rolan@example.com';
        const acct = n.accounts[n.email]; const hostId = acct.homeId === HOST ? MAIN : HOST; const h = n.homes[hostId];
        const inv = { id: 'inv' + now, name: ['Guest ' + (h.invites.length + 1), 'ضيف ' + (h.invites.length + 1)], dur: ['24 hours', '24 ساعة'], created: now, expires: now + DAY, status: 'active', used: true };
        h.invites.unshift(inv); acct.visit = { homeId: hostId, inviteId: inv.id }; n.loggedIn = true;
        n.notifs.unshift(N(hostId, 'self', now, ['Successfully Joined as a Guest · ' + h.name, 'تم الانضمام كضيف بنجاح · ' + h.nameAr], ['Valid for 24 hours', 'صالحة لمدة 24 ساعة'], n.email));
        n.screen = this.launchTarget(n); n.stack = [];
      }
      if (t === 'visitExpire' || t === 'visitRevoke') {
        const acct = n.accounts[n.email];
        if (acct && acct.visit) { const h = n.homes[acct.visit.homeId]; const inv = h.invites.find((i) => i.id === acct.visit.inviteId);
          if (inv) { if (t === 'visitRevoke') { inv.status = 'revoked'; inv.revokedAt = now; } else { inv.status = 'expired'; inv.expires = now - MIN; }
            this.endVisitsForInvite(n, h.id, inv.id, t === 'visitRevoke' ? 'revoked' : 'expired'); }
          n.screen = this.launchTarget(n); n.stack = []; n.dlg = null; }
      }
      if (t === 'visitEnd') { const acct = n.accounts[n.email]; if (acct && acct.visit) { const hh2 = n.homes[acct.visit.homeId];
        n.notifs.unshift(N(acct.homeId || hh2.id, 'self', now, ['Guest Visit Ended · ' + hh2.name, 'انتهت الزيارة · ' + hh2.nameAr], this.returnBody(n, acct), n.email));
        acct.visit = null; n.screen = acct.homeId ? this.launchTarget(n) : 'setup'; n.stack = []; } }
    });
  }

  // ---------- render
  renderVals() {
    const s = this.state; const ar = s.lang === 'ar'; const now = Date.now();
    const v = this.view(s); const scr = v.scr; const role = v.role; const home = v.home; const acct = v.acct;
    const tr = (p) => p[ar ? 1 : 0];
    const sc = home ? home.sc : freshSc();
    const fire = sc.scenario === 'fire' || sc.scenario === 'fireHall';
    const S = {}; ALL_SCREENS.forEach((k) => { S[k] = false; }); S[scr] = true;
    const f = {}, on = {}, er = {}, eo = {}, eb = {}, ebg = {}, ai = {}, ty = {}, tg = {}, sh = {}, shb = {}, hdb = {}, nh = {};
    FIELDS.forEach((k) => {
      const e = s.err[k]; const shown = !!s.show[k];
      f[k] = s.f[k] || ''; on[k] = (ev) => this.input(k, ev && ev.target ? ev.target.value : '');
      er[k] = e ? tr(E[e]) : ''; eo[k] = !!e; nh[k] = !e; eb[k] = e ? '#F04438' : '#E4EBE7'; ebg[k] = e ? '#FFF8F7' : '#F5F8F6'; ai[k] = e ? 'true' : 'false';
      ty[k] = shown ? 'text' : 'password'; sh[k] = shown ? 'true' : 'false'; shb[k] = shown; hdb[k] = !shown;
      tg[k] = () => this.up((n) => { n.show[k] = !n.show[k]; });
    });
    const go = (x) => () => this.go(x);
    const root = (x) => () => this.go(x, true);
    const nav = {
      afterSplash: () => this.up((n) => { n.screen = n.loggedIn ? this.launchTarget(n) : 'welcome'; n.stack = []; }),
      signup: go('signup'), login: go('login'), loginRoot: root('login'), reset: go('reset'),
      welcomeBack: () => (s.stack.length ? this.back() : this.go('welcome', true)),
      createHome: go('createHome'), joinHome: go('joinHome'), joinGuest: go('joinGuest'), joinGuestRoot: root('joinGuest'), setupRoot: () => this.up((n) => { const a = n.accounts[n.email]; if (a) a.visit = null; n.screen = 'setup'; n.stack = []; }),
      dashRoot: () => this.up((n) => { n.screen = 'dashboard'; n.stack = []; n.dlg = null; }),
      sensorsTab: root('sensors'), planTab: root('floorplan'), selectRoom: go('selectRoom'), route: go('route'), routeRoot: root('route'),
      notifs: go('notifs'), members: go('members'), homePw: go('homePw'), guests: go('guests'), homeMgmt: go('homeMgmt'),
      profile: go('profile'), prefs: go('prefs'), accountPw: go('accountPw'), about: go('about'), visit: go('joinGuest'),
    };
    // user
    const roleMeta = { owner: [['Owner', 'المالك'], '#ECF7EF', '#0B5A1E'], member: [['Member', 'عضو'], '#EBF2FE', '#1D5FD3'], guest: [['Guest', 'ضيف'], '#FFF6E6', '#B54708'] }[role] || [['—', '—'], '#F5F8F6', '#5B6A62'];
    const uname = this.dn(acct);
    const u = { name: uname, first: uname.split(' ')[0], email: s.email || '', initial: (uname || '?').trim().charAt(0).toUpperCase(),
      roleLabel: tr(roleMeta[0]), roleBg: roleMeta[1], roleFg: roleMeta[2], isOwner: role === 'owner', isGuest: role === 'guest', notGuest: role !== 'guest',
      canVisit: !!v.primary && !v.visiting, visiting: v.visiting, primaryName: this.hn(v.primary),
      remaining: v.inv ? this.left(v.inv.expires - now) : '', visitUntil: v.inv ? tr(['Until ', 'حتى ']) + this.date(v.inv.expires) : '' };
    const hm = home ? { name: this.hn(home), id: home.id, ownerName: this.dn(s.accounts[home.owner]), count: home.members.length, ownerCount: 1, memberCount: Math.max(0, home.members.length - 1) }
                    : { name: '', id: '', ownerName: '', count: 0, ownerCount: 0, memberCount: 0 };
    // sensors (per active home)
    const base = [['sd1', 'SD-01', 'smoke', 'bed1', 4, '%'], ['sd2', 'SD-02', 'smoke', 'bed2', 3, '%'], ['sd3', 'SD-03', 'smoke', 'hall', 5, '%'], ['sd4', 'SD-04', 'smoke', 'majlis', 4, '%'],
      ['sd5', 'SD-05', 'smoke', 'lounge', 6, '%'], ['gd1', 'GD-01', 'gas', 'kitchen', 120, ' ppm'], ['hd1', 'HD-01', 'heat', 'kitchen', 24, ' °C']];
    const ov = { warning: { gd1: [480, 'warning'], hd1: [41, 'warning'] }, fire: { hd1: [68, 'high'], gd1: [1850, 'high'], sd5: [34, 'warning'] },
      fireHall: { sd3: [61, 'high'], sd1: [22, 'warning'], sd2: [18, 'warning'] } }[sc.scenario] || {};
    // Connected sensors keep updating (small simulated variation every 5 s); a disconnected sensor keeps its last recorded reading.
    const J = [0, 1, -1, 1, 0, -1];
    const tick = s.tick || 0;
    const sens = base.map((b, idx) => {
      let val = b[4], st = 'normal'; if (ov[b[0]]) { val = ov[b[0]][0]; st = ov[b[0]][1]; }
      const off = sc.offline && b[0] === 'sd4';
      const step = b[2] === 'gas' ? (val >= 1000 ? 20 : 5) : 1;
      const live = off ? val : Math.max(0, val + J[(tick + idx) % 6] * step);
      if (off) st = 'offline';
      const c = STC[st];
      const unit = b[5].trim();
      return { key: b[0], id: b[1], kind: b[2], room: this.rn(b[3]), num: live.toLocaleString('en-US'), unit, raw: live, val: live.toLocaleString('en-US') + b[5], status: tr(c[3]), st, off, bg: c[0], fg: c[1], d: IC[c[4]], idBg: off ? '#98A2B3' : c[1],
        valC: off ? '#98A2B3' : (st === 'normal' ? '#102018' : c[1]), conn: off ? tr(['Current Status Unknown', 'الحالة الحالية غير معروفة']) : tr(['Connected', 'متصل']), connC: off ? '#98A2B3' : '#16A34A',
        lastLbl: off ? tr(['Last Recorded Reading', 'آخر قراءة محفوظة']) : '',
        upd: off ? tr(['Last update ', 'آخر تحديث ']) + this.clock(sc.offlineAt) : tr(['Updated ', 'تحديث ']) + this.clock(now) };
    });
    const rank = { normal: 0, offline: 1, warning: 2, high: 3 };
    const worst = (list) => list.reduce((w, x) => (rank[x.st] > rank[w] ? x.st : w), 'normal');
    const smokeL = sens.filter((x) => x.kind === 'smoke'); const gd = sens.find((x) => x.key === 'gd1'); const hd = sens.find((x) => x.key === 'hd1');
    const smW = worst(smokeL); const smC = STC[smW];
    const sm = { bg: smC[0], fg: smC[1], status: tr(smC[3]), d: IC[smC[4]], connected: smokeL.filter((x) => x.st !== 'offline').length + '/5 ' + tr(['connected', 'متصلة']) };
    const smokeMax = smokeL.filter((x) => x.st !== 'offline').reduce((m, x) => Math.max(m, parseInt(x.val, 10)), 0);
    const cats = [['smoke', ['Smoke', 'الدخان'], smokeL, smokeMax + '%', '5'], ['gas', ['Gas', 'الغاز'], [gd], gd.val, '1'], ['thermo', ['Heat', 'الحرارة'], [hd], hd.val, '1']].map((c) => {
      const w = worst(c[2]); const cc = STC[w];
      const parts = String(c[3]).match(/^([\d,.]+)\s*(.*)$/) || [null, c[3], ''];
      return { d: IC[c[0]], sd: IC[cc[4]], name: tr(c[1]), val: c[3], num: parts[1], unit: parts[2], status: tr(cc[3]), bg: cc[0], fg: cc[1], bd: w === 'normal' ? '#E4EBE7' : cc[2], count: '×' + c[4] };
    });
    const counts = { normal: 0, warning: 0, high: 0, offline: 0 }; sens.forEach((x) => { counts[x.st] += 1; });
    const sumTiles = [['normal', ['Normal', 'طبيعي']], ['warning', ['Warning', 'تنبيه']], ['high', ['Fire Risk', 'خطر حريق']], ['offline', ['Disconnected', 'غير متصل']]].map((z) => ({ n: counts[z[0]], label: tr(z[1]), bg: STC[z[0]][0], fg: STC[z[0]][1], d: IC[STC[z[0]][4]] }));
    // home status (color + label + icon together)
    const kind = fire ? 'fire' : sc.offline ? 'lost' : sc.scenario === 'warning' ? 'warning' : 'normal';
    const where = sc.scenario === 'fireHall' ? ['Hallway · SD-03', 'الممر · SD-03'] : ['Kitchen · HD-01, GD-01', 'المطبخ · HD-01، GD-01'];
    const sv = (k) => sens.find((x) => x.key === k);
    const nConn = sens.filter((x) => !x.off).length;
    const offS = sens.filter((x) => x.off);
    const offRoom = offS.length ? offS[0].room : '';
    const offIds = offS.map((x) => x.id).join(', ');
    const iso = (x) => '\u2066' + x + '\u2069';   // keep Latin values in place inside Arabic sentences
    const connLine = [offIds + ' Disconnected · ' + nConn + ' of 7 Sensors Connected', iso(offIds) + ' غير متصل · ' + nConn + ' من 7 حساسات متصلة'];
    const warnRead = ['Gas: ' + sv('gd1').val + ' · Temperature: ' + sv('hd1').num + '°C', 'الغاز: ' + iso(sv('gd1').val) + ' · الحرارة: ' + iso(sv('hd1').num + '°C')];
    const fireRead = sc.scenario === 'fireHall' ? ['SD-03 Smoke: ' + sv('sd3').val + ' · SD-01: ' + sv('sd1').val, 'دخان ' + iso('SD-03') + ': ' + iso(sv('sd3').val) + ' · ' + iso('SD-01') + ': ' + iso(sv('sd1').val)]
      : ['Temperature: ' + sv('hd1').num + '°C · Gas: ' + sv('gd1').val, 'الحرارة: ' + iso(sv('hd1').num + '°C') + ' · الغاز: ' + iso(sv('gd1').val)];
    const stt = {
      normal: [['Normal', 'طبيعي'], ['No Active Fire Alert', 'لا يوجد تنبيه حريق نشط'], ['7 of 7 Sensors Connected', '7 من 7 حساسات متصلة']],
      warning: [['Warning', 'تنبيه'], ['Kitchen · Elevated Readings', 'المطبخ · قراءات مرتفعة'], warnRead],
      lost: [['Connection Lost', 'انقطاع الاتصال'], [offRoom + ' status is unknown', 'حالة ' + offRoom + ' غير معروفة'], connLine],
      fire: [['Fire Risk', 'خطر حريق'], where, fireRead],
    }[kind];
    const chipC = { normal: ['#ECF7EF', '#0B5A1E', ['Normal', 'طبيعي'], 'check'], warning: ['#FFF6E6', '#B54708', ['Warning', 'تنبيه'], 'alert'], lost: ['#F1F3F5', '#475467', ['Connection Lost', 'انقطاع الاتصال'], 'offline'], fire: ['#FEF1EF', '#B42318', ['Fire Risk', 'خطر حريق'], 'flame'] }[kind];
    const st = { isNormal: kind === 'normal', isWarning: kind === 'warning', isLost: kind === 'lost', isFire: kind === 'fire', notFire: kind !== 'fire',
      title: tr(stt[0]), sub: tr(stt[1]), foot: tr(stt[2]),
      warnInLost: kind === 'lost' && sc.scenario === 'warning', offInFire: kind === 'fire' && !!sc.offline, offline: !!sc.offline,
      warnTitle: tr(['Warning Active Before Connection Loss', 'تنبيه قائم قبل انقطاع الاتصال']), warnWhere: tr(['Kitchen · Elevated Readings', 'المطبخ · قراءات مرتفعة']), warnRead: tr(warnRead),
      offTitle: tr(['Connection Lost', 'انقطاع الاتصال']), offSub: offRoom ? tr([offRoom + ' status is unknown', 'حالة ' + offRoom + ' غير معروفة']) : '', offLine: tr(connLine),
      time: fire ? tr(['Since ', 'منذ ']) + this.clock(sc.fireAt) : tr(['Updated ', 'تحديث ']) + this.clock(now),
      where: tr(where), whereShort: sc.scenario === 'fireHall' ? tr(['Hallway', 'الممر']) : tr(['Kitchen', 'المطبخ']), short: tr(chipC[2]), chipBg: chipC[0], chipFg: chipC[1], chipD: IC[chipC[3]] };
    // location (per user + per home, manual only)
    const L = this.loc(s, v); const room = L.room;
    // route: predefined hazard-aware A* outcomes
    let rt;
    if (!room) rt = { state: 'unknown' };
    else if (sc.scenario === 'fire') rt = { state: 'ok', exit: room === 'lounge' ? 'exit2' : 'exit1' };
    else if (sc.scenario === 'fireHall') rt = room === 'lounge' ? { state: 'ok', exit: 'exit2' } : { state: 'none' };
    else rt = { state: 'ok', exit: { bed1: 'exit1', bath: 'exit2', bed2: 'exit2', hall: 'exit1', majlis: 'exit1', lounge: 'exit2', kitchen: 'exit2' }[room] };
    const exitLbl = (e) => (e === 'exit1' ? tr(['Exit 1', 'مخرج 1']) : tr(['Exit 2', 'مخرج 2']));
    let steps = [];
    if (rt.state === 'ok') {
      steps.push({ label: this.rn(room), bg: '#EBF2FE', fg: '#1D5FD3' });
      if (room !== 'hall' && room !== 'lounge') steps.push({ label: this.rn('hall'), bg: '#F5F8F6', fg: '#102018' });
      if (rt.exit === 'exit2' && room !== 'lounge') steps.push({ label: this.rn('lounge'), bg: '#F5F8F6', fg: '#102018' });
      if (room === 'lounge' && rt.exit === 'exit1') steps.push({ label: this.rn('hall'), bg: '#F5F8F6', fg: '#102018' });
      steps.push({ label: exitLbl(rt.exit), bg: '#ECF7EF', fg: '#0B5A1E' });
      steps = steps.map((x, i) => Object.assign(x, { more: i < steps.length - 1 }));
    }
    const rtv = { ok: rt.state === 'ok', unknown: rt.state === 'unknown', none: rt.state === 'none', steps,
      exitName: rt.state === 'ok' ? exitLbl(rt.exit) : '', exitShort: rt.state === 'ok' ? exitLbl(rt.exit) : rt.state === 'none' ? tr(['No route', 'لا يوجد مسار']) : tr(['Select Location', 'حدد موقعك']) };
    const hazard = sc.scenario === 'fire' ? 'kitchen' : sc.scenario === 'fireHall' ? 'hall' : 'none';
    const caution = sc.scenario === 'fire' ? 'lounge' : sc.scenario === 'warning' ? 'kitchen' : 'none';
    const offl = sc.offline ? 'sd4' : 'none';
    const fpe = { user: room || 'none', hazard, caution, route: rt.state === 'ok' && (fire || scr === 'route') ? rt.exit : 'none', sel: room || 'none', offline: offl };
    const fpv = { user: room || 'none', hazard, caution, route: 'none', sel: s.viewSel || room || 'none', offline: offl };
    const pend = s.pending || room;
    const fps = { user: pend || 'none', hazard, caution, route: 'none', sel: pend || 'none', offline: offl };
    const mkChips = (cur, fn) => ROOMS.map((r) => { const onn = cur === r; return { name: this.rn(r), sel: onn ? 'true' : 'false', on: () => fn(r), bd: onn ? '#1D5FD3' : '#E4EBE7', bg: onn ? '#EBF2FE' : '#FFFFFF', fg: onn ? '#1D5FD3' : '#102018', dot: onn ? '#1D5FD3' : '#C9D3CE' }; });
    const needsConfirm = fire && !!room && L.conf < sc.fireAt;
    // notifications (centralized filter)
    const vis = this.visibleNotifs(s, v);
    const nMeta = { fire: ['flame', '#FEF1EF', '#B42318', ['Fire Risk', 'خطر حريق']], warning: ['alert', '#FFF6E6', '#B54708', ['Warning', 'تنبيه']], conn: ['offline', '#F1F3F5', '#475467', ['Connection Lost', 'انقطاع الاتصال']],
      connOk: ['wifi', '#ECF7EF', '#0B5A1E', ['Normal', 'طبيعي']], clear: ['check', '#ECF7EF', '#0B5A1E', ['Normal', 'طبيعي']], access: ['qr', '#EBF2FE', '#1D5FD3', ['Access', 'الوصول']],
      member: ['users', '#EBF2FE', '#1D5FD3', ['Members', 'الأعضاء']], home: ['home', '#EBF2FE', '#1D5FD3', ['Home', 'المنزل']], self: ['user', '#FFF6E6', '#B54708', ['My Access', 'وصولي']] };
    const allN = vis.map((x) => { const m = nMeta[x.type] || nMeta.clear; const rd = x.readBy.indexOf(s.email) >= 0;
      return { d: IC[m[0]], bg: m[1], fg: m[2], tag: tr(m[3]), title: tr(x.title), body: tr(x.body), time: this.rel(x.t), unread: !rd, w: rd ? '700' : '800', open: () => this.openNotif(x.id) }; });
    const unread = vis.filter((x) => x.readBy.indexOf(s.email) < 0).length;
    // members
    const memberList = home ? home.members.map((em, i) => { const a = s.accounts[em] || { name: em }; const isO = em === home.owner; const nm = this.dn(a); const avc = AV[i % AV.length];
      return { name: nm, initial: nm.charAt(0).toUpperCase(), avBg: avc[0], avFg: avc[1], roleLabel: isO ? tr(['Home Owner', 'مالك المنزل']) : tr(['Member', 'عضو']), roleBg: isO ? '#ECF7EF' : '#F5F8F6', roleFg: isO ? '#0B5A1E' : '#5B6A62',
        canRemove: role === 'owner' && !isO, remove: () => this.setState({ dlg: 'rm', dlgData: em }) }; }) : [];
    // guests
    const invs = home ? home.invites.map((i) => Object.assign({}, i, { st: i.status === 'active' && i.expires <= now ? 'expired' : i.status })) : [];
    const gMeta = { active: [['Active', 'نشطة'], '#ECF7EF', '#0B5A1E'], expired: [['Expired', 'منتهية'], '#F1F3F5', '#475467'], revoked: [['Revoked', 'ملغاة'], '#FEF1EF', '#B42318'] };
    const invItem = (i) => { const m = gMeta[i.st]; return { name: tr(i.name) + ' · ' + tr(i.dur || ['24 hours', '24 ساعة']), statusLabel: tr(m[0]), bg: m[1], fg: m[2], avBg: m[1], canRevoke: i.st === 'active', revoke: () => this.setState({ dlg: 'revoke', dlgData: i.id }),
      sub: i.st === 'active' ? tr(['Expires ', 'تنتهي ']) + this.date(i.expires) + ' · ' + this.left(i.expires - now) : i.st === 'revoked' ? tr(['Revoked ', 'أُلغيت ']) + this.date(i.revokedAt || now) : tr(['Expired ', 'انتهت ']) + this.date(i.expires) }; };
    const invGroups = [['active', ['Active invitations', 'الدعوات النشطة']], ['expired', ['Expired', 'المنتهية']], ['revoked', ['Revoked', 'الملغاة']]]
      .map((g) => ({ title: tr(g[1]), items: invs.filter((i) => i.st === g[0]).map(invItem) })).filter((g) => g.items.length).map((g) => Object.assign(g, { n: g.items.length }));
    const unitL = { hours: ['Hours', 'ساعات'], days: ['Days', 'أيام'], weeks: ['Weeks', 'أسابيع'] };
    const durs = [['24h', ['24 Hours', '24 ساعة']], ['3d', ['3 Days', '3 أيام']], ['1w', ['1 Week', 'أسبوع']], ['custom', s.dur === 'custom' ? unitLabel(s.custom.n, s.custom.unit) : ['Custom', 'مخصص']]]
      .map((d) => { const onn = s.dur === d[0]; return { label: tr(d[1]), sel: onn ? 'true' : 'false', bd: onn ? '#0B5A1E' : '#E4EBE7', bg: onn ? '#ECF7EF' : '#FFFFFF', fg: onn ? '#0B5A1E' : '#102018',
        on: d[0] === 'custom' ? () => this.up((n) => { n.dlg = 'custom'; n.f.cu_n = String(n.custom.n); n.unitPick = n.custom.unit; n.err.cu_n = null; }) : () => this.setState({ dur: d[0] }) }; });
    const units = ['hours', 'days', 'weeks'].map((k) => { const onn = s.unitPick === k; return { label: tr(unitL[k]), sel: onn ? 'true' : 'false', bg: onn ? '#FFFFFF' : 'transparent', fg: onn ? '#0B5A1E' : '#5B6A62', on: () => this.setState({ unitPick: k }) }; });
    const cuN = Number(s.f.cu_n); const cuOk = /^\d{1,2}$/.test((s.f.cu_n || '').trim()) && cuN >= 1;
    const customPreview = cuOk ? tr(unitLabel(cuN, s.unitPick)) + ' · ' + this.date(now + cuN * { hours: HR, days: DAY, weeks: 7 * DAY }[s.unitPick]) : '—';
    const qrInv = s.dlg === 'qr' && home ? home.invites.find((i) => i.id === s.dlgData) : null;
    const qrCells = [];
    if (qrInv) {
      let seed = 0; for (let i = 0; i < qrInv.id.length; i++) seed = (seed * 31 + qrInv.id.charCodeAt(i)) % 100003;
      const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
      for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        const fin = (fx, fy) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7;
        let on1;
        if (fin(0, 0) || fin(14, 0) || fin(0, 14)) { const lx = x >= 14 ? x - 14 : x, ly = y >= 14 ? y - 14 : y; on1 = lx === 0 || lx === 6 || ly === 0 || ly === 6 || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4); }
        else on1 = rnd() < 0.5;
        qrCells.push(on1 ? '#102018' : '#FFFFFF');
      }
    }
    const qr = qrInv ? { name: tr(qrInv.name), dur: tr(qrInv.dur || ['24 hours', '24 ساعة']), expires: this.date(qrInv.expires), remaining: this.left(qrInv.expires - now) } : { name: '', dur: '', expires: '', remaining: '' };
    // nav (role-based)
    const navDef = role === 'owner' ? [['dashboard', 'home', ['Home', 'الرئيسية']], ['sensors', 'sensors', ['Sensors', 'الحساسات']], ['floorplan', 'map', ['Floor Plan', 'المخطط']], ['members', 'users', ['Members', 'الأعضاء']], ['settings', 'settings', ['Settings', 'الإعدادات']]]
      : role === 'member' ? [['dashboard', 'home', ['Home', 'الرئيسية']], ['sensors', 'sensors', ['Sensors', 'الحساسات']], ['floorplan', 'map', ['Floor Plan', 'المخطط']], ['notifs', 'bell', ['Alerts', 'التنبيهات']], ['settings', 'settings', ['Settings', 'الإعدادات']]]
      : [['dashboard', 'home', ['Home', 'الرئيسية']], ['floorplan', 'map', ['Floor Plan', 'المخطط']], ['notifs', 'bell', ['Alerts', 'التنبيهات']], ['settings', 'settings', ['Settings', 'الإعدادات']]];
    const navItems = navDef.map((x) => { const onn = scr === x[0]; return { label: tr(x[2]), d: IC[x[1]], go: () => this.go(x[0], true), cur: onn ? 'page' : 'false', color: onn ? '#0B5A1E' : '#5B6A62', w: onn ? '800' : '600', bg: onn ? '#ECF7EF' : 'transparent', badge: x[0] === 'notifs' && unread > 0 }; });
    const langOpts = [['en', 'English', ['LTR', 'من اليسار لليمين'], "'Plus Jakarta Sans', sans-serif"], ['ar', 'العربية', ['RTL', 'من اليمين لليسار'], "'IBM Plex Sans Arabic', sans-serif"]].map((o) => {
      const onn = s.lang === o[0]; return { label: o[1], sub: tr(o[2]), font: o[3], sel: onn ? 'true' : 'false', bd: onn ? '#0B5A1E' : '#E4EBE7', bg: onn ? '#F3FAF5' : '#FFFFFF', ring: onn ? '#0B5A1E' : '#C9D3CE', dot: onn ? '#0B5A1E' : 'transparent',
        pick: () => { this.setState({ lang: o[0], dlg: null }); } }; });
    const pf = this.prefsFor(s);
    const prefDef = [['fire', ['Fire Risk Alerts', 'تنبيهات خطر الحريق'], ['Always Enabled', 'مفعّلة دائمًا']], ['warning', ['Warning Alerts', 'تنبيهات التحذير'], ['Elevated sensor readings', 'قراءات حساسات مرتفعة']],
      ['conn', ['Sensor Connection Alerts', 'تنبيهات اتصال الحساسات'], ['Offline and restored sensors', 'الحساسات المنقطعة والمستعادة']], ['access', ['Home Access Updates', 'تحديثات الوصول إلى المنزل'], ['Members and guest invitations', 'الأعضاء ودعوات الضيوف']]]
      .filter((p) => p[0] !== 'access' || role === 'owner');
    const prefList = prefDef.map((p) => { const locked = p[0] === 'fire'; const onn = locked ? true : !!pf[p[0]]; return { title: tr(p[1]), sub: tr(p[2]), str: onn ? 'true' : 'false', track: onn ? '#16A34A' : '#D0D5DD', knob: onn ? '23px' : '3px', op: locked ? '0.6' : '1',
      toggle: locked ? () => this.flash(['Fire Risk Alerts are always enabled', 'تنبيهات خطر الحريق مفعّلة دائمًا']) : () => this.up((n) => { const cur = Object.assign({ warning: true, conn: true, access: true }, n.prefs[n.email] || {}); cur[p[0]] = !cur[p[0]]; n.prefs[n.email] = cur; }) }; });
    const dlgAcct = s.dlg === 'rm' ? s.accounts[s.dlgData] : null; const dlgInv = s.dlg === 'revoke' && home ? home.invites.find((i) => i.id === s.dlgData) : null;
    const endedRevoked = v.visitEnded === 'revoked';
    const endedHome = acct && acct.visit ? s.homes[acct.visit.homeId] : null;
    return {
      L: DICT[s.lang], lang: s.lang, dir: ar ? 'rtl' : 'ltr', font: ar ? "'IBM Plex Sans Arabic', 'Plus Jakarta Sans', system-ui, sans-serif" : "'Plus Jakarta Sans', 'IBM Plex Sans Arabic', system-ui, sans-serif",
      flip: ar ? 'scaleX(-1)' : 'none', startJ: ar ? 'flex-end' : 'flex-start', S, f, on, er, eo, eb, ebg, ai, ty, tg, sh, shb, hdb, nh, nav, u, hm, st, rt: rtv, fpe, fpv, fps, cats, sumTiles, sm, gd, hd, smokeList: smokeL,
      back: () => this.back(), planBack: () => this.back(), membersBack: () => this.back(), notifBack: () => this.back(),
      openLang: () => this.setState({ dlg: 'lang' }), closeDlg: () => this.setState({ dlg: null, dlgData: null }),
      doSignup: () => this.doSignup(), doLogin: () => this.doLogin(), doReset: () => this.doReset(), doLogout: () => this.doLogout(), doLogoutQuiet: () => this.doLogout(),
      endVisit: () => this.endVisit(),
      doCreateHome: () => this.doCreateHome(), doJoinHome: () => this.doJoinHome(), doScan: () => this.doScan(),
      loginErrOn: !!s.loginErr, loginErr: tr(['Incorrect email or password', 'البريد الإلكتروني أو كلمة المرور غير صحيحة']),
      joinErrOn: !!s.joinErr, joinErr: tr(['Home ID or home password is incorrect', 'رقم المنزل أو كلمة المرور غير صحيحة']),
      scanErrOn: !!s.scanErr, scanErr: s.scanErr ? tr(s.scanErr) : '',
      rpSent: !!s.rpSent, rpMsg: tr(['Reset link sent to ' + (s.rpTo || '') + '. Check your inbox', 'تم إرسال رابط إعادة التعيين إلى ' + (s.rpTo || '') + '. تحقق من بريدك']),
      keepStr: s.keep ? 'true' : 'false', keepBg: s.keep ? '#0B5A1E' : '#FFFFFF', keepBd: s.keep ? '#0B5A1E' : '#C9D3CE', toggleKeep: () => this.setState({ keep: !s.keep }),
      unread, unreadOn: unread > 0, unreadLabel: unread > 0 ? (unread + tr([' unread', ' غير مقروءة'])) : tr(['All read', 'كلها مقروءة']),
      notifAny: allN.length > 0, notifEmpty: allN.length === 0, allN, recentN: allN.slice(0, 2),
      markAllRead: () => this.up((n) => { const c2 = this.ctx(n); this.visibleNotifs(n, c2).forEach((x) => { const y = n.notifs.find((z) => z.id === x.id); if (y.readBy.indexOf(n.email) < 0) y.readBy.push(n.email); }); }),
      clearNotifs: () => this.up((n) => { const c2 = this.ctx(n); this.visibleNotifs(n, c2).forEach((x) => { const y = n.notifs.find((z) => z.id === x.id); if (y.hiddenBy.indexOf(n.email) < 0) y.hiddenBy.push(n.email); }); }),
      recovered: scr === 'dashboard' && this.recoveryLeft(s) > 0, recoveredAt: (() => { try { return new Date(sc.recoveredAt).toLocaleTimeString(ar ? 'ar-u-nu-latn' : 'en-US', { hour: 'numeric', minute: '2-digit', hour12: true }); } catch (e) { return this.clock(sc.recoveredAt); } })(), dismissRecovered: () => this.up((n) => { const c2 = this.ctx(n); if (c2.home) n.homes[c2.home.id].sc.recovered = false; }),
      openCall: () => this.setState({ dlg: 'call' }), confirmCall: () => { this.setState({ dlg: null }); this.flash(['Simulated call 998', 'اتصال تجريبي 998']); },
      emBar: fire && ['dashboard', 'route', 'fireAlert'].indexOf(scr) < 0 && !!home && AUTH.indexOf(scr) < 0 && SETUP.indexOf(scr) < 0,
      roomName: room ? this.rn(room) : '', hasRoom: !!room, noRoom: !room,
      locTile: room ? this.rn(room) : tr(['Select Location', 'حدد موقعك']),
      locMeta: room ? tr(['Last Manually Selected Location', 'آخر موقع محدد يدويًا']) + ' · ' + this.clock(L.conf || L.at) : '',
      roomNeedsConfirm: needsConfirm, confirmCurrent: () => { this.up((n) => { const c2 = this.ctx(n); const k = this.lkey(n, c2); if (n.locs[k]) n.locs[k].conf = Date.now(); }); this.flash(['Location confirmed', 'تم تأكيد الموقع']); },
      emDot: '#D92D20',
      sensorsSub: tr(['Updated ', 'تحديث ']) + this.clock(now) + ' · ' + (7 - counts.offline) + '/7 ' + tr(['connected', 'متصلة']),
      toggleSmoke: () => this.setState({ smokeOpen: !s.smokeOpen }), smokeOpen: !!s.smokeOpen, smokeOpenStr: s.smokeOpen ? 'true' : 'false', smokeRot: s.smokeOpen ? 'rotate(180deg)' : 'none',
      alertSensors: sens.filter((x) => x.st === 'high' || x.st === 'warning'),
      pickView: (r) => this.setState({ viewSel: r }), viewChanged: !!s.viewSel && s.viewSel !== room, viewPending: !!s.viewSel && s.viewSel !== room,
      viewName: this.rn(s.viewSel), setViewRoom: () => this.setRoom(s.viewSel, true),
      pickPending: (r) => this.setState({ pending: r }), chipsPending: mkChips(pend, (r) => this.setState({ pending: r })),
      lastSelLabel: room ? tr(['Last Manually Selected Location: ', 'آخر موقع محدد يدويًا: ']) + this.rn(room) : tr(['No location selected yet', 'لم يتم تحديد موقع بعد']),
      confirmRoomLabel: pend ? tr(['Confirm Location · ', 'تأكيد الموقع · ']) + this.rn(pend) : tr(['Select Location', 'حدد موقعك']),
      confirmRoom: () => { if (!pend) return; this.setRoom(pend, true); this.back(); },
      pickNow: (r) => this.setRoom(r, true), chipsNow: mkChips(room, (r) => this.setRoom(r, true)),
      memberList, saveHomeName: () => this.saveHomeName(), hmSaved: !!s.hmSaved, hmSavedMsg: tr(['Home name updated', 'تم تحديث اسم المنزل']),
      hpErrOn: false, hpErr: '', saveHomePw: () => this.saveHomePw(), apErrOn: false, apErr: '', saveAccountPw: () => this.saveAccountPw(),
      pfSaved: false, pfSavedMsg: '', saveProfile: () => this.saveProfile(),
      durs, genInvite: () => this.genInvite(), invGroups, units, customPreview, confirmCustom: () => this.confirmCustom(), qrCells, qr, qrSvgSlot: '',
      dlg: { lang: s.dlg === 'lang', call: s.dlg === 'call', rm: s.dlg === 'rm', revoke: s.dlg === 'revoke', custom: s.dlg === 'custom', qr: s.dlg === 'qr' && !!qrInv, joined: s.dlg === 'joined' },
      dlgName: dlgAcct ? this.dn(dlgAcct) : dlgInv ? tr(dlgInv.name) : '', confirmRemove: () => this.confirmRemove(), confirmRevoke: () => this.confirmRevoke(),
      geTitle: endedRevoked ? tr(['Guest access revoked', 'تم إلغاء وصول الضيف']) : tr(['Guest visit expired', 'انتهت زيارة الضيف']),
      geBody: tr(['Your access to ' + (endedHome ? endedHome.name : '') + ' has ended. You are still signed in', 'انتهى وصولك إلى ' + (endedHome ? endedHome.nameAr : '') + '. ما زلت مسجلًا للدخول']),
      langOpts, prefList, navItems, showNav: NAV_SCREENS.indexOf(scr) >= 0 && !!role,
      toastOn: !!s.toast, toast: s.toast ? tr(s.toast) : '',
      sysNotif: !!s.sysNotif, openSysNotif: () => this.up((n) => { n.sysNotif = false; const c2 = this.ctx(n); n.notifs.forEach((x) => { if (x.type === 'fire' && c2.home && x.home === c2.home.id && x.readBy.indexOf(n.email) < 0) x.readBy.push(n.email); }); n.screen = this.launchTarget(n); n.stack = []; n.dlg = null; }),
    };
  }
}

</script>
</body>
</html>
