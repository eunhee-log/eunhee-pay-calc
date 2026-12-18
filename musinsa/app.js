(function () {
  'use strict';

  var CATS = [
    { key: '전체', cat: null },
    { key: '아우터', cat: '아우터' },
    { key: '슬랙스', cat: '슬랙스' },
    { key: '니트', cat: '니트' }
  ];

  // 검색어 보조 키워드 (카테고리별 동의어)
  var CAT_WORDS = {
    '아우터': '아우터 패딩 다운 재킷 점퍼',
    '슬랙스': '슬랙스 팬츠 바지',
    '니트': '니트 가디건 니트웨어'
  };

  var state = { cat: null, women: false, q: '' };
  var DATA = null;
  var chipRefs = [];
  var womenChip = null;

  var $chips = document.getElementById('chips');
  var $grid = document.getElementById('grid');
  var $count = document.getElementById('listCount');
  var $listTitle = document.getElementById('listTitle');
  var $search = document.getElementById('searchInput');
  var $clear = document.getElementById('searchClear');
  var $form = document.getElementById('searchForm');
  var $noResult = document.getElementById('noResult');
  var $toast = document.getElementById('toast');
  var $updated = document.getElementById('updatedBadge');
  var $heroCta = document.getElementById('heroCta');

  function won(n) {
    return n.toLocaleString('ko-KR');
  }

  function categoryOf(p) {
    return p.category || '';
  }

  function isWomen(p) {
    return (p.tags || []).indexOf('우먼즈') !== -1;
  }

  function countFor(cat) {
    if (!DATA) return 0;
    return DATA.products.filter(function (p) {
      return !cat || categoryOf(p) === cat;
    }).length;
  }

  function syncChips() {
    chipRefs.forEach(function (r) {
      var on = r.cat === state.cat;
      r.btn.classList.toggle('is-active', on);
      r.btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (womenChip) {
      womenChip.classList.toggle('is-active', state.women);
      womenChip.setAttribute('aria-pressed', state.women ? 'true' : 'false');
    }
  }

  function buildChips() {
    $chips.innerHTML = '';
    chipRefs = [];

    CATS.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('aria-pressed', 'false');
      b.appendChild(document.createTextNode(c.key));
      var cnt = document.createElement('span');
      cnt.className = 'chip-count';
      cnt.textContent = countFor(c.cat);
      b.appendChild(cnt);
      b.addEventListener('click', function () {
        state.cat = c.cat;
        syncChips();
        render();
      });
      chipRefs.push({ cat: c.cat, btn: b });
      $chips.appendChild(b);
    });

    var sep = document.createElement('span');
    sep.className = 'chip-sep';
    sep.setAttribute('aria-hidden', 'true');
    $chips.appendChild(sep);

    womenChip = document.createElement('button');
    womenChip.type = 'button';
    womenChip.className = 'chip chip-women';
    womenChip.textContent = '우먼즈만';
    womenChip.setAttribute('aria-pressed', 'false');
    womenChip.addEventListener('click', function () {
      state.women = !state.women;
      syncChips();
      render();
    });
    $chips.appendChild(womenChip);

    syncChips();
  }

  function matches(p) {
    if (state.cat && categoryOf(p) !== state.cat) return false;
    if (state.women && !isWomen(p)) return false;
    if (!state.q) return true;
    var hay = [
      p.name, p.brand, categoryOf(p), CAT_WORDS[categoryOf(p)] || '',
      (p.tags || []).join(' ')
    ].join(' ').toLowerCase();
    return state.q.toLowerCase().split(/\s+/).filter(Boolean).some(function (w) {
      return hay.indexOf(w) !== -1;
    });
  }

  function card(p) {
    var el = document.createElement('article');
    el.className = 'card';

    var media = document.createElement('a');
    media.className = 'card-media';
    media.href = p.url;
    media.target = '_blank';
    media.rel = 'sponsored nofollow noopener';

    var img = document.createElement('img');
    img.src = p.img;
    img.alt = p.name;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', function () {
      media.style.background = '#eeeeef';
      img.remove();
    });
    media.appendChild(img);

    var rate = document.createElement('span');
    rate.className = 'rate-badge';
    rate.textContent = p.rate + '%';
    media.appendChild(rate);

    if (p.badge) {
      var badge = document.createElement('span');
      badge.className = 'card-badge';
      badge.textContent = p.badge;
      media.appendChild(badge);
    }
    el.appendChild(media);

    var body = document.createElement('div');
    body.className = 'card-body';

    var meta = document.createElement('div');
    meta.className = 'card-meta';
    var brand = document.createElement('span');
    brand.className = 'card-brand';
    brand.textContent = p.brand;
    meta.appendChild(brand);
    if (p.category) {
      var cat = document.createElement('span');
      cat.className = 'card-cat';
      cat.textContent = p.category;
      meta.appendChild(cat);
    }
    body.appendChild(meta);

    var name = document.createElement('h4');
    name.className = 'card-name';
    name.textContent = p.name;
    body.appendChild(name);

    var priceRow = document.createElement('div');
    priceRow.className = 'price-row';
    var pr = document.createElement('span');
    pr.className = 'price-rate';
    pr.textContent = p.rate + '%';
    var now = document.createElement('span');
    now.className = 'price-now';
    now.innerHTML = won(p.price) + '<em>원</em>';
    var orig = document.createElement('span');
    orig.className = 'price-orig';
    orig.textContent = won(p.orig) + '원';
    priceRow.appendChild(pr);
    priceRow.appendChild(now);
    priceRow.appendChild(orig);
    body.appendChild(priceRow);

    var ratingRow = document.createElement('div');
    ratingRow.className = 'rating-row';
    var star = document.createElement('span');
    star.className = 'rating-star';
    star.textContent = '★';
    var rt = document.createElement('span');
    rt.textContent = p.rating.toFixed(1);
    var cnt = document.createElement('span');
    cnt.className = 'rating-count';
    cnt.textContent = '(' + p.reviews + ')';
    ratingRow.appendChild(star);
    ratingRow.appendChild(rt);
    ratingRow.appendChild(cnt);
    body.appendChild(ratingRow);

    var actions = document.createElement('div');
    actions.className = 'card-actions';

    var buy = document.createElement('a');
    buy.className = 'buy';
    buy.href = p.url;
    buy.target = '_blank';
    buy.rel = 'sponsored nofollow noopener';
    buy.textContent = '무신사 특가 보러가기';
    actions.appendChild(buy);

    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'copy';
    copy.textContent = '복사';
    copy.setAttribute('aria-label', p.name + ' 큐레이터 링크 복사');
    copy.addEventListener('click', function () {
      copyLink(p.url, copy);
    });
    actions.appendChild(copy);

    body.appendChild(actions);
    el.appendChild(body);
    return el;
  }

  function copyLink(text, btn) {
    function done() {
      if (btn) {
        btn.classList.add('is-done');
        btn.textContent = '복사됨';
        setTimeout(function () {
          btn.classList.remove('is-done');
          btn.textContent = '복사';
        }, 1600);
      }
      showToast('큐레이터 링크를 복사했어요');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text); done(); });
    } else {
      legacyCopy(text);
      done();
    }
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  var toastTimer = null;
  function showToast(msg) {
    $toast.textContent = msg;
    $toast.hidden = false;
    requestAnimationFrame(function () { $toast.classList.add('is-show'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.classList.remove('is-show');
      setTimeout(function () { $toast.hidden = true; }, 220);
    }, 1800);
  }

  function render() {
    if (!DATA) return;
    var list = DATA.products.filter(matches);
    $grid.innerHTML = '';
    list.forEach(function (p) { $grid.appendChild(card(p)); });
    $count.textContent = list.length + '개';

    var parts = [];
    if (state.cat) parts.push(state.cat);
    if (state.women) parts.push('우먼즈');
    $listTitle.textContent = parts.length ? parts.join(' · ') + ' 추천' : '큐레이터 추천';

    $noResult.hidden = list.length !== 0;
  }

  function readParams() {
    var params = new URLSearchParams(window.location.search);
    var cat = params.get('cat') || params.get('tag') || '';
    if (cat && cat !== '우먼즈' && CATS.some(function (c) { return c.cat === cat; })) {
      state.cat = cat;
    }
    if (cat === '우먼즈' || params.get('women') === '1') {
      state.women = true;
    }
    syncChips();
    var q = params.get('q') || '';
    if (q) {
      state.q = q;
      $search.value = q;
      $clear.hidden = false;
    }
  }

  $form.addEventListener('submit', function (e) {
    e.preventDefault();
    state.q = $search.value.trim();
    $clear.hidden = !state.q;
    render();
  });

  $search.addEventListener('input', function () {
    state.q = $search.value.trim();
    $clear.hidden = !state.q;
    render();
  });

  $clear.addEventListener('click', function () {
    $search.value = '';
    state.q = '';
    $clear.hidden = true;
    $search.focus();
    render();
  });

  fetch('data.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      DATA = data;
      if (data.campaign) {
        $heroCta.href = data.campaign.allUrl;
        if (data.campaign.period) {
          var period = document.querySelector('.hero-period');
          if (period) period.textContent = data.campaign.period;
        }
      }
      if (data.updated) {
        var d = data.updated.split('-');
        $updated.textContent = d[1].replace(/^0/, '') + '/' + d[2] + ' 기준';
      }
      buildChips();
      readParams();
      render();
    })
    .catch(function () {
      $count.textContent = '';
      $noResult.hidden = false;
      $noResult.querySelector('.noresult-title').textContent = '상품 목록을 불러오지 못했어요';
      $noResult.querySelector('.noresult-sub').textContent = '잠시 뒤 새로고침해 주세요.';
    });
})();
