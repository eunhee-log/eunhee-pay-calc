/* ══════════════════════════════════════════════
   은희백화점 · floors, lift, concierge (v10)
   ══════════════════════════════════════════════ */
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

  var ORDER = ['5F', '4F', '3F', '2F', '1F', 'B1F'];
  var RANK = { 'lobby': -9, 'B1F': 0, '1F': 1, '2F': 2, '3F': 3, '4F': 4, '5F': 5 };
  var FLOOR_SHORT = {
    'B1F': '행사장', '1F': '패션관', '2F': '키즈관',
    '3F': '뷰티관', '4F': '리빙관', '5F': '문화센터'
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

  var STAFF = {
    'lobby': {
      name: '하늘 팀장', role: '안내 데스크', img: 'staff/lobby.webp',
      hello: [
        '어서 오세요, 은희백화점입니다. 오늘 특가는 지하 1층 행사장에 모아 뒀어요.',
        '찾으시는 게 있으면 말씀만 하세요. 제가 그 층 매장까지 안내해 드릴게요.',
        '오늘 138개 상품이 입점해 있어요. 뭐부터 보여 드릴까요?'
      ],
      quick: [
        ['sale', '🔥 오늘 최대 할인 TOP'],
        ['gift', '🎁 1~2만 원대 선물'],
        ['kids', '👶 키즈·육아 필수템'],
        ['beauty', '💄 올영 겨울 보습'],
        ['travel', '✈️ 겨울 호캉스 특가'],
        ['free', '📄 무료 워크지·템플릿']
      ]
    },
    'B1F': {
      name: '태오 매니저', role: 'B1F 행사장', img: 'staff/b1f.webp',
      hello: [
        '행사장은 오늘 마감세일부터 시작합니다. 60% 넘는 것만 모아 뒀어요!',
        '여기 있는 건 오늘 안에 결정하셔야 해요. 수량이 금방 빠집니다.',
        '할인 많은 것부터 보여 드릴까요? 제가 바로 옆에서 골라 드릴게요.'
      ],
      quick: [
        ['floor', '🔥 이 층 특가 먼저'],
        ['sale', '💸 오늘 최대 할인'],
        ['gift', '🎁 1~2만 원대 선물'],
        ['under', '🧾 1만 원 이하 특가']
      ]
    },
    '1F': {
      name: '서연 스타일리스트', role: '1F 의류·패션관', img: 'staff/f1.webp',
      hello: [
        '오늘 무신사 스탠다드 60% 마감이 이 층에 들어와 있어요.',
        '핏이 중요한 옷은 후기 많은 순으로 골라 드릴게요. 사이즈부터 볼까요?',
        '한 벌만 사도 되니까, 지금 제일 잘 나가는 것부터 보여 드릴게요.'
      ],
      quick: [
        ['floor', '🧥 이 층 추천'],
        ['outer', '❄️ 겨울 아우터'],
        ['pants', '👖 팬츠·슬랙스'],
        ['sale', '💸 오늘 최대 할인']
      ]
    },
    '2F': {
      name: '보라 선생님', role: '2F 키즈·육아관', img: 'staff/f2.webp',
      hello: [
        '애기랑 오셨네요! 이 층은 물티슈·이유식·장난감을 한 번에 보실 수 있어요.',
        '무료 워크지도 준비돼 있어요. 집에서 바로 인쇄해서 쓰시면 돼요.',
        '오늘 많이 나간 육아템부터 보여 드릴까요?'
      ],
      quick: [
        ['floor', '🍼 이 층 인기템'],
        ['kids', '👶 키즈·육아 필수템'],
        ['free', '📄 무료 워크지'],
        ['under', '🧾 1만 원 이하']
      ]
    },
    '3F': {
      name: '지우 컨설턴트', role: '3F 문구·선물·뷰티관', img: 'staff/f3.webp',
      hello: [
        '건조한 계절이라 보습 라인이 제일 많이 나가요. 올영 어워즈 12선이 준비돼 있어요.',
        '선물 찾으세요? 1~2만 원대에 포장까지 생각한 것만 골라 드릴게요.',
        '문구랑 선물, 뷰티가 같이 있어서 한 번에 해결하실 수 있어요.'
      ],
      quick: [
        ['floor', '💄 이 층 추천'],
        ['beauty', '💄 올영 겨울 보습'],
        ['gift', '🎁 1~2만 원대 선물'],
        ['stationery', '✏️ 문구·학용품']
      ]
    },
    '4F': {
      name: '다온 플래너', role: '4F 살림·생활·여행관', img: 'staff/f4.webp',
      hello: [
        '살림은 오늘 쿠팡 특가로, 여행은 마이리얼트립으로 준비해 뒀어요.',
        '겨울 호캉스 찾으시면 숙소·티켓을 이 층에서 바로 보실 수 있어요.',
        '생활용품은 묶음이 싸요. 몇 개 쓰시는지 알려 주시면 맞춰 드릴게요.'
      ],
      quick: [
        ['floor', '🏠 이 층 추천'],
        ['travel', '✈️ 겨울 호캉스 특가'],
        ['living', '🧺 살림·생활 특가'],
        ['under', '🧾 1만 원 이하']
      ]
    },
    '5F': {
      name: '이든 안내원', role: '5F 문화센터', img: 'staff/f5.webp',
      hello: [
        '문화센터는 제가 만든 실무 템플릿과 무료 워크지를 모아 둔 층이에요.',
        '아이랑 집에서 쓸 워크지, 여기서 바로 받아 가세요. 전부 무료예요.',
        '엄마표 영어·한글·경제놀이 자료를 한자리에서 보실 수 있어요.'
      ],
      quick: [
        ['floor', '🎓 이 층 자료'],
        ['free', '📄 무료 워크지'],
        ['kmong', '💻 실무 템플릿(크몽)'],
        ['search', '📚 워크지 검색']
      ]
    }
  };

  var LOBBY_LINES = {
    'lobby': '어서 오세요, 은희백화점입니다! 오늘 특가는 <b>B1F 행사장</b>에 있어요.',
    'B1F': '지하 1층 행사장이에요. <b>오늘 마감세일</b>이 여기서 제일 먼저 나갑니다.',
    '1F': '1층 의류·패션관이에요. 무신사 스탠다드 <b>60% 마감</b>이 들어와 있어요.',
    '2F': '2층 키즈·육아관이에요. 물티슈부터 장난감까지 <b>한 번에</b> 보세요.',
    '3F': '3층 문구·선물·뷰티관이에요. <b>올영 어워즈 12선</b>이 준비돼 있어요.',
    '4F': '4층 살림·생활·여행관이에요. <b>겨울 호캉스</b> 숙소·티켓도 여기 있어요.',
    '5F': '5층 문화센터예요. <b>무료 워크지</b>와 템플릿을 바로 받아 가세요.'
  };

  var won = new Intl.NumberFormat('ko-KR');
  var state = { q: '', mall: '', current: 'lobby', sheetFloor: 'lobby', greet: 0, riding: false };
  var DATA = null;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function money(n) { return won.format(n); }

  function shortName(s) {
    if (!s) return '';
    var t = String(s)
      .replace(/^\[[^\]]*\]\s*/, '')
      .replace(/^【[^】]*】\s*/, '')
      .replace(/\([^)]*\)/g, ' ')
      .replace(/\s*\[[^\]]*\]\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (t.length > 21) {
      var cut = t.slice(0, 21);
      var sp = cut.lastIndexOf(' ');
      if (sp > 9) cut = cut.slice(0, sp);
      t = cut.replace(/[\s\/\-+,]+$/, '') + '…';
    }
    return t || String(s).slice(0, 21);
  }
  function priceShort(it) {
    if (it.price_label === '무료' || it.price === 0) return '무료';
    if (it.price) return money(it.price) + '원';
    if (it.price_label) return it.price_label;
    return '가격 보기';
  }
  function tagHTML(it) {
    if (it.price_label && !it.price) return '<span class="lab">' + esc(it.price_label) + '</span>';
    if (it.price === 0 || it.price_label === '무료') return '<span class="free">무료</span>';
    var s = '<b>' + money(it.price) + '</b><span class="won">원</span>';
    if (it.orig && it.orig > it.price) s += '<s>' + money(it.orig) + '원</s>';
    return s;
  }
  function photoHTML(it) {
    var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬', short: it.mall };
    var kind = { '마이리얼트립': '숙소·티켓', '올리브영': '뷰티', '크몽': 'PDF·템플릿',
                 '리틀리': '무료 PDF', '카카오': '선물', '네이버': '공구' }[it.mall] || '상품';
    return '<span class="ph">' +
             '<span class="ph-emoji" aria-hidden="true">' + st.emoji + '</span>' +
             '<span class="ph-mall">' + esc(st.short) + '</span>' +
             '<span class="ph-kind">' + esc(kind) + '</span>' +
           '</span>';
  }

  /* ── 상품 진열 카드 ─────────────────────── */
  function showcaseHTML(it, withFloor) {
    var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬', short: it.mall };
    var rate = (it.rate && it.rate >= 10) ? '<span class="seal">-' + it.rate + '%</span>' : '';
    var today = it.hot ? '<span class="today">오늘특가</span>' : '';
    var img = it.img
      ? '<img loading="lazy" decoding="async" src="' + esc(it.img) + '" alt="' + esc(shortName(it.name)) + '">'
      : '';
    var brand = withFloor ? it.floor + ' · ' + it.mall : it.mall;
    return '<a class="showcase" href="' + esc(it.url) + '" target="_blank" rel="noopener sponsored">' +
      '<span class="case" style="--mc:' + st.color + '">' + photoHTML(it) + img + today + rate +
        '<span class="brandplate">' + esc(brand) + '</span>' +
      '</span>' +
      '<span class="case-body">' +
        '<span class="case-brand">' + esc(it.tag || it.mall) + '</span>' +
        '<span class="case-name">' + esc(it.name) + '</span>' +
        (it.note ? '<span class="case-note">' + esc(it.note) + '</span>' : '') +
        '<span class="tag">' + tagHTML(it) + '</span>' +
        (it.period ? '<span class="c-period">' + esc(it.period) + '</span>' : '') +
      '</span>' +
    '</a>';
  }

  function counterHTML(it) {
    var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬', short: it.mall };
    var sub = it.tag && it.tag.indexOf(it.mall) === 0 ? it.tag : (it.mall + (it.tag ? ' · ' + it.tag : ''));
    var price;
    if (it.price_label === '무료' || it.price === 0) price = '<span class="free">무료</span>';
    else if (it.price == null) price = '<b>' + esc(it.price_label || '보기') + '</b>';
    else price = '<b>' + money(it.price) + '<span class="won">원</span></b>' +
      (it.orig && it.orig > it.price ? '<s>' + money(it.orig) + '원</s>' : '');
    return '<a class="counter" href="' + esc(it.url) + '" target="_blank" rel="noopener sponsored">' +
      '<span class="counter-ico" style="--mc:' + st.color + '" aria-hidden="true">' + esc((it.mall || '?').charAt(0)) + '</span>' +
      '<span class="counter-body"><b>' + esc(it.name) + '</b>' +
        '<small>' + esc(sub) + '</small></span>' +
      '<span class="counter-price">' + price + '</span>' +
    '</a>';
  }

  function itemsFor(floorId) {
    return DATA.items.filter(function (i) {
      return i.floor === floorId && (!state.mall || i.mall === state.mall);
    });
  }
  function floorBrands(floorId) {
    var seen = {}, arr = [];
    DATA.items.forEach(function (i) {
      if (i.floor !== floorId) return;
      var k = i.mall;
      if (!seen[k]) { seen[k] = 1; arr.push(k); }
    });
    return arr;
  }

  /* ── 단면도 ─────────────────────────────── */
  var cutRows = [];
  function renderCut() {
    var ul = $('cutList');
    ul.innerHTML = '';
    cutRows = [];
    ORDER.forEach(function (fid) {
      var f = DATA.floors.filter(function (x) { return x.id === fid; })[0];
      if (!f) return;
      var n = DATA.items.filter(function (i) { return i.floor === fid; }).length;
      var brands = floorBrands(fid).slice(0, 3).map(function (m) {
        return (MALL_STYLE[m] && MALL_STYLE[m].short) || m;
      }).join(' · ');
      var li = el('li');
      var b = el('button', 'cut-row');
      b.type = 'button';
      b.setAttribute('data-floor', fid);
      b.setAttribute('aria-label', f.label + ' ' + f.name + '으로 이동');
      b.innerHTML =
        '<span class="cut-no">' + f.label + '</span>' +
        '<span class="cut-scene sc-' + fid + '">' +
          '<span class="cut-shelf" aria-hidden="true"></span>' +
          '<span class="cut-name">' + esc(f.name) + '</span>' +
          '<span class="cut-brands">' + esc(brands) + '</span>' +
          '<span class="cut-go" aria-hidden="true">›</span>' +
          '<span class="cut-count">' + n + '개</span>' +
        '</span>';
      li.appendChild(b);
      ul.appendChild(li);
      cutRows.push({ id: fid, row: b });
    });
    updateShaft();
  }

  /* ── 브랜드 부티크 ──────────────────────── */
  function renderBoutiques() {
    var box = $('mallstrip');
    box.innerHTML = '';
    DATA.malls.forEach(function (m) {
      var a = el('a', 'bt');
      a.href = m.url;
      a.target = '_blank';
      a.rel = 'noopener sponsored';
      a.style.setProperty('--mc', m.color);
      a.innerHTML =
        '<span class="bt-top"><b>' + esc(m.name) + '</b></span>' +
        '<span class="bt-awning" aria-hidden="true"></span>' +
        '<span class="bt-win" aria-hidden="true"><span>' + esc((m.name || '?').charAt(0)) + '</span></span>' +
        '<span class="bt-meta"><small>' + esc(m.desc) + '</small>' +
          '<em>' + esc(m.tag || '입장') + '</em></span>';
      box.appendChild(a);
    });
  }

  function renderChips() {
    var box = $('mallchips');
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
      b.addEventListener('click', function () {
        state.mall = (state.mall === pair[0]) ? '' : pair[0];
        renderChips();
        renderHalls();
        renderSearch(true);
        setActive('lobby');
      });
      box.appendChild(b);
    });
  }

  /* ── 층별 매장 ──────────────────────────── */
  function staffBubbleHTML(fid, items) {
    var st = STAFF[fid];
    var top = items.slice().sort(function (a, b) {
      return ((b.rate || 0) * (b.hot ? 1.2 : 1)) - ((a.rate || 0) * (a.hot ? 1.2 : 1));
    })[0];
    var line = st ? st.hello[0] : '';
    if (fid === '5F') line = '무료 워크지·템플릿만 따로 모아 봤어요.';
    if (fid === 'B1F') line = '오늘 마감세일, 60% 넘는 것만 모았어요.';
    if (top) {
      line += ' 오늘 이 층에서 제일 많이 나간 건 <a href="' + esc(top.url) + '" target="_blank" rel="noopener sponsored">' +
        '「' + esc(shortName(top.name)) + '」</a>이고, ' + priceShort(top) + '입니다.';
    }
    return '<p>' + line + '</p>';
  }

  function renderHalls() {
    var box = $('floors');
    box.innerHTML = '';
    ORDER.forEach(function (fid) {
      var f = DATA.floors.filter(function (x) { return x.id === fid; })[0];
      if (!f) return;
      var items = itemsFor(fid);
      var photos = items.filter(function (i) { return i.img; });
      var plains = items.filter(function (i) { return !i.img; });
      var cls = 'hall hall-' + fid.toLowerCase();
      var sec = el('section', cls);
      sec.id = 'f-' + fid;
      sec.setAttribute('data-floor', fid);

      var stage = el('div', 'hall-stage');
      var head = el('div', 'hall-head');
      head.innerHTML =
        '<span class="hall-no">' + f.label + '</span>' +
        '<div class="hall-name"><h2>' + esc(f.name) + '</h2>' +
          '<p>' + esc(f.sub) + '</p></div>' +
        '<span class="hall-count">' + items.length + '개</span>';
      stage.appendChild(head);
      stage.appendChild(el('div', 'hall-led'));

      var staff = STAFF[fid] || STAFF.lobby;
      var staffRow = el('div', 'floor-staff');
      staffRow.innerHTML =
        '<button type="button" class="fs-fig" data-staff="' + fid + '" aria-label="' + esc(staff.role) + ' ' + esc(staff.name) + '에게 추천 받기">' +
          '<img src="' + staff.img + '" alt="' + esc(staff.name) + '">' +
        '</button>' +
        '<div class="fs-say"><div class="bubble">' + staffBubbleHTML(fid, items) + '</div></div>' +
        '<button type="button" class="fs-ask" data-staff="' + fid + '">추천</button>';
      stage.appendChild(staffRow);

      var desc = el('p', 'hall-desc');
      desc.innerHTML = esc(f.desc) + ' <b>' + items.length + '개 진열</b>';
      stage.appendChild(desc);

      var body = el('div', 'hall-body');
      if (!items.length) {
        body.appendChild(el('p', 'empty', '이 층에는 해당 제휴몰 상품이 없어요. 다른 브랜드를 골라 보세요.'));
      } else {
        if (photos.length) {
          var grid = el('div', 'grid');
          grid.innerHTML = photos.map(function (it) { return showcaseHTML(it, false); }).join('');
          body.appendChild(grid);
        }
        if (plains.length) {
          var list = el('div', 'counter-list');
          list.innerHTML = plains.map(counterHTML).join('');
          body.appendChild(list);
        }
        var more = FLOOR_MORE[fid];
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
          body.appendChild(row);
        }
      }
      stage.appendChild(body);
      sec.appendChild(stage);
      box.appendChild(sec);
    });
    updateShaft();
  }

  /* ── 엘리베이터 ─────────────────────────── */
  function floorName(fid) {
    if (fid === 'lobby') return '로비';
    var f = DATA && DATA.floors.filter(function (x) { return x.id === fid; })[0];
    return f ? f.label + ' ' + f.name : fid;
  }

  function updateShaft() {
    if (!DATA) return;
    var car = $('shaftCar');
    var body = $('cutBody');
    if (!car || !body) return;
    var fid = state.current === 'lobby' ? '5F' : state.current;
    var row = cutRows.filter(function (r) { return r.id === fid; })[0];
    if (!row) return;
    var carH = car.offsetHeight || 52;
    var shaftTop = car.parentNode ? (car.parentNode.offsetTop || 0) : 0;
    var y = row.row.offsetTop - shaftTop + (row.row.offsetHeight - carH) / 2;
    car.style.top = Math.max(0, y) + 'px';
  }

  function setActive(fid) {
    document.querySelectorAll('.lbtn, .lbtn-lobby').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-floor') === fid);
    });
  }

  function setFloor(fid) {
    if (!DATA) return;
    var changed = state.current !== fid;
    state.current = fid;
    setActive(fid);
    var led = $('ledFloor');
    var sub = $('ledSub');
    if (led) led.textContent = fid === 'lobby' ? 'L' : fid;
    if (sub) sub.textContent = fid === 'lobby' ? 'LOBBY' : (FLOOR_SHORT[fid] || '');
    var here = $('lobbyHere');
    if (here) here.innerHTML = '지금 계신 곳 — <b>' + esc(floorName(fid)) + '</b>';
    var bub = $('lobbyBubble');
    if (bub && changed) bub.innerHTML = '<p>' + LOBBY_LINES[fid] + '</p>';
    updateShaft();
  }

  function jumpNow(fid) {
    var y = 0;
    if (fid !== 'lobby') {
      var sec = document.getElementById('f-' + fid);
      if (!sec) return;
      var liftH = $('lift') ? $('lift').offsetHeight : 56;
      y = sec.getBoundingClientRect().top + window.pageYOffset - liftH - 8;
    }
    var root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, Math.max(0, y));
    root.style.scrollBehavior = '';
    setFloor(fid);
  }

  function exitSearch() {
    var q = $('q');
    var c = $('qclear');
    if (q) q.value = '';
    if (c) c.hidden = true;
    state.q = '';
    setMode(false);
  }

  function rideTo(fid) {
    if (!DATA || state.riding) return;
    if (fid === 'lobby') {
      if (reduceMotion) { window.scrollTo({ top: 0 }); setFloor('lobby'); return; }
    } else if (!document.getElementById('f-' + fid)) return;

    if (!document.hidden) exitSearch();
    if (reduceMotion) { jumpNow(fid); return; }

    state.riding = true;
    var doors = $('doors');
    var dl = $('doorLed');
    var dn = $('doorName');
    var from = (state.current === 'lobby' || RANK[state.current] == null) ? null : RANK[state.current];
    var to = fid === 'lobby' ? null : RANK[fid];
    if (dl) dl.textContent = state.current === 'lobby' ? 'L' : state.current;
    if (dn) dn.textContent = floorName(fid);
    doors.classList.remove('is-open');
    doors.classList.add('is-travel');

    var cur = from == null ? 0 : from;
    var step = (to == null || from == null || to === from) ? 0 : (to > from ? 1 : -1);
    var timer = null;
    if (step !== 0) {
      timer = setInterval(function () {
        cur += step;
        if ((step > 0 && cur >= to) || (step < 0 && cur <= to)) {
          cur = to;
          clearInterval(timer);
        }
        if (dl) {
          if (cur <= 0) dl.textContent = 'B1F';
          else dl.textContent = cur + 'F';
        }
      }, 85);
    } else if (dl) {
      dl.textContent = fid === 'lobby' ? 'L' : fid;
    }

    setTimeout(function () { jumpNow(fid); }, 300);
    setTimeout(function () { doors.classList.add('is-open'); }, 640);
    setTimeout(function () {
      doors.classList.remove('is-travel', 'is-open');
      state.riding = false;
      if (timer) clearInterval(timer);
    }, 1050);
  }

  /* ── 검색 ───────────────────────────────── */
  function setMode(on) {
    ['cut', 'boutiques', 'floors'].forEach(function (id) {
      var n = $(id);
      if (n) n.hidden = on;
    });
    var r = $('result');
    if (r) r.hidden = !on;
  }

  function matchItem(it, q) {
    if (state.mall && it.mall !== state.mall) return false;
    if (!q) return true;
    var f = DATA.floors.filter(function (x) { return x.id === it.floor; })[0];
    var hay = (it.name + ' ' + (it.tag || '') + ' ' + it.mall + ' ' + (it.note || '') + ' ' +
      (it.price_label || '') + ' ' + (f ? f.name + ' ' + f.sub : '')).toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  }

  function renderSearch(scroll) {
    var q = state.q.trim();
    if (!q && !state.mall) { setMode(false); return; }
    var hits = DATA.items.filter(function (it) { return matchItem(it, q); });
    var seen = {};
    hits = hits.filter(function (it) {
      var k = it.name + '|' + it.url;
      if (seen[k]) return false;
      seen[k] = 1;
      return true;
    });
    setMode(true);
    $('result-title').textContent = q ? '“' + q + '” 검색 결과' : (state.mall + ' 상품');
    $('result-count').textContent = hits.length + '개' + (state.mall && q ? ' · ' + state.mall : '');
    var ph = hits.filter(function (i) { return i.img; });
    var pl = hits.filter(function (i) { return !i.img; });
    var html = ph.map(function (it) { return showcaseHTML(it, true); }).join('');
    if (pl.length) {
      html += '<div class="counter-list" style="grid-column:1/-1;margin-top:2px">' +
        pl.map(counterHTML).join('') + '</div>';
    }
    $('result-grid').innerHTML = html;
    $('result-empty').hidden = hits.length > 0;
    if (scroll) {
      var r = $('result');
      var liftH = $('lift') ? $('lift').offsetHeight : 56;
      var y = r.getBoundingClientRect().top + window.pageYOffset - liftH - 10;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  }

  /* ── 점원 응대 ──────────────────────────── */
  var lastFocus = null;
  function staffOf(key) { return STAFF[key] || STAFF.lobby; }

  function openSheet(key) {
    var staff = staffOf(key);
    state.sheetFloor = key;
    $('cgImg').src = staff.img;
    $('cgImg').alt = staff.name;
    $('cgRole').textContent = staff.role;
    $('cgName').textContent = staff.name;
    var greet = staff.hello[state.greet++ % staff.hello.length];
    $('cgSay').innerHTML = '<b>' + esc(staff.name) + '</b> · ' + esc(greet);
    $('cgResults').innerHTML = '';
    renderQuick(staff.quick);

    var sheet = $('sheet');
    lastFocus = document.activeElement;
    sheet.hidden = false;
    document.body.style.overflow = 'hidden';
    $('cgBody').scrollTop = 0;
    $('cgInput').value = '';
    setTimeout(function () {
      var inp = $('cgInput');
      if (inp && window.innerWidth > 380) inp.focus({ preventScroll: true });
    }, 180);
  }

  function renderQuick(list) {
    var box = $('cgChips');
    box.innerHTML = '';
    list.forEach(function (pair) {
      var b = el('button', 'cg-chip');
      b.type = 'button';
      b.textContent = pair[1];
      b.setAttribute('data-act', pair[0]);
      b.addEventListener('click', function () { runAction(pair[0]); });
      box.appendChild(b);
    });
  }

  function closeSheet() {
    var sheet = $('sheet');
    if (sheet.hidden) return;
    sheet.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function rateSort(list) {
    return list.slice().sort(function (a, b) {
      return ((b.rate || 0) + (b.hot ? 3 : 0)) - ((a.rate || 0) + (a.hot ? 3 : 0));
    });
  }
  function pick(list, n) {
    var seen = {}, out = [], perMall = {};
    list.forEach(function (it) {
      if (out.length >= (n || 4)) return;
      var k = it.name + '|' + it.url;
      if (seen[k]) return;
      if ((perMall[it.mall] || 0) >= 2) return;
      seen[k] = 1;
      perMall[it.mall] = (perMall[it.mall] || 0) + 1;
      out.push(it);
    });
    if (out.length < (n || 4)) {
      list.forEach(function (it) {
        if (out.length >= (n || 4)) return;
        var k = it.name + '|' + it.url;
        if (seen[k]) return;
        seen[k] = 1;
        out.push(it);
      });
    }
    return out;
  }

  function recommend(kind) {
    var all = DATA.items;
    var floor = state.sheetFloor;
    var byFloor = function (f) { return rateSort(all.filter(function (i) { return i.floor === f; })); };
    var byMall = function (m) { return rateSort(all.filter(function (i) { return i.mall === m; })); };

    if (kind === 'sale') {
      return { say: '오늘 할인율이 가장 센 네 가지예요. 층 버튼을 누르면 그 매장으로 모셔다 드릴게요.',
        items: pick(rateSort(all.filter(function (i) { return i.rate >= 20; }))) };
    }
    if (kind === 'under') {
      return { say: '1만 원 이하로 오늘 살 수 있는 것만 골랐어요. 부담 없이 하나 담아 보세요.',
        items: pick(rateSort(all.filter(function (i) { return i.price && i.price <= 10000; }))) };
    }
    if (kind === 'gift') {
      var gift = all.filter(function (i) { return i.price && i.price >= 10000 && i.price <= 20000; });
      return { say: '1~2만 원대 선물 후보예요. 포장 생각하면 이 정도가 제일 무난해요.',
        items: pick(rateSort(gift)) };
    }
    if (kind === 'kids') {
      return { say: '육아 필수템은 2F에 모아 뒀어요. 물티슈·이유식·장난감 위주로 골랐습니다.',
        items: pick(rateSort(all.filter(function (i) {
          return i.floor === '2F' || /아기|유아|키즈|물티슈|이유식|장난감|기저귀/.test(i.name);
        }))) };
    }
    if (kind === 'beauty') {
      var ol = byMall('올리브영');
      var faves = ol.filter(function (i) { return /크림|로션|세럼|마스크|앰플|클렌징/.test(i.name); });
      return { say: '올영 어워즈에서 보습 라인만 추렸어요. 건조한 날 제일 많이 나가는 것들이에요.',
        items: pick(faves.concat(ol)) };
    }
    if (kind === 'travel') {
      return { say: '겨울 호캉스는 마이리얼트립 숙소·티켓으로 준비했어요. 4F 여행 부스에서 보세요.',
        items: pick(byMall('마이리얼트립')) };
    }
    if (kind === 'free') {
      var free = all.filter(function (i) { return i.mall === '리틀리' || (i.price === 0 || i.price_label === '무료'); });
      return { say: '무료로 바로 받으실 수 있는 워크지예요. 집에서 인쇄해서 쓰시면 됩니다.',
        items: pick(free) };
    }
    if (kind === 'kmong') {
      return { say: '제가 만든 실무 템플릿이에요. 5F 문화센터에서 바로 보실 수 있어요.',
        items: pick(byMall('크몽')) };
    }
    if (kind === 'living') {
      return { say: '살림은 묶음이 싸요. 오늘 4F에서 많이 나간 것만 골랐습니다.', items: pick(byFloor('4F')) };
    }
    if (kind === 'stationery') {
      return { say: '문구·학용품은 3F에 있어요. 이번 주 많이 담긴 것부터 보여 드릴게요.', items: pick(byFloor('3F')) };
    }
    if (kind === 'outer') {
      return { say: '겨울 아우터만 따로 봤어요. 후기 많은 순으로 골랐습니다.',
        items: pick(rateSort(all.filter(function (i) { return /패딩|코트|자켓|점퍼|무스탕|플리스/.test(i.name); }))) };
    }
    if (kind === 'pants') {
      return { say: '팬츠는 핏이 중요하니 후기 많은 것부터 보여 드릴게요.',
        items: pick(rateSort(all.filter(function (i) { return /팬츠|슬랙스|데님|바지/.test(i.name); }))) };
    }
    if (kind === 'search') {
      return { say: '찾으시는 걸 직접 입력해 주세요. 예: 패딩, 쿠션, 로션, 워크지', items: [] };
    }
    // floor
    var f = floor === 'lobby' ? 'B1F' : floor;
    return { say: f + ' ' + (FLOOR_SHORT[f] || '') + '에서 오늘 제일 눈에 띄는 것들이에요.',
      items: pick(byFloor(f)) };
  }

  function renderItems(items) {
    var box = $('cgResults');
    if (!items || !items.length) { box.innerHTML = ''; return; }
    box.innerHTML = items.map(function (it) {
      var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬' };
      var thumb = it.img
        ? '<img loading="lazy" decoding="async" src="' + esc(it.img) + '" alt="">'
        : '<span aria-hidden="true">' + st.emoji + '</span>';
      var extra = '';
      if (it.orig && it.price && it.orig > it.price) extra += ' <s>' + money(it.orig) + '원</s>';
      if (it.rate && it.rate >= 10) extra += ' <b class="cg-rate">-' + it.rate + '%</b>';
      return '<div class="cg-item">' +
        '<a class="cg-main" href="' + esc(it.url) + '" target="_blank" rel="noopener sponsored">' +
          '<span class="cg-thumb">' + thumb + '</span>' +
          '<span class="cg-txt"><b class="cg-name">' + esc(it.name) + '</b>' +
            '<small>' + esc(it.mall) + ' · <em>' + esc(priceShort(it)) + '</em>' + extra + '</small></span>' +
        '</a>' +
        '<button type="button" class="cg-go" data-go="' + esc(it.floor) + '">' + esc(it.floor) + ' ›</button>' +
      '</div>';
    }).join('');
  }

  function runAction(kind) {
    var res = recommend(kind);
    $('cgSay').innerHTML = res.say;
    renderItems(res.items);
    $('cgBody').scrollTop = 0;
  }

  function particle(word, withBatchim, withoutBatchim) {
    var s = String(word || '');
    var c = s.charCodeAt(s.length - 1);
    if (c >= 0xAC00 && c <= 0xD7A3) return ((c - 0xAC00) % 28) ? withBatchim : withoutBatchim;
    return withBatchim;
  }

  function ask(text) {
    var q = String(text || '').trim();
    if (!q) return;
    var hits = pick(DATA.items.filter(function (it) {
      var f = DATA.floors.filter(function (x) { return x.id === it.floor; })[0];
      var hay = (it.name + ' ' + (it.tag || '') + ' ' + it.mall + ' ' + (it.note || '') + ' ' +
        (it.price_label || '') + ' ' + (f ? f.name + ' ' + f.sub : '')).toLowerCase();
      return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
    }));
    if (!hits.length) {
      var fallback = recommend('sale');
      $('cgSay').innerHTML = '‘' + esc(q) + '’ 검색 결과가 없네요. 대신 오늘 제일 많이 찾는 걸 보여 드릴게요.';
      renderItems(fallback.items);
    } else {
      $('cgSay').innerHTML = '‘' + esc(q) + '’' + particle(q, '으로', '로') + ' 찾아봤어요. 이 ' + hits.length + '개 어때요? 층 버튼을 누르면 그 매장으로 모셔다 드려요.';
      renderItems(hits);
    }
    $('cgBody').scrollTop = 0;
  }

  /* ── 이벤트 ─────────────────────────────── */
  function bind() {
    document.addEventListener('click', function (e) {
      var st = e.target.closest('[data-staff]');
      if (st) { e.preventDefault(); openSheet(st.getAttribute('data-staff')); return; }
      var fl = e.target.closest('[data-floor]');
      if (fl && !e.target.closest('.cg-item')) {
        e.preventDefault();
        rideTo(fl.getAttribute('data-floor'));
        return;
      }
      var go = e.target.closest('[data-go]');
      if (go) {
        e.preventDefault();
        var f = go.getAttribute('data-go');
        closeSheet();
        setTimeout(function () { rideTo(f); }, 120);
        return;
      }
      if (e.target.closest('[data-close]') || e.target.closest('#cgClose')) {
        closeSheet();
      }
    });

    $('cgForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('cgInput').value;
      ask(v);
      $('cgInput').value = '';
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSheet();
    });

    // 실패한 이미지는 자리표시자로 (깨진 이미지 0)
    document.addEventListener('error', function (e) {
      var t = e.target;
      if (t && t.tagName === 'IMG') t.style.display = 'none';
    }, true);

    var q = $('q');
    var clear = $('qclear');
    var timer = null;
    q.addEventListener('input', function () {
      clear.hidden = !q.value;
      clearTimeout(timer);
      timer = setTimeout(function () {
        state.q = q.value;
        renderSearch(true);
        setFloor('lobby');
      }, 220);
    });
    clear.addEventListener('click', function () {
      q.value = ''; clear.hidden = true; state.q = '';
      renderSearch(false);
    });
    $('result-reset').addEventListener('click', function () {
      q.value = ''; clear.hidden = true; state.q = ''; state.mall = '';
      renderChips();
      renderHalls();
      renderSearch(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setFloor('lobby');
    });

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        if (state.riding) return;
        var liftH = $('lift') ? $('lift').offsetHeight : 56;
        var y = window.pageYOffset + liftH + 30;
        var fid = 'lobby';
        document.querySelectorAll('.hall').forEach(function (sec) {
          var top = sec.getBoundingClientRect().top + window.pageYOffset;
          if (top <= y) fid = sec.getAttribute('data-floor');
        });
        if (fid !== state.current) setFloor(fid);
      });
    }, { passive: true });

    window.addEventListener('resize', updateShaft);
  }

  /* ── 시작 ───────────────────────────────── */
  function renderSources() {
    $('sources').textContent = '자료 기준 — ' +
      DATA.sources.map(function (s) { return s.name + ' ' + s.date; }).join(' · ') +
      ' · 페이지 갱신 ' + DATA.updated;
  }

  fetch('data.json', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (d) {
      DATA = d;
      document.title = '은희백화점 — ' + d.items.length + '개 층별 특가';
      var lb = $('lbItems');
      if (lb) lb.textContent = d.items.length;
      var lf = $('lbFloors');
      if (lf) lf.textContent = d.floors.length;
      var lm = $('lbMalls');
      if (lm) lm.textContent = d.malls.length;
      renderCut();
      renderBoutiques();
      renderChips();
      renderHalls();
      renderSources();
      setMode(false);
      setFloor('lobby');
      updateShaft();
      bind();
      setTimeout(updateShaft, 300);
    })
    .catch(function (e) {
      var f = $('floors');
      if (f) f.innerHTML = '<p class="empty">상품 목록을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.</p>';
      console.error(e);
    });
})();
