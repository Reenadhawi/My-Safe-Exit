// Present-mode scenario tests for Batch 6 (run after a mock build). Usage: node flows.js [stop]
const fs = require('fs');
process.env.QUIET = '1';
const mock = require('./mock6.js'); const Sim = require('./sim6.js');
const code = fs.readFileSync(__dirname + (process.env.CODE || '/../MSE-Final-Patch-v6.6/code.js'), 'utf8');
const STOP = process.argv[2] === 'stop';
let pass = 0, fail = 0; const failures = [];
function ok(c, msg) { if (c) pass++; else { fail++; failures.push(msg); } }
function eq(a, b, msg) { ok(a === b, msg + ' (got ' + JSON.stringify(a) + ', expected ' + JSON.stringify(b) + ')'); }
const F = { f01en: 'Flow 01 · Main demo · first-time user (EN)', f01ar: 'Flow 01 · العرض الرئيسي (AR)', f02: 'Flow 02 · Returning user · app closed', f03: 'Flow 03 · Emergency-First · fire active, app closed', f03b: 'Flow 03b · Emergency-First · location unknown', f04: 'Flow 04 · No Route Available · hallway fire', f05: 'Flow 05 · Log In · existing account', f06: 'Flow 06 · Join Existing Home · new member', f07: 'Flow 07 · Join as Guest · QR invitation' };
const at = (s, L, num, msg) => ok(s.top().name.startsWith(L + ' / ' + num + ' '), (msg || 'screen') + ': expected ' + L + ' / ' + num + ', at ' + s.where());
function scenario(name, fn) { const s = new Sim(mock, { stopAfterNav: STOP }); try { fn(s); } catch (e) { fail++; failures.push(name + ': ' + e.message + '\n      trace: ' + s.trace.slice(-6).join(' → ')); } }
(async () => {
  global.__run = 1; eval(code); await figma.ui.onmessage({ type: 'build' });
  if (!mock.DONE[0]) { console.log('BUILD FAILED'); console.log(mock.LOG.filter(l => /ERROR|WARN/.test(l)).join('\n')); process.exit(1); }

  for (const L of ['EN', 'AR']) {
    // Flow 01 · main demo (first-time device) — full sign-up, own home, guest access, fire, language switch, log out / log in
    scenario('Flow 01 ' + L, s => {
      s.start(F['f01' + L.toLowerCase()], L); at(s, L, '00', 'f01 start'); eq(s.v('flowId'), 'f01' + L.toLowerCase(), 'f01 flowId'); eq(s.v('lang'), L.toLowerCase(), 'f01 lang');
      s.click('↪ My Safe Exit'); at(s, L, '01', 'app icon (new device) → Splash');
      s.wait(1.8); at(s, L, '02', 'Splash after 1.8 s → Welcome');
      s.click('↪ Get Started'); at(s, L, '03');
      s.click('↪ Create Account'); eq(s.v('signupState'), 'required', 'empty form → required');
      s.click('Input · su_email'); eq(s.v('signupState'), 'filled', 'tap a field → filled');
      s.click('↪ Create Account'); at(s, L, '06', 'sign up → Set Up Your Home'); eq(s.v('account'), 'demo', 'account'); eq(s.v('setupState'), 'new', 'setup new');
      s.click('↪ Create a Home Become the Home Ow'); at(s, L, '07');
      s.click('↪ Create Home'); eq(s.v('createHomeState'), 'required', 'create home required');
      s.click('Input · ch_name'); s.click('↪ Create Home'); at(s, L, '08', 'Home Ready');
      eq(s.v('home'), 'MSE-2614', 'own home'); eq(s.v('role'), 'owner', 'owner'); eq(s.v('home_demo'), 'MSE-2614', 'home_demo'); eq(s.v('inviteHome'), 'new', 'invite list of the new home');
      s.click('↪ Go to Home Dashboard'); at(s, L, '13'); eq(s.v('unread'), '0', 'new home: no inherited notifications (v6.4)'); eq(s.v('room'), 'none', 'new account has no location');
      s.click('↪ Settings'); at(s, L, '29'); ok(s.shows('MSE / Screen / ' + L + ' / Settings')[0] === 'role=owner', 'settings owner variant');
      s.click('↪ Manage Guest Access'); at(s, L, '24');
      s.click('↪ 3 Days'); eq(s.v('inviteDur'), '3d', 'duration 3d');
      s.click('↪ Custom'); at(s, L, '25', 'custom overlay'); s.click('↪ Hours'); eq(s.v('customState'), 'hours', 'hours'); s.click('↪ Confirm'); eq(s.v('inviteDur'), 'c2h', 'custom 2 hours'); at(s, L, '24', 'custom closed');
      s.click('↪ Generate Guest QR Code'); at(s, L, '26', 'QR overlay'); eq(s.v('qrInvite'), 'nc2h', 'QR of the new invitation'); eq(s.v('newInvite'), 'c2h', 'newInvite'); eq(s.v('inviteDur'), '24h', 'duration back to 24 h');
      s.click('↪ Done'); at(s, L, '24');
      s.click('↪ Revoke'); at(s, L, '27'); eq(s.v('revokeTarget'), 'guest1', 'new-home invitation is Guest 1');
      s.click('↪ Revoke'); eq(s.v('newStatus'), 'revoked', 'new invitation revoked'); eq(s.v('guest1Status'), 'active', 'sample Guest 1 untouched');
      s.wait(2.5); at(s, L, '24', 'revoke toast closes');
      s.key('F'); at(s, L, '18', 'F opens Fire Alert'); eq(s.v('scn_demo'), 'fire', 'fire stored on the demo home'); eq(s.v('scn_main'), 'normal', 'Albogami untouched');
      s.click('↪ Call Civil Defense · 998'); at(s, L, '21'); s.click('↪ Simulate Call 998'); ok(s.shows('MSE / Screen / ' + L + ' / Call Civil Defense')[0] === 'state=simulated', 'simulated call toast');
      s.wait(2.5); at(s, L, '18', 'call dialog closes after 2.5 s');
      s.click('↪ Open Evacuation Route'); at(s, L, '19'); eq(s.v('room'), 'none', 'unknown location in emergency');
      s.click('↪ Kitchen'); eq(s.v('room'), 'kitchen', 'room chip'); eq(s.v('loc_demo'), 'kitchen', 'saved location');
      s.key('D'); eq(s.v('offline'), true, 'D offline'); eq(s.v('homeStatus'), 'fire', 'offline during fire keeps fire'); eq(s.v('isFire'), true, 'still fire'); eq(s.v('online'), false, 'route line hidden (online=false)');
      s.key('N'); at(s, L, '13', 'N → Dashboard'); eq(s.v('homeStatus'), 'recovered', 'fire ended'); eq(s.v('offline'), false, 'connection restored'); eq(s.v('unread'), '2', 'owner recovered unread 2');
      s.click('↪ Dismiss'); eq(s.v('homeStatus'), 'recoveredDismissed', 'dismiss');
      s.click('↪ Settings'); s.click('↪ Language English'); at(s, L, '30');
      const other = L === 'EN' ? 'AR' : 'EN';
      s.click(L === 'EN' ? '↪ العربية RTL' : '↪ English LTR'); at(s, other, '29', 'language switch → same screen, other language'); eq(s.v('lang'), other.toLowerCase(), 'lang');
      s.key('X'); at(s, other, '00', 'X closes the app (language kept)');
      s.click('↪ My Safe Exit'); at(s, other, '13', 'reopen → Dashboard in the chosen language');
      s.click('↪ Settings'); s.click('↪ Log Out'); at(s, other, '31'); s.click('↪ Log Out'); at(s, other, '04', 'log out → Log In'); eq(s.v('loggedIn'), false, 'signed out'); eq(s.v('home_demo'), 'MSE-2614', 'account data kept');
      s.click('↪ Log In'); eq(s.v('loginState'), 'required', 'login empty → required'); s.click('Input · li_pw'); s.click('↪ Log In'); at(s, other, '06', 'log in → Set Up (account with a home)'); eq(s.v('setupState'), 'hasHome', 'Continue to My Home state'); s.click('↪ Continue to My Home Albogami Res'); at(s, other, '13', 'Continue to My Home → own Dashboard');
      eq(s.v('account'), 'demo', 'same account'); eq(s.v('room'), 'kitchen', 'own saved location restored'); eq(s.v('lang'), other.toLowerCase(), 'language persists after log in');
    });
    // Flow 02 · returning user
    scenario('Flow 02 ' + L, s => { s.start(F.f02, L); at(s, L, '00'); eq(s.v('isFire'), false, 'no fire'); ok(!s.find('Fire Notification'), 'no fire notification');
      s.click('↪ My Safe Exit'); at(s, L, '13', 'returning → Dashboard'); eq(s.v('room'), 'bed2', 'Reena in Bedroom 2');
      s.click('↪ My Current Location'); at(s, L, '16'); eq(s.v('pendingRoom'), 'bed2', 'pending = room');
      s.click('↪ Hallway'); eq(s.v('pendingRoom'), 'hall', 'chip sets pending only'); eq(s.v('room'), 'bed2', 'room unchanged until Confirm');
      s.click('↪ Confirm Location · Hallway'); at(s, L, '13', 'confirm → back'); eq(s.v('room'), 'hall', 'room confirmed'); eq(s.v('loc_reena'), 'hall', 'saved for Reena');
      s.click('↪ Recommended Route'); at(s, L, '20', 'route (no fire)'); s.click('↪ Back'); at(s, L, '13');
      s.click('↪ Sensors'); at(s, L, '14'); s.click('↪ Smoke Detectors SD-01 – SD-05 5/'); eq(s.v('smokeGroup'), 'closed', 'smoke group toggles');
      s.click('↪ Floor Plan'); at(s, L, '15'); eq(s.v('viewRoom'), 'hall', 'plan outline follows the confirmed room (no stale Bedroom 2)');
      s.click('↪ Change Location'); at(s, L, '16'); s.click('↪ Bedroom 1'); s.click('↪ Confirm Location · Bedroom 1'); at(s, L, '15'); eq(s.v('viewRoom'), 'bed1', 'outline → Bedroom 1'); eq(s.v('room'), 'bed1', 'marker → Bedroom 1');
      s.click('↪ Change Location'); s.click('↪ Family Living Room'); eq(s.v('viewRoom'), 'bed1', 'pending choice does not move the plan outline'); s.click('↪ Confirm Location · Family Living'); eq(s.v('viewRoom'), 'lounge', 'outline → Family Living Room'); eq(s.v('room'), 'lounge', 'marker');
      s.click('↪ Change Location'); at(s, L, '16'); s.click('↪ Back'); at(s, L, '15');
    });
  }
  for (const L of ['EN', 'AR']) {
    scenario('Owner tab bar ' + L, s => { s.start(F.f02, L); s.click('↪ My Safe Exit'); ok(!s.find('↪ Alerts'), 'owner has no Alerts tab'); ok(!!s.find('↪ Members'), 'owner has Members tab');
      s.click('↪ Notifications'); at(s, L, '17'); s.click('↪ Mark all read'); eq(s.v('notifList'), 'allRead', 'mark all read'); eq(s.v('unread'), '0', 'unread 0'); s.click('↪ Clear history'); eq(s.v('notifList'), 'cleared', 'cleared'); s.click('↪ Back'); at(s, L, '13');
      s.click('↪ Members'); at(s, L, '22'); s.click('↪ Remove Rolan'); at(s, L, '23'); eq(s.v('rmTarget'), 'rolan', 'target');
      s.click('↪ Cancel'); at(s, L, '22'); s.click('↪ Remove Hanan'); s.click('↪ Remove'); eq(s.v('memberSet'), '1011', 'Hanan removed'); eq(s.v('home_hanan'), 'none', 'Hanan loses home'); eq(s.v('role_hanan'), 'none', 'and role'); eq(s.v('loc_hanan'), 'none', 'and location');
      s.wait(2.5); at(s, L, '22', 'toast closes'); ok(!s.find('↪ Remove Hanan'), 'Hanan no longer listed');
      s.click('↪ Remove Mashael'); s.click('↪ Remove'); eq(s.v('memberSet'), '1010', 'sequential removal'); s.wait(2.5);
      // a removed member cannot get the home back by logging in
      s.click('↪ Settings'); s.click('↪ Log Out'); s.click('↪ Log Out'); s.click('Input · li_email'); at(s, L, '91', 'demo account picker'); s.click('↪ Account · hanan'); eq(s.v('loginEmail'), 'hanan@example.com', 'email shown'); s.click('↪ Log In');
      at(s, L, '06', 'removed member logs in → Set Up Your Home'); eq(s.v('home'), 'none', 'no home'); eq(s.v('role'), 'none', 'no role'); eq(s.v('room'), 'none', 'no old location');
      s.click('↪ Join an Existing Home Use a Home'); s.click('Input · jh_id'); s.click('↪ Join Home'); at(s, L, '13', 'rejoin with the home password'); eq(s.v('role'), 'member', 'member again'); eq(s.v('memberSet'), '1110', 'listed again after joining');
    });
    scenario('Flow 03 ' + L, s => { s.start(F.f03, L); at(s, L, '00'); ok(!!s.find('Fire Notification'), 'fire notification shown');
      s.click('Fire Notification'); at(s, L, '19', 'notification → Emergency Mode'); eq(s.v('room'), 'bed2', 'location kept');
      s.click('↪ Change Location'); at(s, L, '16'); s.click('↪ Kitchen'); s.click('↪ Confirm Location · Kitchen'); at(s, L, '19', 'confirm during fire → Emergency Mode'); eq(s.v('loc_reena'), 'kitchen', 'saved');
      s.click('↪ Call Civil Defense · 998'); at(s, L, '21'); s.click('↪ Cancel'); at(s, L, '19');
      s.click('↪ Home'); at(s, L, '13', 'Home → Dashboard (fire state)'); eq(s.v('homeStatus'), 'fire', 'dashboard fire');
      s.click('↪ Open Evacuation Route'); at(s, L, '19'); s.key('X'); at(s, L, '00'); s.click('↪ My Safe Exit'); at(s, L, '19', 'reopen during fire → Emergency Mode first');
      s.key('H'); eq(s.v('scenario'), 'fireHall', 'H on Emergency Mode switches to hallway fire'); at(s, L, '18', 'alert'); s.click('↪ Home'); at(s, L, '13');
      s.key('X'); s.key('N'); at(s, L, '00', 'N with the app closed stays on the phone'); eq(s.v('recovered'), true, 'recovered'); ok(!s.find('Fire Notification'), 'notification gone'); s.click('↪ My Safe Exit'); at(s, L, '13'); eq(s.v('homeStatus'), 'recovered', 'Fire Alert Ended');
    });
    scenario('Fire keys ' + L, s => { s.start(F.f02, L); s.click('↪ My Safe Exit');
      s.key('F'); eq(s.v('homeStatus'), 'fire', 'F → fire'); eq(s.v('isFire'), true, 'isFire'); eq(s.v('unread'), '2', 'owner unread 2'); s.click('↪ Home');
      s.key('H'); eq(s.v('homeStatus'), 'fireHall', 'H → hallway'); s.click('↪ Home'); s.key('N'); eq(s.v('homeStatus'), 'recovered', 'N → recovered'); eq(s.v('scn_main'), 'normal', 'stored');
      s.key('D'); eq(s.v('homeStatus'), 'offline', 'D → connection lost'); eq(s.v('online'), false, 'offline'); s.key('D'); eq(s.v('homeStatus'), 'recovered', 'D again → back to Fire Alert Ended (kept until Dismiss)'); eq(s.v('online'), true, 'online');
      s.key('F'); s.click('↪ Home'); s.key('D'); eq(s.v('homeStatus'), 'fire', 'offline during fire stays fire'); s.key('N'); eq(s.v('offline'), false, 'N restores connection'); eq(s.v('homeStatus'), 'recovered', 'recovered'); });
    scenario('Flow 03b ' + L, s => { s.start(F.f03b, L); s.click('↪ My Safe Exit'); at(s, L, '19'); eq(s.v('room'), 'none', 'unknown');
      ok(s.hasClick('↪ Bathroom'), 'room chips first'); s.click('↪ Bathroom'); eq(s.v('room'), 'bath', 'room set'); eq(s.v('loc_reena'), 'bath', 'saved'); });
    scenario('Flow 04 ' + L, s => { s.start(F.f04, L); at(s, L, '19'); eq(s.v('scenario'), 'fireHall', 'hallway'); eq(s.v('room'), 'bed1', 'bedroom 1'); eq(s.v('homeStatus'), 'fireHall', 'status');
      s.key('D'); eq(s.v('online'), false, 'connection lost: no current route'); eq(s.v('homeStatus'), 'fireHall', 'offline keeps hallway fire');
      s.vars.loc_reena = 'kitchen'; ok(s.hasClick('↪ Confirm'), 'Confirm has an interaction'); s.click('↪ Confirm'); at(s, L, '90', 'Confirm shows the toast'); s.wait(2); at(s, L, '19', 'toast closes, stays on Emergency Mode');
      eq(s.v('loc_reena'), 'bed1', 'Confirm saves the shown room for the account'); eq(s.v('room'), 'bed1', 'room kept'); eq(s.v('online'), false, 'still no route while offline');
      s.key('D'); eq(s.v('online'), true, 'restored'); s.click('↪ Confirm'); at(s, L, '90', 'toast'); s.wait(2); at(s, L, '19', 'toast closes'); eq(s.v('loc_reena'), 'bed1', 'online confirm'); });
    scenario('Demo login Rolan ' + L, s => { s.start(F.f05, L); s.click('Input · li_email'); s.click('↪ Account · rolan'); eq(s.v('loginState'), 'filled', 'filled'); s.click('↪ Log In');
      at(s, L, '06', 'member with a home → Continue to My Home'); s.click('↪ Continue to My Home Albogami Res'); at(s, L, '13'); eq(s.v('account'), 'rolan', 'Rolan'); eq(s.v('role'), 'member', 'member'); ok(!s.find('↪ Members'), 'no Members tab');
      s.click('↪ Settings'); s.click('↪ Log Out'); s.click('↪ Log Out'); s.click('Input · li_email'); s.click('↪ Account · guest1'); s.click('↪ Log In'); at(s, L, '06', 'account without a home → three options'); eq(s.v('setupState'), 'new', 'new'); });
    scenario('Flow 05 ' + L, s => { s.start(F.f05, L); at(s, L, '04'); s.click('↪ Forgot password?'); at(s, L, '05'); s.click('↪ Send Reset Link'); eq(s.v('resetState'), 'sent', 'sent'); s.click('↪ Back to Log In'); at(s, L, '04');
      s.click('Input · li_email'); s.click('↪ Account · reena'); s.click('↪ Log In'); at(s, L, '06', 'existing owner → Set Up · Continue to My Home'); eq(s.v('setupState'), 'hasHome', 'hasHome variant');
      ok(s.shows('MSE / Screen / ' + L + ' / Set Up Your Home')[0] === 'state=hasHome', 'two options shown, not the three new-user options');
      eq(s.v('account'), 'reena', 'Reena'); eq(s.v('role'), 'owner', 'owner'); eq(s.v('room'), 'bed2', 'own location'); eq(s.v('home'), 'ALBOGAMI-01', 'own home'); eq(s.v('homeStatus'), 'normal', 'own home status');
      s.click('↪ Continue to My Home Albogami Res'); at(s, L, '13', 'Continue → Dashboard'); eq(s.v('role'), 'owner', 'still owner'); });
    scenario('Flow 05 fire first ' + L, s => { s.start(F.f05, L); s.key('F'); eq(s.v('scn_main'), 'fire', 'fire while signed out'); at(s, L, '04', 'no alert on Log In');
      s.click('Input · li_pw'); s.click('↪ Log In'); at(s, L, '19', 'log in during fire → Emergency Mode'); });
    scenario('Flow 06 ' + L, s => { s.start(F.f06, L); at(s, L, '06'); s.click('↪ Join an Existing Home Use a Home'); at(s, L, '09'); s.click('↪ Join Home'); eq(s.v('joinHomeState'), 'required', 'required');
      s.click('Input · jh_pw'); s.click('↪ Join Home'); at(s, L, '13', 'member dashboard'); eq(s.v('role'), 'member', 'member'); eq(s.v('unread'), '0', 'member normal unread 0'); eq(s.v('home_demo'), 'ALBOGAMI-01', 'saved');
      ok(!s.find('↪ Members'), 'member has no Members tab'); ok(!!s.find('↪ Alerts'), 'member has Alerts tab'); s.click('↪ Settings'); ok(!s.find('↪ Manage Guest Access'), 'no Manage Guest Access for a member');
      s.click('↪ Home'); s.click('↪ View all'); at(s, L, '14', 'member sees sensors'); eq(s.v('room'), 'none', 'new member location unknown');
      s.click('↪ Settings'); s.click('↪ Log Out'); s.click('↪ Log Out'); s.click('Input · li_pw'); s.click('↪ Log In'); at(s, L, '06', 'member logs in → Continue to My Home');
      s.click('↪ Continue to My Home Albogami Res'); at(s, L, '13', 'membership restored'); eq(s.v('role'), 'member', 'still member'); eq(s.v('account'), 'demo', 'same account'); });
    scenario('Flow 07 ' + L, s => { s.start(F.f07, L); at(s, L, '06'); s.click('↪ Join as a Temporary Guest Scan a'); at(s, L, '10');
      eq(s.shows('MSE / Part / Scan Line').length, 1, 'animated scan line shown'); s.click('↪ Scan Invitation'); at(s, L, '11');
      eq(s.v('visiting'), true, 'visiting'); eq(s.v('home'), 'ALBOGAMI-01', 'guest of Albogami'); eq(s.v('role'), 'guest', 'guest');
      eq(s.v('homeStatus'), 'normal', 'no hallway fire after joining (v6.1 bug)'); eq(s.v('scenario'), 'normal', 'normal scenario'); eq(s.v('isFire'), false, 'no fire');
      s.click('↪ Continue'); at(s, L, '13'); ok(!s.find('↪ Sensors'), 'guest: no Sensors tab'); if (L === 'EN') ok(!s.find('↪ View all'), 'guest: no sensor link');   // (in Arabic "View all" and "See all" share one label) eq(s.v('unread'), '0', 'guest normal 0');
      s.key('F'); at(s, L, '18'); eq(s.v('unread'), '1', 'guest fire 1'); s.click('↪ Open Evacuation Route'); at(s, L, '19');
      s.key('E'); at(s, L, '28', 'E → Guest Access Ended'); eq(s.v('guestEndReason'), 'expired', 'expired'); eq(s.v('isFire'), false, 'the visited home fire is not kept'); eq(s.v('scn_main'), 'fire', 'Albogami still on fire');
      s.key('X'); s.click('↪ My Safe Exit'); at(s, L, '28', 'reopen → still Guest Access Ended');
      s.click('↪ Scan a New Invitation'); at(s, L, '10'); s.click('↪ Scan Invitation'); s.click('↪ Continue'); at(s, L, '19', 'joining a home on fire → Emergency Mode (emergency first)');
      s.click('↪ Home'); s.click('↪ Settings'); s.click('↪ End Guest Visit'); at(s, L, '06', 'voluntary end without own home → Set Up'); eq(s.v('guestExpired'), false, 'not shown as expired'); eq(s.v('visiting'), false, 'visit over');
      s.click('↪ Join as a Temporary Guest Scan a'); s.click('↪ Scan Invitation'); s.click('↪ Continue'); at(s, L, '19', 'still on fire'); s.click('↪ Home'); s.click('↪ Settings'); s.click('↪ Log Out'); s.click('↪ Log Out'); at(s, L, '04');
      eq(s.v('visiting'), false, 'log out ends the guest session'); eq(s.v('home'), 'none', 'guest has no home'); });
    // owner visiting another home as a guest (primary home kept and restored)
    scenario('Owner as guest ' + L, s => { s.start(F.f02, L); s.click('↪ My Safe Exit'); s.vars.setupState = 'hasHome'; s.go(L + ' / 06 Set Up Your Home');
      s.click('↪ Join as a Temporary Guest Scan a'); s.click('↪ Scan Invitation'); eq(s.v('home'), 'ALSAFA-22', 'visits Al Safa'); eq(s.v('room'), 'none', 'no location there yet'); eq(s.v('primaryHome'), 'ALBOGAMI-01', 'own home kept');
      s.click('↪ Continue'); s.key('F'); eq(s.v('scn_host'), 'fire', 'fire in Al Safa'); eq(s.v('scn_main'), 'normal', 'own home not on fire');
      s.click('↪ Home'); s.click('↪ Settings'); s.click('↪ End Guest Visit'); at(s, L, '13', 'back to own Dashboard'); eq(s.v('home'), 'ALBOGAMI-01', 'own home'); eq(s.v('role'), 'owner', 'owner again'); eq(s.v('room'), 'bed2', 'own location'); eq(s.v('isFire'), false, 'own home state');
      s.vars.setupState = 'hasHome'; s.go(L + ' / 06 Set Up Your Home'); s.click('↪ Join as a Temporary Guest Scan a'); s.click('↪ Scan Invitation'); s.click('↪ Continue'); at(s, L, '19', 'Al Safa still on fire');
      s.key('E'); at(s, L, '13', 'expiry with own home → own Dashboard'); eq(s.v('role'), 'owner', 'owner'); eq(s.v('scenario'), 'normal', 'own home normal');
      s.go(L + ' / 06 Set Up Your Home'); s.click('↪ Join as a Temporary Guest Scan a'); s.click('↪ Scan Invitation'); s.click('↪ Continue'); s.key('N');
      s.click('↪ Settings'); s.click('↪ Log Out'); s.click('↪ Log Out'); eq(s.v('home'), 'ALBOGAMI-01', 'log out restores own home'); eq(s.v('visiting'), false, 'guest session ended');
      s.click('Input · li_pw'); s.click('↪ Log In'); at(s, L, '06'); s.click('↪ Continue to My Home Albogami Res'); at(s, L, '13'); eq(s.v('role'), 'owner', 'owner after log in');
      s.key('F'); s.click('↪ Home'); s.key('X'); s.vars.setupState = 'hasHome'; s.go(L + ' / 06 Set Up Your Home'); s.click('↪ Join as a Temporary Guest Scan a'); s.click('↪ Scan Invitation'); s.click('↪ Continue');
      eq(s.v('isFire'), false, 'Al Safa normal'); s.click('↪ Settings'); s.click('↪ End Guest Visit'); at(s, L, '19', 'own home on fire → Emergency Mode after the visit'); });
    scenario('Owner as guest via Log In ' + L, s => { s.start(F.f05, L); s.click('Input · li_pw'); s.click('↪ Log In'); at(s, L, '06');
      s.click('↪ Join as a Temporary Guest Scan a'); s.click('↪ Scan Invitation'); eq(s.v('home'), 'ALSAFA-22', 'visits Al Safa'); eq(s.v('primaryHome'), 'ALBOGAMI-01', 'own home kept'); eq(s.v('homeStatus'), 'normal', 'Al Safa normal');
      s.click('↪ Continue'); at(s, L, '13'); s.click('↪ Settings'); s.click('↪ End Guest Visit'); at(s, L, '13'); eq(s.v('role'), 'owner', 'owner again'); eq(s.v('home'), 'ALBOGAMI-01', 'own home'); eq(s.v('room'), 'bed2', 'own location'); });
    scenario('Identity and home isolation ' + L, s => { s.start(F.f05, L); s.click('Input · li_email'); s.click('↪ Account · hanan'); s.click('↪ Log In');
      eq(s.v('uNameEN'), 'Hanan', 'name follows the account'); eq(s.v('uEmail'), 'hanan@example.com', 'email'); eq(s.v('uInitAR'), 'ح', 'initial'); eq(s.v('hNameEN'), 'Albogami Residence', 'home name');
      s.click('↪ Join as a Temporary Guest Scan a'); s.click('↪ Scan Invitation'); eq(s.v('home'), 'ALSAFA-22', 'guest of Al Safa, not own home'); eq(s.v('hNameEN'), 'Al Safa Residence', 'shown home name'); eq(s.v('hJoinedAR'), 'تم الانضمام كضيف بنجاح · منزل الصفا', 'joined text');
      s.click('↪ Continue'); s.click('↪ Settings'); s.click('↪ End Guest Visit'); eq(s.v('hNameEN'), 'Albogami Residence', 'own home name back'); eq(s.v('memberSet'), '1111', 'own members');
      const t = new Sim(mock); t.start(F.f06, L); t.click('↪ Create a Home Become the Home Ow'); t.click('Input · ch_name'); t.click('↪ Create Home');
      eq(t.v('hNameEN'), 'Demo Residence', 'new home name'); eq(t.v('hOwnerEN'), 'Demo User', 'owner = creator'); eq(t.v('memberSet'), '0000', 'new home: no members'); eq(t.v('newInvite'), 'none', 'no inherited invitations');
      t.click('↪ Go to Home Dashboard'); eq(t.v('notifList'), 'cleared', 'no inherited notification history'); eq(t.v('unread'), '0', 'unread 0');
      t.click('↪ Settings'); t.click('↪ Manage Guest Access'); t.click('↪ 1 Week'); t.click('↪ Generate Guest QR Code'); eq(t.v('qrInvite'), 'n1w', 'Guest 1 of the new home'); t.click('↪ Done');
      eq(t.v('inv_n'), '1w', 'kept for the new home'); eq(t.v('inv_s'), 'none', 'Albogami list untouched'); });
    // owner invitations on the sample home: Guest 3 and Guest 1, newest first
    scenario('Invitations ' + L, s => { s.start(F.f02, L); s.click('↪ My Safe Exit'); s.click('↪ Settings'); s.click('↪ Manage Guest Access'); eq(s.v('inviteHome'), 'sample', 'sample list');
      s.click('↪ 1 Week'); s.click('↪ Generate Guest QR Code'); eq(s.v('qrInvite'), 's1w', 'QR s1w'); s.click('↪ Close');
      s.click('↪ Revoke', 1); eq(s.v('revokeTarget'), 'guest1', 'second Revoke is Guest 1'); s.click('↪ Cancel'); s.click('↪ Revoke', 0); eq(s.v('revokeTarget'), 'guest3', 'first Revoke is the new one');
      s.click('↪ Revoke'); eq(s.v('newStatus'), 'revoked', 'Guest 3 revoked'); s.wait(2.5); s.click('↪ Revoke'); s.click('↪ Revoke'); eq(s.v('guest1Status'), 'revoked', 'Guest 1 revoked'); s.wait(2.5);
      ok(!s.find('↪ Revoke'), 'no Revoke left'); s.key('E'); at(s, L, '24', 'E for the owner: no visible change'); });
    scenario('X from an overlay ' + L, s => { s.start(F.f02, L); s.click('↪ My Safe Exit'); s.click('↪ Settings'); s.click('↪ Log Out'); at(s, L, '31'); s.key('X'); at(s, L, '00', 'X closes dialogs and the app'); eq(s.overlays.length, 0, 'no overlay left');
      s.click('↪ My Safe Exit'); s.key('H'); at(s, L, '18'); s.click('↪ Call Civil Defense · 998'); s.key('N'); at(s, L, '13', 'N from the call dialog → Dashboard'); eq(s.overlays.length, 0, 'dialogs closed'); });
    // flow independence: every launcher sets every variable
    scenario('Independence ' + L, s => { s.start(F.f03, L); s.click('↪ My Safe Exit'); s.key('D'); s.vars.memberSet = '0000'; s.vars.lang = 'ar';
      const before = JSON.stringify(s.vars); s.start(F.f02, L); eq(s.v('isFire'), false, 'f02 after f03: no fire'); eq(s.v('offline'), false, 'online'); eq(s.v('memberSet'), '1111', 'members reset'); eq(s.v('lang'), L.toLowerCase(), 'lang set by launcher');
      const s2 = new Sim(mock); s2.start(F.f02, L); eq(JSON.stringify(s.vars), JSON.stringify(s2.vars), 'f02 state identical whatever ran before'); ok(before !== JSON.stringify(s.vars), 'state really changed'); });
  }
  // structure: every one of the 62 frames has the six keys (Device Home: five, X is meaningless there), in EN and AR
  let keyFrames = 0; for (const sec of mock.page.children) for (const f of sec.children) if (f.type === 'FRAME' && /^(EN|AR) \/ \d\d /.test(f.name) && !/ \/ 9\d /.test(f.name)) { const ks = new Set(f.reactions.filter(r => r.trigger.type === 'ON_KEY_DOWN').map(r => r.trigger.keyCodes[0])); if (ks.size === (f.name.includes('/ 00 ') ? 5 : 6)) keyFrames++; else failures.push('keys on ' + f.name + ': ' + [...ks].join()); }
  eq(keyFrames, 62, 'frames with presentation keys');
  const real = failures;
  console.log('Present simulation (' + (STOP ? 'actions stop at the first navigation' : 'all actions of a reaction run') + '): ' + pass + ' checks passed, ' + fail + ' failed');
  if (real.length) console.log(' - ' + real.join('\n - '));
})().catch(e => { console.error('CRASH', e); process.exit(1); });
