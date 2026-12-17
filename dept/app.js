/* 은희백화점 · 층별 통합 샵 */
(function () {
  'use strict';

  var MALL_STYLE = {
    '쿠팡':       { color: '#E6332A', emoji: '🛒', short: '쿠팡' },
    '무신사':     { color: '#1A1A1A', emoji: '🧥', short: '무신사' },
    '올리브영':   { color: '#7FB800', emoji: '💄', short: '올리브영' },
    '카카오':     { color: '#C7A100', emoji: '🎁', short: '카카오' },
    '마이리얼트립': { color: '#00A9B5', emoji: '✈️', short: '마이리얼트립' },
    '애드픽':     { color: '#6C5CE7', emoji: '🏷️', short: '애드픽' },
    '크몽':       { color: '#0CA678', emoji: '💻', short: '크몽' },
    '리틀리':     { color: '#7048E8', emoji: '📄', short: '리틀리' },
    '네이버':     { color: '#03C75A', emoji: '🟢', short: '네이버' }
  };

  var FLOOR_MORE = {
    'B1F': [
      { href: '../coupang/', label: '쿠팡 전체 특가 350개', cls: 'solid' },
      { href: 'https://www.musinsa.com/campaign/mssp_26seasonoff/0', label: '무신사 시즌오프 기획전', cls: '' }
    ],
    '1F': [
      { href: '../musinsa/', label: '무신사 전체관 보기', cls: 'solid' },
      { href: 'https://www.musinsa.com/campaign/mssp_26seasonoff/0', label: '시즌오프 최대 80% + 쿠폰', cls: '' }
    ],
    '2F': [
      { href: '../coupang/', label: '쿠팡 육아·출산 전체', cls: 'solid' },
      { href: 'https://moagool-momlab-kr.deed.page/', label: '맘스랩 놀이방 가기', cls: '' }
    ],
    '3F': [
      { href: 'https://oy.run/ryOxy6o3pHpT27', label: '올리브영 어워즈 전체 보기', cls: 'solid' },
      { href: 'https://gift.kakao.com/curator?input_channel_id=19950', label: '카카오 선물하기 큐레이터', cls: '' }
    ],
    '4F': [
      { href: '../coupang/', label: '쿠팡 생활 특가 전체', cls: 'solid' },
      { href: 'https://myrealt.rip/1Gagu0e', label: '마이리얼트립 새해 특가 쿠폰', cls: '' },
      { href: 'https://moagool-momlab-kr.deed.page/', label: '맘스랩', cls: 'light' }
    ],
    '5F': [
      { href: 'https://litt.ly/eunhee_log', label: '리틀리 무료 자료 전체', cls: 'solid' },
      { href: 'https://kmong.com/gig/860038', label: '크몽 내 상품 보기', cls: '' }
    ]
  };

  var won = new Intl.NumberFormat('ko-KR');
  var state = { q: '', mall: '' , floors: [] };
  var DATA = null;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function priceHTML(it) {
    if (it.price_label && !it.price) return '<span>' + it.price_label + '</span>';
    if (it.price === 0 || it.price_label === '무료') return '<span>무료</span>';
    var s = '<span>' + won.format(it.price) + '<span class="won">원</span></span>';
    if (it.orig && it.orig > it.price) s += '<s>' + won.format(it.orig) + '원</s>';
    return s;
  }

  function cardHTML(it, withFloor) {
    var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬', short: it.mall };
    var thumb;
    if (it.img) {
      thumb = '<img loading="lazy" decoding="async" src="' + it.img + '" alt="">';
    } else {
      var kind = { '마이리얼트립': '숙소·티켓', '올리브영': '뷰티', '크몽': 'PDF·템플릿',
                   '리틀리': '무료 PDF', '카카오': '선물' }[it.mall] || '상품';
      thumb = '<div class="ph" style="--mc:' + st.color + '">' +
              '<span class="ph-emoji">' + st.emoji + '</span>' +
              '<span class="ph-mall">' + st.short + '</span>' +
              '<span class="ph-kind">' + kind + '</span></div>';
    }
    var rate = (it.rate && it.rate >= 10) ? '<span class="rate">-' + it.rate + '%</span>' : '';
    var hot = it.hot ? '<span class="hot-flag">오늘특가</span>' : '';
    var period = it.period ? '<span class="c-period">' + it.period + '</span>' : '';
    return '<a class="card" href="' + it.url + '" target="_blank" rel="noopener sponsored">' +
      '<div class="thumb' + (it.img ? '' : ' noimg') + '">' + thumb +
        '<span class="mall-badge">' + it.mall + '</span>' + rate + hot +
      '</div>' +
      '<div class="card-body">' +
        '<p class="c-tag">' + (withFloor ? '<b class="fl-tag">' + it.floor + '</b> ' : '') + (it.tag || '') + '</p>' +
        '<p class="c-name">' + it.name + '</p>' +
        '<p class="c-price">' + priceHTML(it) + '</p>' +
        (it.note ? '<p class="c-note">' + it.note + '</p>' : '') +
        period +
      '</div></a>';
  }

  function renderDirectory() {
    var ul = document.getElementById('dirlist');
    ul.innerHTML = '';
    DATA.floors.forEach(function (f) {
      var li = el('li');
      var b = el('button', 'dir-open');
      b.innerHTML = '<span class="dir-fl">' + f.label + '</span>' +
        '<span><span class="dir-name">' + f.emoji + ' ' + f.name + '</span>' +
        '<span class="dir-sub">' + f.sub + '</span></span>' +
        '<span class="dir-go">›</span>';
      b.addEventListener('click', function () { jump(f.id); });
      li.appendChild(b);
      ul.appendChild(li);
    });
  }

  function renderMallStrip() {
    var box = document.getElementById('mallstrip');
    box.innerHTML = '<div class="strip-title"><h2>오늘 문 연 제휴몰</h2>' +
      '<p>누르면 그 몰로 바로 이동해요</p></div>';
    var row = el('div', 'mall-row');
    DATA.malls.forEach(function (m) {
      var a = el('a', 'mall-card');
      a.href = m.url;
      a.target = '_blank';
      a.rel = 'noopener sponsored';
      a.style.setProperty('--mc', m.color);
      a.innerHTML = '<b>' + m.name + '</b><small>' + m.desc + '</small><em>' + m.tag + '</em>';
      row.appendChild(a);
    });
    box.appendChild(row);
  }

  function renderChips() {
    var box = document.getElementById('mallchips');
    var counts = {};
    DATA.items.forEach(function (i) { counts[i.mall] = (counts[i.mall] || 0) + 1; });
    var list = [['', '전체 ' + DATA.items.length]];
    Object.keys(MALL_STYLE).forEach(function (m) {
      if (counts[m]) list.push([m, m + ' ' + counts[m]]);
    });
    box.innerHTML = '';
    list.forEach(function (pair) {
      var b = el('button', 'chip' + (pair[0] === state.mall ? ' is-on' : ''));
      b.type = 'button';
      b.textContent = pair[1];
      b.dataset.mall = pair[0];
      b.addEventListener('click', function () {
        state.mall = (state.mall === pair[0]) ? '' : pair[0];
        renderChips();
        renderSearch(true);
        document.querySelectorAll('.ev-btn').forEach(function (x) { x.classList.remove('is-active'); });
        var top = document.querySelector('.ev-btn[data-jump="top"]');
        if (top) top.classList.add('is-active');
      });
      box.appendChild(b);
    });
  }

  function miniHTML(it) {
    var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬', short: it.mall };
    var price;
    if (it.price_label === '무료' || it.price === 0) price = '<span class="mini-free">무료</span>';
    else if (it.price == null) price = '<span class="mini-more">보기 ›</span>';
    else price = '<span class="mini-price">' + (it.orig && it.orig > it.price ? '<s>' + won.format(it.orig) + '원</s>' : '') +
           won.format(it.price) + '원</span>';
    return '<a class="mini" href="' + it.url + '" target="_blank" rel="noopener sponsored">' +
      '<span class="mini-ico" style="--mc:' + st.color + '">' + st.emoji + '</span>' +
      '<span class="mini-body"><b>' + it.name + '</b>' +
        '<small>' + it.mall + ' · ' + (it.tag || '') + '</small></span>' +
      price + '</a>';
  }

  function floorSection(f) {
    var items = DATA.items.filter(function (i) {
      return i.floor === f.id && (!state.mall || i.mall === state.mall);
    });
    var sec = el('section', 'floor floor-' + f.id.toLowerCase());
    sec.id = 'f-' + f.id;
    var head = el('div', 'floor-head');
    head.innerHTML = '<span class="floor-mark">' + f.label + '</span>' +
      '<div><h2>' + f.emoji + ' ' + f.name + '</h2>' +
      '<p class="floor-sub">' + f.sub + '</p></div>';
    sec.appendChild(head);
    var desc = el('p', 'floor-desc');
    desc.innerHTML = f.desc + ' <span class="cnt">' + items.length + '개</span>';
    sec.appendChild(desc);

    if (!items.length) {
      sec.appendChild(el('p', 'empty', '이 층에는 해당 제휴몰 상품이 없어요.'));
      return sec;
    }
    var grid = el('div', 'grid');
    var photoItems = items.filter(function (i) { return i.img; });
    var plainItems = items.filter(function (i) { return !i.img; });
    grid.innerHTML = photoItems.map(function (it) { return cardHTML(it, false); }).join('');
    if (photoItems.length) sec.appendChild(grid);
    if (plainItems.length) {
      var list = el('div', 'mini-list');
      list.innerHTML = plainItems.map(miniHTML).join('');
      sec.appendChild(list);
    }

    var more = FLOOR_MORE[f.id];
    if (more) {
      var row = el('div', 'more-row');
      more.forEach(function (m) {
        var a = el('a', 'more' + (m.cls ? ' ' + m.cls : ''));
        a.href = m.href;
        a.target = '_blank';
        a.rel = 'noopener sponsored';
        a.innerHTML = m.label + ' <span aria-hidden="true">→</span>';
        row.appendChild(a);
      });
      sec.appendChild(row);
    }
    return sec;
  }

  function renderAll() {
    var box = document.getElementById('floors');
    box.innerHTML = '';
    DATA.floors.forEach(function (f) { box.appendChild(floorSection(f)); });
    observe();
  }

  function setMode(on) {
    document.getElementById('floors').hidden = on;
    document.getElementById('directory').hidden = on;
    document.getElementById('mallstrip').hidden = on;
    document.getElementById('result').hidden = !on;
  }

  function matches(it) {
    if (state.mall && it.mall !== state.mall) return false;
    if (!state.q) return true;
    var hay = (it.name + ' ' + (it.tag || '') + ' ' + it.mall + ' ' + (it.note || '')).toLowerCase();
    return state.q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  }

  function renderSearch(scroll) {
    var q = state.q.trim();
    if (!q && !state.mall) { setMode(false); return; }
    var hits = DATA.items.filter(matches);
    var seen = {};
    hits = hits.filter(function (it) {
      var k = it.name + '|' + it.url;
      if (seen[k]) return false;
      seen[k] = 1;
      return true;
    });
    setMode(true);
    document.getElementById('result-title').textContent =
      q ? '“' + q + '” 검색 결과' : (state.mall + ' 상품');
    document.getElementById('result-count').textContent = hits.length + '개' +
      (state.mall && q ? ' · ' + state.mall : '');
    var g = document.getElementById('result-grid');
    var ph = hits.filter(function (i) { return i.img; });
    var pl = hits.filter(function (i) { return !i.img; });
    g.innerHTML = ph.map(function (it) { return cardHTML(it, true); }).join('') +
      (pl.length ? '<div class="mini-list" style="grid-column:1/-1">' + pl.map(miniHTML).join('') + '</div>' : '');
    document.getElementById('result-empty').hidden = hits.length > 0;
    if (scroll) {
      var y = document.getElementById('result').getBoundingClientRect().top + window.pageYOffset - 92;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  }

  function jump(id) {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    var t = document.getElementById('f-' + id);
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

    var io = null;
  function observe() {
    if (io) io.disconnect();
    if (!('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (document.getElementById('floors').hidden) return;
        var id = e.target.id.replace('f-', '');
        document.querySelectorAll('.ev-btn').forEach(function (b) {
          b.classList.toggle('is-active', b.dataset.jump === id);
        });
      });
    }, { rootMargin: '-100px 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('.floor').forEach(function (s) { io.observe(s); });
  }

  function bind() {
    document.querySelectorAll('.ev-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('.ev-btn').forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
        jump(b.dataset.jump);
      });
    });
    var q = document.getElementById('q');
    var clear = document.getElementById('qclear');
    var t = null;
    q.addEventListener('input', function () {
      clear.hidden = !q.value;
      clearTimeout(t);
      t = setTimeout(function () {
        state.q = q.value;
        renderSearch(true);
      }, 220);
    });
    clear.addEventListener('click', function () {
      q.value = ''; clear.hidden = true; state.q = '';
      renderSearch(false);
      document.querySelectorAll('.ev-btn').forEach(function (x) { x.classList.remove('is-active'); });
      var top = document.querySelector('.ev-btn[data-jump="top"]');
      if (top) top.classList.add('is-active');
    });
    document.getElementById('result-reset').addEventListener('click', function () {
      q.value = ''; clear.hidden = true; state.q = ''; state.mall = '';
      renderChips();
      renderSearch(false);
      document.querySelectorAll('.ev-btn').forEach(function (x) { x.classList.remove('is-active'); });
      var top = document.querySelector('.ev-btn[data-jump="top"]');
      if (top) top.classList.add('is-active');
    });
  }

  function renderSources() {
    document.getElementById('sources').textContent = '자료 기준 — ' +
      DATA.sources.map(function (s) { return s.name + ' ' + s.date; }).join(' · ') +
      ' · 페이지 갱신 ' + DATA.updated;
  }

  fetch('data.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      DATA = d;
      document.title = '🏬 은희백화점 — ' + d.items.length + '개 층별 특가';
      renderDirectory();
      renderMallStrip();
      renderChips();
      renderAll();
      renderSources();
      setMode(false);
      bind();
    })
    .catch(function (e) {
      document.getElementById('floors').innerHTML =
        '<p class="empty">상품 목록을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.</p>';
      console.error(e);
    });
})();
