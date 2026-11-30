/* جولة 360° بصورة الساحة الحقيقية: لوحات الأقسام الصحيحة فوق الصورة، والمسار بالأسهم تحتها */
(function () {
  function start() {
    const G = window.GUIDE, D = G.D, PV = D.photoView, $ = s => document.querySelector(s), esc = G.esc;
    if (!PV) return;
    const el = $('#photo'), wrap = $('#phWrap'), stage = $('#phStage'), svg = $('#phSvg'), pins = $('#phPins'), info = $('#phInfo');
    $('#phImg').src = PV.image;
    svg.setAttribute('viewBox', `0 0 ${PV.w} ${PV.h}`);
    const pct = (v, t) => (v / t * 100) + '%';

    function render() {
      const st = G.state(), target = st.routeOn && st.sel && PV.pins[st.sel.id] ? st.sel : null;
      pins.innerHTML = Object.keys(PV.pins).map(id => {
        const l = G.byId(id), p = PV.pins[id]; if (!l) return '';
        const on = target && target.id === id, dim = target && !on;
        const nm = l.type === 'section' ? 'قسم ' + l.short : (l.short || l.name), rg = G.range(l);
        return `<button class="pp2${on ? ' on' : ''}${dim ? ' dim' : ''}" data-id="${id}" style="left:${pct(p.x, PV.w)};top:${pct(p.y, PV.h)};--c:${l.color}">
          <span class="pi">${G.icon(l.icon)}</span><span class="pt"><b>${esc(nm)}</b>${rg ? `<small>${esc(rg)}</small>` : `<small>${esc(G.FLOOR[l.floor])}</small>`}</span></button>`;
      }).join('') + `<div class="you" style="left:${pct(PV.you.x, PV.w)};top:${pct(PV.you.y, PV.h)}"><i></i><span>أنتِ هنا</span></div>`;
      if (target) {
        const p = PV.pins[target.id], y = PV.you, up = target.floor === 'upper';
        const midY = Math.max(p.ty + 40, 395);
        const d = up
          ? `M${y.x} ${y.y} L${y.x} ${midY + 60} Q${y.x} ${midY} ${(y.x + p.tx) / 2} ${midY - 10} Q${p.tx} ${midY - 20} ${p.tx} ${p.ty}`
          : `M${y.x} ${y.y} L${y.x} ${midY + 40} Q${y.x} ${p.ty} ${p.tx} ${p.ty}`;
        svg.innerHTML = `<defs><marker id="phA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#f5e2a8"/></marker></defs>
          <path d="${d}" fill="none" stroke="#3b0d1e" stroke-opacity=".35" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${d}" fill="none" stroke="#7a1f3d" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"${up ? ' stroke-dasharray="40 22"' : ''}/>
          <path class="flow" d="${d}" fill="none" stroke="#ffe3a1" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 34" marker-end="url(#phA)"/>
          <circle cx="${p.tx}" cy="${p.ty}" r="16" fill="${target.color}" stroke="#fff" stroke-width="4"><animate attributeName="r" values="14;22;14" dur="1.6s" repeatCount="indefinite"/></circle>`;
        const title = st.selT ? st.selT.title : st.selNo ? 'لجنة ' + st.selNo : G.nameOf(target);
        info.innerHTML = `<b>${esc(title === G.nameOf(target) ? title : title + ' — ' + G.nameOf(target))}</b><span>${up
          ? 'المقر في الدور العلوي: المصعد خلفكِ على يسار الاستقبال، اصعدي ثم اتبعي الممر المطل على الساحة.'
          : 'اعبري الساحة أمامكِ باتجاه السهم حتى تصلي إلى المقر.'}</span>`;
        info.classList.add('on');
      } else {
        svg.innerHTML = '';
        info.innerHTML = '<span>اسحبي الصورة يمينًا ويسارًا للتعرّف على الساحة، واضغطي على أي قسم.</span>';
        info.classList.add('on');
      }
    }
    function center() {
      const st = G.state(), p = st.routeOn && st.sel && PV.pins[st.sel.id];
      const fx = p ? (p.tx * 0.7 + PV.you.x * 0.3) / PV.w : 0.5;
      const W = stage.offsetWidth, V = wrap.clientWidth;
      wrap.scrollLeft = Math.max(0, Math.min(W - V, fx * W - V / 2));
    }
    function open() {
      G.closeWelcome(); el.classList.add('on'); document.body.classList.add('phOn');
      render(); requestAnimationFrame(center);
    }
    function close() { el.classList.remove('on'); document.body.classList.remove('phOn'); }
    pins.addEventListener('click', e => {
      const b = e.target.closest('.pp2'); if (!b) return;
      const st = G.state(), l = G.byId(b.dataset.id);
      if (st.routeOn && st.sel && st.sel.id === l.id) return;
      close(); G.routeTo(l.id, null, null);
    });
    $('#phClose').onclick = close;
    $('#ph3d').onclick = () => { close(); G.tour3d(); };
    $('#bTour').onclick = open;
    window.GUIDE.photo = open;
  }
  if (window.GUIDE) start(); else window.addEventListener('guide-ready', start, { once: true });
})();
