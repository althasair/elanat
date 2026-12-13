/* بوابة المراقبات — تسجيل حضور المراقِبات، ولوحة متابعة يراها الجميع، وتعديل المراقبات للإدارة (رمز 2030)
   الحفظ المشترك: Google Apps Script (meta.api)، وإن بقي فارغًا فالحفظ على الجهاز نفسه فقط */
(function () {
  function start() {
    const G = window.GUIDE, D = G.D, $ = s => document.querySelector(s), esc = G.esc;
    const P = $('#staff'), body = $('#stBody');
    const PIN = '2030', SUP_PIN = '2026';

    /* ---------- أيقونات ---------- */
    const SV = {
      moon: '<path d="M15 4a8 8 0 1 0 5 13 7 7 0 0 1-5-13z"/>',
      atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
      flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>',
      leaf: '<path d="M5 19c0-8.5 6-14 14-14 0 8.5-6 14-14 14z"/><path d="M5 19l8-8"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
      monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
      palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
      walk: '<circle cx="13" cy="4" r="2"/><path d="M10 21l2-6 3 3v3M8 12l3-4 4 1 2 4M11 8l-1 6"/>',
      heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
      chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
      route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
      back: '<path d="M9 6l6 6-6 6"/>',
      pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
      unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
      cup: '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3v3M12 3v3"/>',
      phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
      cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
      list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="4.5" cy="18" r="1.3"/>',
      print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
      school: '<path d="M3 10l9-6 9 6"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>'
    };
    const ic = (k, sw = 1.9) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${SV[k] || ''}</svg>`;
    const depIcon = d => d.glyph ? `<span class="gl">${esc(d.glyph)}</span>` : ic(d.icon || 'user');
    const SCHOOL = '<svg viewBox="0 0 48 48" fill="none"><path d="M14 33V22a10 10 0 0 1 20 0v11" stroke="currentColor" stroke-width="2.6"/><path d="M19 33v-9a5 5 0 0 1 10 0v9" stroke="currentColor" stroke-width="2"/><path d="M10 33h28" stroke="currentColor" stroke-width="2.6"/></svg>';
    window.SMILE_FB = `<svg class="smile" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="sg" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#fff1c4"/><stop offset=".65" stop-color="#f6cf6b"/><stop offset="1" stop-color="#dfa940"/></radialGradient><radialGradient id="sb" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f59aa8" stop-opacity=".75"/><stop offset="1" stop-color="#f59aa8" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="60" r="54" fill="url(#sg)" stroke="#c9963a" stroke-width="1.6"/><ellipse cx="60" cy="24" rx="22" ry="8" fill="#fff" opacity=".35"/><g fill="#3a1424"><ellipse cx="42" cy="54" rx="7.5" ry="10"/><ellipse cx="78" cy="54" rx="7.5" ry="10"/></g><g fill="#fff"><circle cx="44.5" cy="50" r="3.2"/><circle cx="80.5" cy="50" r="3.2"/><circle cx="40" cy="58.5" r="1.4"/><circle cx="76" cy="58.5" r="1.4"/></g><g fill="none" stroke="#3a1424" stroke-width="2.4" stroke-linecap="round"><path d="M35.5 47.5l-5-3.5M37 44.2l-3.8-4.6M40.4 42.6l-1.8-5.4"/><path d="M84.5 47.5l5-3.5M83 44.2l3.8-4.6M79.6 42.6l1.8-5.4"/><path d="M33 36q9-6 17-1M70 35q8-5 17 1" stroke-width="2.2" opacity=".75"/></g><ellipse cx="29" cy="70" rx="10" ry="6.5" fill="url(#sb)"/><ellipse cx="91" cy="70" rx="10" ry="6.5" fill="url(#sb)"/><path d="M45 73q15 15 30 0q-15 6-30 0z" fill="#8a2346"/><path d="M52 79q8 4 16 0q-8-3-16 0z" fill="#f49aa5"/><path d="M45 73q15 15 30 0" fill="none" stroke="#5a1530" stroke-width="2.2" stroke-linecap="round"/></svg>`;

    /* ---------- أنماط إضافية ---------- */
    const css = document.createElement('style');
    css.textContent = `
#stBody .lockc{background:#fff;border:1.5px solid var(--g);border-radius:20px;padding:22px 16px;text-align:center;margin:10px 0}
#stBody .lockc svg{width:46px;height:46px;color:var(--m)}#stBody .lockc b{display:block;font-size:19px;color:var(--m);margin:6px 0 2px}#stBody .lockc span{color:var(--mut);font-weight:700}
.dua{margin:4px auto 2px;max-width:440px;font-size:15.5px;line-height:1.9;font-weight:700;color:var(--m)}
.wmsg{background:#fff;border:1.5px solid var(--g);border-radius:18px;padding:14px 16px;margin:12px auto;max-width:460px;text-align:start}
.wmsg h3{margin:0 0 6px;font-size:18px;color:var(--m)}.wmsg p{margin:4px 0;line-height:1.75;font-size:15px}
.wmsg.early{border-color:#d4a64a;background:#fffaf0}.wmsg.late{border-color:#c0392b;background:#fff6f4}
.wmsg .ph{display:flex;gap:8px;align-items:center;margin-top:8px;padding-top:8px;border-top:1px dashed #e4d6bb;font-weight:700;color:var(--m)}.wmsg .ph svg{width:20px;height:20px;flex:none}
.cnt{display:inline-flex;align-items:center;gap:6px;background:#f6eedd;border:1px solid #e6d4ad;border-radius:999px;padding:4px 14px;font-weight:800;color:var(--m);margin:2px 0 6px}.cnt svg{width:17px;height:17px}
.ln2 .sl{flex:none;font-size:11.5px;color:var(--mut);background:#fff;border-radius:999px;padding:2px 8px}
.ln2.pend{opacity:1;background:#fff6f4;border:1.5px dashed #e3a39a}.ln2.pend b{color:#b03a2e}
.adm{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0 0;padding:10px 12px;border-radius:14px;background:#fff;border:1px solid #eadcc0}
.adm .st{font-weight:800;color:var(--m);display:flex;gap:6px;align-items:center}.adm .st svg{width:18px;height:18px}
.adm button,.ebtn{min-height:42px;border-radius:999px;border:1.5px solid var(--m);background:none;color:var(--m);font-weight:800;padding:0 14px;display:inline-flex;align-items:center;gap:6px}
.adm button svg,.ebtn svg{width:17px;height:17px}.adm button.on,.ebtn.pr{background:var(--m);color:#fff}
.ebtn.dg{border-color:#b03a2e;color:#b03a2e}.ebtn.dg.pr{background:#b03a2e;color:#fff}
.lockbar{display:flex;gap:6px;flex-wrap:wrap}
.adm .netd{flex-basis:100%;margin:6px 0 0;font-size:11.5px;color:#7a5a63;direction:rtl;word-break:break-all}
.cmg{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px}
.cmg button{min-height:52px;border-radius:12px;border:1.5px solid #e4d6bb;background:#fff;font-weight:800;font-size:17px;color:var(--m)}
.cmg h4{grid-column:1/-1;margin:8px 0 0;font-size:14px;color:var(--mut)}
.slots{display:grid;gap:8px}.slots button{display:flex;flex-direction:column;align-items:flex-start;padding:10px 14px;border-radius:14px;border:1.5px solid #e4d6bb;background:#fff;text-align:start;min-height:58px}
.slots small{color:var(--mut);font-size:12.5px}.slots b{font-size:16px}
.tl{display:grid;gap:6px}
.tl button{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:12px;border:1.5px solid #e4d6bb;background:#fff;text-align:start;min-height:52px}
.tl button b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tl button small{font-size:12px;color:var(--mut)}
.tl button .tg2{margin-inline-start:auto;flex:none;font-size:11.5px;border-radius:999px;padding:2px 9px;font-weight:700}
.tg2.free{background:#eaf6ee;color:#1f7a44}.tg2.busy{background:#fdecea;color:#b03a2e}.tg2.res{background:#fff1d6;color:#8a6a1c}.tg2.bad{background:#f1edf5;color:#6b4a8a}
.tl button.no{opacity:.6}
.cf{background:#fff;border:1.5px solid var(--g);border-radius:16px;padding:14px;margin:10px 0}
.cf p{margin:4px 0;line-height:1.7}.cf .war{color:#8a6a1c;font-weight:800}.cf .err{color:#b03a2e;font-weight:800}
.cf .acts{display:flex;gap:8px;margin-top:12px}.cf .acts button{flex:1}
.log{margin-top:14px}.log h3{font-size:15px;color:var(--m);margin:0 0 6px}
.log li{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #eadcc0;border-radius:12px;padding:8px 10px;margin:4px 0;font-size:13.5px;list-style:none}
.log li span{flex:1}.log li.rv{opacity:.55;text-decoration:line-through}
.log ul{padding:0;margin:0}
#stPin{position:absolute;inset:0;background:rgba(40,12,22,.45);display:none;place-items:center;padding:20px;z-index:3}
#stPin.on{display:grid}#stPin>div{background:#fff;border-radius:18px;padding:18px;max-width:340px;width:100%;text-align:center}
#stPin input{width:100%;height:54px;border-radius:14px;border:1.5px solid var(--g);font:800 24px Tajawal,sans-serif;text-align:center;letter-spacing:10px;margin:10px 0}
#stPin .acts{display:flex;gap:8px}#stPin .acts button{flex:1}
.edh{display:flex;align-items:center;gap:8px;margin:4px 0 10px}.edh h2{margin:0;font-size:19px;color:var(--m)}
.crumb{font-size:13px;color:var(--mut);font-weight:700;margin:0 0 10px}
.wtoday .lvr b,.wday .lvr b{white-space:nowrap}
.bmodes{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:14px 0 0;background:#f3ead7;border-radius:14px;padding:4px}
.bmodes button{min-height:46px;border:0;border-radius:11px;background:none;font-weight:800;font-size:13.5px;color:var(--m);line-height:1.25;padding:2px 4px}
.bmodes button.on{background:var(--m);color:#fff;box-shadow:0 2px 6px rgba(90,21,48,.25)}
.flt{flex-wrap:wrap;overflow:visible!important}
.flt button.fall{display:inline-flex;align-items:center;gap:6px;border-color:#81D8D0;border-width:1.5px}.flt button.fall svg{width:17px;height:17px}
.flt button{max-width:78vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.prbar{display:flex;align-items:center;gap:8px;justify-content:space-between;margin:8px 0 0;padding:8px 10px;background:#fff;border:1px solid #eadcc0;border-radius:14px}
.prbar b{font-size:14px;color:var(--m);line-height:1.4}.prbar .ebtn{flex:none}
#stPrint{display:none}
@media print{
 @page{size:A4 portrait;margin:11mm}
 body.printing>*:not(#stPrint){display:none!important}
 body.printing{background:#fff!important;overflow:visible!important;height:auto!important}
 body.printing #stPrint{display:block;font-family:Tajawal,sans-serif;color:#222;direction:rtl;font-size:10.5pt}
 #stPrint *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
 #stPrint .ph1{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2.5px solid #6d1a36;padding-bottom:6px;margin-bottom:6px}
 #stPrint .ph1 b{display:block;font-size:13pt;color:#6d1a36}#stPrint .ph1 span{font-size:10pt;color:#555}
 #stPrint .pt{font-size:13pt;font-weight:800;color:#6d1a36;text-align:left}
 #stPrint .psum{margin:4px 0 8px;font-size:10pt}
 #stPrint table{width:100%;border-collapse:collapse;margin-bottom:8px}
 #stPrint th{background:#6d1a36;color:#fff;font-weight:800;padding:5px 4px;font-size:9.5pt;border:1px solid #6d1a36}
 #stPrint td{border:1px solid #d9c9a8;padding:4px 5px;vertical-align:middle;white-space:nowrap}
 #stPrint td small{display:block;font-size:8pt;color:#777;white-space:normal}
 #stPrint td.no{text-align:center;font-weight:800;color:#6d1a36;width:9mm}
 #stPrint td.pk{background:#e6f4ea;color:#1f6b3a;font-weight:800;text-align:center}
 #stPrint td.pw{background:#fdecea;color:#a23a2e;font-weight:700;text-align:center}
 #stPrint tr.sh td{background:#f6eedd;color:#6d1a36;white-space:normal}
 #stPrint tr{page-break-inside:avoid}
 #stPrint h3{font-size:11pt;color:#6d1a36;margin:8px 0 4px}
 #stPrint .psig{display:flex;justify-content:flex-end;margin-top:14px;page-break-inside:avoid}
 #stPrint .psig div{text-align:center}#stPrint .psig span{display:block;font-size:10pt;color:#555}#stPrint .psig b{display:block;font-size:11pt}#stPrint .psig small{display:block;font-size:8.5pt;color:#666;margin-top:3px}
}`;
    document.head.appendChild(css);
    const pinBox = document.createElement('div'); pinBox.id = 'stPin';
    pinBox.innerHTML = `<div><b id="stPinH" style="font-size:17px;color:var(--m)">رمز الإدارة</b><p id="stPinS" style="margin:4px 0 0;color:var(--mut);font-size:13.5px">تعديل المراقبات وفتح الأيام وإغلاقها</p><input id="stPinI" type="password" inputmode="numeric" maxlength="6" autocomplete="off"><p id="stPinE" style="color:#b03a2e;font-weight:700;margin:0 0 8px;min-height:20px"></p><div class="acts"><button class="ebtn pr" id="stPinY">دخول</button><button class="ebtn" id="stPinN">إلغاء</button></div></div>`;
    P.appendChild(pinBox);

    /* ---------- البيانات ---------- */
    const pad = n => String(n).padStart(2, '0');
    const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    // كل الأوقات بتوقيت الدوحة مهما كان توقيت الجهاز
    const NOW = () => new Date(Date.now() + (180 + new Date().getTimezoneOffset()) * 60000);
    const hm = d => pad(d.getHours()) + ':' + pad(d.getMinutes());
    const TODAY = iso(NOW());
    const DAYS = ((D.exams || {}).days || []).slice().sort((a, b) => a.date < b.date ? -1 : 1);
    const BASE = JSON.parse(JSON.stringify(DAYS));
    const DEPS = D.departments || [];
    const STAFF = D.staff || [], OBS = D.observers || [];
    const WEL = (D.exams || {}).welcome || null;
    const local = !D.meta.api;
    let day = (DAYS.find(d => d.date === TODAY) || DAYS.find(d => d.date > TODAY) || DAYS[DAYS.length - 1] || {}).date;
    const DEF_DAY = day; // staff see only the exam day (today, or the next one); other days only with the admin PIN
    const loc = id => G.byId(id);
    const fmtDate = s => s.split('-').reverse().map(x => String(+x)).join('/');
    const dayLabel = d => `${d.dayName || ''} ${fmtDate(d.date)}`;
    const STOP = ['أم', 'ام', 'أبو', 'ابو', 'عبد', 'بنت', 'بن', 'آل', 'ال'];
    function short(n) {
      const w = String(n || '').trim().split(/\s+/); if (w.length <= 2) return w.join(' ');
      let first = [w[0]], i = 1; if (STOP.includes(w[0])) { first.push(w[1]); i = 2; }
      let last = [w[w.length - 1]]; if (w.length - 2 >= i && STOP.includes(w[w.length - 2])) last.unshift(w[w.length - 2]);
      return [...first, ...last].join(' ');
    }
    const firstName = n => { const w = n.split(' '); return STOP.includes(w[0]) ? w.slice(0, 2).join(' ') : w[0]; };
    const staffOf = n => STAFF.find(s => s.name === n);
    const obsOf = n => OBS.find(o => o.name === n);
    /* لا تراقب المعلمة مادة قسمها، واختبار العلوم يستبعد أقسام الأحياء والكيمياء والفيزياء */
    const FAMD = { ma: 'ma', ar: 'ar', en: 'en', is: 'is', so: 'so', bi: 'bi', ch: 'ch', ph: 'ph', sc: 'sc', cs: 'cs' };
    const FAMS = { 'رياضيات': 'ma', 'عربية': 'ar', 'إنجليزية': 'en', 'إسلامية': 'is', 'اجتماعيات': 'so', 'أحياء': 'bi', 'كيمياء': 'ch', 'فيزياء': 'ph', 'علوم عامة': 'sc', 'تقنية معلومات': 'cs', 'إدارة أعمال': 'bus', 'فرنسية': 'lang' };
    function famOf(n) { const s = staffOf(n); if (s) return FAMD[s.dept] || null; const o = obsOf(n); return o ? (FAMS[o.spec] || null) : null; }
    function deptKey(n) { const s = staffOf(n); if (s) return 'd:' + s.dept; const o = obsOf(n); return o ? 's:' + o.spec : 'n:' + n; }
    function subjFam(s) {
      const f = new Set(), t = String(s || '');
      if (/رياضيات|الرياضيات/.test(t)) f.add('ma'); if (/العربية/.test(t)) f.add('ar'); if (/الإنجليزية/.test(t)) f.add('en');
      if (/الإسلامية/.test(t)) f.add('is'); if (/التاريخ|الجغرافيا|الاجتماعية/.test(t)) f.add('so');
      const u = t.replace(/علوم الحاسب/g, '').replace(/المعلومات/g, '');
      if (/العلوم|علوم عامة|علوم الأرض|علوم أرض/.test(u)) ['bi', 'ch', 'ph', 'sc'].forEach(x => f.add(x));
      if (/الأحياء/.test(u)) f.add('bi'); if (/الكيمياء|كيمياء/.test(u)) f.add('ch'); if (/الفيزياء/.test(u)) f.add('ph');
      if (/الحوسبة|حوسبة|علوم الحاسب|تقنية المعلومات|الاختيارية/.test(t)) f.add('cs');
      if (/إدارة|الاختيارية/.test(t)) f.add('bus'); if (/اللغات|لغات|الاختيارية/.test(t)) f.add('lang');
      return f;
    }
    const roleOf = n => { const o = obsOf(n); if (o) return o.spec; const s = staffOf(n); const d = s && DEPS.find(x => x.id === s.dept); return d ? d.name : ''; };

    /* ---------- الحفظ ---------- */
    let st = { rows: {}, ops: [], locks: {} }, stamp = NOW(), net = true, netErr = '', rawLocks = '';
    /* مفاتيح التاريخ قد تصل من الجدول كتاريخ كامل بدل YYYY-MM-DD — نوحّدها */
    const dkey = k => { if (/^\d{4}-\d{2}-\d{2}$/.test(k)) return k; const d = new Date(k); if (isNaN(d)) return k; const q = new Date(d.getTime() + 3 * 3600e3); return q.toISOString().slice(0, 10); };
    /* الوقت قد يصل من الجدول كتاريخ كامل مثل «Sat Dec 30 1899 08:18:00 …» — نأخذ الساعة والدقيقة فقط */
    const tfix = t => { t = String(t || ''); if (/^\d{1,2}:\d{2}$/.test(t)) return t; const m = t.match(/(\d{1,2}):(\d{2})(?::\d{2})?/); return m ? `${m[1].padStart(2, '0')}:${m[2]}` : t; };
    const normRows = o => { Object.keys(o).forEach(k => { o[k] = (o[k] || []).map(p => ({ ...p, time: tfix(p.time) })); }); return o; };
    const normKeys = o => { const out = {}; Object.keys(o || {}).forEach(k => { const n = dkey(k); out[n] = Array.isArray(o[k]) && Array.isArray(out[n]) ? out[n].concat(o[k]) : o[k]; }); return out; };
    const LS = { get: (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
    // a request that gets no answer within 25 s is abandoned, so the screen never stays frozen on a weak connection
    const api = q => { const ac = window.AbortController ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), 25000) : 0;
      return fetch(D.meta.api + '?' + new URLSearchParams(q), ac ? { cache: 'no-store', signal: ac.signal } : { cache: 'no-store' }).then(r => { clearTimeout(tm); return r.text(); }, e => { clearTimeout(tm); throw e; }).then(t => { try { return JSON.parse(t); } catch (e) { throw new Error('رابط Apps Script لا يعطي بيانات — تأكدي أن Who has access = Anyone'); } }); };
    async function refresh(quiet) {
      if (local) st = { rows: LS.get('inv-rows', {}), ops: LS.get('inv-ops', []), locks: LS.get('inv-locks', {}) };
      else {
        try { const r = await api({ action: 'state' }); if (r && r.error) throw new Error(r.error); rawLocks = JSON.stringify(r.locks || {}); st = { rows: normRows(normKeys(r.rows)), ops: r.ops || [], locks: normKeys(r.locks) }; net = true; netErr = ''; }
        catch (e) { net = false; netErr = (e && e.message) || String(e); if (!quiet) G.toast('تعذّر الاتصال — أعيدي المحاولة', false); }
      }
      stamp = NOW(); apply();
    }
    async function unCheck(n) {
      const times = (st.rows[day] || []).filter(p => p.name === n).map(p => p.time);
      if (local) return send({ action: 'undo', date: day, name: n });
      await send({ action: 'op', date: day, op: JSON.stringify({ id: opId(), date: day, t: 'unin', name: n, times, at: stampTxt() }), pin: PIN });
      G.toast('تم إلغاء الحضور', true);
    }
    async function send(q) {
      if (local) {
        const rows = LS.get('inv-rows', {}), ops = LS.get('inv-ops', []), locks = LS.get('inv-locks', {});
        if (q.action === 'in') { rows[q.date] = (rows[q.date] || []).filter(p => p.name !== q.name); rows[q.date].push({ name: q.name, time: q.time }); }
        if (q.action === 'undo') rows[q.date] = (rows[q.date] || []).filter(p => p.name !== q.name);
        if (q.action === 'op') ops.push(JSON.parse(q.op));
        if (q.action === 'lock') { if (q.mode === 'auto') delete locks[q.date]; else locks[q.date] = q.mode; }
        LS.set('inv-rows', rows); LS.set('inv-ops', ops); LS.set('inv-locks', locks);
      } else {
        const r = await api(q); if (r && r.error) throw new Error(r.error);
      }
      await refresh();
    }

    /* ---------- الكشف بعد تطبيق تعديلات الإدارة ---------- */
    const undone = () => new Set(st.ops.filter(o => o.t === 'undo').map(o => o.target));
    function effective(date) {
      const b = BASE.find(d => d.date === date); if (!b) return null;
      const s = JSON.parse(JSON.stringify(b)), U = undone();
      st.ops.filter(o => o.date === date && o.t !== 'undo' && !U.has(o.id)).forEach(o => {
        const c = s.committees.find(c => c.no === o.no); if (!c) return;
        while (c.inv.length <= o.slot) c.inv.push({ name: '', pending: true });
        if (o.t === 'del') c.inv[o.slot] = { name: '', pending: true };
        if (o.t === 'set') {
          const x = { name: o.name, role: roleOf(o.name) }; const ob = obsOf(o.name); if (ob) { x.school = ob.school; x.external = true; }
          s.committees.forEach(cc => cc.inv.forEach((y, i) => { if (y.name === o.name) cc.inv[i] = { name: '', pending: true }; }));
          c.inv[o.slot] = x;
          s.reserve = (s.reserve || []).filter(r => r.name !== o.name);
          (s.correctors || []).forEach(g => g.names = g.names.filter(r => r.name !== o.name));
        }
      });
      return s;
    }
    function apply() { DAYS.forEach(d => { const e = effective(d.date); if (e) { d.committees = e.committees; d.reserve = e.reserve; d.correctors = e.correctors; } }); }
    const sheet = () => DAYS.find(d => d.date === day);
    /* إلغاء الحضور يُحفظ كتعديل إداري (unin) لأن تاريخ الجدول يصل بصيغة لا تطابقها عملية الحذف في Apps Script */
    const unins = d => { const U = undone(); return st.ops.filter(o => o.t === 'unin' && o.date === d && !U.has(o.id)); };
    const rows = () => { const X = unins(day); return (st.rows[day] || []).filter(p => !X.some(o => o.name === p.name && (o.times || []).includes(p.time))); };
    const isIn = n => rows().find(p => p.name === n);

    /* ---------- القفل اليومي ---------- */
    const lockMode = d => st.locks[d] || 'auto';
    const opensAt = d => new Date(d + 'T06:00:00');
    // nothing opens before 6:00 on the exam day; «إبقاء مغلقًا» can still keep a day closed after that
    // staff see a day's invigilation only on that day, 6:00 to 10:30 (Doha); the admin and supervisors keep full access
    const closesAt = d => new Date(d + 'T10:30:00');
    const isOpen = d => { const m = lockMode(d); return m !== 'closed' && NOW() >= opensAt(d) && NOW() < closesAt(d); };
    window.INV_OK = d => admin || isOpen(d);

    /* ---------- المهام في اليوم ---------- */
    const DN = no => { const c = (sheet().committees || []).find(c => c.no === no); return (c && c.disp) || no; };
    const blockOf = (s, no) => s.blocks.find(b => no >= b.from && no <= b.to);
    const grpTxt = { than: 'الثانوية العامة', naql: 'العاشر والحادي عشر' };
    function dutiesOf(s, name) {
      const out = [];
      s.committees.forEach(c => c.inv.forEach((x, i) => { if (x.name === name) out.push({ k: 'com', c, b: blockOf(s, c.no), order: i }); }));
      s.blocks.forEach(b => (b.sir || []).forEach(n => { if (n === name && !out.some(u => u.k === 'sir' && u.b.name === b.name && u.b.grp === b.grp)) out.push({ k: 'sir', b, all: s.blocks.filter(x => x.name === b.name && x.grp === b.grp) }); }));
      (s.correctors || []).forEach(g => g.names.forEach(x => { if (x.name === name) out.push({ k: 'cor', g }); }));
      (s.reserve || []).forEach(x => { if (x.name === name) out.push({ k: 'res', r: x }); });
      return out;
    }
    const comDays = name => DAYS.filter(d => d.date <= day && d.committees.some(c => c.inv.some(x => x.name === name))).length;
    const daysTxt = n => n === 1 ? 'يومًا واحدًا' : n === 2 ? 'يومين' : n <= 10 ? `${n} أيام` : `${n} يومًا`;
    function people(s) {
      const M = new Map();
      const add = (n, ext) => { if (!n) return; if (!M.has(n)) M.set(n, { name: n, external: !!ext }); };
      s.committees.forEach(c => c.inv.forEach(x => add(x.name, x.external)));
      s.blocks.forEach(b => (b.sir || []).forEach(n => add(n, b.grp === 'than' && !staffOf(n) && n !== 'مرام القديري')));
      (s.correctors || []).forEach(g => g.names.forEach(x => add(x.name)));
      (s.reserve || []).forEach(x => add(x.name, x.external));
      return [...M.values()].map(p => Object.assign(p, { duties: dutiesOf(s, p.name) }));
    }
    const isSir = p => p.duties.length && p.duties.every(u => u.k === 'sir');
    const dutyTag = p => {
      const k = new Set(p.duties.map(u => u.k));
      if (k.has('com')) return '';
      const cor = p.duties.find(u => u.k === 'cor'), res = p.duties.find(u => u.k === 'res');
      if (cor && res) return `تصحيح واحتياط – ${cor.g.level}`;
      if (cor) return `تصحيح – ${cor.g.level}: ${cor.g.subject}`;
      if (res) return 'احتياط' + (res.r.level ? ` – ${res.r.level}` : '');
      return '';
    };

    /* ---------- خريطة مصغّرة تُبرز المقر ---------- */
    function miniMap(secId) {
      const L = loc(secId); if (!L) return '';
      const lv = L.floor, row = side => G.LOCS.filter(l => l.floor === lv && l.side === side).sort((a, b) => a.position.x - b.position.x);
      const cell = (l, y) => {
        const x = (l.position.x + 15) * 10, on = l.id === secId;
        return `<g><rect x="${x - 47}" y="${y}" width="94" height="42" rx="9" fill="${on ? l.color : '#f3ead7'}" stroke="${on ? '#c3a15a' : '#e2d4b6'}" stroke-width="${on ? 3 : 1}"/><text x="${x}" y="${y + 26}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${on ? '#fff' : '#8a7a6a'}">${esc(l.short || l.name)}</text>${on ? `<g transform="translate(${x - 11},${y - 30})"><path d="M11 30s-11-9.6-11-17a11 11 0 0 1 22 0c0 7.4-11 17-11 17z" fill="#c3a15a" stroke="#fff" stroke-width="2"/><circle cx="11" cy="12" r="4" fill="#fff"/></g>` : ''}</g>`;
      };
      const back = lv === 'ground' ? [{ id: 'reception', short: 'الاستقبال', position: { x: 0 }, color: '#6d1a36' }] : row('back');
      return `<svg class="mini" viewBox="0 -34 300 200" font-family="Tajawal,sans-serif">
        ${row('front').map(l => cell(l, 0)).join('')}
        <rect x="6" y="52" width="288" height="56" rx="8" fill="#fbf6ec" stroke="#eadcc0" stroke-dasharray="4 3"/><text x="150" y="85" text-anchor="middle" font-size="12" fill="#9a8a7a">ساحة المدرسة</text>
        ${back.map(l => cell(l, 118)).join('')}
        ${lv === 'upper' ? `<rect x="88" y="124" width="24" height="30" rx="4" fill="#6d1a36"/><text x="100" y="143" text-anchor="middle" font-size="8" fill="#fff">مصعد</text>` : ''}
      </svg>`;
    }
    const GYM = (D.pending || []).find(x => x.id === 'gym') || {};
    const placeOf = b => { const L = b && loc(b.section); if (L) return { L, name: G.nameOf(L), floor: G.FLOOR[L.floor], color: L.color, image: L.image, id: L.id }; const P = b && (D.pending || []).find(x => x.id === b.section && x.id !== 'gym'); if (P) return { L: null, name: P.short || P.name, floor: '', color: '#1f6e8c', image: P.image, id: null }; return { L: null, name: 'القاعة الرياضية', floor: '', color: '#17625F', image: GYM.image, id: null }; };

    /* ---------- واجهة ---------- */
    let tab = 'in', view = { s: 'home' }, filter = 'all', bmode = 'det', bsel = {}, timer = null, admin = false, ed = null, supKey = null, seenBoard = false;
    try { admin = sessionStorage.getItem('inv-admin') === '1'; } catch (e) { }
    const dayTxt = s => `${s.dayName || ''} ${fmtDate(s.date)}`;
    const nameBtn = (p, sub) => { const on = isIn(p.name); return `<button class="nm${on ? ' on' : ''}" data-n="${esc(p.name)}"><span class="av">${on ? ic('check', 2.6) : ic('user')}</span><span><b>${esc(short(p.name))}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></button>`; };

    function render() {
      $('#stTabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
      if (tab === 'board') seenBoard = true;
      $('#stTabs').hidden = !(admin || supKey || seenBoard);
      if (!admin && day !== DEF_DAY) { day = DEF_DAY; view = { s: 'home' }; ed = null; }
      const s = sheet();
      const notes = [];
      if (local) notes.push('وضع التجربة: الحضور والتعديلات تُحفظ على هذا الجهاز فقط حتى يُربط الدليل بجدول Google');
      $('#stDemo').hidden = !notes.length; $('#stDemo').textContent = notes.join(' · ');
      $('#stDate').innerHTML = s ? `${esc(s.title || '')}${DAYS.length > 1 && admin ? `<select id="stDay" aria-label="اليوم">${DAYS.map(d => `<option value="${d.date}" ${d.date === day ? 'selected' : ''}>${esc(dayLabel(d))}</option>`).join('')}</select>` : `<span class="stDayL">${esc(dayLabel(s))}</span>`}` : '';
      if (!s) { body.innerHTML = '<p class="none">لا يوجد كشف مراقبة مُدخل بعد.</p>'; return; }
      if (tab === 'board' && !admin && !supKey && !isOpen(s.date)) {
        body.innerHTML = `<div class="lockc">${ic('lock', 1.7)}<b>لوحة التحكم مغلقة</b><span>تُفتح ${esc(dayTxt(s))} الساعة 6:00 صباحًا</span><p style="margin:14px 0 0"><button class="ebtn" id="stBrdPin">${ic('lock')}إدخال رمز الإدارة</button></p></div>`;
        const bp = $('#stBrdPin'); if (bp) bp.onclick = async () => { if (await needPin()) render(); };
        return;
      }
      if (tab === 'in') { renderIn(); if (admin || supKey || seenBoard) body.insertAdjacentHTML('afterbegin', `<button class="bk" data-toboard="1" style="margin-bottom:10px">${ic('back')}رجوع إلى لوحة التحكم</button>`); } else if (ed) renderEd(); else renderBoard();
    }

    function dutyCard(u, s) {
      if (u.k === 'com') {
        const pl = placeOf(u.b);
        return `<div class="duty" style="--c:${pl.color}">
          <div class="dt"><span>لجنتكِ اليوم</span><b>لجنة ${u.c.disp || u.c.no}</b><small>${esc(u.c.class)} · ${esc(u.c.subject)}</small></div>
          <div class="dm"><span>${ic('user')}أنتِ المراقِبة ${u.order ? 'الثانية' : 'الأولى'} في هذه اللجنة</span><span>${ic('clock')}<b>يجب أن تتواجدي في اللجنة الساعة 7:40 صباحًا</b></span><span>${ic('clock')}يبدأ الاختبار الساعة 8:00 صباحًا</span>
          <span>${ic('pin')}المقر: <b>${esc(pl.name)}</b>${pl.floor ? ' · ' + esc(pl.floor) : ''}</span>
          ${u.b && u.b.sir && u.b.sir.length ? `<span>${ic('route')}المشرفة: <b>${esc(u.b.sir.join('، '))}</b></span>` : ''}</div>
          ${pl.image ? `<img class="dimg" src="${pl.image}" alt="صورة ${esc(pl.name)}">` : ''}
          ${pl.id ? miniMap(pl.id) + `<button class="go" data-sec="${pl.id}" data-t="لجنة ${u.c.disp || u.c.no}" data-s="${esc(u.c.class + ' · ' + u.c.subject)}">الطريق إلى اللجنة</button>` : `<p class="nt" style="padding:0 16px">موقع ${esc(pl.name)} لم يُحدَّد بعد على خريطة الدليل.</p>`}</div>`;
      }
      if (u.k === 'sir') {
        const pl = placeOf(u.b), rng = u.all.map(b => b.from === b.to ? b.from : `${b.from}–${b.to}`).join('، ');
        return `<div class="duty" style="--c:${pl.color}"><div class="dt"><span>مهمتكِ اليوم</span><b>لجنة السير</b><small>${esc(u.b.name)} · لجان ${esc(rng)}</small></div>
          <div class="dm"><span>${ic('pin')}المقر: <b>${esc(pl.name)}</b>${pl.floor ? ' · ' + esc(pl.floor) : ''}</span></div>
          ${pl.image ? `<img class="dimg" src="${pl.image}" alt="">` : ''}${pl.id ? miniMap(pl.id) + `<button class="go" data-sec="${pl.id}" data-t="${esc(u.b.name)}" data-s="لجنة السير">الطريق إلى القسم</button>` : ''}</div>`;
      }
      if (u.k === 'cor') return `<div class="duty" style="--c:#6d1a36"><div class="dt"><span>مهمتكِ اليوم</span><b>التصحيح</b><small>${esc(u.g.level)} · ${esc(u.g.subject)}</small></div></div>`;
      return `<div class="duty" style="--c:#8a6a1c"><div class="dt"><span>مهمتكِ اليوم</span><b>احتياط${u.r.level ? ' – ' + esc(u.r.level) : ''}</b><small>تواجدي في المدرسة حتى انتهاء الاختبار</small></div></div>`;
    }

    function levels(sh) {
      const R = [], add = (lv, list) => { const ss = [...new Set(list.filter(c => !c.none).map(c => c.subject))]; if (ss.length) R.push({ lv, subj: ss.join(' · ') }); };
      if (sh.levels && sh.levels.length) return sh.levels;
      const C = sh.committees;
      add('الثاني عشر علمي', C.filter(c => c.grp === 'than' && c.no <= 7));
      add('الثاني عشر أدبي', C.filter(c => c.grp === 'than' && c.no >= 8 && c.no <= 10));
      add('العاشر', C.filter(c => c.grp === 'naql' && c.class === 'العاشر'));
      add('الحادي عشر علمي', C.filter(c => c.grp === 'naql' && /علمي/.test(c.class)));
      add('الحادي عشر أدبي', C.filter(c => c.grp === 'naql' && /أدبي/.test(c.class)));
      return R;
    }
    function todayHTML(sh) {
      return `<div class="wd"><em>${sh.date === TODAY ? 'اليوم' : 'يوم الاختبار'}</em>${esc(dayTxt(sh))}</div>
        <p class="wx">${esc(sh.title || '')}</p>
        ${levels(sh).map(x => `<div class="lvr"><b>${esc(x.lv)}</b><span>${esc(x.subj)}</span></div>`).join('')}
        <div class="tm">${ic('clock')}${esc(sh.time || '')}</div>`;
    }
    const INS = (D.exams || {}).instructions || [];
    const insHTML = () => INS.length ? `<details class="ins"><summary>${ic('clock')}تعليمات المراقبة</summary><ol>${INS.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>` : '';
    const lockHTML = s => `<div class="lockc">${ic('lock', 1.7)}<b>مغلق من الأدمن</b><span>يفتح ${esc(dayTxt(s))} الساعة 6:00 صباحًا</span></div>`;

    const dayIdx = () => Math.max(0, DAYS.findIndex(d => d.date === day));
    function welcomeHTML(p, time) {
      if (!WEL || !time) return '';
      const band = WEL.bands.find(b => time <= b.until) || WEL.bands[WEL.bands.length - 1];
      const host = p.external ? WEL.hostGuest : WEL.hostHome;
      const gi = dayIdx(), gr = (WEL.greetings || [])[gi % ((WEL.greetings || []).length || 1)];
      const head = gr ? gr.replace('{n}', short(p.name)) : `أهلًا وسهلًا بكِ أ. ${short(p.name)}`;
      /* مع التحية اليومية لا تتكرر «صبّحكِ الله بالخير» لمعلمات الشيماء */
      const lines = band.lines.map(l => (gr && !p.external) ? l.replace(/^\{host\}[.،]\s*/, '').replace('{host}', host) : l.replace('{host}', host)).filter(Boolean);
      const wk = (WEL.week || []).filter(w => day >= w.from && day <= w.to).map(w => `<p class="wk">${esc(w.text)}</p>`).join('');
      const H = WEL.home;
      if (H && !p.external) {
        /* معلمات الشيماء: بداية إيجابية، ثم تنبيه الوقت إن تأخرت، ثم التذكير والهاتف */
        const extra = band.kind === 'ok' ? (H.ok || []) : lines.filter(l => !/المدرّج|القهوة/.test(l));
        const L = [...(H.positive || []), ...extra, H.remind].filter(Boolean);
        return `<div class="wmsg ${band.kind}"><h3>${esc(head)}</h3>${wk}${L.map(l => `<p>${esc(l)}</p>`).join('')}<div class="ph">${ic('phone')}${esc(H.phone || WEL.phone)}</div>${H.end ? `<p><b>${esc(H.end)}</b></p>` : ''}</div>`;
      }
      return `<div class="wmsg ${band.kind}"><h3>${esc(head)}</h3>${wk}${lines.map(l => `<p>${esc(l.charAt(0) === 'و' && l.startsWith('وشكرًا') ? l.slice(1) : l)}</p>`).join('')}<div class="ph">${ic('phone')}${esc(WEL.phone)}</div></div>`;
    }

    /* تبديلات اليوم = تبديلات الكشف + أي تبديل تحفظه الإدارة من لوحة التحكم صباحًا */
    const boardOps = d => { const U = undone(); return st.ops.filter(o => o.date === d && (o.t === 'set' || o.t === 'del') && !U.has(o.id)); };
    function subsOf(sh) {
      const L = (sh.subs || []).slice();
      boardOps(sh.date).forEach(o => { if (o.t !== 'set' || !o.name) return; const c = sh.committees.find(c => c.no === o.no); if (!c || !c.inv.some(x => x.name === o.name)) return;
        const i = L.findIndex(x => x.name === o.name); const it = { name: o.name, no: o.no, grp: c.grp, out: o.prev || '' }; if (i >= 0) L[i] = it; else L.push(it); });
      // drop anyone the board has since moved out of the committee listed for her
      return L.filter(x => !x.no || sh.committees.some(c => c.no === x.no && c.inv.some(y => y.name === x.name)));
    }
    // a teacher whose duty was changed from the board today gets a clear notice on her card
    function changeNote(sh, name, p) {
      const ops = boardOps(sh.date); if (!ops.some(o => o.name === name || o.prev === name)) return '';
      const com = p.duties.find(u => u.k === 'com');
      const now = com ? `مهمتكِ الآن: <b>لجنة ${com.c.disp || com.c.no}</b>` : p.duties.length ? 'راجعي مهمتكِ الجديدة أدناه' : 'لم تعد لديكِ لجنة اليوم، يرجى مراجعة الإدارة';
      return `<div class="chg">${ic('edit')} تم تعديل مهمتكِ اليوم · ${now}</div>`;
    }

    function renderIn() {
      const v = view, sh = sheet(), ps = people(sh), open = isOpen(sh.date);
      if (v.s === 'done') {
        const p = ps.find(p => p.name === v.name) || { name: v.name, duties: [] }, t = isIn(v.name), n = comDays(v.name);
        const dua = ((WEL || {}).duas || [])[dayIdx() % ((((WEL || {}).duas) || []).length || 1)];
        body.innerHTML = `<div class="ok"><img class="smile" src="img/emo/e${((WEL || {}).emoji || [1,2,3,4,5,6,7,8])[dayIdx() % 8] || 1}.png" alt="" onerror="this.outerHTML=SMILE_FB">
          ${dua ? `<p class="dua">${esc(dua)}</p>` : ''}
          ${welcomeHTML(p, t && t.time)}
          <p class="sub">${ic('check', 2.6)}تم تسجيل حضوركِ${t ? ` · الساعة ${esc(t.time)}` : ''}</p>
          ${changeNote(sh, v.name, p)}
          ${n ? `<div class="cnt">${ic('cal')}راقبتِ معنا حتى اليوم ${daysTxt(n)}</div>` : ''}
          ${p.duties.some(u => u.k === 'com') ? '<h3 class="knw">تعرّفي على مقر لجنتكِ</h3>' : ''}
          ${p.duties.map(u => dutyCard(u, sh)).join('') || '<p class="sub">لا توجد مهمة مسندة إليكِ في هذا اليوم.</p>'}
          <p class="thx">جزاكِ الله خيرًا، ونوصيكِ خيرًا بالطالبات</p>
          ${insHTML()}
          <button class="ebtn pr" id="stOut" style="margin:14px auto 0;min-height:48px;padding:0 26px">تسجيل خروج</button>
          <p style="margin:6px 0 0;font-size:12.5px;color:var(--mut)">يبقى حضوركِ مسجّلًا، ويعود الجهاز لصفحة اختيار الاسم</p>
          <button class="lnk" id="stUndo">لستِ ${esc(firstName(p.name))}؟ إلغاء التسجيل</button></div>`;
        return;
      }
      const top = `<div class="wtoday mini">${todayHTML(sh)}</div>`;
      const admLnk = `<button class="lnk" data-admin="1" style="display:flex;align-items:center;gap:6px;margin:16px auto 0">${ic('lock')}لوحة التحكم (للإدارة)</button>`;
      const supBtn = `<button class="wb in" data-go="supv" style="background:linear-gradient(160deg,#7a5bb5,#4a3080)"><span class="wbi">${ic('list')}</span><b>المشرفات</b><small>عرض مراقبات قسمكِ</small></button>`;
      if (v.s === 'supv') {
        const gs = grpsOf(sh).filter(g => sh.committees.some(c => !c.none && g.bs.some(b => c.no >= b.from && c.no <= b.to)));
        body.innerHTML = top + `<button class="bk" data-back="home">${ic('back')}رجوع</button><p class="or">اختاري قسمكِ</p><div class="deps">${gs.map(g => `<button class="dep" data-sup="${esc(g.key)}"><span class="di">${ic('route')}</span><b>${esc(g.name)}</b><small>${esc(grpTxt[g.grp])} · لجان ${g.bs.map(b => b.from === b.to ? (sh.committees.find(c => c.no === b.from) || {}).disp || b.from : `${b.from}–${b.to}`).join('، ')}</small></button>`).join('')}</div>`;
        return;
      }
      if (!open) { body.innerHTML = top + lockHTML(sh) + `<div class="who" style="margin-top:14px">${supBtn}</div><p class="du2">جزاكِ الله خيرًا على جهودكِ، ونوصيكِ خيرًا بالطالبات</p>${admLnk}`; return; }
      const head = `<div class="hello"><h2>سجّلي حضوركِ للمراقبة</h2></div>`;
      const home = ps.filter(p => !p.external && !isSir(p)), guests = ps.filter(p => p.external && !isSir(p)), sirs = ps.filter(isSir);
      if (v.s === 'home') {
        body.innerHTML = top + `<p class="or">من أنتِ؟</p><div class="who">
          ${home.length ? `<button class="wb in" data-go="pick"><span class="wbi">${SCHOOL}</span><b>معلمة من مدرسة الشيماء</b><small>اختاري قسمكِ ثم اسمكِ</small></button>` : ''}
          ${guests.length ? `<button class="wb out" data-go="sch"><span class="wbi">${ic('school')}</span><b>مراقِبة ضيفة من خارج المدرسة</b><small>اختاري مدرستكِ ثم اسمكِ</small></button>` : ''}
          ${subsOf(sh).length ? `<button class="wb out" data-go="subs" style="background:linear-gradient(160deg,#ef8a4c,#c4511f)"><span class="wbi">${ic('edit')}</span><b>تبديلات اليوم</b><small>المراقبات البديلات والاحتياط الجديد</small></button>` : ''}
          ${sirs.length ? `<button class="wb in" data-go="sir" style="background:linear-gradient(160deg,#17625F,#0e3f3d)"><span class="wbi">${ic('route')}</span><b>لجنة السير</b><small>المشرفات على الأقسام</small></button>` : ''}${supBtn}</div>
          <p class="du2">جزاكِ الله خيرًا على جهودكِ، ونوصيكِ خيرًا بالطالبات</p>${insHTML()}${admLnk}`;
        return;
      }
      if (v.s === 'pick') {
        const ds = DEPS.map(d => ({ d, n: home.filter(p => (staffOf(p.name) || {}).dept === d.id).length })).filter(x => x.n);
        const other = home.filter(p => !staffOf(p.name));
        body.innerHTML = head + `<button class="bk" data-back="home">${ic('back')}رجوع</button><p class="or">١ · اختاري قسمكِ</p><div class="deps">${ds.map(({ d, n }) => `<button class="dep" data-d="${d.id}"><span class="di">${depIcon(d)}</span><b>${esc(d.name)}</b><small>${n}</small></button>`).join('')}${other.length ? `<button class="dep" data-d="other"><span class="di">${ic('user')}</span><b>أخرى</b><small>${other.length}</small></button>` : ''}</div>`;
      } else if (v.s === 'dep') {
        const d = DEPS.find(d => d.id === v.dep) || { name: 'أخرى', icon: 'user' };
        const mine = home.filter(p => v.dep === 'other' ? (!staffOf(p.name) || staffOf(p.name).dept === 'other') : (staffOf(p.name) || {}).dept === v.dep);
        body.innerHTML = head + `<button class="bk" data-back="pick">${ic('back')}<span class="di sm">${depIcon(d)}</span>${esc(d.name)}</button><p class="or">٢ · اضغطي على اسمكِ</p><div class="nms">${mine.map(p => nameBtn(p, dutyTag(p))).join('')}</div>`;
      } else if (v.s === 'sch') {
        const S = [...new Set(guests.map(p => (obsOf(p.name) || {}).school || 'أخرى'))];
        body.innerHTML = head + `<button class="bk" data-back="home">${ic('back')}رجوع</button><p class="or">١ · اختاري مدرستكِ</p><div class="deps">${S.map(x => `<button class="dep" data-sc="${esc(x)}"><span class="di">${ic('school')}</span><b>${esc(x)}</b><small>${guests.filter(p => ((obsOf(p.name) || {}).school || 'أخرى') === x).length}</small></button>`).join('')}</div>`;
      } else if (v.s === 'school') {
        const mine = guests.filter(p => ((obsOf(p.name) || {}).school || 'أخرى') === v.school);
        body.innerHTML = head + `<button class="bk" data-back="sch">${ic('back')}<span class="di sm">${ic('school')}</span>${esc(v.school)}</button><p class="or">٢ · اضغطي على اسمكِ</p><div class="nms">${mine.map(p => nameBtn(p, (obsOf(p.name) || {}).spec)).join('')}</div>`;
      } else if (v.s === 'subs') {
        const it = subsOf(sh).map(x => { const p = ps.find(p => p.name === x.name) || { name: x.name, duties: [] }; const c = x.no ? sh.committees.find(c => c.no === x.no && c.grp === x.grp) : null; return { ext: !!(p.external || obsOf(x.name)), h: nameBtn(p, c ? `لجنة ${c.disp || c.no}${x.out ? ' · بدل ' + short(x.out) : ''}` : 'احتياط') }; });
        const grp = (t, a) => a.length ? `<p class="or" style="color:#c4511f;font-weight:800">${t}</p><div class="nms">${a.map(x => x.h).join('')}</div>` : '';
        body.innerHTML = head + `<button class="bk" data-back="home">${ic('back')}تبديلات اليوم</button><p class="or">اضغطي على اسمكِ</p>${grp('من داخل مدرسة الشيماء', it.filter(x => !x.ext))}${grp('من خارج مدرسة الشيماء', it.filter(x => x.ext))}`;
      } else if (v.s === 'sir') {
        body.innerHTML = head + `<button class="bk" data-back="home">${ic('back')}لجنة السير</button><p class="or">اضغطي على اسمكِ</p><div class="nms">${sirs.map(p => nameBtn(p, p.duties.map(u => u.b.name).filter((x, i, a) => a.indexOf(x) === i).join('، '))).join('')}</div>`;
      }
    }

    /* ---------- لوحة التحكم ---------- */
    /* ---------- عرض اللوحة: التفصيلية / الأقسام / المستويات / المواد ---------- */
    const LVLS = [['10', 'العاشر', c => c.grp === 'naql' && /^العاشر/.test(c.class)], ['11s', 'الحادي عشر علمي', c => c.grp === 'naql' && /الحادي عشر علمي/.test(c.class)], ['11a', 'الحادي عشر أدبي', c => c.grp === 'naql' && /الحادي عشر أدبي/.test(c.class)], ['12', 'الثاني عشر', c => c.grp === 'than'], ['mz', 'المنازل (العاشر والحادي عشر)', c => c.grp === 'naql' && c.class === 'المنازل']];
    const grpsOf = s => [...new Set(s.blocks.map(b => b.grp + '|' + b.name))].map(k => { const [grp, name] = k.split('|'); return { key: k, grp, name, bs: s.blocks.filter(b => b.grp === grp && b.name === name) }; }).sort((a, b) => a.bs[0].from - b.bs[0].from);
    function boardOpts(s) {
      const C = s.committees.filter(c => !c.none);
      if (bmode === 'sec') return grpsOf(s).filter(g => C.some(c => g.bs.some(b => c.no >= b.from && c.no <= b.to))).map(g => ({ k: g.key, t: g.name + (grpsOf(s).filter(x => x.name === g.name).length > 1 ? ' – ' + grpTxt[g.grp] : '') }));
      if (bmode === 'lvl') return LVLS.filter(l => C.some(l[2])).map(l => ({ k: l[0], t: l[1] }));
      if (bmode === 'sub') return [...new Set(C.map(c => c.subject))].map(x => ({ k: x, t: x }));
      return [['10', 'العاشر'], ['11', 'الحادي عشر'], ['12', 'الثاني عشر'], ['miss', 'لم تكتمل'], ['all', 'اللجان بالتفصيل']].map(([k, t]) => ({ k, t }));
    }
    function boardSel(s) { const o = boardOpts(s); let k = bmode === 'det' ? filter : bsel[bmode]; if (!o.some(x => x.k === k)) k = (o[0] || {}).k; if (bmode === 'det') filter = k; else bsel[bmode] = k; return { k, t: (o.find(x => x.k === k) || {}).t || '' }; }
    function boardPred(s) {
      const k = boardSel(s).k;
      if (bmode === 'sec') { const g = grpsOf(s).find(g => g.key === k); return c => !!g && g.bs.some(b => c.no >= b.from && c.no <= b.to); }
      if (bmode === 'lvl') { const l = LVLS.find(l => l[0] === k); return c => !!l && l[2](c); }
      if (bmode === 'sub') return c => c.subject === k;
      return c => filter === 'all' || filter === 'miss' || (filter === '12' ? c.grp === 'than' : filter === '10' ? c.grp === 'naql' && (/^العاشر/.test(c.class) || c.class === 'المنازل') : filter === '11' ? c.grp === 'naql' && (/الحادي عشر/.test(c.class) || c.class === 'المنازل') : true);
    }
    const MODES = [['det', 'المراقبة التفصيلية'], ['sec', 'الأقسام'], ['lvl', 'المستويات'], ['sub', 'المواد']];
    const viewTitle = s => { const m = MODES.find(m => m[0] === bmode)[1], t = boardSel(s).t; return bmode === 'det' ? `${m}${filter === 'all' ? '' : ' – ' + t}` : `المراقبة حسب ${m === 'الأقسام' ? 'القسم' : m === 'المستويات' ? 'المستوى' : 'المادة'}: ${t}`; };

    function renderBoard() {
      if (supKey && !admin) { bmode = 'sec'; bsel.sec = supKey; }
      const s = sheet(), open = isOpen(s.date), pred = boardPred(s);
      const vis = c => !c.none && pred(c);
      const cs = s.committees.filter(vis);
      const slots = cs.flatMap(c => c.inv);
      const got = slots.filter(x => x.name && isIn(x.name)).length, pct = slots.length ? Math.round(got / slots.length * 100) : 0;
      const comDone = c => c.inv.length && c.inv.every(x => x.name && isIn(x.name));
      const full = cs.filter(comDone).length;
      const col = pct >= 100 ? '#1f8a4c' : pct >= 75 ? '#6aa33a' : pct >= 50 ? '#d19a1e' : '#c0392b';
      const line = (x, c, i) => {
        if (!x.name) return `<button class="ln2 pend" data-no="${c ? c.no : ''}" data-sl="${i}"><span class="mk"></span><span class="tx"><b>بانتظار التعيين</b><small>لم تُسند المراقبة بعد</small></span><span class="sl">${i ? 'الثانية' : 'الأولى'}</span></button>`;
        const p = isIn(x.name), sub = c ? (i ? 'الثانية' : 'الأولى') : (x.sub || '');
        return `<button class="ln2${p ? ' in' : ''}" data-n="${esc(x.name)}" ${c ? `data-no="${c.no}" data-sl="${i}"` : ''}><span class="mk">${p ? ic('check', 2.8) : ''}</span><span class="tx"><b>${esc(short(x.name))}</b><small>${p ? `سجّلت حضورها · الساعة ${esc(p.time)}` : `${esc(x.role || roleOf(x.name) || '')}${x.school ? ' · ' + esc(x.school) : ''}`}</small></span>${sub ? `<span class="sl">${esc(sub)}</span>` : ''}</button>`;
      };
      const groups = grpsOf(s);
      const blocks = groups.map(g => {
        const list = s.committees.filter(c => vis(c) && g.bs.some(b => c.no >= b.from && c.no <= b.to)).filter(c => bmode !== 'det' || filter !== 'miss' || !comDone(c));
        if (!list.length) return '';
        const pl = placeOf(g.bs[0]), sir = [...new Set(g.bs.flatMap(b => b.sir || []))];
        const showSir = bmode === 'det' || bmode === 'sec';
        return `<section class="blk" style="--c:${pl.color}"><div class="bh"><b>${esc(g.name)}${g.bs[0].section === 'gym' ? '' : ''}</b><small>${esc(grpTxt[g.grp])} · لجان ${g.bs.map(b => b.from === b.to ? b.from : `${b.from}–${b.to}`).join('، ')}${pl.floor ? ' · ' + esc(pl.floor) : ''}</small></div>
          ${sir.length && showSir ? `<div class="cm"><div class="ch"><b>لجنة السير</b></div>${sir.map(n => line({ name: n, role: 'المشرفة' })).join('')}</div>` : ''}
          ${list.map(c => `<div class="cm${comDone(c) ? ' full' : ''}"><div class="ch"><b>لجنة ${c.disp || c.no}</b><small>${esc(c.class)} · ${esc(c.subject)}</small>${comDone(c) ? `<span class="dn">${ic('check', 2.6)}اكتملت</span>` : ''}</div>
            ${c.inv.map((x, i) => line(x, c, i)).join('')}</div>`).join('')}</section>`;
      }).join('');
      const showNaql = bmode === 'det' && filter !== '12';
      const resL = showNaql ? (s.reserve || []) : [];
      const res = showNaql ? `<section class="blk" style="--c:#8a6a1c"><div class="bh"><b>الاحتياط</b><small>${resL.length ? `حضرت ${resL.filter(r => isIn(r.name)).length} من ${resL.length}` : 'لا يوجد احتياط في كشف هذا اليوم'}</small></div>${resL.length ? `<div class="cm">${resL.map(r => line({ name: r.name, role: roleOf(r.name), sub: 'احتياط' + (r.level ? ' – ' + r.level : '') })).join('')}</div>` : ''}</section>` : '';
      const corL = showNaql ? (s.correctors || []).filter(g => g.names.length) : [];
      const cor = corL.length ? `<section class="blk" style="--c:#6d1a36"><div class="bh"><b>لجنة التصحيح</b><small>مفرّغات للتصحيح هذا اليوم</small></div>${corL.map(g => `<div class="cm"><div class="ch"><b>${esc(g.level)}</b><small>${esc(g.subject)}</small></div>${g.names.map(x => line({ name: x.name, role: roleOf(x.name), sub: 'تصحيح' })).join('')}</div>`).join('')}</section>` : '';
      const U = undone(), myOps = st.ops.filter(o => o.date === s.date && o.t !== 'undo' && o.t !== 'unin');
      const opTxt = o => o.t === 'set' ? `لجنة ${DN(o.no)} (${o.slot ? 'الثانية' : 'الأولى'}): ${short(o.name)}${o.prev ? ` بدل ${short(o.prev)}` : ''}` : `لجنة ${DN(o.no)} (${o.slot ? 'الثانية' : 'الأولى'}): حذف ${short(o.prev || '')}`;
      const log = admin && myOps.length ? `<div class="log"><h3>سجل تعديلات هذا اليوم</h3><ul>${myOps.map(o => `<li class="${U.has(o.id) ? 'rv' : ''}"><span>${esc(opTxt(o))}<br><small style="color:var(--mut)">${esc(o.at || '')}</small></span>${U.has(o.id) ? '<small>تم الاسترجاع</small>' : `<button class="ebtn" data-rv="${esc(o.id)}">${ic('undo')}استرجاع</button>`}</li>`).join('')}</ul></div>` : '';
      const mode = lockMode(s.date);
      const adm = admin ? `<div class="adm"><span class="st">${ic(open ? 'unlock' : 'lock')}${open ? 'التسجيل مفتوح' : `مغلق — يفتح ${esc(dayTxt(s))} الساعة 6:00`}</span>
          <div class="lockbar"><button data-lk="auto" class="${mode === 'auto' ? 'on' : ''}">تلقائي 6:00</button><button data-lk="open" class="${mode === 'open' ? 'on' : ''}">فتح الآن</button><button data-lk="closed" class="${mode === 'closed' ? 'on' : ''}">إبقاء مغلقًا</button></div>
          <button data-ed="1" class="on">${ic('edit')}تعديل مراقبة</button><button data-out="1">خروج من الإدارة</button><p class="netd">${local ? 'وضع التجربة (بدون جدول Google)' : net ? `✓ متصل بجدول Google · الأيام المفتوحة/المغلقة: ${esc(rawLocks || '{}')}` : `✗ غير متصل بجدول Google: ${esc(netErr)}`}</p></div>`
        : `<div class="adm"><span class="st">${ic(open ? 'unlock' : 'lock')}${open ? 'التسجيل مفتوح' : `مغلق من الأدمن — يفتح ${esc(dayTxt(s))} الساعة 6:00`}</span><button data-adm="1">${ic('lock')}تعديل المراقبات (للإدارة)</button></div>`;
      body.innerHTML = `<div class="sum"><div class="big" style="--k:${col}"><b>${got}</b><span>من ${slots.length} مراقِبة سجّلن حضورهن</span></div>
          <div class="bar"><i style="width:${pct}%;background:${col}"></i></div>
          <p>${full === cs.length && cs.length ? '<strong>اكتملت المراقبات في جميع اللجان</strong>' : `اكتملت <b>${full}</b> من ${cs.length} لجنة`} · آخر تحديث ${hm(stamp)}${local ? '' : net ? '' : ' · <span style="color:#b03a2e">غير متصل</span>'}</p></div>
        ${supKey && !admin ? '' : adm}
        <div class="bmodes"${supKey && !admin ? ' style="display:none"' : ''}>${MODES.map(([k, t]) => `<button data-bm="${k}" class="${bmode === k ? 'on' : ''}">${t}</button>`).join('')}</div>
        <div class="flt"${supKey && !admin ? ' style="display:none"' : ''}>${boardOpts(s).map(o => `<button data-f="${esc(o.k)}" class="${boardSel(s).k === o.k ? 'on' : ''}${bmode === 'det' && o.k === 'all' ? ' fall' : ''}">${bmode === 'det' && o.k === 'all' ? ic('list') : ''}${esc(o.t)}</button>`).join('')}</div>
        <div class="prbar"><b>${esc(viewTitle(s))}</b><button class="ebtn pr" data-pr="1">${ic('print')}طباعة / PDF</button></div>
        ${blocks || '<p class="none">لا توجد لجان في هذا الاختيار.</p>'}${res}${cor}${log}
        ${s.note && showNaql ? `<p class="nt">${esc(s.note)}</p>` : ''}`;
    }

    /* ---------- الطباعة / PDF ---------- */
    function printBoard() {
      const s = sheet(), pred = boardPred(s), now = NOW();
      const st1 = x => { if (!x || !x.name) return '<td class="pw">بانتظار التعيين</td>'; const p = isIn(x.name); return p ? `<td class="pk">حضرت · ${esc(p.time)}</td>` : '<td class="pw">لم تسجل حضور</td>'; };
      const nm = x => x && x.name ? `${esc(short(x.name))}<small>${esc(x.role || roleOf(x.name) || '')}${x.external && x.school ? ' · ' + esc(x.school) : ''}</small>` : '—';
      let got = 0, all = 0, full = 0, n = 0;
      const secs = grpsOf(s).map(g => {
        const list = s.committees.filter(c => !c.none && pred(c) && g.bs.some(b => c.no >= b.from && c.no <= b.to)).filter(c => bmode !== 'det' || filter !== 'miss' || !(c.inv.length && c.inv.every(x => x.name && isIn(x.name))));
        if (!list.length) return '';
        const pl = placeOf(g.bs[0]), sir = [...new Set(g.bs.flatMap(b => b.sir || []))];
        list.forEach(c => { n++; const k = c.inv.filter(x => x.name && isIn(x.name)).length; got += k; all += c.inv.length; if (c.inv.length && k === c.inv.length) full++; });
        const showSir = (bmode === 'det' || bmode === 'sec') && sir.length;
        return `<tr class="sh"><td colspan="6"><b>${esc(g.name)}</b> · ${esc(grpTxt[g.grp])}${pl.floor ? ' · ' + esc(pl.floor) : ''}${showSir ? ` · لجنة السير: ${sir.map(x => `${esc(short(x))} (${isIn(x) ? 'حضرت' : 'لم تسجل حضور'})`).join('، ')}` : ''}</td></tr>` +
          list.map(c => `<tr><td class="no">${c.disp || c.no}</td><td>${esc(c.class)}<small>${esc(c.subject)}</small></td><td>${nm(c.inv[0])}</td>${st1(c.inv[0])}<td>${nm(c.inv[1])}</td>${st1(c.inv[1])}</tr>`).join('');
      }).join('');
      let extra = '';
      if (bmode === 'det' && filter !== '12') {
        const rs = s.reserve || [];
        if (rs.length) extra += `<h3>الاحتياط</h3><table><thead><tr><th>الاسم</th><th>المستوى</th><th>الحالة</th></tr></thead><tbody>${rs.map(r => `<tr><td>${esc(short(r.name))}<small>${esc(roleOf(r.name) || '')}</small></td><td>${esc(r.level || '—')}</td>${st1(r)}</tr>`).join('')}</tbody></table>`;
        const cs = (s.correctors || []).filter(g => g.names.length);
        if (cs.length) extra += `<h3>لجنة التصحيح</h3><table><thead><tr><th>الاسم</th><th>المستوى والمادة</th><th>الحالة</th></tr></thead><tbody>${cs.map(g => g.names.map(x => `<tr><td>${esc(short(x.name))}<small>${esc(roleOf(x.name) || '')}</small></td><td>${esc(g.level)} · ${esc(g.subject)}</td>${st1(x)}</tr>`).join('')).join('')}</tbody></table>`;
      }
      let box = document.getElementById('stPrint'); if (!box) { box = document.createElement('div'); box.id = 'stPrint'; document.body.appendChild(box); }
      box.innerHTML = `<div class="ph1"><div><b>${esc(D.meta.school || 'مدرسة الشيماء الثانوية للبنات')}</b><span>${esc(s.title || '')} · ${esc(dayTxt(s))}</span></div><div class="pt">${esc(viewTitle(s))}</div></div>
        <p class="psum">حضرت <b>${got}</b> من ${all} مراقِبة · اكتملت <b>${full}</b> من ${n} لجنة · وقت الطباعة ${fmtDate(iso(now))} الساعة ${hm(now)}</p>
        <table><thead><tr><th>اللجنة</th><th>الصف والمادة</th><th>المراقِبة الأولى</th><th>الحالة</th><th>المراقِبة الثانية</th><th>الحالة</th></tr></thead><tbody>${secs || '<tr><td colspan="6">لا توجد لجان</td></tr>'}</tbody></table>${extra}
        <div class="psig"><div><span>النائبة الأكاديمية</span><b>أ. آسيا الذبياني</b><small>مديرة المدرسة: أ. شيخة الرميحي</small></div></div>`;
      document.body.classList.add('printing');
      const done = () => { document.body.classList.remove('printing'); window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done);
      setTimeout(() => { window.print(); setTimeout(done, 1500); }, 60);
    }

    /* ---------- تعديل مراقبة (للإدارة) ---------- */
    function where(s, n) {
      const c = s.committees.find(c => c.inv.some(x => x.name === n)); if (c) return { k: 'com', c };
      const g = (s.correctors || []).find(g => g.names.some(x => x.name === n)); const r = (s.reserve || []).find(x => x.name === n);
      if (g && r) return { k: 'both', g, r }; if (g) return { k: 'cor', g }; if (r) return { k: 'res', r }; return { k: 'free' };
    }
    function ruleBad(s, c, slot, n) {
      const f = famOf(n); if (f && subjFam(c.subject).has(f)) return 'تُدرّس مادة الاختبار في هذه اللجنة';
      const other = c.inv.find((x, i) => i !== slot && x.name); if (other && deptKey(other.name) === deptKey(n)) return `من نفس قسم ${short(other.name)} في اللجنة`;
      return '';
    }
    function renderEd() {
      const s = sheet(), e = ed;
      const head = t => `<div class="edh"><button class="bk" data-eb="1">${ic('back')}رجوع</button><h2>${t}</h2></div>`;
      const crumb = e.no ? `<p class="crumb">لجنة ${DN(e.no)}${e.slot != null ? ` · ${e.slot ? 'المراقِبة الثانية' : 'المراقِبة الأولى'}` : ''}${e.grpSel ? ' · ' + esc(e.grpSel.label) : ''}</p>` : '';
      if (e.s === 'com') {
        const g = k => s.committees.filter(c => c.grp === k && !c.none);
        body.innerHTML = head('١ · اختاري رقم اللجنة') + `<div class="cmg"><h4>الثانوية العامة</h4>${g('than').map(c => `<button data-cn="${c.no}">${c.disp ? c.disp.split(' ')[0] : c.no}</button>`).join('')}<h4>العاشر والحادي عشر</h4>${g('naql').map(c => `<button data-cn="${c.no}">${c.disp || c.no}</button>`).join('')}</div>`;
        return;
      }
      const c = s.committees.find(c => c.no === e.no);
      if (e.s === 'slot') {
        body.innerHTML = head('٢ · اختاري المراقِبة') + crumb + `<p class="crumb">${esc(c.class)} · ${esc(c.subject)}</p><div class="slots">${[0, 1].map(i => { const x = c.inv[i] || {}; return `<button data-slot="${i}"><small>${i ? 'المراقِبة الثانية' : 'المراقِبة الأولى'}</small><b>${x.name ? esc(short(x.name)) : 'بانتظار التعيين'}</b>${x.name ? `<small>${esc(roleOf(x.name))}</small>` : ''}</button>`; }).join('')}</div>`;
        return;
      }
      if (e.s === 'grp') {
        const cur = (c.inv[e.slot] || {}).name;
        let opts;
        if (c.grp === 'than') opts = [...new Set(OBS.map(o => o.school))].map(x => ({ id: 's:' + x, label: x, icon: ic('school'), n: OBS.filter(o => o.school === x).length }));
        else opts = DEPS.map(d => ({ id: 'd:' + d.id, label: d.name, icon: depIcon(d), n: STAFF.filter(t => t.dept === d.id).length })).filter(o => o.n);
        body.innerHTML = head(c.grp === 'than' ? '٣ · اختاري المدرسة' : '٣ · اختاري القسم (المادة)') + crumb +
          `<div class="deps">${opts.map(o => `<button class="dep" data-gs="${esc(o.id)}" data-gl="${esc(o.label)}"><span class="di">${o.icon}</span><b>${esc(o.label)}</b><small>${o.n}</small></button>`).join('')}</div>
          ${cur ? `<div class="cf" style="margin-top:16px"><p>أو احذفي <b>${esc(short(cur))}</b> من هذه اللجنة، فتصبح المراقبة «بانتظار التعيين».</p><div class="acts"><button class="ebtn dg" data-del="1">${ic('trash')}حذف مراقبة</button></div></div>` : ''}`;
        return;
      }
      if (e.s === 'pick') {
        const [k, v] = [e.grpSel.id.slice(0, 1), e.grpSel.id.slice(2)];
        const list = k === 's' ? OBS.filter(o => o.school === v).map(o => o.name) : STAFF.filter(t => t.dept === v).map(t => t.name);
        const cur = (c.inv[e.slot] || {}).name;
        body.innerHTML = head('٤ · اختاري المعلمة') + crumb + `<div class="tl">${list.map(n => {
          const w = where(s, n), bad = ruleBad(s, c, e.slot, n);
          let tag = '<span class="tg2 free">متاحة</span>';
          if (n === cur) tag = '<span class="tg2 busy">في هذه المراقبة</span>';
          else if (w.k === 'com') tag = `<span class="tg2 busy">مراقبة في لجنة ${w.c.disp || w.c.no}</span>`;
          else if (w.k === 'res') tag = '<span class="tg2 res">احتياط</span>';
          else if (w.k === 'cor') tag = '<span class="tg2 res">تصحيح</span>';
          else if (w.k === 'both') tag = '<span class="tg2 res">تصحيح واحتياط</span>';
          if (bad && n !== cur && w.k !== 'com') tag = `<span class="tg2 bad">${esc(bad)}</span>`;
          return `<button data-pk="${esc(n)}" class="${(bad || w.k === 'com' || n === cur) ? 'no' : ''}"><span><b>${esc(short(n))}</b><small>${esc(roleOf(n))}</small></span>${tag}</button>`;
        }).join('')}</div>`;
        return;
      }
      if (e.s === 'conf') {
        const prev = (c.inv[e.slot] || {}).name, n = e.name, w = where(s, n);
        let note = '';
        if (w.k === 'res') note = `${short(n)} اليوم من ضمن الاحتياط${w.r.level ? ' – ' + w.r.level : ''}. عند الحفظ تنتقل إلى اللجنة وتُحذف من قائمة الاحتياط.`;
        if (w.k === 'cor') note = `${short(n)} اليوم من ضمن لجنة التصحيح – ${w.g.level}: ${w.g.subject}. عند الحفظ تنتقل إلى اللجنة وتُحذف من لجنة التصحيح.`;
        if (w.k === 'both') note = `${short(n)} اليوم من ضمن الاحتياط ولجنة التصحيح – ${w.g.level}. عند الحفظ تنتقل إلى اللجنة وتُحذف منهما.`;
        body.innerHTML = head('٥ · تأكيد التعديل') + crumb + `<div class="cf"><p>سيتم وضع <b>${esc(short(n))}</b> (${esc(roleOf(n))}) في <b>لجنة ${c.disp || c.no}</b> – ${e.slot ? 'المراقِبة الثانية' : 'المراقِبة الأولى'}${prev ? ` بدلًا من <b>${esc(short(prev))}</b>` : ''}.</p>
          ${note ? `<p class="war">${esc(note)}</p>` : ''}<p style="color:var(--mut);font-size:13px">لن يتغير شيء قبل الضغط على «حفظ».</p>
          <div class="acts"><button class="ebtn pr" data-save="set">${ic('check')}حفظ</button><button class="ebtn" data-cancel="1">إلغاء</button></div></div>`;
        return;
      }
      if (e.s === 'delc') {
        const prev = (c.inv[e.slot] || {}).name;
        body.innerHTML = head('تأكيد الحذف') + crumb + `<div class="cf"><p>سيتم حذف <b>${esc(short(prev))}</b> من <b>لجنة ${c.disp || c.no}</b>، وتصبح المراقبة «بانتظار التعيين».</p><p style="color:var(--mut);font-size:13px">لن يتغير شيء قبل الضغط على «حفظ».</p>
          <div class="acts"><button class="ebtn dg pr" data-save="del">${ic('trash')}حفظ</button><button class="ebtn" data-cancel="1">إلغاء</button></div></div>`;
      }
    }
    function edBack() {
      const e = ed; if (!e) return;
      const order = ['com', 'slot', 'grp', 'pick', 'conf'];
      if (e.s === 'delc') e.s = 'grp'; else if (e.s === 'com' || (e.s === 'slot' && e.direct)) ed = null; else e.s = order[order.indexOf(e.s) - 1];
      render();
    }
    let dlg = null;
    function ask(text, yes, no) {
      $('#stDlgT').textContent = text; $('#stDlgY').textContent = yes || 'نعم'; $('#stDlgN').textContent = no || 'تراجع';
      $('#stDlg').classList.add('on'); return new Promise(r => { dlg = r; });
    }
    $('#stDlgY').onclick = () => { $('#stDlg').classList.remove('on'); if (dlg) dlg(true); dlg = null; };
    $('#stDlgN').onclick = () => { $('#stDlg').classList.remove('on'); if (dlg) dlg(false); dlg = null; };
    function info(text) { $('#stDlgT').textContent = text; $('#stDlgY').textContent = 'حسنًا'; $('#stDlgN').style.display = 'none'; $('#stDlg').classList.add('on'); return new Promise(r => { dlg = v => { $('#stDlgN').style.display = ''; r(v); }; }); }
    function needPin() {
      return new Promise(res => {
        if (admin) return res(true);
        $('#stPinH').textContent = 'رمز الإدارة'; $('#stPinS').textContent = 'تعديل المراقبات وفتح الأيام وإغلاقها'; $('#stPinI').value = ''; $('#stPinE').textContent = ''; pinBox.classList.add('on'); setTimeout(() => $('#stPinI').focus(), 50);
        const done = ok => { pinBox.classList.remove('on'); $('#stPinY').onclick = $('#stPinN').onclick = null; res(ok); };
        $('#stPinY').onclick = () => { if ($('#stPinI').value === PIN) { admin = true; try { sessionStorage.setItem('inv-admin', '1'); } catch (e) { } done(true); } else $('#stPinE').textContent = 'الرمز غير صحيح'; };
        $('#stPinI').onkeydown = ev => { if (ev.key === 'Enter') $('#stPinY').click(); };
        $('#stPinN').onclick = () => done(false);
      });
    }
    function supPin() {
      return new Promise(res => {
        if (admin) return res(true);
        $('#stPinH').textContent = 'الرقم السري للمشرفات'; $('#stPinS').textContent = 'لعرض مراقبات قسمكِ'; $('#stPinI').value = ''; $('#stPinE').textContent = ''; pinBox.classList.add('on'); setTimeout(() => $('#stPinI').focus(), 50);
        const done = ok => { pinBox.classList.remove('on'); $('#stPinY').onclick = $('#stPinN').onclick = null; res(ok); };
        $('#stPinY').onclick = () => { const v = $('#stPinI').value; if (v === SUP_PIN || v === PIN) { if (v === PIN) { admin = true; try { sessionStorage.setItem('inv-admin', '1'); } catch (e) { } } done(true); } else $('#stPinE').textContent = 'الرمز غير صحيح'; };
        $('#stPinI').onkeydown = ev => { if (ev.key === 'Enter') $('#stPinY').click(); };
        $('#stPinN').onclick = () => done(false);
      });
    }
    const opId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const stampTxt = () => { const d = NOW(); return `${fmtDate(iso(d))} ${hm(d)}`; };

    /* ---------- الأحداث ---------- */
    body.addEventListener('click', async e => {
      const t = e.target.closest('button'); if (!t) return;
      const s = sheet();
      if (t.dataset.toboard) { tab = 'board'; ed = null; render(); body.scrollTop = 0; return; }
      if (t.dataset.admin) { if (await needPin()) { supKey = null; tab = 'board'; ed = null; await refresh(); render(); body.scrollTop = 0; } return; }
      if (t.dataset.sup) { const k = t.dataset.sup; if (await supPin()) { supKey = k; tab = 'board'; ed = null; view = { s: 'home' }; await refresh(); render(); body.scrollTop = 0; } return; }
      if (t.dataset.back) { view = { s: t.dataset.back }; render(); }
      else if (t.dataset.go) { view = { s: t.dataset.go }; render(); body.scrollTop = 0; }
      else if (t.dataset.d) { view = { s: 'dep', dep: t.dataset.d }; render(); }
      else if (t.dataset.sc) { view = { s: 'school', school: t.dataset.sc }; render(); }
      else if (t.classList.contains('nm')) {
        if (!isOpen(s.date)) { render(); return; }
        const n = t.dataset.n, tm0 = hm(NOW()), sm = t.querySelector('small'), sm0 = sm ? sm.textContent : '';
        if (t.disabled) return; t.disabled = true; t.classList.add('busy');
        if (sm) sm.textContent = 'جارٍ تسجيل الحضور…'; else t.querySelector('b').insertAdjacentHTML('afterend', '<small>جارٍ تسجيل الحضور…</small>');
        try { if (local) await send({ action: 'in', date: day, name: n, time: tm0 }); else { const r = await api({ action: 'in', date: day, name: n, time: tm0 }); if (r && r.error) throw new Error(r.error); } }
        catch (er) { G.toast('تعذّر التسجيل — تأكدي من الإنترنت وأعيدي المحاولة', false); t.disabled = false; t.classList.remove('busy'); const s2 = t.querySelector('small'); if (s2) { if (sm) s2.textContent = sm0; else s2.remove(); } return; }
        // show the duty card at once; the full sheet refreshes quietly in the background
        if (!local) { st.rows[day] = (st.rows[day] || []).filter(p => p.name !== n); st.rows[day].push({ name: n, time: tm0 }); }
        try { localStorage.setItem('inv-me', n); } catch (er) { }
        view = { s: 'done', name: n }; render(); body.scrollTop = 0;
        if (!local) refresh(true).then(() => { if (view.s === 'done' && view.name === n && !isIn(n)) { st.rows[day] = (st.rows[day] || []).concat([{ name: n, time: tm0 }]); } if (P.classList.contains('on') && tab === 'in' && !ed) render(); });
      }
      else if (t.classList.contains('go') && t.dataset.sec) { close(); G.routeTo(t.dataset.sec, t.dataset.t, t.dataset.s); }
      else if (t.id === 'stOut') { try { localStorage.removeItem('inv-me'); } catch (er) { } view = { s: 'home' }; render(); body.scrollTop = 0; G.toast('تم تسجيل الخروج — حضوركِ محفوظ', true); }
      else if (t.id === 'stUndo') { await unCheck(view.name); try { localStorage.removeItem('inv-me'); } catch (er) { } view = { s: 'home' }; render(); G.toast('تم إلغاء التسجيل', false); }
      else if (t.dataset.f) { if (bmode === 'det') filter = t.dataset.f; else bsel[bmode] = t.dataset.f; render(); }
      else if (t.dataset.bm) { bmode = t.dataset.bm; render(); }
      else if (t.dataset.pr) printBoard();
      else if (t.dataset.adm) { if (await needPin()) render(); }
      else if (t.dataset.out) { admin = false; try { sessionStorage.removeItem('inv-admin'); } catch (er) { } render(); }
      else if (t.dataset.lk) {
        const m = t.dataset.lk, txt = { auto: `يفتح التسجيل تلقائيًا ${dayTxt(s)} الساعة 6:00`, open: 'فتح التسجيل الآن لهذا اليوم', closed: 'إبقاء التسجيل مغلقًا لهذا اليوم' }[m];
        if (await ask(txt + '؟', 'حفظ', 'إلغاء')) { try { await send({ action: 'lock', date: day, mode: m, pin: PIN }); render(); const ok = net && (lockMode(day) === m); G.toast(ok ? 'تم الحفظ' : (net ? 'وصل الطلب للجدول لكن لم يرجع الفتح — صوّري سطر الاتصال' : 'تعذّر الاتصال بجدول Google — لم يُحفظ'), ok); } catch (er) { G.toast('تعذّر الحفظ: ' + (er && er.message ? er.message : 'لا يوجد اتصال بجدول Google'), false); } }
      }
      else if (t.dataset.ed) { ed = { s: 'com' }; render(); body.scrollTop = 0; }
      else if (t.dataset.eb) edBack();
      else if (t.dataset.cn) { ed.no = +t.dataset.cn; ed.s = 'slot'; render(); }
      else if (t.dataset.slot != null && ed) { ed.slot = +t.dataset.slot; ed.s = 'grp'; render(); }
      else if (t.dataset.gs) { ed.grpSel = { id: t.dataset.gs, label: t.dataset.gl }; ed.s = 'pick'; render(); body.scrollTop = 0; }
      else if (t.dataset.pk) {
        const n = t.dataset.pk, c = s.committees.find(c => c.no === ed.no), cur = (c.inv[ed.slot] || {}).name, w = where(s, n), bad = ruleBad(s, c, ed.slot, n);
        if (n === cur) return;
        if (w.k === 'com') { await info(`المعلمة ${short(n)} مراقبة في لجنة ${w.c.disp || w.c.no} اليوم، احذفيها من لجنتها أولًا`); return; }
        if (bad) { await info(`لا يمكن وضع ${short(n)} في لجنة ${c.disp || c.no}: ${bad}`); return; }
        ed.name = n; ed.s = 'conf'; render(); body.scrollTop = 0;
      }
      else if (t.dataset.del) { ed.s = 'delc'; render(); }
      else if (t.dataset.cancel) { ed = null; render(); G.toast('تم الإلغاء — لم يتغير شيء', false); }
      else if (t.dataset.save) {
        const c = s.committees.find(c => c.no === ed.no), prev = (c.inv[ed.slot] || {}).name || '';
        const op = { id: opId(), date: day, t: t.dataset.save, no: ed.no, slot: ed.slot, name: ed.name || '', prev, at: stampTxt() };
        t.disabled = true;
        try { await send({ action: 'op', date: day, op: JSON.stringify(op), pin: PIN }); ed = null; render(); G.toast('تم الحفظ', true); }
        catch (er) { t.disabled = false; G.toast('تعذّر الحفظ — أعيدي المحاولة', false); }
      }
      else if (t.dataset.rv) {
        const o = st.ops.find(o => o.id === t.dataset.rv); if (!o) return;
        if (await ask(`استرجاع التعديل: لجنة ${DN(o.no)} — ${o.t === 'set' ? short(o.name) : 'حذف ' + short(o.prev)}؟ تعود اللجنة كما كانت قبله.`, 'حفظ', 'إلغاء')) {
          await send({ action: 'op', date: day, op: JSON.stringify({ id: opId(), date: day, t: 'undo', target: o.id, at: stampTxt() }), pin: PIN }); render(); G.toast('تم الاسترجاع', true);
        }
      }
      else if (t.classList.contains('ln2')) {
        if (!admin) { G.toast('للإدارة فقط — اضغطي «تعديل المراقبات»', false); return; }
        const n = t.dataset.n;
        if (t.dataset.no && t.dataset.no !== '') { ed = { s: 'grp', no: +t.dataset.no, slot: +t.dataset.sl, direct: true }; if (n) { const inn = isIn(n); if (await ask(inn ? `إلغاء تسجيل حضور «${short(n)}»؟` : `تسجيل حضور «${short(n)}» يدويًا؟`, inn ? 'إلغاء الحضور' : 'تسجيل الحضور', 'تغيير المراقبة')) { ed = null; await (inn ? unCheck(n) : send({ action: 'in', date: day, name: n, time: hm(NOW()) })); render(); return; } } ed.s = 'grp'; render(); body.scrollTop = 0; return; }
        if (n) { const inn = isIn(n); if (await ask(inn ? `إلغاء تسجيل حضور «${short(n)}»؟` : `تسجيل حضور «${short(n)}» يدويًا؟`, 'حفظ', 'إلغاء')) { await (inn ? unCheck(n) : send({ action: 'in', date: day, name: n, time: hm(NOW()) })); render(); } }
      }
    });
    $('#stDate').addEventListener('change', async e => { if (e.target.id === 'stDay') { day = e.target.value; view = { s: 'home' }; ed = null; await refresh(); render(); } });
    $('#stTabs').addEventListener('click', async e => { const b = e.target.closest('button'); if (!b) return; tab = b.dataset.t; ed = null; render(); await refresh(true); render(); });
    $('#stClose').onclick = () => close();

    async function open(t, fromHome) {
      if (!fromHome) G.closeWelcome();
      tab = t || tab; P.classList.add('on'); document.body.classList.add('stOn');
      let me = null; try { me = localStorage.getItem('inv-me'); } catch (e) { }
      // open at once with what is already loaded, then update when the sheet answers
      view = me && isIn(me) && tab === 'in' ? { s: 'done', name: me } : { s: 'home' };
      render();
      const v0 = view;
      await refresh();
      if (view === v0 && view.s === 'home' && me && isIn(me) && tab === 'in') view = { s: 'done', name: me };
      if (P.classList.contains('on') && !ed) render();
      clearInterval(timer); let tk = 0; timer = setInterval(async () => { tk++;
        if (tab === 'board' && !ed && !$('#stDlg').classList.contains('on')) { await refresh(); render(); }
        else if (tk % 2 === 0 && !document.hidden) checkMine(); }, 15000);
    }
    /* تنبيه المعلمة وصفحتها مفتوحة: يُفحص الكشف كل نصف دقيقة، وعند عودتها للصفحة، فإن تغيّرت مهمتها بتبديل من الإدارة ظهر لها تنبيه بصوت واهتزاز */
    const dutyKey = n => JSON.stringify(dutiesOf(sheet(), n).map(u => u.k + (u.c ? u.c.no : '') + (u.b && u.k === 'sir' ? u.b.name : '')));
    let checking = false, actx = null;
    document.addEventListener('pointerdown', () => { try { if (!actx && (window.AudioContext || window.webkitAudioContext)) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx && actx.state === 'suspended') actx.resume(); } catch (e) { } }, { passive: true });
    function chime() {
      try { if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]); } catch (e) { }
      try { if (!actx) return; [0, 0.28, 0.56].forEach((d, i) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = [880, 660, 880][i]; o.connect(g); g.connect(actx.destination); const t0 = actx.currentTime + d; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24); o.start(t0); o.stop(t0 + 0.26); }); } catch (e) { }
    }
    async function checkMine() {
      if (checking || local || !P.classList.contains('on') || tab !== 'in' || view.s !== 'done' || $('#stDlg').classList.contains('on')) return;
      checking = true; const n = view.name, k0 = dutyKey(n), sc = body.scrollTop;
      try { await refresh(true); } finally { checking = false; }
      if (view.s !== 'done' || view.name !== n || dutyKey(n) === k0) return;
      render(); body.scrollTop = sc;
      const sh = sheet(), p = people(sh).find(p => p.name === n) || { name: n, duties: [] }, com = p.duties.find(u => u.k === 'com');
      chime();
      await info(com ? `تنبيه: تم تعديل مهمتكِ اليوم\nمهمتكِ الآن: لجنة ${com.c.disp || com.c.no}` : p.duties.length ? 'تنبيه: تم تعديل مهمتكِ اليوم\nراجعي مهمتكِ الجديدة في الصفحة' : 'تنبيه: تم تعديل مهمتكِ اليوم\nلم تعد لديكِ لجنة اليوم، يرجى مراجعة الإدارة');
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) checkMine(); });
    window.addEventListener('focus', () => checkMine());

    function close() {
      P.classList.remove('on'); document.body.classList.remove('stOn'); clearInterval(timer);
      if (location.hash === '#staff' || location.hash === '#board') { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } }
    }
    $('#bStaff').onclick = () => open('in');
    $('#wStaff').onclick = () => open('in', true);
    // control board from the welcome page (beside the tour): PIN first, then the board
    $('#wPanel').onclick = async () => {
      if (admin) { open('board', true); return; }
      open('in', true);
      if (await needPin()) { supKey = null; tab = 'board'; ed = null; render(); body.scrollTop = 0; refresh(true).then(() => { if (tab === 'board' && !ed) render(); }); }
    };
    // hidden entry to the control board: tap the portal title 5 times quickly
    { let n = 0, tm = null; const h1 = document.querySelector('#staff .sth h1');
      if (h1) h1.addEventListener('click', async () => { n++; clearTimeout(tm); tm = setTimeout(() => { n = 0; }, 2500);
        if (n >= 5) { n = 0; tab = 'board'; ed = null; await refresh(); render(); } }); }
    const wt = $('#wToday'), sh0 = sheet();
    if (wt) wt.innerHTML = sh0 ? todayHTML(sh0) : '<div class="wd"><em>اليوم</em>لا يوجد اختبار مُدخل لهذا اليوم</div>';
    refresh();
    window.addEventListener('hashchange', () => { if (location.hash === '#staff') open('in'); if (location.hash === '#board') open('board'); });
    if (location.hash === '#staff') open('in'); else if (location.hash === '#board') open('board');
  }
  if (window.GUIDE) start(); else window.addEventListener('guide-ready', start, { once: true });
})();
