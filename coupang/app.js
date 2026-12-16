/* 오늘의 살림 특가 — data.json 렌더링 (외부 라이브러리 없음) */
(function () {
  'use strict';

  var PAGE_SIZE = 12;
  /* 목록에 없는 상품일 때 크게 보여 줄 쿠팡 파트너스 공식 바로가기(이미 검증된 단축 링크) */
  var NO_RESULT_GATES = ['오늘의 특가', '로켓배송', '생활용품', '유아동'];

  var state = { data: null, cat: '전체', shown: PAGE_SIZE, tab: 'deal', q: '', tokens: [] };

  var el = {
    topbar: document.getElementById('topbar'),
    badge: document.getElementById('updatedBadge'),
    searchForm: document.getElementById('searchForm'),
    searchInput: document.getElementById('searchInput'),
    searchClear: document.getElementById('searchClear'),
    searchGo: document.getElementById('searchGo'),
    chips: document.getElementById('chips'),
    introDeal: document.getElementById('introDeal'),
    gateway: document.getElementById('gateway'),
    gatewayLabel: document.getElementById('gatewayLabel'),
    grid: document.getElementById('grid'),
    listTitle: document.getElementById('listTitle'),
    listCount: document.getElementById('listCount'),
    jumpDeal: document.getElementById('jumpDeal'),
    more: document.getElementById('moreBtn'),
    emptyDeal: document.getElementById('emptyDeal'),
    noResultDeal: document.getElementById('noResultDeal'),
    noResultDealTitle: document.getElementById('noResultDealTitle'),
    noResultDealCta: document.getElementById('noResultDealCta'),
    noResultDealGate: document.getElementById('noResultDealGate'),
    reelsHead: document.getElementById('reelsHead'),
    reelsCount: document.getElementById('reelsCount'),
    jumpReels: document.getElementById('jumpReels'),
    reels: document.getElementById('reels'),
    emptyReels: document.getElementById('emptyReels'),
    noResultReels: document.getElementById('noResultReels'),
    noResultReelsTitle: document.getElementById('noResultReelsTitle'),
    noResultReelsCta: document.getElementById('noResultReelsCta'),
    noResultReelsGate: document.getElementById('noResultReelsGate'),
    panelDeal: document.getElementById('panel-deal'),
    panelReels: document.getElementById('panel-reels')
  };

  function won(n) {
    return (Number(n) || 0).toLocaleString('ko-KR') + '원';
  }

  function extLink(url, cls, text) {
    var a = document.createElement('a');
    a.className = cls;
    a.href = url || '#';
    a.target = '_blank';
    a.rel = 'sponsored nofollow noopener';
    a.textContent = text;
    return a;
  }

  function imgBox(src, alt) {
    var box = document.createElement('div');
    if (src) {
      var img = document.createElement('img');
      img.src = src;
      img.alt = alt || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', function () {
        img.remove();
        box.classList.add('img-fail');
      });
      box.appendChild(img);
    }
    return box;
  }

  /* ── 검색 매칭 ───────────────────────────── */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/\s+/g, '');
  }

  function queryTokens(q) {
    return String(q || '').trim().toLowerCase().split(/\s+/).filter(function (t) { return t; });
  }

  /* 모든 단어가 상품 정보 어딘가에 들어 있으면 일치(띄어쓰기 무시) */
  function matches(tokens, values, needAll) {
    if (!tokens.length) return true;
    var hay = values.map(norm).join(' ');
    var hit = function (t) { return hay.indexOf(norm(t)) !== -1; };
    return needAll ? tokens.every(hit) : tokens.some(hit);
  }

  function itemValues(item) { return [item.name, item.cat, item.coupang_cat]; }
  function reelValues(reel) { return [reel.hook, reel.name, reel.memo, reel.cat]; }

  /* 메뉴 구성: 전체 / 골드박스 / 육아 / 생활 / 다이어트 / 인기템
     골드박스·인기템은 한 상품이 여러 메뉴에 들어가는 묶음이라 표시값으로 거른다. */
  function inCategory(item, cat) {
    if (!cat || cat === '전체') return true;
    if (cat === '골드박스') return !!item.goldbox;
    if (cat === '인기템') return !!item.popular;
    return item.cat === cat;
  }

  /* 단어를 모두 포함하는 상품 → 없으면 일부만 포함하는 상품으로 넓혀서 찾는다 */
  function pickList(list, valuesOf) {
    if (!state.tokens.length) return list;
    var strict = list.filter(function (x) { return matches(state.tokens, valuesOf(x), true); });
    if (strict.length || state.tokens.length < 2) return strict;
    return list.filter(function (x) { return matches(state.tokens, valuesOf(x), false); });
  }

  /* 검색어와 겹치는 글자만 강조해서 넣는다 */
  function highlighted(text, tokens) {
    var frag = document.createDocumentFragment();
    var raw = String(text == null ? '' : text);
    if (!tokens || !tokens.length) {
      frag.appendChild(document.createTextNode(raw));
      return frag;
    }
    var lower = raw.toLowerCase();
    var marks = [];
    tokens.forEach(function (t) {
      if (!t || /\s/.test(t)) return;
      var from = 0, at;
      while ((at = lower.indexOf(t, from)) !== -1) {
        marks.push([at, at + t.length]);
        from = at + t.length;
      }
    });
    if (!marks.length) {
      frag.appendChild(document.createTextNode(raw));
      return frag;
    }
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [marks[0]];
    for (var i = 1; i < marks.length; i++) {
      var last = merged[merged.length - 1];
      if (marks[i][0] <= last[1]) last[1] = Math.max(last[1], marks[i][1]);
      else merged.push(marks[i]);
    }
    var pos = 0;
    merged.forEach(function (m) {
      if (m[0] > pos) frag.appendChild(document.createTextNode(raw.slice(pos, m[0])));
      var mk = document.createElement('mark');
      mk.textContent = raw.slice(m[0], m[1]);
      frag.appendChild(mk);
      pos = m[1];
    });
    if (pos < raw.length) frag.appendChild(document.createTextNode(raw.slice(pos)));
    return frag;
  }

  /* 목록에 없는 검색어 → 쿠팡 파트너스 공식 리다이렉트(link.coupang.com)로 검색.
     lptag 는 파트너스 지급 추적값으로, 공식 deeplink API가 돌려주는 landingUrl 과 같은 형식이다. */
  function partnerSearchUrl(q) {
    var p = (state.data && state.data.partner) || {};
    if (!p.lptag || !q) return '';
    var base = p.search_redirect || 'https://link.coupang.com/AFFSRP';
    return base + '?lptag=' + encodeURIComponent(p.lptag) + '&pageKey=' + encodeURIComponent(q);
  }

  /* 검색 결과 머리말 아래에 붙는 '쿠팡에서 전체 검색' 줄.
     이 페이지 안에 결과가 있어도 쿠팡 전체에서 더 찾아볼 수 있게 같은 공식 링크를 건다. */
  function updateJumpLink(node, count) {
    if (!node) return;
    var q = state.q.trim();
    var url = state.tokens.length && q ? partnerSearchUrl(q) : '';
    if (!url || !count) {
      node.hidden = true;
      node.removeAttribute('href');
      node.textContent = '';
      return;
    }
    node.href = url;
    node.textContent = "쿠팡에서 '" + q + "' 전체 검색";
    node.setAttribute('aria-label', "쿠팡에서 '" + q + "' 전체 검색 (새 창)");
    node.hidden = false;
  }

  function fillNoResult(refs, q) {
    refs.title.textContent = "'" + q + "'에 맞는 상품이 목록에 없어요.";
    var url = partnerSearchUrl(q);
    if (url) {
      refs.cta.hidden = false;
      refs.cta.href = url;
      refs.cta.textContent = "쿠팡에서 '" + q + "' 검색하기";
    } else {
      refs.cta.hidden = true;
      refs.cta.removeAttribute('href');
    }
    refs.gate.textContent = '';
    NO_RESULT_GATES.forEach(function (label) {
      var g = (state.data.gateways || []).filter(function (x) { return x.label === label; })[0];
      if (g && g.url) refs.gate.appendChild(extLink(g.url, 'gchip', label));
    });
  }

  /* ── 탭 ─────────────────────────────── */
  function setTab(tab) {
    state.tab = tab;
    var dealOn = tab === 'deal';
    el.panelDeal.hidden = !dealOn;
    el.panelReels.hidden = dealOn;
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (!dealOn) {
      el.panelReels.scrollIntoView({ block: 'start' });
    }
  }

  /* ── 탭1: 특가 ──────────────────────── */
  function renderChips() {
    el.chips.textContent = '';
    state.data.categories.forEach(function (cat) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (cat === state.cat && !state.tokens.length ? ' is-active' : '');
      b.textContent = cat;
      b.addEventListener('click', function () {
        if (state.tokens.length) {
          el.searchInput.value = '';
          el.searchClear.hidden = true;
          state.q = '';
          state.tokens = [];
        }
        state.cat = cat;
        state.shown = PAGE_SIZE;
        renderChips();
        renderGrid();
        renderReels();
      });
      el.chips.appendChild(b);
    });
  }

  function renderGateways() {
    el.gateway.textContent = '';
    (state.data.gateways || []).forEach(function (g) {
      el.gateway.appendChild(extLink(g.url, 'gchip', g.label));
    });
  }

  function card(item) {
    var c = document.createElement('article');
    c.className = 'card';

    var thumb = extLink(item.url, 'thumb', '');
    thumb.setAttribute('aria-label', item.name + ' 쿠팡에서 보기');
    if (item.goldbox) {
      var flag = document.createElement('span');
      flag.className = 'flag';
      flag.textContent = '오늘의 특가';
      thumb.appendChild(flag);
    }
    thumb.appendChild(imgBox(item.img, item.name));
    c.appendChild(thumb);

    var body = document.createElement('div');
    body.className = 'card-body';

    var cat = document.createElement('span');
    cat.className = 'card-cat';
    cat.appendChild(highlighted(item.cat, state.tokens));
    body.appendChild(cat);

    var name = document.createElement('p');
    name.className = 'card-name';
    name.appendChild(highlighted(item.name, state.tokens));
    body.appendChild(name);

    var foot = document.createElement('div');
    foot.className = 'card-foot';
    var price = document.createElement('span');
    price.className = 'price';
    price.textContent = won(item.price);
    foot.appendChild(price);
    var badge = document.createElement('span');
    if (item.rocket) {
      badge.className = 'rocket';
      badge.textContent = '로켓배송';
    } else {
      badge.className = 'empty-badge';
      badge.textContent = '판매처 배송';
    }
    foot.appendChild(badge);
    body.appendChild(foot);

    body.appendChild(extLink(item.url, 'btn', '쿠팡에서 보기'));
    c.appendChild(body);
    return c;
  }

  function renderGrid() {
    if (!state.data) return;
    var all = state.data.items || [];
    var searching = state.tokens.length > 0;
    var list = searching
      ? pickList(all, itemValues)
      : all.filter(function (i) { return inCategory(i, state.cat); });

    el.grid.textContent = '';
    var shown = searching ? list.length : state.shown;
    list.slice(0, shown).forEach(function (item) {
      el.grid.appendChild(card(item));
    });

    /* 검색 중에는 둘러보기용 블록(소개·카테고리·바로가기)을 접어 결과를 위로 끌어올린다 */
    el.introDeal.hidden = searching;
    el.chips.hidden = searching;
    el.gateway.hidden = searching;
    if (el.gatewayLabel) el.gatewayLabel.hidden = searching;

    el.listTitle.textContent = searching
      ? "검색 결과 · '" + state.q.trim() + "'"
      : '오늘의 특가 · ' + state.cat;
    el.listCount.textContent = searching
      ? (list.length ? list.length + '개 찾았어요' : '0개')
      : (list.length ? '총 ' + list.length + '개' : '');
    updateJumpLink(el.jumpDeal, searching ? list.length : 0);
    el.emptyDeal.hidden = searching || list.length > 0;
    el.more.hidden = searching || list.length <= state.shown;
    if (!el.more.hidden) {
      el.more.textContent = '더 보기 (' + Math.min(PAGE_SIZE, list.length - state.shown) + '개)';
    }

    var noResult = searching && list.length === 0;
    if (noResult) {
      fillNoResult({
        title: el.noResultDealTitle,
        cta: el.noResultDealCta,
        gate: el.noResultDealGate
      }, state.q.trim());
    }
    el.noResultDeal.hidden = !noResult;
  }

  /* ── 탭2: 릴스 ─────────────────────── */
  function renderReels() {
    if (!state.data) return;
    var all = state.data.reels || [];
    var searching = state.tokens.length > 0;
    var list = searching ? pickList(all, reelValues) : all;

    el.reels.textContent = '';
    list.forEach(function (r) {
      var li = document.createElement('li');
      li.className = 'reel';

      var head = document.createElement('div');
      head.className = 'reel-head';
      var no = document.createElement('span');
      no.className = 'reel-no';
      no.textContent = '#' + r.no;
      head.appendChild(no);
      var hook = document.createElement('h3');
      hook.className = 'reel-hook';
      hook.appendChild(highlighted(r.hook, state.tokens));
      head.appendChild(hook);
      li.appendChild(head);

      var media = document.createElement('a');
      media.className = 'reel-body';
      media.href = r.url || '#';
      media.target = '_blank';
      media.rel = 'sponsored nofollow noopener';
      media.setAttribute('aria-label', r.name + ' 쿠팡에서 보기');

      var thumb = document.createElement('div');
      thumb.className = 'reel-thumb';
      thumb.appendChild(imgBox(r.img, r.name));
      media.appendChild(thumb);

      var info = document.createElement('div');
      info.className = 'reel-info';
      var name = document.createElement('p');
      name.className = 'reel-name';
      name.appendChild(highlighted(r.name, state.tokens));
      info.appendChild(name);
      if (r.memo) {
        var memo = document.createElement('p');
        memo.className = 'reel-memo';
        memo.appendChild(highlighted(r.memo, state.tokens));
        info.appendChild(memo);
      }
      var pw = document.createElement('div');
      pw.className = 'reel-price';
      var price = document.createElement('span');
      price.className = 'price';
      price.textContent = won(r.price);
      pw.appendChild(price);
      if (r.rocket) {
        var rb = document.createElement('span');
        rb.className = 'rocket';
        rb.textContent = '로켓배송';
        pw.appendChild(rb);
      }
      info.appendChild(pw);
      media.appendChild(info);
      li.appendChild(media);

      li.appendChild(extLink(r.url, 'btn', '쿠팡에서 보기'));

      el.reels.appendChild(li);
    });

    el.reelsHead.hidden = !searching;
    el.reelsCount.textContent = searching
      ? (list.length ? list.length + '개 찾았어요' : '0개')
      : '';
    updateJumpLink(el.jumpReels, searching ? list.length : 0);
    el.emptyReels.hidden = searching || list.length > 0;

    var noResult = searching && list.length === 0;
    if (noResult) {
      fillNoResult({
        title: el.noResultReelsTitle,
        cta: el.noResultReelsCta,
        gate: el.noResultReelsGate
      }, state.q.trim());
    }
    el.noResultReels.hidden = !noResult;
  }

  /* ── 검색창 ─────────────────────────── */
  function setQuery(q) {
    state.q = q;
    state.tokens = queryTokens(q);
    el.searchClear.hidden = !String(q).trim();
    if (state.tokens.length && state.cat !== '전체') {
      state.cat = '전체';
      renderChips();
    }
    state.shown = PAGE_SIZE;
    renderGrid();
    renderReels();
  }

  function clearSearch(focus) {
    el.searchInput.value = '';
    setQuery('');
    if (focus) el.searchInput.focus();
  }

  /* 엔터(모바일 키보드의 검색 키)나 [쿠팡 검색] 버튼 → 쿠팡 파트너스 검색 화면으로 바로 이동.
     팝업 차단을 피하려고 새 창이 아니라 지금 탭으로 넘긴다. */
  function goCoupangSearch() {
    var q = el.searchInput.value.trim();
    if (!q) {
      el.searchInput.focus();
      return false;
    }
    var url = partnerSearchUrl(q);
    if (!url) return false;
    if (state.q !== el.searchInput.value) setQuery(el.searchInput.value);
    window.location.href = url;
    return true;
  }

  /* 상단 고지·탭·검색창 높이를 재서 본문 스크롤 여백에 반영 */
  function syncTopbarHeight() {
    if (!el.topbar) return;
    var h = el.topbar.offsetHeight;
    if (h) document.documentElement.style.setProperty('--topbar-h', h + 'px');
  }

  /* ── 시작 ───────────────────────────── */
  function boot() {
    /* 맘스랩 번호검색 탭 등에서 넘어온 ?q=키워드 를 검색창에 미리 채워 바로 걸러 준다 */
    var initialQ = '';
    try {
      initialQ = (new URLSearchParams(window.location.search || '').get('q') || '').trim();
    } catch (e) { initialQ = ''; }
    if (initialQ) el.searchInput.value = initialQ;

    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); });
    });
    el.more.addEventListener('click', function () {
      state.shown += PAGE_SIZE;
      renderGrid();
    });

    el.searchInput.addEventListener('input', function () {
      setQuery(el.searchInput.value);
    });
    el.searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') clearSearch(true);
    });
    if (el.searchForm) {
      el.searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        goCoupangSearch();
      });
    }
    el.searchClear.addEventListener('click', function () { clearSearch(true); });
    el.searchClear.hidden = true;

    syncTopbarHeight();
    window.addEventListener('resize', syncTopbarHeight);
    if (typeof ResizeObserver === 'function' && el.topbar) {
      new ResizeObserver(syncTopbarHeight).observe(el.topbar);
    }

    fetch('data.json', { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        state.data = data;
        /* 스크립트가 멈춰도 폼 기본 제출이 파트너스 추적 링크로 가도록 action·lptag를 데이터에서 채운다 */
        var partner = data.partner || {};
        if (el.searchForm && partner.lptag) {
          el.searchForm.action = partner.search_redirect || 'https://link.coupang.com/AFFSRP';
          el.searchForm.method = 'get';
          if (!el.searchForm.querySelector('input[name="lptag"]')) {
            var hidden = document.createElement('input');
            hidden.type = 'hidden';
            hidden.name = 'lptag';
            hidden.value = partner.lptag;
            el.searchForm.appendChild(hidden);
          }
        }
        if (data.updated_at) {
          el.badge.hidden = false;
          el.badge.textContent = '갱신 ' + data.updated_at.replace(' KST', '');
          el.badge.title = '상품 정보 갱신 시각 ' + data.updated_at;
        }
        renderChips();
        renderGateways();
        if (initialQ) {
          setQuery(initialQ);
        } else {
          renderGrid();
          renderReels();
        }
        syncTopbarHeight();
      })
      .catch(function () {
        el.emptyDeal.hidden = false;
        el.emptyReels.hidden = false;
        el.emptyDeal.textContent = '상품 정보를 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
