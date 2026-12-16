/* 오늘의 살림 특가 — data.json 렌더링 (외부 라이브러리 없음) */
(function () {
  'use strict';

  var PAGE_SIZE = 12;
  var state = { data: null, cat: '전체', shown: PAGE_SIZE, tab: 'deal' };

  var el = {
    badge: document.getElementById('updatedBadge'),
    chips: document.getElementById('chips'),
    gateway: document.getElementById('gateway'),
    grid: document.getElementById('grid'),
    listTitle: document.getElementById('listTitle'),
    listCount: document.getElementById('listCount'),
    more: document.getElementById('moreBtn'),
    emptyDeal: document.getElementById('emptyDeal'),
    reels: document.getElementById('reels'),
    emptyReels: document.getElementById('emptyReels'),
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
      b.className = 'chip' + (cat === state.cat ? ' is-active' : '');
      b.textContent = cat;
      b.addEventListener('click', function () {
        state.cat = cat;
        state.shown = PAGE_SIZE;
        renderChips();
        renderGrid();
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
    cat.textContent = item.cat;
    body.appendChild(cat);

    var name = document.createElement('p');
    name.className = 'card-name';
    name.textContent = item.name;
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
    var list = state.cat === '전체'
      ? all
      : all.filter(function (i) { return i.cat === state.cat; });

    el.grid.textContent = '';
    list.slice(0, state.shown).forEach(function (item) {
      el.grid.appendChild(card(item));
    });

    el.listTitle.textContent = '오늘의 특가 · ' + state.cat;
    el.listCount.textContent = list.length ? '총 ' + list.length + '개' : '';
    el.emptyDeal.hidden = list.length > 0;
    el.more.hidden = list.length <= state.shown;
    el.more.textContent = '더 보기 (' + Math.min(PAGE_SIZE, list.length - state.shown) + '개)';
  }

  /* ── 탭2: 릴스 ─────────────────────── */
  function renderReels() {
    if (!state.data) return;
    var list = state.data.reels || [];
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
      hook.textContent = r.hook;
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
      name.textContent = r.name;
      info.appendChild(name);
      if (r.memo) {
        var memo = document.createElement('p');
        memo.className = 'reel-memo';
        memo.textContent = r.memo;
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
    el.emptyReels.hidden = list.length > 0;
  }

  /* ── 시작 ───────────────────────────── */
  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); });
    });
    el.more.addEventListener('click', function () {
      state.shown += PAGE_SIZE;
      renderGrid();
    });

    fetch('data.json', { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        state.data = data;
        if (data.updated_at) {
          el.badge.hidden = false;
          el.badge.textContent = '갱신 ' + data.updated_at.replace(' KST', '');
          el.badge.title = '상품 정보 갱신 시각 ' + data.updated_at;
        }
        renderChips();
        renderGateways();
        renderGrid();
        renderReels();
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
