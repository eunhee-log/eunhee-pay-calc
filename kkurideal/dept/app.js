/* ══════════════════════════════════════════════
   꾸리딜 백화점 · floors, lift, concierge (v11)
   ══════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── 무료 유입 측정 훅 (2026-12-22) ─────────────────────────────
     · 아직 외부 측정 ID(GA4·GoatCounter)는 넣지 않았다 — 계정을 발급하면 index.html 의 TODO: GOATCOUNTER_CODE 자리에 1줄만 넣으면 된다.
     · 지금 하는 일: ?from= 파라미터를 읽어 localStorage(themoa_from_v1)에 저장하고,
       공유·층 링크 복사 때 from 값을 그대로 보존한다. */
  var FROM_KEY = 'themoa_from_v1';
  var FROM_RE = /^[A-Za-z0-9._-]{1,40}$/;
  function urlParams() {
    try { return new URLSearchParams(location.search); } catch (e) { return null; }
  }
  function readFrom() {
    var p = urlParams();
    var v = p ? String(p.get('from') || '').trim() : '';
    return FROM_RE.test(v) ? v : '';
  }
  function saveFrom() {
    var v = readFrom();
    var prev = null;
    try { prev = JSON.parse(localStorage.getItem(FROM_KEY) || 'null'); } catch (e) {}
    if (v) {
      var rec = { from: v, first: (prev && prev.first) || v, ts: new Date().toISOString(), land: location.pathname + (location.hash || '') };
      try { localStorage.setItem(FROM_KEY, JSON.stringify(rec)); } catch (e) {}
      return v;
    }
    return (prev && prev.from) || '';
  }
  var FROM = saveFrom();
  function track(name, data) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({
          path: '/' + name + (data && data.floor ? '/' + data.floor : ''),
          title: name + (data && data.floor ? ' · ' + data.floor : ''),
          event: true
        });
      } else if (typeof window.gtag === 'function') {
        window.gtag('event', name, data || {});
      }
    } catch (e) {}
  }
  /* 공유용 URL — 지금 주소의 쿼리(?from= 등)를 보존하고, 없으면 from=share 를 붙여 공유 유입을 구분한다 */
  function shareUrl(fid) {
    var qs = '';
    try {
      var params = urlParams() || new URLSearchParams();
      if (!params.get('from')) params.set('from', 'share');
      qs = params.toString();
    } catch (e) { qs = ''; }
    return location.origin + location.pathname + (qs ? '?' + qs : '') + (fid ? '#f-' + fid : '');
  }

  /* 애드픽은 제휴 네트워크라 몰로 쓰지 않는다 — 실제 판매몰 이름으로 나눠 표시 */
  var MALL_STYLE = {
    '쿠팡':       { color: '#E6332A', emoji: '🛒', short: '쿠팡', mark: '쿠' },
    '무신사':     { color: '#1A1A1A', emoji: '🧥', short: '무신사', mark: '무' },
    '올리브영':   { color: '#8CB800', emoji: '💄', short: '올리브영', mark: '올' },
    '카카오':     { color: '#D9AE00', emoji: '🎁', short: '카카오', mark: '카' },
    '11번가':     { color: '#E8332A', emoji: '🏷️', short: '11번가', mark: '11' },
    'CJ더마켓':   { color: '#E2621B', emoji: '🍚', short: 'CJ더마켓', mark: 'CJ' },
    '이유몰':     { color: '#6C4FD8', emoji: '🧴', short: '이유몰', mark: '이' },
    '마이리얼트립': { color: '#00A9B5', emoji: '✈️', short: '마이리얼트립', mark: '마' },
    '네이버':     { color: '#03C75A', emoji: '🟢', short: '네이버', mark: 'N' },
    '크몽':       { color: '#0CA678', emoji: '💻', short: '크몽', mark: '크' },
    '리틀리':     { color: '#845EF7', emoji: '📄', short: '리틀리', mark: '리' },
    '트립닷컴':   { color: '#2F6DF6', emoji: '🏨', short: '트립닷컴', mark: '트' },
    '클룩':       { color: '#FF5722', emoji: '🎡', short: '클룩', mark: '클' },
    'SSG':        { color: '#E8172F', emoji: '🥬', short: 'SSG', mark: 'S' },
    '롯데홈쇼핑': { color: '#E60013', emoji: '🛍️', short: '롯데홈쇼핑', mark: '롯' },
    'CJ온스타일': { color: '#1E9FD8', emoji: '👗', short: 'CJ온스타일', mark: 'CJ' },
    '알리익스프레스': { color: '#FF4747', emoji: '📦', short: '알리', mark: '알' },
    /* 링크프라이스 제휴몰 23곳 (2026-12-18 입점) */
    '이마트몰':   { color: '#E60012', emoji: '🛒', short: '이마트몰', mark: '이' },
    '하이마트':   { color: '#FF6A00', emoji: '🔌', short: '하이마트', mark: '하' },
    'G마켓':      { color: '#00A651', emoji: '🛍️', short: 'G마켓', mark: 'G' },
    '롯데온':     { color: '#E60013', emoji: '🏬', short: '롯데온', mark: '롯' },
    '토스쇼핑':   { color: '#0064FF', emoji: '💳', short: '토스쇼핑', mark: '토' },
    '윙잇':       { color: '#00B36B', emoji: '🍗', short: '윙잇', mark: '윙' },
    '케이케이데이': { color: '#EF5A2A', emoji: '✈️', short: '케이케이데이', mark: 'KK' },
    '아고다':     { color: '#F03C56', emoji: '🏨', short: '아고다', mark: '아' },
    '야놀자':     { color: '#F23064', emoji: '🛏️', short: '야놀자', mark: '야' },
    '더블유컨셉': { color: '#1A1A1A', emoji: '👗', short: '더블유컨셉', mark: 'W' },
    '뉴퍼마켓':   { color: '#2F6BE0', emoji: '🛒', short: '뉴퍼마켓', mark: '뉴' },
    '샥즈':       { color: '#1A1A1A', emoji: '🎧', short: '샥즈', mark: '샥' },
    'H패션':      { color: '#111111', emoji: '🧥', short: 'H패션', mark: 'H' },
    '네이처리퍼블릭': { color: '#2E7D32', emoji: '🌿', short: '네이처리퍼블릭', mark: '네' },
    '대상웰라이프': { color: '#E85D2A', emoji: '🥤', short: '대상웰라이프', mark: '대' },
    '보리보리':   { color: '#FF8A00', emoji: '🧸', short: '보리보리', mark: '보' },
    '클리오':     { color: '#E6007E', emoji: '💄', short: '클리오', mark: '클' },
    '찰스앤키스': { color: '#222222', emoji: '👠', short: '찰스앤키스', mark: '찰' },
    '교보문고':   { color: '#1E4D8C', emoji: '📚', short: '교보문고', mark: '교' },
    '아이허브':   { color: '#3E8E41', emoji: '💊', short: '아이허브', mark: '허' },
    '예스24':     { color: '#1D6FD8', emoji: '📖', short: '예스24', mark: '예' },
    '유데미':     { color: '#A435F0', emoji: '💻', short: '유데미', mark: '유' },
    '하프클럽':   { color: '#E61E2A', emoji: '👕', short: '하프클럽', mark: '하' },
    /* 세시간전 제휴몰 9곳 (2026-12-18 입점) */
    '맥':         { color: '#1A1A1A', emoji: '💄', short: '맥', mark: '맥' },
    '에스티 로더': { color: '#2C3E5B', emoji: '🧴', short: '에스티 로더', mark: '에' },
    '바비 브라운': { color: '#2B2623', emoji: '💄', short: '바비 브라운', mark: '바' },
    '조 말론 런던': { color: '#3A3631', emoji: '🌸', short: '조 말론 런던', mark: '조' },
    '라 메르':    { color: '#1F6F5C', emoji: '🌊', short: '라 메르', mark: '라' },
    'LFmall':     { color: '#1A1A1A', emoji: '🧥', short: 'LFmall', mark: 'LF' },
    '여기어때':   { color: '#E8476C', emoji: '🛏️', short: '여기어때', mark: '여' },
    '캡컷':       { color: '#1A1A1A', emoji: '🎬', short: '캡컷', mark: '캡' },
    '컬리':       { color: '#5F0080', emoji: '🥬', short: '컬리', mark: '컬' }
  };

  /* 각 몰의 공식 브랜드 아이콘 (로컬 PNG — 외부 요청 없이 즉시 로드) */
  var MALL_LOGO = {
    '쿠팡': 'assets/logos/coupang.png',
    '무신사': 'assets/logos/musinsa.png',
    '올리브영': 'assets/logos/oliveyoung.png',
    '카카오': 'assets/logos/kakao.png',
    '카카오 선물하기': 'assets/logos/kakao_gift.png',
    '마이리얼트립': 'assets/logos/myrealtrip.png',
    '11번가': 'assets/logos/11st.png',
    'CJ더마켓': 'assets/logos/cjthemarket.png',
    '이유몰': 'assets/logos/eyoumall.png',
    '네이버': 'assets/logos/naver.png',
    '네이버 브랜드커넥트': 'assets/logos/naver.png',
    '크몽': 'assets/logos/kmong.png',
    '리틀리': 'assets/logos/littly.png',
    '오늘의집': 'assets/logos/ohou.png',
    '트립닷컴': 'assets/logos/trip.png',
    '클룩': 'assets/logos/klook.png',
    'SSG': 'assets/logos/ssg.png',
    '롯데홈쇼핑': 'assets/logos/lotteimall.png',
    'CJ온스타일': 'assets/logos/cjonstyle.png',
    '알리익스프레스': 'assets/logos/aliexpress.png',
    '이마트몰': 'assets/logos/emart.png',
    '하이마트': 'assets/logos/himart.png',
    'G마켓': 'assets/logos/gmarket.png',
    '롯데온': 'assets/logos/lotteon.png',
    '토스쇼핑': 'assets/logos/tossshop.png',
    '윙잇': 'assets/logos/wingeat.png',
    '케이케이데이': 'assets/logos/kkday.png',
    '아고다': 'assets/logos/agoda.png',
    '야놀자': 'assets/logos/yanolja.png',
    '더블유컨셉': 'assets/logos/wconcept.png',
    '뉴퍼마켓': 'assets/logos/newper.png',
    '샥즈': 'assets/logos/shockzkr.png',
    'H패션': 'assets/logos/hfashion.png',
    '네이처리퍼블릭': 'assets/logos/naturerep.png',
    '대상웰라이프': 'assets/logos/dswellife.png',
    '보리보리': 'assets/logos/boribori.png',
    '클리오': 'assets/logos/clubclio.png',
    '찰스앤키스': 'assets/logos/charlesnk.png',
    '교보문고': 'assets/logos/kbbook.png',
    '아이허브': 'assets/logos/iherb.png',
    '예스24': 'assets/logos/yes24.png',
    '유데미': 'assets/logos/udemy.png',
    '하프클럽': 'assets/logos/halfclub1.png',
    '맥': 'assets/logos/mac.png',
    '에스티 로더': 'assets/logos/esteelauder.png',
    '바비 브라운': 'assets/logos/bobbibrown.png',
    '조 말론 런던': 'assets/logos/jomalone.png',
    '라 메르': 'assets/logos/lamer.png',
    'LFmall': 'assets/logos/lfmall.png',
    '여기어때': 'assets/logos/yeogi.png',
    '캡컷': 'assets/logos/capcut.png',
    '컬리': 'assets/logos/kurly.png'
  };

  /* 로고 img + 로딩 실패 시 글자 마크 fallback */
  function mallIconHTML(name, mark) {
    var src = MALL_LOGO[name];
    var fb = '<span class="ico-fb' + (src ? '' : ' is-on') + '">' + esc(mark || (name || '?').charAt(0)) + '</span>';
    if (!src) return fb;
    return '<img class="mall-logo" src="' + src + '" alt="" decoding="async" ' +
      'onerror="this.parentNode.classList.add(&quot;logo-fail&quot;)">' + fb;
  }

  /* 2026-12-19 개편 — 층 표시 순서: 1F 뷰티 → B1 식품 → 2F 패션 → 3F 유아 → 4F 리빙 → 5F 문화(맨 아래) */
  var ORDER = ['1F', 'B1F', '2F', '3F', '4F', '5F'];
  /* 2026-12-19 통합 전용관 — 🚀 쿠팡 특가관 · 🖤 무신사관 (build_data.py가 coupang·musinsa data.json을 읽어 자동 반영) */
  var EXTRA_HALLS = {
    'CP': { label: '🚀 쿠팡 특가관', short: '쿠팡 특가관', no: 'CP' },
    'MS': { label: '🖤 무신사관', short: '무신사관', no: 'MS' }
  };
  function floorTag(fid) { return EXTRA_HALLS[fid] ? EXTRA_HALLS[fid].short : fid; }
  /* 엘리베이터 이동 순서 (버튼·단면도와 같은 차례) */
  var LIFT_SEQ = ['1F', 'B1F', '2F', '3F', '4F', '5F', 'EV', 'CP', 'MS'];
  var RANK = { 'lobby': 0, '1F': 1, 'B1F': 2, '2F': 3, '3F': 4, '4F': 5, '5F': 6, 'EV': 7, 'CP': 8, 'MS': 9 };
  var FLOOR_SHORT = {
    'B1F': '식품', '1F': '뷰티', '2F': '패션',
    '3F': '유아', '4F': '리빙', '5F': '문화', 'EV': '행사',
    'CP': '쿠팡 특가', 'MS': '무신사'
  };
  /* 스크롤 정착 위치 — styles.css .hall 의 scroll-margin-top:124px 과 같은 값 */
  var SCROLL_TOP = 124;
  /* 엘리베이터 버튼 라벨 (층+카테고리 병기) */
  var LIFT_LABEL = {
    'EV': '🎪 행사', '1F': '1F 뷰티', 'B1F': 'B1 식품', '2F': '2F 패션',
    '3F': '3F 유아', '4F': '4F 리빙', '5F': '5F 문화', 'lobby': 'L 로비',
    'CP': '🚀 쿠팡 특가관', 'MS': '🖤 무신사관'
  };

  var FLOOR_MORE = {
    'B1F': [
      { href: '#f-CP', label: '🚀 쿠팡 특가관 {cp}선 보기', cls: 'solid', jump: 'CP' },
      { href: 'https://adpick.co.kr/apis/goshopping.php?affid=9dc2f7&offer=f5ff7&url=https%3A%2F%2Fwww.cjthemarket.com%2F', label: 'CJ더마켓 특가 전체', cls: '' }
    ],
    '1F': [
      { href: 'https://oy.run/ryOxy6o3pHpT27', label: '올리브영 어워즈 전체 보기', cls: 'solid' },
      { href: 'https://gift.kakao.com/curator?input_channel_id=19950', label: '카카오 선물하기 큐레이터', cls: '' }
    ],
    '2F': [
      { href: '#f-MS', label: '🖤 무신사관 시즌오프 {ms}선 보기', cls: 'solid', jump: 'MS' },
      { href: 'https://www.musinsa.com/campaign/mssp_26seasonoff/0', label: '시즌오프 최대 80% + 쿠폰', cls: '' }
    ],
    '3F': [
      { href: '#f-CP', label: '🚀 쿠팡 육아 특가 보기', cls: 'solid', jump: 'CP', cpcat: '육아' },
      { href: '../momlab/', label: '맘스랩 놀이방 가기', cls: '' }
    ],
    '4F': [
      { href: '#f-CP', label: '🚀 쿠팡 생활 특가 보기', cls: 'solid', jump: 'CP', cpcat: '생활' },
      { href: 'https://myrealt.rip/1Gagu0e', label: '마이리얼트립 새해 특가 쿠폰', cls: '' },
      { href: '../momlab/', label: '맘스랩', cls: 'light' }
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
        '어서 오세요, 꾸리딜 백화점입니다. 오늘 특가는 지하 1층 식품·핫딜관에 모아 뒀어요.',
        '층마다 매장을 나눠 놨어요. 찾으시는 게 있으면 말씀만 하세요, 그 층까지 안내해 드릴게요.',
        '오늘 {count}개 상품이 입점해 있어요. 어느 층부터 보여 드릴까요?'
      ],
      quick: [
        ['budget_10k', '🧾 1만 원 이하 알짜'],
        ['today_end', '⏰ 오늘 끝나는 딜만'],
        ['cp_hall', '🚀 쿠팡 특가 {cp}선'],
        ['ms_hall', '🖤 무신사 시즌오프 {ms}선'],
        ['free_kit', '📄 돈 안 드는 무료 혜택'],
        ['calc_tip', '🧮 체감가·단가 계산하기']
      ]
    },
    'B1F': {
      name: '태오 매니저', role: 'B1F 행사장·식품·핫딜관', img: 'staff/b1f.webp',
      hello: [
        '행사장은 오늘 골드박스와 간편식 특가로 채웠어요. 60% 넘는 것만 모았습니다.',
        '비비고·햇반 같은 간편식은 박스로 사야 싸요. 몇 개 드실지 알려 주세요.',
        '마감세일 옷도 이 층에 걸어 뒀어요. 오늘 안에 결정하셔야 해요.'
      ],
      quick: [
        ['b1f_food', '🍚 간편식·간식'],
        ['b1f_health', '💊 건강식품·차'],
        ['b1f_big', '🔥 반값 이상 마감딜']
      ]
    },
    '1F': {
      name: '지우 뷰티 컨설턴트', role: '1F 뷰티·잡화·선물관', img: 'staff/f1.webp',
      hello: [
        '1층은 뷰티부터예요. 올영 어워즈 12선을 스킨케어·메이크업·클렌징·헤어바디로 나눠 뒀어요.',
        '건조한 계절엔 보습 라인이 제일 많이 나가요. 피부 고민 말씀해 주시면 골라 드릴게요.',
        '선물 찾으세요? 카카오 선물하기 코너에 1~2만 원대도 많이 있어요.'
      ],
      quick: [
        ['1f_skin', '💧 겨울 보습 스킨케어'],
        ['1f_makeup', '💄 메이크업'],
        ['1f_gift', '🎁 선물·잡화']
      ]
    },
    '2F': {
      name: '서연 스타일리스트', role: '2F 패션·의류관', img: 'staff/f2.webp',
      hello: [
        '2층은 무신사 스탠다드 아우터·팬츠·니트와 잡화로 나눠 걸었어요.',
        '핏이 중요한 옷은 후기 많은 순으로 골라 드릴게요. 사이즈부터 볼까요?',
        '한 벌만 사도 되니까, 지금 제일 잘 나가는 것부터 보여 드릴게요.'
      ],
      quick: [
        ['2f_outer', '❄️ 한파 아우터'],
        ['2f_pants', '👖 팬츠'],
        ['2f_knit', '🧶 니트·가디건']
      ]
    },
    '3F': {
      name: '보라 선생님', role: '3F 키즈·유아관', img: 'staff/f3.webp',
      hello: [
        '애기랑 오셨네요! 이 층은 완구·아동복·도서·육아용품으로 나눠 놨어요.',
        '무료 워크지도 준비돼 있어요. 집에서 바로 인쇄해서 쓰시면 돼요.',
        '이유식 턱받이랑 물티슈는 육아용품 코너에 모아 뒀어요.'
      ],
      quick: [
        ['3f_toys', '🧸 유아완구'],
        ['3f_baby', '🍼 육아용품'],
        ['3f_clothes', '🧥 아동복']
      ]
    },
    '4F': {
      name: '다온 플래너', role: '4F 리빙·가전·여행관', img: 'staff/f4.webp',
      hello: [
        '살림은 생활용품·침구·가전으로 나눠 두었어요. 여행은 마이리얼트립 코너로 모셔 드릴게요.',
        '세탁기·밥솥처럼 큰 건 방문설치 여부를 확인하고 담으세요.',
        '겨울 호캉스 찾으시면 숙소·티켓을 이 층에서 바로 보실 수 있어요.'
      ],
      quick: [
        ['4f_living', '🧺 생활용품'],
        ['4f_appliance', '🔌 가전'],
        ['4f_trip', '✈️ 여행·숙소']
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
        ['5f_book', '📚 도서 베스트'],
        ['5f_work', '📄 무료 워크지'],
        ['5f_tpl', '💻 실무 템플릿·클래스']
      ]
    }
  };

  /* 2026-12-19 컨시어지 빠른 칩 — 칩 하나가 "그 층 × 그 카테고리" 조건 하나와 1:1로 맞는다.
     5F는 도서 베스트(도서·문구)로 표시한다. */
  var QUICK_FILTER = {
    'b1f_food':   { floor: 'B1F', cats: ['식품·간식', '식품·음료'], sort: 'rate',
      say: 'B1F 식품·핫딜관의 간편식·간식 코너예요. 할인 폭 큰 것부터 보여 드릴게요.' },
    'b1f_health': { floor: 'B1F', cats: ['건강식품', '건강·차'], sort: 'rate',
      say: 'B1F 건강식품·차 코너예요. 겨울에 챙겨 먹기 좋은 것만 모았어요.' },
    'b1f_big':    { floor: 'B1F', sort: 'rate', test: function (i) { return (i.price || 0) > 0 && (i.rate || 0) >= 50; },
      say: 'B1F에서 오늘 반값 이상으로 떨어진 것만 골랐어요.' },
    '1f_skin':    { floor: '1F', cats: ['스킨케어'], sort: 'rate',
      say: '1F 뷰티관 스킨케어 코너예요. 건조한 겨울에 많이 나가는 보습·진정 라인부터 보여 드릴게요.' },
    '1f_makeup':  { floor: '1F', cats: ['메이크업', '클렌징'], sort: 'rate',
      say: '1F 메이크업·클렌징 코너예요. 쿠션·립처럼 손이 자주 가는 것부터 보여 드릴게요.' },
    '1f_gift':    { floor: '1F', cats: ['선물·잡화'], sort: 'rate',
      say: '1F 선물·잡화 코너예요. 부담 없는 선물을 찾으실 때 여기부터 보세요.' },
    '2f_outer':   { floor: '2F', cats: ['아우터'], sort: 'rate',
      say: '2F 패션관 아우터 코너예요. 한파 출근룩으로 입기 좋은 것부터 골랐어요.' },
    '2f_pants':   { floor: '2F', cats: ['팬츠'], sort: 'rate',
      say: '2F 팬츠 코너예요. 핏이 중요하니 후기 많은 것부터 보여 드릴게요.' },
    '2f_knit':    { floor: '2F', cats: ['니트·가디건'], sort: 'rate',
      say: '2F 니트·가디건 코너예요. 겨울엔 이 코너가 제일 붐벼요.' },
    '3f_toys':    { floor: '3F', cats: ['유아완구'], sort: 'rate',
      say: '3F 유아완구 코너예요. 주말에 아이랑 집에서 놀기 좋은 것부터 보여 드릴게요.' },
    '3f_baby':    { floor: '3F', cats: ['육아용품'], sort: 'rate',
      say: '3F 육아용품 코너예요. 등원·육아에 매일 쓰는 필수템만 모았어요.' },
    '3f_clothes': { floor: '3F', cats: ['아동복', '겨울 아동복'], sort: 'rate',
      say: '3F 아동복 코너예요. 겨울 아동복부터 골라 보세요.' },
    '4f_living':  { floor: '4F', cats: ['생활용품'], sort: 'rate',
      say: '4F 리빙관 생활용품 코너예요. 세제·주방은 묶음이 싸요.' },
    '4f_appliance': { floor: '4F', cats: ['가전'], sort: 'rate',
      say: '4F 가전 코너예요. 세탁기·밥솥 같은 큰 건 방문설치 여부를 확인하고 담으세요.' },
    '4f_trip':    { floor: '4F', cats: ['여행'], sort: 'rate',
      say: '4F 여행 코너예요. 숙소·티켓·eSIM 특가를 한자리에서 보실 수 있어요.' },
    '5f_book':    { floor: '5F', cats: ['도서·문구'],
      say: '5F 도서 베스트 코너예요. 교보문고·예스24의 오늘 베스트셀러를 모았어요.' },
    '5f_work':    { floor: '5F', cats: ['무료 워크지'],
      say: '5F 무료 워크지 코너예요. 인쇄해서 바로 쓰는 자료만 모았어요.' },
    '5f_tpl':     { floor: '5F', cats: ['템플릿·클래스'], sort: 'rate',
      say: '5F 실무 템플릿·클래스 코너예요. 일 줄여 주는 자료만 골랐어요.' }
  };
  function quickFilterRec(kind) {
    var qf = QUICK_FILTER[kind];
    if (!qf) return null;
    var pool = DATA.items.filter(function (i) {
      if (qf.floor && i.floor !== qf.floor) return false;
      if (qf.cats && qf.cats.indexOf(i.category) < 0) return false;
      if (qf.test && !qf.test(i)) return false;
      return true;
    });
    if (qf.sort === 'rate') pool = rateSort(pool);
    else {
      pool = pool.slice().sort(function (a, b) { return ((b.hot ? 3 : 0) + (b.rate || 0)) - ((a.hot ? 3 : 0) + (a.rate || 0)); });
    }
    var label = LIFT_LABEL[qf.floor] || qf.floor;
    return { say: qf.say + ' <b>' + esc(label) + '</b> · ' + pool.length + '개', items: pick(pool, 6) };
  }

  var LOBBY_LINES = {
    'lobby': '어서 오세요, 꾸리딜 백화점입니다! 오늘 특가는 <b>B1F 행사장</b>에 있어요.',
    'B1F': '지하 1층 식품·핫딜관이에요. <b>골드박스</b>와 간편식 특가가 여기서 제일 먼저 나갑니다.',
    '1F': '1층 뷰티·잡화·선물관이에요. <b>올영 어워즈 12선</b>이 스킨케어·메이크업으로 나뉘어 있어요.',
    '2F': '2층 패션·의류관이에요. 무신사 <b>아우터·팬츠·니트</b>를 종류별로 모았어요.',
    '3F': '3층 키즈·유아관이에요. 완구·아동복·도서·육아용품으로 <b>나눠</b> 진열했어요.',
    '4F': '4층 리빙·가전·여행관이에요. <b>세탁기·밥솥</b>부터 겨울 호캉스까지 있어요.',
    '5F': '5층 문화센터예요. <b>무료 워크지</b>·실무 템플릿과 <b>도서 베스트</b>를 모았어요.',
    'EV': '🎪 이벤트홀이에요. 이번 주 <b>세일전·기획전</b>과 <b>할인코드</b>를 한곳에 모았어요.',
    'CP': '🚀 쿠팡 특가관이에요. <b>골드박스·로켓배송</b> 특가 {cp}선을 매일 아침 새로 받아 진열해요.',
    'MS': '🖤 무신사관이에요. 무신사 스탠다드 <b>겨울 시즌오프</b> {ms}선을 골라 봤어요.'
  };

  /* {cp}·{ms}·{count} 자리표시자를 실제 데이터 개수로 채운다 (숫자 표기 통일 · 2026-12-22) */
  function applyDynamicCounts() {
    if (!DATA) return;
    var cp = cpItems().length, ms = msItems().length, n = DATA.items.length;
    function fx(s) {
      return String(s == null ? '' : s)
        .replace(/\{cp\}/g, cp).replace(/\{ms\}/g, ms).replace(/\{count\}/g, n);
    }
    Object.keys(LOBBY_LINES).forEach(function (k) { LOBBY_LINES[k] = fx(LOBBY_LINES[k]); });
    Object.keys(FLOOR_MORE).forEach(function (k) {
      (FLOOR_MORE[k] || []).forEach(function (m) { if (m.label) m.label = fx(m.label); });
    });
    Object.keys(STAFF).forEach(function (k) {
      var st = STAFF[k];
      if (st.hello) st.hello = st.hello.map(fx);
      if (st.quick) st.quick = st.quick.map(function (q) { return [q[0], fx(q[1])]; });
    });
  }

  var won = new Intl.NumberFormat('ko-KR');
  var state = { q: '', mall: '', sit: '', qmode: '', current: 'lobby', sheetFloor: 'lobby', greet: 0, riding: false, cat: {},
    cpCat: '전체', cpShown: 12, msCat: '전체', msWomen: false, resultShown: 48, resultSig: '' };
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

  /* ── ♥ 찜하기 (로그인 없음 · localStorage themoa_wish_v1) ── */
  var WISH_KEY = 'themoa_wish_v1';
  var WISH = (function () {
    try {
      var a = JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
      return new Set(Array.isArray(a) ? a : []);
    } catch (e) { return new Set(); }
  })();
  /* 같은 링크를 쓰는 상품(무료 워크지 5종·하이마트 기획전 5종)이 서로 엮이지 않도록 이름까지 넣어 구분한다 */
  function itemId(it) { return it.id || ((it.mall || '') + '|' + (it.name || '') + '|' + (it.url || '')); }
  function saveWish() {
    try { localStorage.setItem(WISH_KEY, JSON.stringify(Array.from(WISH))); } catch (e) {}
    updateQuickCounts();
  }
  function wishCount() {
    if (!DATA) return WISH.size;
    var n = 0, have = {};
    searchPool().forEach(function (it) { have[itemId(it)] = 1; });
    WISH.forEach(function (id) { if (have[id]) n++; });
    return n;
  }
  function wishBtnHTML(id, cls) {
    var on = WISH.has(id);
    return '<button type="button" class="wish-btn' + (cls ? ' ' + cls : '') + (on ? ' is-on' : '') + '"' +
      ' data-wish="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '"' +
      ' aria-label="' + (on ? '찜 해제' : '찜하기') + '">' + (on ? '♥' : '♡') + '</button>';
  }
  function toggleWish(id) {
    var on = !WISH.has(id);
    if (on) WISH.add(id); else WISH.delete(id);
    saveWish();
    document.querySelectorAll('.wish-btn').forEach(function (b) {
      if (b.getAttribute('data-wish') !== id) return;
      b.classList.toggle('is-on', on);
      b.textContent = on ? '♥' : '♡';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', on ? '찜 해제' : '찜하기');
    });
    if (on) toast('찜한 상품에 담았어요 · 총 ' + wishCount() + '개');
    else toast('찜에서 뺐어요');
    if (state.qmode === 'wish') renderSearch(false);
  }
  function isoToday() {
    var n = new Date();
    return n.getFullYear() + '-' + pad2(n.getMonth() + 1) + '-' + pad2(n.getDate());
  }
  function isTodayEnd(it) {
    if (!it) return false;
    if (it.ends_at) return it.ends_at === isoToday();
    return ddayOf(it) === 0;
  }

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
  /* v18 구매전환 — 가격 없는 카드는 혜택 배지, 0원은 무료 배지 */
  function isJunkText(s) {
    return !s || /^(검색\s*결과\s*링크|.*제휴\s*링크)$/.test(String(s).trim());
  }
  function benefitText(it) {
    if (it.benefit) return it.benefit;
    if (it.price_label && !isJunkText(it.price_label)) return it.price_label;
    return '체감가 확인';
  }
  /* 가격이 없는 항목의 '체감 가격' 안내 배지 — 판매처에서 쿠폰·적립을 뺀 결제가를 확인하라는 뜻 */
  function benefitBadgeHTML(it) {
    var bt = benefitText(it);
    if (bt === '체감가 확인') {
      return '<span class="benefit info is-feel"><i>체감가</i>확인</span>';
    }
    return '<span class="benefit ' + benefitKind(it) + '"><i>혜택</i>' + esc(bt) + '</span>';
  }
  function benefitKind(it) {
    var b = benefitText(it);
    if (/베스트|랭킹|어워즈|인기|클래스|도서/.test(b)) return 'best';
    if (/%|원|쿠폰|할인|적립|P|세일|특가|핫딜|사은품|즉시/.test(b)) return 'hot';
    return 'info';
  }
  function isFreeItem(it) { return it.price === 0 || it.price_label === '무료'; }
  function dealHTML(it) {
    if (isFreeItem(it)) {
      var fb = benefitText(it);
      var rest = fb.replace(/^무료\s*/, '');
      return '<span class="benefit free"><i>무료</i>' + esc(rest || '바로 받기') + '</span>';
    }
    if (!it.price) {
      return benefitBadgeHTML(it);
    }
    var s = '<b class="pr">' + money(it.price) + '<span class="won">원</span></b>';
    var save = 0;
    if (it.orig && it.orig > it.price) {
      s += '<s class="orig">' + money(it.orig) + '원</s>';
      save = it.orig - it.price;
    }
    if (save > 0) s += '<span class="save-txt">' + money(save) + '원 할인</span>';
    return s;
  }
  function ctaInfo(it) {
    if (it.floor === 'CP') return ['쿠팡에서 보기', ''];
    if (it.floor === 'MS') return ['무신사에서 보기', ''];
    if (isFreeItem(it)) return ['무료로 받기', 'is-free'];
    if (!it.price) return ['체감가 확인', 'is-benefit'];
    if (it.rate && it.rate >= 50) return ['할인가 확인', 'is-hot'];
    return ['할인가 확인', ''];
  }
  function photoHTML(it) {
    var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬', short: it.mall };
    var kind = it.category || { '마이리얼트립': '숙소·티켓', '크몽': 'PDF·템플릿',
                 '리틀리': '무료 PDF', '카카오': '선물', '네이버': '공구' }[it.mall] || '상품';
    return '<span class="ph">' +
             '<span class="ph-emoji" aria-hidden="true">' + st.emoji + '</span>' +
             '<span class="ph-mall">' + esc(st.short) + '</span>' +
             '<span class="ph-kind">' + esc(kind) + '</span>' +
           '</span>';
  }

  /* ── 상품 진열 카드 (v18 구매전환: 할인율 강조 + 취소선 원가 + 할인액 칩 + CTA)
        v20: ♥ 찜하기 버튼 + 한 줄 구매 근거(reason) — 배지는 여전히 최대 1개 ── */
  function showcaseHTML(it, withFloor) {
    var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬', short: it.mall, mark: (it.mall || '?').charAt(0) };
    var id = itemId(it);
    var hasPrice = it.price != null && it.price > 0;
    var hotRate = !!(hasPrice && it.rate && it.rate >= 50);
    var rate = (hasPrice && it.rate && it.rate >= 10) ? '<span class="seal' + (hotRate ? ' is-hot' : '') + '">-' + it.rate + '%</span>' : '';
    /* 핵심 배지 1개만 — 할인율 뱃지가 있으면 '오늘마감/NEW/오늘특가' 꼬리표는 붙이지 않는다 */
    var badge = '';
    if (!rate) {
      if (isTodayEnd(it)) badge = '<span class="today is-dday">오늘마감</span>';
      else if (it.is_new) badge = '<span class="today is-new">NEW</span>';
      else if (it.hot && hasPrice) badge = '<span class="today">' + esc(it.deal_badge || '오늘특가') + '</span>';
    }
    var img = it.img
      ? '<img loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.remove()" src="' + esc(it.img) + '" alt="' + esc(shortName(it.name)) + '">'
      : '';
    var mallLine = withFloor
      ? (EXTRA_HALLS[it.floor] ? EXTRA_HALLS[it.floor].label : it.floor + ' · ' + it.mall)
      : it.mall;
    var reasonHTML = '';
    if (it.reason) {
      reasonHTML += '<span class="case-reason">' + esc(it.reason) + '</span>';
      if (it.note && !isJunkText(it.note)) reasonHTML += '<span class="case-note">' + esc(it.note) + '</span>';
    } else if (it.note && !isJunkText(it.note)) {
      reasonHTML = '<span class="case-note">' + esc(it.note) + '</span>';
    }
    var cta = ctaInfo(it);
    return '<div class="showcase-wrap">' +
      wishBtnHTML(id, '') +
      '<a class="showcase' + (hotRate ? ' is-hotdeal' : '') + '" href="' + esc(it.url) + '" target="_blank" rel="noopener sponsored" style="--mc:' + st.color + '">' +
        '<span class="case" style="--mc:' + st.color + '">' + photoHTML(it) + img + badge + rate + '</span>' +
        '<span class="case-body">' +
          '<span class="case-mall"><span class="case-mall-ico" aria-hidden="true">' +
            mallIconHTML(it.mall, st.mark || (it.mall || '?').charAt(0)) + '</span>' + esc(mallLine) + '</span>' +
          (it.brand ? '<span class="case-brand">' + esc(it.brand) + '</span>' : '') +
          '<span class="case-name">' + esc(it.name) + '</span>' +
          reasonHTML +
          '<span class="tag">' + dealHTML(it) + '</span>' +
          (it.period ? '<span class="c-period">' + esc(it.period) + '</span>' : '') +
          '<span class="case-cta ' + cta[1] + '">' + cta[0] + ' <i aria-hidden="true">→</i></span>' +
        '</span>' +
      '</a>' +
    '</div>';
  }

  function counterHTML(it) {
    var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬', short: it.mall };
    var sub = it.category ? it.mall + ' · ' + it.category
      : (it.tag && it.tag.indexOf(it.mall) === 0 ? it.tag : (it.mall + (it.tag ? ' · ' + it.tag : '')));
    var price;
    if (it.price_label === '무료' || it.price === 0) price = '<span class="free">무료</span>';
    else if (it.price == null) price = benefitBadgeHTML(it);
    else price = '<b>' + money(it.price) + '<span class="won">원</span></b>' +
      (it.orig && it.orig > it.price ? '<s>' + money(it.orig) + '원</s>' : '');
    return '<div class="counter-wrap">' +
      '<a class="counter" href="' + esc(it.url) + '" target="_blank" rel="noopener sponsored">' +
        '<span class="counter-ico" style="--mc:' + st.color + '" aria-hidden="true">' + mallIconHTML(it.mall, st.mark || (it.mall || '?').charAt(0)) + '</span>' +
        '<span class="counter-body"><b>' + esc(it.name) + '</b>' +
          '<small>' + esc(sub) + '</small></span>' +
        '<span class="counter-price">' + price + '</span>' +
      '</a>' +
      wishBtnHTML(itemId(it), 'wish-btn-row') +
    '</div>';
  }

  function itemsFor(floorId) {
    var cat = state.cat[floorId] || '';
    return DATA.items.filter(function (i) {
      if (i.floor !== floorId) return false;
      if (state.mall && i.mall !== state.mall) return false;
      if (cat && (i.category || '기타') !== cat) return false;
      return true;
    });
  }
  function floorPool(floorId) {
    return DATA.items.filter(function (i) {
      return i.floor === floorId && (!state.mall || i.mall === state.mall);
    });
  }
  function floorBrands(floorId) {
    var count = {}, arr = [];
    DATA.items.forEach(function (i) {
      if (i.floor !== floorId) return;
      if (count[i.mall] == null) arr.push(i.mall);
      count[i.mall] = (count[i.mall] || 0) + 1;
    });
    arr.sort(function (a, b) { return count[b] - count[a]; });
    return arr;
  }

  /* ── 단면도 ─────────────────────────────── */
  var cutRows = [];
  /* 2026-12-19 통합 전용관 단면도 줄 — EV 아래, 층 위 */
  function extraCutRows(ul) {
    var defs = [
      { id: 'CP', name: '🚀 쿠팡 특가관', brands: '쿠팡 파트너스 · 골드박스 · 로켓배송', n: cpItems().length },
      { id: 'MS', name: '🖤 무신사관', brands: '무신사 큐레이터 · 시즌오프', n: msItems().length }
    ];
    defs.forEach(function (d) {
      if (!d.n) return;
      var b = el('button', 'cut-row');
      b.type = 'button';
      b.setAttribute('data-floor', d.id);
      b.setAttribute('aria-label', d.name + '으로 이동');
      b.innerHTML = '<span class="cut-no">' + d.id + '</span>' +
        '<span class="cut-scene sc-' + d.id + '">' +
          '<span class="cut-shelf" aria-hidden="true"></span>' +
          '<span class="cut-name">' + d.name + '</span>' +
          '<span class="cut-brands">' + d.brands + '</span>' +
          '<span class="cut-go" aria-hidden="true">›</span>' +
          '<span class="cut-count">' + d.n + '개</span>' +
        '</span>';
      var li = el('li');
      li.appendChild(b);
      ul.appendChild(li);
      cutRows.push({ id: d.id, row: b });
    });
  }
  function renderCut() {
    var ul = $('cutList');
    ul.innerHTML = '';
    cutRows = [];
    /* 🎪 이벤트홀 줄 (EV) — 단면도 맨 위 */
    if (DATA.events && DATA.events.length) {
      var eb = el('button', 'cut-row cut-row-ev');
      eb.type = 'button';
      eb.setAttribute('data-floor', 'EV');
      eb.setAttribute('aria-label', '🎪 이벤트홀 — 이번 주 세일전·기획전으로 이동');
      var ebrands = [];
      DATA.events.forEach(function (ev) {
        var sm = (MALL_STYLE[ev.mall] && MALL_STYLE[ev.mall].short) || ev.mall;
        if (ebrands.indexOf(sm) < 0) ebrands.push(sm);
      });
      eb.innerHTML = '<span class="cut-no">EV</span>' +
        '<span class="cut-scene sc-EV">' +
          '<span class="cut-shelf" aria-hidden="true"></span>' +
          '<span class="cut-name">🎪 이벤트홀</span>' +
          '<span class="cut-brands">' + esc(ebrands.slice(0, 3).join(' · ')) + '</span>' +
          '<span class="cut-go" aria-hidden="true">›</span>' +
          '<span class="cut-count">' + DATA.events.length + '개</span>' +
        '</span>';
      var eli = el('li');
      eli.appendChild(eb);
      ul.appendChild(eli);
      cutRows.push({ id: 'EV', row: eb });
    }
    extraCutRows(ul);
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
      var hallId = (m.name === '쿠팡' && cpItems().length) ? 'CP' : ((m.name === '무신사' && msItems().length) ? 'MS' : '');
      if (hallId) {
        a.href = '#f-' + hallId;
        a.setAttribute('data-jump', hallId);
        a.setAttribute('aria-label', m.name + ' ' + EXTRA_HALLS[hallId].short + '으로 이동');
      } else {
        a.href = m.url;
        a.target = '_blank';
        a.rel = 'noopener sponsored';
      }
      a.style.setProperty('--mc', m.color);
      a.innerHTML =
        '<span class="bt-top"><b>' + esc(m.name) + '</b></span>' +
        '<span class="bt-awning" aria-hidden="true"></span>' +
        '<span class="bt-win" aria-hidden="true"><span class="bt-logo">' + mallIconHTML(m.name, (m.name || '?').charAt(0)) + '</span></span>' +
        '<span class="bt-meta"><small>' + esc(m.desc) + '</small>' +
          '<em>' + esc(m.tag || '입장') + '</em></span>';
      box.appendChild(a);
    });
  }

  /* 검색창 아래 몰 필터 칩 — 상품 3개 이상인 핵심 몰만 (나머지 브랜드는 브랜드관·검색·층별에서) */
  var CORE_MALL_MIN = 3;
  function renderChips() {
    var box = $('mallchips');
    var counts = {};
    var allP = uniqueProductItems();
    allP.forEach(function (i) { counts[i.mall] = (counts[i.mall] || 0) + 1; });
    var list = [['', '전체 ' + allP.length, 1e9]];
    Object.keys(MALL_STYLE).forEach(function (m) {
      if (counts[m] >= CORE_MALL_MIN) list.push([m, m + ' ' + counts[m], counts[m]]);
    });
    list.sort(function (a, b) { return b[2] - a[2]; });
    box.innerHTML = '';
    list.forEach(function (pair) {
      var b = el('button', 'chip' + (pair[0] === state.mall ? ' is-on' : ''));
      b.type = 'button';
      b.textContent = pair[1];
      b.addEventListener('click', function () {
        state.mall = (state.mall === pair[0]) ? '' : pair[0];
        state.sit = '';
        state.qmode = '';
        renderSitRow();
        renderQRow();
        renderChips();
        renderHalls();
        renderSearch(true);
        setActive('lobby');
      });
      box.appendChild(b);
    });
    /* 나머지 브랜드 전체는 브랜드관(49몰 그리드)으로 */
    var more = el('a', 'chip chip-all');
    more.href = '#boutiques';
    more.textContent = '브랜드관 ' + DATA.malls.length + '몰 ›';
    more.setAttribute('aria-label', '오늘 문 연 제휴몰 브랜드관으로 이동');
    more.addEventListener('click', function (e) {
      e.preventDefault();
      var sec = $('boutiques');
      if (!sec) return;
      var liftH = $('lift') ? $('lift').offsetHeight : 56;
      window.scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + window.pageYOffset - liftH - 8), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    box.appendChild(more);
  }

  /* ── 상황별 바로가기 칩 · 최근 업데이트 시각 ───────────── */
  function renderSitRow() {
    var box = $('sitRow');
    if (!box) return;
    box.innerHTML = '';
    SITUATIONS.forEach(function (s) {
      var b = el('button', 'sit-chip sit-' + s.id + (state.sit === s.id ? ' is-on' : ''));
      b.type = 'button';
      b.setAttribute('aria-pressed', state.sit === s.id ? 'true' : 'false');
      b.innerHTML = '<span class="sit-emoji" aria-hidden="true">' + s.emoji + '</span>' + esc(s.label);
      b.addEventListener('click', function () {
        state.sit = (state.sit === s.id) ? '' : s.id;
        state.mall = '';
        state.qmode = '';
        renderSitRow();
        renderQRow();
        renderChips();
        renderHalls();
        renderSearch(true);
        setActive('lobby');
      });
      box.appendChild(b);
    });
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function renderStamps() {
    var up = $('updStamp');
    var d = (DATA.updated || '').split('-');
    var dayTxt = d.length === 3 ? ((+d[1]) + '/' + (+d[2])) : (DATA.updated || '');
    function paint() {
      if (!up) return;
      var n = new Date();
      up.textContent = '최근 업데이트: ' + dayTxt + ' · 지금 ' + pad2(n.getHours()) + ':' + pad2(n.getMinutes());
    }
    paint();
    if (up && !up._tick) up._tick = setInterval(paint, 20000);
    var ts = $('todaySpecial');
    if (ts) {
      var n2 = new Date();
      var wd = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][n2.getDay()];
      ts.textContent = 'TODAY’S SPECIAL · ' + pad2(n2.getMonth() + 1) + '.' + pad2(n2.getDate()) + ' ' + wd;
    }
  }

  /* ── 층별 매장 ──────────────────────────── */
  /* 그 층에서 오늘 할인율이 제일 큰 상품 (없으면 MD 추천 대표 상품) */
  function topDeal(items) {
    var arr = items || [];
    var rated = arr.filter(function (i) { return i && i.price && i.rate && i.rate >= 10; });
    if (rated.length) {
      rated.sort(function (a, b) {
        return (b.rate - a.rate) || ((b.hot ? 1 : 0) - (a.hot ? 1 : 0)) || ((b.orig || 0) - (a.orig || 0));
      });
      return { it: rated[0], kind: 'sale' };
    }
    var hot = arr.filter(function (i) { return i && i.hot; });
    if (hot.length) return { it: hot[0], kind: 'md' };
    var priced = arr.filter(function (i) { return i && i.price > 0; }).sort(function (a, b) { return b.price - a.price; });
    if (priced.length) return { it: priced[0], kind: 'md' };
    return { it: arr[0], kind: 'md' };
  }

  function staffBubbleHTML(fid, items) {
    var st = STAFF[fid];
    var pick = topDeal(items);
    var line = st ? String(st.hello[0]).split('. ')[0] : '';
    if (line && !/[.!?]$/.test(line)) line += '.';
    if (fid === '5F') line = '무료 워크지·템플릿과 도서 베스트를 모아 봤어요.';
    if (fid === 'B1F') line = '오늘 골드박스 가전과 간편식·건강식품 특가만 모았어요.';
    if (pick && pick.it) {
      var top = pick.it;
      line += (pick.kind === 'sale' ? ' 오늘 할인 제일 큰 상품은 ' : ' 오늘 MD 추천 대표 상품은 ') +
        '<a href="' + esc(top.url) + '" target="_blank" rel="noopener sponsored">' +
        '「' + esc(shortName(top.name)) + '」</a> ' + priceShort(top);
    }
    return '<p>' + line + '</p>';
  }

  /* AI 점원이 짚어 주는 '오늘 제일 큰 할인' 강조 카드 */
  function pickCardHTML(pick, withFloor) {
    if (!pick || !pick.it) return '';
    var it = pick.it;
    var st = MALL_STYLE[it.mall] || { color: '#B99442', mark: (it.mall || '?').charAt(0) };
    var sale = pick.kind === 'sale';
    var hasPrice = it.price != null && it.price > 0;
    var deal = '';
    if (hasPrice) {
      if (it.rate && it.rate >= 10) deal += '<b class="pk-rate">-' + it.rate + '%</b>';
      deal += '<b class="pk-price">' + money(it.price) + '<span>원</span></b>';
      if (it.orig && it.orig > it.price) deal += '<s>' + money(it.orig) + '원</s>';
    } else if (isFreeItem(it)) {
      deal = '<span class="pk-free">무료</span>';
    } else {
      deal = '<span class="pk-benefit">' + esc(benefitText(it)) + '</span>';
    }
    return '<a class="pick' + (sale ? ' pick-sale' : '') + '" href="' + esc(it.url) + '" target="_blank" rel="noopener sponsored" style="--mc:' + st.color + '">' +
      '<span class="pick-thumb">' + (it.img ? '<img loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.remove()" src="' + esc(it.img) + '" alt="' + esc(shortName(it.name)) + '">' : '') + '</span>' +
      '<span class="pick-body">' +
        '<span class="pick-badge">' + (sale ? '🔥 오늘 할인 제일 큰 상품' : '✨ MD 추천 대표 상품') + '</span>' +
        '<span class="pick-name">' + (withFloor ? '<em>' + esc(it.floor) + '</em> ' : '') + esc(it.name) + '</span>' +
        '<span class="pick-deal">' + deal + '<span class="pick-cta">' + (sale ? '할인가 확인' : '혜택 확인') + ' →</span></span>' +
      '</span>' +
    '</a>';
  }

  /* ── 로비 안내: 12.19 업데이트·큐레이션 문구 + Top 3 MD 한 줄 코멘트 (2026-12-19) ── */
  function renderLobbyNote() {
    var box = $('lobbyNote');
    if (!box || !DATA) return;
    var d = (DATA.updated || '').split('-');
    var dayTxt = d.length === 3 ? ((+d[1]) + '.' + (+d[2])) : DATA.updated;
    var up = box.querySelector('.ln-upd');
    if (up) {
      var extra = '';
      if (cpItems().length) extra += ' <b>쿠팡 특가 ' + cpItems().length + '선</b>';
      if (msItems().length) extra += (extra ? '·' : ' ') + '<b>무신사 ' + msItems().length + '선</b>';
      up.innerHTML = '<b>' + esc(dayTxt) + '</b> 업데이트 · 큐레이터가 직접 고른 <b>' + DATA.items.length +
        '선</b>을 층별로 진열' + (extra ? '하고,' + extra + '은 전용관에 모았어요.' : '했어요.') + ' 매일 아침 새로고침됩니다.';
    }
  }

  function mdComment(it, kind) {
    if (it.reason) return it.reason;
    var fl = (LIFT_LABEL[it.floor] || it.floor || '');
    if (kind === 'sale' && it.rate) return '오늘 ' + fl + '에서 할인율이 제일 높아요';
    if (it.hot) return '오늘 ' + fl + '에서 제일 많이 찾는 대표 특가예요';
    if (it.price) return '오늘 ' + fl + '에서 먼저 보여 드리는 추천 상품이에요';
    return '오늘 ' + fl + '에서 큐레이터가 먼저 짚은 상품이에요';
  }

  function renderLobbyMd3(items) {
    var list = $('lobbyMdList');
    if (!list) return;
    var cands = [];
    ORDER.forEach(function (fid) {
      var its = items.filter(function (i) { return i.floor === fid; });
      if (!its.length) return;
      var p = topDeal(its);
      if (p && p.it) cands.push(p);
    });
    function score(p) {
      return (p.kind === 'sale' ? 100 + (p.it.rate || 0) : 0) + (p.it.hot ? 40 : 0) + (p.it.rate || 0) / 10;
    }
    cands.sort(function (a, b) { return score(b) - score(a); });
    list.innerHTML = cands.slice(0, 3).map(function (p, i) {
      var it = p.it;
      var st = MALL_STYLE[it.mall] || { color: '#B99442', emoji: '🏬' };
      var deal = it.price
        ? money(it.price) + '원' + (it.rate && it.rate >= 10 ? ' <em>-' + it.rate + '%</em>' : '')
        : (isFreeItem(it) ? '무료' : '<em>체감가 확인</em>');
      return '<li class="lmd-row">' +
        '<a class="lmd-item" href="' + esc(it.url) + '" target="_blank" rel="noopener sponsored">' +
          '<span class="lmd-rank">' + (i + 1) + '</span>' +
          '<span class="lmd-thumb" style="--mc:' + st.color + '">' +
            (it.img ? '<img loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.remove()" src="' + esc(it.img) + '" alt="">' : '<span aria-hidden="true">' + st.emoji + '</span>') +
          '</span>' +
          '<span class="lmd-body"><b class="lmd-name">' + esc(shortName(it.name)) + '</b>' +
            '<span class="lmd-deal">' + deal + ' · ' + esc(it.floor) + '</span></span>' +
          '<span class="lmd-go" aria-hidden="true">›</span>' +
        '</a>' +
        '<p class="lmd-note"><span aria-hidden="true">💬</span> ' + esc(mdComment(it, p.kind)) + '</p>' +
      '</li>';
    }).join('');
  }

  function renderHalls() {
    var box = $('floors');
    box.innerHTML = '';
    ORDER.forEach(function (fid) {
      var f = DATA.floors.filter(function (x) { return x.id === fid; })[0];
      if (!f) return;
      var items = itemsFor(fid);
      var pool = floorPool(fid);
      var total = DATA.items.filter(function (i) { return i.floor === fid; }).length;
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
        '<button type="button" class="hall-link" data-copylink="' + fid + '" aria-label="' + esc(f.label + ' ' + f.name) + ' 링크 복사"><span aria-hidden="true">🔗</span><em>링크 복사</em></button>' +
        '<span class="hall-count">' + (state.mall ? items.length : total) + '개</span>';
      stage.appendChild(head);
      stage.appendChild(el('div', 'hall-led'));

      var staff = STAFF[fid] || STAFF.lobby;
      var staffRow = el('div', 'floor-staff');
      staffRow.innerHTML =
        '<button type="button" class="fs-fig" data-staff="' + fid + '" aria-label="' + esc(staff.role) + ' ' + esc(staff.name) + '에게 추천 받기">' +
          '<img src="' + staff.img + '" alt="' + esc(staff.name) + '">' +
        '</button>' +
        '<div class="fs-say"><div class="bubble">' + staffBubbleHTML(fid, items.length ? items : pool) + '</div></div>' +
        '<button type="button" class="fs-ask" data-staff="' + fid + '">추천</button>';
      stage.appendChild(staffRow);

      /* AI 점원이 짚어 주는 오늘 제일 큰 할인 상품 강조 카드 */
      var fp = topDeal(items.length ? items : pool);
      var fpHtml = pickCardHTML(fp, false);
      if (fpHtml) stage.appendChild(el('div', 'floor-pick', fpHtml));
      /* 이 층의 세부 카테고리 칩 */
      var cats = [];
      pool.forEach(function (i) {
        var c = i.category || '기타';
        if (cats.indexOf(c) < 0) cats.push(c);
      });
      var cur = state.cat[fid] || '';
      if (cur && cats.indexOf(cur) < 0) { delete state.cat[fid]; cur = ''; }
      if (cats.length > 1) {
        var catBox = el('div', 'hall-cats');
        var pairs = [['', '전체 ' + pool.length]];
        cats.map(function (c) {
          var n = pool.filter(function (i) { return (i.category || '기타') === c; }).length;
          return [c, c + ' ' + n, n];
        }).sort(function (a, b) { return b[2] - a[2]; }).forEach(function (p) {
          pairs.push([p[0], p[1]]);
        });
        pairs.forEach(function (pair) {
          var b = el('button', 'hcat' + (pair[0] === cur ? ' is-on' : ''));
          b.type = 'button';
          b.setAttribute('aria-pressed', pair[0] === cur ? 'true' : 'false');
          b.textContent = pair[1];
          b.addEventListener('click', function () {
            if (pair[0] && state.cat[fid] !== pair[0]) state.cat[fid] = pair[0];
            else delete state.cat[fid];
            var y = window.pageYOffset;
            renderHalls();
            window.scrollTo(0, y);
            setActive(fid);
          });
          catBox.appendChild(b);
        });
        stage.appendChild(catBox);
      }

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
            if (m.jump) {
              a.setAttribute('data-jump', m.jump);
              if (m.cpcat) a.setAttribute('data-jump-cpcat', m.cpcat);
            } else {
              a.target = '_blank';
              a.rel = 'noopener sponsored';
            }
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
    renderExtraHalls();
    updateShaft();
  }

  /* ── 엘리베이터 ─────────────────────────── */
  function floorName(fid) {
    if (fid === 'lobby') return '로비';
    if (fid === 'EV') return '🎪 이벤트홀';
    if (EXTRA_HALLS[fid]) return EXTRA_HALLS[fid].label;
    var f = DATA && DATA.floors.filter(function (x) { return x.id === fid; })[0];
    return f ? f.label + ' ' + f.name : fid;
  }

  function updateShaft() {
    if (!DATA) return;
    var car = $('shaftCar');
    var body = $('cutBody');
    if (!car || !body) return;
    var fid = state.current === 'lobby' ? ORDER[0] : state.current;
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
      y = sec.getBoundingClientRect().top + window.pageYOffset - SCROLL_TOP;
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
    if (state.sit) { state.sit = ''; renderSitRow(); }
    if (state.qmode) { state.qmode = ''; renderQRow(); }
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
    var from = (state.current === 'lobby' || RANK[state.current] == null) ? null : LIFT_SEQ.indexOf(state.current);
    var to = fid === 'lobby' ? null : LIFT_SEQ.indexOf(fid);
    if (dl) dl.textContent = state.current === 'lobby' ? 'L' : (state.current || 'L');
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
        if (dl) dl.textContent = LIFT_SEQ[cur] || '';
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
    ['cut', 'boutiques', 'floors', 'extraHalls', 'f-EV', 'promo'].forEach(function (id) {
      var n = $(id);
      if (n) n.hidden = on;
    });
    var r = $('result');
    if (r) r.hidden = !on;
  }

  /* ── 이벤트홀(세일전·기획전)도 상품 검색·AI 점원 추천에 함께 쓴다 ── */
  function eventItems() {
    return (DATA.events || []).map(function (ev) {
      return {
        id: ev.id, floor: ev.floor, mall: ev.mall, name: ev.title, url: ev.url,
        tag: '세일전 · ' + (ev.kicker || ev.mall), category: '세일전',
        note: '이벤트홀 · ' + (ev.badge || '') + ' · ' + (ev.desc || '') + ' ' + (ev.highlights || []).join(' '),
        price: null, price_label: ev.badge || '기획전', img: '', period: ev.period || '', until: ev.until || '', _ev: ev.id
      };
    });
  }
  function cpData() { return (DATA && DATA.coupang) || {}; }
  function msData() { return (DATA && DATA.musinsa) || {}; }
  function cpItems() { return cpData().items || []; }
  function cpReels() { return cpData().reels || []; }
  function msItems() { return msData().items || []; }
  function allProductItems() { return DATA.items.concat(cpItems(), cpReels(), msItems()); }
  /* 목록 표시·카운트용 — 같은 이름·같은 링크의 중복(층별 상품과 쿠팡/무신사 전용관 상품)은 한 번만 */
  function uniqueProductItems() {
    var seen = {}, out = [];
    allProductItems().forEach(function (it) {
      var k = it.name + '|' + it.url;
      if (seen[k]) return;
      seen[k] = 1;
      out.push(it);
    });
    return out;
  }
  function searchPool() { return allProductItems().concat(eventItems()); }

  /* ── 상황별 바로가기 · 마감 임박 (2026-12-19) ──────────── */
  var SITUATIONS = [
    { id: 'gift',   emoji: '🎁', label: '선물 급할 때' },
    { id: 'living', emoji: '🧺', label: '자취·살림' },
    { id: 'travel', emoji: '✈️', label: '여행·숙소' },
    { id: 'beauty', emoji: '💄', label: '뷰티·패션' },
    { id: 'ending', emoji: '⏰', label: '마감 임박' }
  ];
  function sitInfo(id) {
    for (var i = 0; i < SITUATIONS.length; i++) if (SITUATIONS[i].id === id) return SITUATIONS[i];
    return null;
  }

  /* ── 빠른 조건 필터 (2026-12-19 · 상황별 칩 아래 같은 라인 정렬) ──
     데이터에 is_new / ends_at 이 생기면 '오늘 신규'·'오늘 마감'도 자동으로 붙는다 (지금 데이터엔 없어서 숨김) */
  var QUICK_BASE = [
    { id: 'hot50',    emoji: '🔥', label: '50% 이상',   test: function (it) { return (it.price || 0) > 0 && (it.rate || 0) >= 50; } },
    { id: 'under10k', emoji: '🧾', label: '1만 원 이하', test: function (it) { return (it.price || 0) > 0 && it.price <= 10000; } },
    { id: 'free',     emoji: '📄', label: '무료 자료',   test: isFreeItem },
    { id: 'wish',     emoji: '♥',  label: '찜한 상품',   wish: true }
  ];
  var QUICK_OPT = [
    { id: 'new',  emoji: '✨', label: '오늘 신규', test: function (it) { return !!it.is_new; } },
    { id: 'dday', emoji: '⏰', label: '오늘 마감', test: isTodayEnd }
  ];
  function quickList() {
    var out = [];
    QUICK_OPT.forEach(function (q) { if (DATA && DATA.items.some(q.test)) out.push(q); });
    return out.concat(QUICK_BASE);
  }
  function quickInfo(id) {
    if (!id) return null;
    var all = QUICK_OPT.concat(QUICK_BASE);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function matchQuickMode(it, mode) {
    if (!mode) return true;
    var q = quickInfo(mode);
    if (!q) return true;
    if (q.wish) return WISH.has(itemId(it));
    return q.test(it);
  }
  function renderQRow() {
    var box = $('qRow');
    if (!box) return;
    box.innerHTML = '';
    quickList().forEach(function (q) {
      var b = el('button', 'sit-chip q-chip q-' + q.id + (state.qmode === q.id ? ' is-on' : ''));
      b.type = 'button';
      b.setAttribute('aria-pressed', state.qmode === q.id ? 'true' : 'false');
      b.innerHTML = '<span class="sit-emoji" aria-hidden="true">' + q.emoji + '</span>' + esc(q.label) +
        ' <b class="qcnt" data-qcnt="' + q.id + '">0</b>';
      b.addEventListener('click', function () {
        state.qmode = (state.qmode === q.id) ? '' : q.id;
        state.sit = '';
        state.mall = '';
        renderSitRow();
        renderQRow();
        renderChips();
        renderHalls();
        renderSearch(true);
        setActive('lobby');
      });
      box.appendChild(b);
    });
    updateQuickCounts();
  }
  function updateQuickCounts() {
    if (!DATA) return;
    var pool = uniqueProductItems();
    QUICK_OPT.concat(QUICK_BASE).forEach(function (q) {
      var n = q.wish ? wishCount() : pool.filter(q.test).length;
      document.querySelectorAll('[data-qcnt="' + q.id + '"]').forEach(function (b) { b.textContent = n; });
    });
    var cpc = $('cpCountChip');
    if (cpc) cpc.textContent = cpItems().length;
    var msc = $('msCountChip');
    if (msc) msc.textContent = msItems().length;
  }
  function dayUTC(y, mo, d) { return Date.UTC(y, mo - 1, d); }
  function toDay(s) {
    var m = String(s || '').match(/(\d{4})\s*[.\-\/]\s*(\d{1,2})\s*[.\-\/]\s*(\d{1,2})/);
    return m ? dayUTC(+m[1], +m[2], +m[3]) : null;
  }
  function endDay(it) {
    if (!it) return null;
    var u = it.until ? toDay(it.until) : null;
    if (u != null) return u;
    var p = it.period || '';
    if (!p) return null;
    var re = /(\d{4})\s*[.\-\/]\s*(\d{1,2})\s*[.\-\/]\s*(\d{1,2})/g, m, last = null;
    while ((m = re.exec(p))) last = m;
    if (last) return dayUTC(+last[1], +last[2], +last[3]);
    var re2 = /(\d{1,2})\s*\/\s*(\d{1,2})/g; last = null;
    while ((m = re2.exec(p))) last = m;
    if (last) return dayUTC(new Date().getFullYear(), +last[1], +last[2]);
    return null;
  }
  function ddayOf(it) {
    var e = endDay(it);
    if (e == null) return null;
    var n = new Date();
    return Math.round((e - dayUTC(n.getFullYear(), n.getMonth() + 1, n.getDate())) / 86400000);
  }
  function normKey(s) { return String(s || '').replace(/[^0-9a-zA-Z가-힣]/g, '').toLowerCase(); }
  function sitMatch(it, sit) {
    var name = it.name || '', cat = it.category || '', mall = it.mall || '';
    var hay = name + ' ' + (it.tag || '') + ' ' + (it.note || '');
    if (sit === 'gift') {
      return mall === '카카오' || cat === '선물·잡화' || /선물/.test(hay) ||
        (mall === '무신사' && cat === '잡화') ||
        (cat === '도서·문구' && (mall === '교보문고' || mall === '예스24')) ||
        /닌텐도|레고/.test(hay);
    }
    if (sit === 'living') return ['생활용품', '가전', '가구·침구', '식품·간식', '건강식품', '골드박스', '생활', '육아'].indexOf(cat) > -1;
    if (sit === 'travel') return cat === '여행' || ['마이리얼트립', '아고다', '야놀자', '여기어때', '트립닷컴', '클룩', '케이케이데이'].indexOf(mall) > -1;
    if (sit === 'beauty') return ['스킨케어', '메이크업', '헤어·바디', '클렌징', '아우터', '팬츠', '니트·가디건', '잡화', '기획전', '슬랙스', '니트'].indexOf(cat) > -1;
    if (sit === 'ending') { var d = ddayOf(it); return d != null && d >= 0 && d <= 14; }
    return true;
  }
  function cloneIt(it) { var o = {}; for (var k in it) if (Object.prototype.hasOwnProperty.call(it, k)) o[k] = it[k]; return o; }
  /* 마감 임박: 같은 링크로 이벤트와 상품이 겹치면 이벤트(마감일 배지)만 남긴다 */
  function sitPool() {
    var all = searchPool();
    if (state.sit !== 'ending') return all;
    var evs = (DATA.events || []).map(function (ev) { return { url: ev.url, key: normKey(ev.title) }; });
    return all.filter(function (it) {
      if (it._ev) return true;
      var k = normKey(it.name);
      for (var i = 0; i < evs.length; i++) {
        if (evs[i].url === it.url && evs[i].key && k.indexOf(evs[i].key) === 0) return false;
      }
      return true;
    });
  }
  /* 빠른 조건 + 상황별 칩이 둘 다 켜졌을 때도 함께 적용된다 (UI상으로는 서로 교체) */
  function quickPool() {
    return state.sit ? sitPool().filter(function (it) { return sitMatch(it, state.sit); }) : searchPool();
  }

  function itemHay(it) {
    var f = DATA.floors.filter(function (x) { return x.id === it.floor; })[0];
    return (it.name + ' ' + (it.tag || '') + ' ' + it.mall + ' ' + (it.category || '') + ' ' +
      (it.via || '') + ' ' + it.floor + ' ' + (it.note || '') + ' ' +
      (it.price_label || '') + ' ' + (it.brand || '') + ' ' + (it.coupang_cat || '') + ' ' +
      (it.badge || '') + ' ' + ((it.tags || []).join(' ')) + ' ' + (it.reason || '') + ' ' +
      (EXTRA_HALLS[it.floor] ? EXTRA_HALLS[it.floor].label : '') + ' ' +
      (f ? f.name + ' ' + f.sub : '')).toLowerCase();
  }
  function matchItem(it, q) {
    if (state.mall && it.mall !== state.mall) return false;
    if (!q) return true;
    var hay = itemHay(it);
    return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  }

  function renderSearch(scroll) {
    var q = state.q.trim();
    if (!q && !state.mall && !state.sit && !state.qmode) { setMode(false); return; }
    var base = quickPool();
    if (state.qmode) base = base.filter(function (it) { return matchQuickMode(it, state.qmode); });
    var hits = base.filter(function (it) { return matchItem(it, q); });
    var seen = {};
    hits = hits.filter(function (it) {
      var k = state.qmode === 'wish' ? itemId(it) : (it.name + '|' + it.url);
      if (seen[k]) return false;
      seen[k] = 1;
      return true;
    });
    if (state.sit === 'ending') {
      hits = hits.map(function (it) {
        var d = ddayOf(it);
        var o = cloneIt(it);
        o.period = (d == null) ? '' : ('D-' + d + ' 마감');
        o._dd = (d == null) ? 9999 : d;
        return o;
      }).sort(function (a, b) { return a._dd - b._dd; });
    }
    setMode(true);
    var sit = sitInfo(state.sit);
    var qi = quickInfo(state.qmode);
    var title;
    if (q) title = '“' + q + '” 검색 결과' + (sit ? ' · ' + sit.label : (qi ? ' · ' + qi.emoji + ' ' + qi.label : ''));
    else if (sit) title = sit.emoji + ' ' + sit.label;
    else if (qi) title = qi.emoji + ' ' + qi.label;
    else title = state.mall + ' 상품';
    var total = hits.length;
    var sig = [q, state.mall, state.sit, state.qmode].join('|');
    if (state.resultSig !== sig) { state.resultSig = sig; state.resultShown = RESULT_PAGE; }
    var slice = hits.slice(0, state.resultShown);
    $('result-title').textContent = title;
    $('result-count').textContent = total + '개' +
      (state.mall && (q || sit || qi) ? ' · ' + state.mall : '') +
      (state.sit === 'ending' ? ' · 마감 빠른 순' : '');
    var html;
    if (state.sit === 'ending' || state.qmode === 'wish') {
      /* 마감 임박은 D-day 순, 찜한 상품은 찜한 것만 — 사진 유무와 상관없이 같은 카드로 진열한다 */
      html = slice.map(function (it) { return showcaseHTML(it, true); }).join('');
    } else {
      var ph = slice.filter(function (i) { return i.img; });
      var pl = slice.filter(function (i) { return !i.img; });
      html = ph.map(function (it) { return showcaseHTML(it, true); }).join('');
      if (pl.length) {
        html += '<div class="counter-list" style="grid-column:1/-1;margin-top:2px">' +
          pl.map(counterHTML).join('') + '</div>';
      }
    }
    $('result-grid').innerHTML = html;
    var rm = $('result-more');
    if (rm) {
      if (total > slice.length) {
        rm.hidden = false;
        rm.textContent = '더 보기 +' + Math.min(RESULT_PAGE, total - slice.length) + ' (' + slice.length + '/' + total + ')';
      } else { rm.hidden = true; }
    }
    var emptyBox = $('result-empty');
    if (emptyBox) {
      emptyBox.hidden = total > 0;
      emptyBox.textContent = (state.qmode === 'wish' && !q)
        ? '아직 찜한 상품이 없어요. 상품 카드 왼쪽 위 ♡를 눌러 담아 보세요.'
        : (state.qmode === 'free' && !q
          ? '지금 조건에 맞는 무료 자료가 없어요.'
          : '조건에 맞는 상품이 없어요. 다른 단어로 찾아보세요.');
    }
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
    var greet = String(staff.hello[state.greet++ % staff.hello.length]).replace('{count}', DATA ? allProductItems().length : '');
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
    var qrec = quickFilterRec(kind);
    if (qrec) return qrec;
    var byFloor = function (f) { return rateSort(all.filter(function (i) { return i.floor === f; })); };
    var byMall = function (m) { return rateSort(all.filter(function (i) { return i.mall === m; })); };
    var byCat = function () {
      var cs = Array.prototype.slice.call(arguments);
      return rateSort(all.filter(function (i) { return cs.indexOf(i.category) > -1; }));
    };

    if (kind === 'event') {
      return { say: '🎪 이벤트홀에 열린 이번 주 세일전·기획전이에요. 카드를 누르면 바로 이동하고, 층 버튼을 누르면 그 매장으로 모셔다 드려요.',
        items: pick(eventItems(), 8) };
    }
    if (kind === 'cp_hall') {
      var gold = cpItems().filter(function (i) { return i.goldbox; });
      var pop = cpItems().filter(function (i) { return i.popular && !i.goldbox; });
      return { say: '🚀 <b>쿠팡 특가관</b>에는 오늘 골드박스 ' + gold.length + '선과 로켓배송 특가 ' + cpItems().length + '선이 있어요. 아래 <b>쿠팡 특가관</b> 버튼을 누르면 한 번에 볼 수 있어요.',
        items: pick(gold.concat(pop), 6) };
    }
    if (kind === 'ms_hall') {
      return { say: '🖤 <b>무신사관</b>에는 무신사 스탠다드 겨울 시즌오프 ' + msItems().length + '선이 있어요. 할인 폭 큰 것부터 골라 봤어요.',
        items: pick(rateSort(msItems()), 6) };
    }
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
    if (kind === 'goldbox') {
      return { say: '골드박스는 B1F 행사장에 있어요. 오늘 제일 크게 빠진 것들입니다.',
        items: pick(byCat('골드박스')) };
    }
    if (kind === 'food') {
      return { say: '간편식·건강식품은 B1F 식품·핫딜관이에요. 박스로 사야 싸요.',
        items: pick(byCat('식품·간식', '건강식품')) };
    }
    if (kind === 'kids') {
      return { say: '육아용품과 아동복은 3F 키즈·유아관에 나눠 뒀어요. 턱받이·물티슈·기저귀 위주입니다.',
        items: pick(byCat('육아용품', '아동복')) };
    }
    if (kind === 'toys') {
      return { say: '유아완구는 3F 앞쪽에 모았어요. 조카 선물로도 좋아요.',
        items: pick(byCat('유아완구')) };
    }
    if (kind === 'book') {
      return { say: '도서·문구는 3F 한쪽에, 무료 워크지는 5F에 있어요. 둘 다 모아 봤어요.',
        items: pick(byCat('도서·문구').concat(byMall('리틀리'))) };
    }
    if (kind === 'skin') {
      return { say: '1F 스킨케어 코너에서 보습·진정 라인만 추렸어요. 건조한 날 제일 많이 나가요.',
        items: pick(byCat('스킨케어')) };
    }
    if (kind === 'makeup') {
      return { say: '메이크업 코너예요. 쿠션·마스카라처럼 손이 자주 가는 것부터 보여 드릴게요.',
        items: pick(byCat('메이크업')) };
    }
    if (kind === 'hair') {
      return { say: '헤어·바디와 클렌징이에요. 샴푸·트리트먼트는 큰 용량이 남이에요.',
        items: pick(byCat('헤어·바디', '클렌징')) };
    }
    if (kind === 'beauty') {
      var ol = byMall('올리브영');
      return { say: '올영 어워즈 12선은 1F 뷰티관에 있어요. 스킨케어부터 보실까요?',
        items: pick(ol) };
    }
    if (kind === 'travel') {
      return { say: '겨울 호캉스는 마이리얼트립 숙소·티켓으로 준비했어요. 4F 여행 코너에서 보세요.',
        items: pick(byCat('여행')) };
    }
    if (kind === 'free') {
      var free = all.filter(function (i) { return i.mall === '리틀리' || (i.price === 0 || i.price_label === '무료'); });
      return { say: '무료로 바로 받으실 수 있는 워크지예요. 5F 문화센터에서 인쇄해서 쓰시면 됩니다.',
        items: pick(free) };
    }
    if (kind === 'kmong') {
      return { say: '제가 만든 실무 템플릿이에요. 5F 문화센터에서 바로 보실 수 있어요.',
        items: pick(byMall('크몽')) };
    }
    if (kind === 'living') {
      return { say: '생활용품은 4F에 모았어요. 세제·주방은 묶음이 싸요.', items: pick(byCat('생활용품')) };
    }
    if (kind === 'appliance') {
      return { say: '가전과 침구는 4F 뒤쪽이에요. 큰 건 방문설치 여부를 확인하세요.',
        items: pick(byCat('가전', '가구·침구')) };
    }
    if (kind === 'stationery') {
      return { say: '문구·학용품은 3F 도서·문구 코너에 있어요.', items: pick(byCat('도서·문구')) };
    }
    if (kind === 'outer') {
      return { say: '겨울 아우터만 따로 봤어요. 2F 아우터 코너, 후기 많은 순입니다.',
        items: pick(byCat('아우터')) };
    }
    if (kind === 'pants') {
      return { say: '팬츠는 핏이 중요하니 후기 많은 것부터 보여 드릴게요.',
        items: pick(byCat('팬츠')) };
    }
    if (kind === 'knit') {
      return { say: '니트·가디건은 2F 안쪽에 있어요. 겨울엔 이 코너가 제일 붐벼요.',
        items: pick(byCat('니트·가디건')) };
    }
    /* ── 2026-12-19 점원 상황별 시나리오 ── */
    if (kind === 'budget_10k') {
      return { say: '1만 원 이하로 실패 확률 낮은 알짜만 골랐어요. 부담 없이 하나 담아 보세요.',
        items: pick(rateSort(all.filter(function (i) { return i.price > 0 && i.price <= 10000; }))) };
    }
    if (kind === 'today_end') {
      var pool = searchPool();
      /* 상품과 이벤트가 같은 링크로 겹치면 한 번만 */
      var seenUrl = {};
      var uniq = pool.filter(function (i) {
        var k = i.url || i.name;
        if (seenUrl[k]) return false;
        seenUrl[k] = 1;
        return true;
      });
      var todayEnd = uniq.filter(function (i) { return ddayOf(i) === 0; });
      if (todayEnd.length) {
        return { say: '오늘 자정 전에 끝나는 마감딜이에요. 필요한 건 바로 확인하세요.', items: pick(todayEnd) };
      }
      var soon = uniq.filter(function (i) { var d = ddayOf(i); return d != null && d > 0; })
        .sort(function (a, b) { return ddayOf(a) - ddayOf(b); });
      return { say: '오늘 자정에 끝나는 딜은 아직 없어요. 대신 <b>마감이 가장 가까운 딜</b>부터 모았어요.', items: pick(soon) };
    }
    if (kind === 'free_kit' || kind === 'free_work') {
      return { say: kind === 'free_work'
          ? '인쇄 1분이면 끝나는 무료 워크지예요. 5F 문화센터에서 결제 없이 바로 받아 가세요.'
          : '결제 없이 바로 챙길 수 있는 무료 자료와 혜택이에요. 5F 문화센터에서 인쇄해서 쓰시면 돼요.',
        items: pick(all.filter(isFreeItem)) };
    }
    if (kind === 'calc_tip') {
      return { say: '단가나 카드·페이 체감가가 헷갈리면 <a href="../../" target="_blank" rel="noopener"><b>정산 계산기</b></a>에서 바로 계산해 보세요. 배송비·쿠폰까지 넣어야 실제 체감가가 보여요.',
        items: [] };
    }
    if (kind === 'stockpile') {
      return { say: '한 달 치로 쟁여 두기 좋은 식품·생필품 중 할인 폭 큰 것부터 모았어요. 박스 단위가 단가가 제일 싸요.',
        items: pick(rateSort(all.filter(function (i) {
          return (i.floor === 'B1F' || i.category === '생활용품') && (i.rate || 0) >= 30;
        }))) };
    }
    if (kind === 'single_food') {
      return { say: '자취·맞벌이 집에 딱 맞는 간편식이에요. 박스로 사야 단가가 싸요.',
        items: pick(rateSort(all.filter(function (i) {
          return i.floor === 'B1F' && (i.category === '식품·간식' || /비비고|햇반|컵반|밀키트|간편식/.test(i.name || ''));
        }))) };
    }
    if (kind === 'big_sale') {
      return { say: '오늘 반값 이상으로 떨어진 것만 모았어요. 마감되기 전에 확인하세요.',
        items: pick(rateSort(all.filter(function (i) { return i.price > 0 && (i.rate || 0) >= 50; }))) };
    }
    if (kind === 'dry_skin') {
      return { say: '건조한 겨울에 많이 나가는 보습·수분 라인이에요. 피부 고민 말씀해 주시면 더 골라 드릴게요.',
        items: pick(rateSort(all.filter(function (i) {
          return i.category === '스킨케어' || /보습|수분|크림|세럼|토너|로션|앰플|립밤/.test(i.name || '');
        }))) };
    }
    if (kind === 'gift_20k') {
      return { say: '받는 사람도 주는 사람도 부담 없는 1~2만 원대 선물이에요.',
        items: pick(rateSort(all.filter(function (i) {
          return (i.mall === '카카오' || i.category === '선물·잡화') && i.price >= 10000 && i.price <= 25000;
        }))) };
    }
    if (kind === 'award_pick') {
      return { say: '올영 어워즈·베스트셀러처럼 실패 확률 낮은 것만 모았어요. 후기가 많은 순이에요.',
        items: pick(rateSort(all.filter(function (i) {
          return i.price > 0 && /어워즈|베스트|랭킹/.test((i.name || '') + ' ' + (i.tag || '') + ' ' + (i.category || ''));
        }))) };
    }
    if (kind === 'cold_wave') {
      return { say: '한파 출근룩으로 입기 좋은 아우터예요. 할인 폭 큰 것부터 골랐어요.',
        items: pick(rateSort(all.filter(function (i) {
          return i.category === '아우터' && ((i.rate || 0) >= 30 || i.hot);
        }))) };
    }
    if (kind === 'value_knit') {
      return { say: '5만 원 이하 데일리 니트·가디건이에요. 매일 입기 좋은 기본 색부터 보세요.',
        items: pick(rateSort(all.filter(function (i) {
          return i.category === '니트·가디건' && i.price > 0 && i.price <= 50000;
        }))) };
    }
    if (kind === 'season_off') {
      var off50 = all.filter(function (i) { return i.floor === '2F' && (i.rate || 0) >= 50; });
      var off35 = all.filter(function (i) { return i.floor === '2F' && (i.rate || 0) >= 35 && (i.rate || 0) < 50; });
      return { say: '시즌오프 막차예요. 2층에서 할인 폭 큰 것부터 골랐어요.',
        items: pick(rateSort(off50).concat(rateSort(off35))) };
    }
    if (kind === 'weekend_kids') {
      return { say: '주말에 아이랑 집에서 놀기 좋은 완구·놀이 자료예요. 3층 키즈관에서 골랐어요.',
        items: pick(rateSort(all.filter(function (i) {
          return i.floor === '3F' && (['유아완구', '도서·문구', '키즈·체험'].indexOf(i.category) > -1 ||
            /보드게임|워크지|클레이|크레용|스케치북|루빅큐브|요요|오볼/.test(i.name || ''));
        }))) };
    }
    if (kind === 'daycare') {
      return { say: '등원·육아에 매일 쓰는 필수템이에요. 3층 육아용품 코너에서 골랐어요.',
        items: pick(rateSort(all.filter(function (i) {
          return i.floor === '3F' && (['육아용품', '아동복'].indexOf(i.category) > -1 ||
            /물티슈|턱받이|기저귀|로션|칫솔|손수건|타이즈|바디워시|치발기/.test(i.name || ''));
        }))) };
    }
    if (kind === 'winter_home') {
      return { say: '겨울 난방·침구 교체 후보예요. 설치·배송 조건을 결제 전에 확인하세요.',
        items: pick(rateSort(all.filter(function (i) {
          return i.floor === '4F' && (i.category === '가구·침구' || /침구|이불|전기요|가습기|난방|온풍기|히터|에어써큘|매트/.test(i.name || ''));
        }))) };
    }
    if (kind === 'weekend_trip') {
      return { say: '이번 달 호캉스·티켓 특가예요. 4F 여행 코너에서 날짜별로 확인하세요.',
        items: pick(rateSort(all.filter(function (i) { return i.floor === '4F' && i.category === '여행'; }))) };
    }
    if (kind === 'big_check') {
      return { say: '대형 가전은 <b>① 방문설치 무료 여부 ② 폐가전 수거 ③ 카드 추가할인</b>만 결제 전에 확인하세요.',
        items: pick(rateSort(all.filter(function (i) {
          return i.floor === '4F' && (i.category === '가전' || /가전|세탁기|밥솥|청소기|냉장고|건조기|인덕션|에어컨/.test(i.name || ''));
        }))) };
    }
    if (kind === 'mom_eng') {
      return { say: '엄마표 영어·한글 자료예요. 무료 워크지부터 인쇄해서 써 보세요.',
        items: pick(all.filter(function (i) {
          return i.floor === '5F' && /영어|한글|독후|그림책|파닉스|알파벳|엄마표/.test((i.name || '') + ' ' + (i.tag || '') + ' ' + (i.category || ''));
        })) };
    }
    if (kind === 'money_play') {
      var eco = all.filter(function (i) {
        return i.floor === '5F' && /경제|용돈|저금|화폐|동전|시장놀이/.test((i.name || '') + ' ' + (i.tag || '') + ' ' + (i.category || ''));
      });
      var freeRest = all.filter(function (i) { return i.floor === '5F' && isFreeItem(i); });
      return { say: '5~7세 첫 경제놀이 워크지예요. 무료로 바로 받고, 다른 무료 워크지도 함께 둘러보세요.',
        items: pick(eco.concat(freeRest)) };
    }
    if (kind === 'work_tpl') {
      return { say: '일 줄여 주는 실무 템플릿·클래스예요. 5F 문화센터에서 바로 보실 수 있어요.',
        items: pick(all.filter(function (i) {
          return i.mall === '크몽' || i.category === '템플릿·클래스' ||
            /템플릿|엑셀|노션|PPT|자동화/.test((i.name || '') + ' ' + (i.tag || ''));
        })) };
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
        ? '<img loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.remove()" src="' + esc(it.img) + '" alt="">'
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
        '<button type="button" class="cg-go" data-go="' + esc(it.floor) + '">' + esc(floorTag(it.floor)) + ' ›</button>' +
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
    var hits = pick(searchPool().filter(function (it) {
      var hay = itemHay(it);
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

  /* ── 🚀 쿠팡 특가관 · 🖤 무신사관 (2026-12-19 통합 전용관) ───────────── */
  var CP_PAGE = 12;
  var RESULT_PAGE = 48;

  function shortUpd(s) {
    var m = String(s || '').match(/(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}:\d{2})/);
    if (m) return (+m[2]) + '.' + (+m[3]) + ' ' + m[4];
    var m2 = String(s || '').match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m2) return (+m2[2]) + '.' + (+m2[3]);
    return s || '';
  }
  function inCpCat(it, cat) {
    if (!cat || cat === '전체') return true;
    if (cat === '골드박스') return !!it.goldbox;
    if (cat === '인기템') return !!it.popular;
    if (cat === '릴스 추천템') return !!it.reel_no;
    return it.cat === cat;
  }
  function cpFiltered() {
    if (state.mall && state.mall !== '쿠팡') return [];
    var cat = state.cpCat || '전체';
    if (cat === '릴스 추천템') return cpReels();
    return cpItems().filter(function (it) { return inCpCat(it, cat); });
  }
  function cpCatCount(cat) {
    if (state.mall && state.mall !== '쿠팡') return 0;
    if (cat === '전체') return cpItems().length;
    if (cat === '릴스 추천템') return cpReels().length;
    return cpItems().filter(function (it) { return inCpCat(it, cat); }).length;
  }
  function msFiltered() {
    if (state.mall && state.mall !== '무신사') return [];
    var arr = msItems();
    if (state.msCat && state.msCat !== '전체') arr = arr.filter(function (it) { return it.category === state.msCat; });
    if (state.msWomen) arr = arr.filter(function (it) { return (it.tags || []).indexOf('우먼즈') > -1; });
    return arr;
  }
  function msCatCount(cat) {
    if (state.mall && state.mall !== '무신사') return 0;
    if (!cat || cat === '전체') return msItems().length;
    return msItems().filter(function (it) { return it.category === cat; }).length;
  }

  function cpHallHTML() {
    var cpd = cpData();
    if (!cpd.items || !cpd.items.length) return '';
    var cats = (cpd.categories && cpd.categories.length ? cpd.categories : ['전체', '골드박스', '육아', '생활', '다이어트', '인기템']).slice();
    if (cpReels().length && cats.indexOf('릴스 추천템') < 0) cats.push('릴스 추천템');
    if (cats.indexOf(state.cpCat) < 0) state.cpCat = '전체';
    var list = cpFiltered();
    var shown = Math.min(state.cpShown || CP_PAGE, list.length);
    var chips = cats.map(function (c) {
      var n = cpCatCount(c);
      var label = c === '릴스 추천템' ? '🎬 릴스 추천템' : c;
      return '<button type="button" class="hcat cp-hcat' + (c === state.cpCat ? ' is-on' : '') + '" data-cpcat="' + esc(c) + '" aria-pressed="' + (c === state.cpCat ? 'true' : 'false') + '">' + esc(label) + ' ' + n + '</button>';
    }).join('');
    var gates = (cpd.gateways || []).map(function (g) {
      return '<a class="cp-gate-chip" href="' + esc(g.url) + '" target="_blank" rel="noopener sponsored nofollow">' + esc(g.label) + ' <i aria-hidden="true">↗</i></a>';
    }).join('');
    var grid = list.slice(0, shown).map(function (it) { return showcaseHTML(it, false); }).join('');
    var empty = list.length ? '' : '<p class="empty">' + (state.mall && state.mall !== '쿠팡' ? '고른 제휴몰에는 쿠팡 특가가 없어요. 전체 몰로 돌아가 보세요.' : '지금 보여 드릴 쿠팡 특가가 없어요.') + '</p>';
    var moreBtn = list.length > shown
      ? '<button type="button" class="more solid" id="cpMore">더 보기 +' + Math.min(CP_PAGE, list.length - shown) + ' (' + shown + '/' + list.length + ')</button>'
      : '';
    var lessBtn = '<button type="button" class="more light" id="cpLess"' + (shown > CP_PAGE ? '' : ' hidden') + '>접기</button>';
    var upd = cpd.updated_at || '';
    return '<section class="hall hall-cp" id="f-CP" data-floor="CP" aria-label="🚀 쿠팡 특가관 — 쿠팡 파트너스 특가">' +
      '<div class="hall-stage">' +
        '<div class="hall-head">' +
          '<span class="hall-no">CP</span>' +
          '<div class="hall-name"><h2>🚀 쿠팡 특가관</h2>' +
            '<p>골드박스·로켓배송 오늘 특가 ' + cpItems().length + '선' + (upd ? ' · ' + esc(shortUpd(upd)) + ' 갱신' : '') + '</p></div>' +
          '<button type="button" class="hall-link" data-copylink="CP" aria-label="쿠팡 특가관 링크 복사"><span aria-hidden="true">🔗</span><em>링크 복사</em></button>' +
          '<span class="hall-count" id="cpHallCount">' + list.length + '개</span>' +
        '</div>' +
        '<div class="hall-led"></div>' +
        '<p class="hall-desc">쿠팡에서 지금 많이 나가는 <b>골드박스·로켓배송 특가</b>를 매일 아침 새로 받아 진열해요. 가격·재고는 쿠팡에서 실시간으로 바뀝니다.</p>' +
        '<div class="hall-cats" role="group" aria-label="쿠팡 특가 카테고리">' + chips + '</div>' +
        '<div class="hall-body">' +
          (gates ? '<div class="cp-gates"><span class="cp-gates-lab">쿠팡 바로가기</span><div class="cp-gates-row">' + gates + '</div></div>' : '') +
          '<div class="grid" id="cpGrid">' + grid + '</div>' + empty +
          '<div class="more-row">' + moreBtn + lessBtn + '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function msHallHTML() {
    var msd = msData();
    if (!msd.items || !msd.items.length) return '';
    var camp = msd.campaign || {};
    var cats = ['전체'];
    msItems().forEach(function (it) { if (it.category && cats.indexOf(it.category) < 0) cats.push(it.category); });
    if (cats.indexOf(state.msCat) < 0) state.msCat = '전체';
    var list = msFiltered();
    var womenN = msItems().filter(function (it) { return (it.tags || []).indexOf('우먼즈') > -1; }).length;
    var chips = cats.map(function (c) {
      return '<button type="button" class="hcat ms-hcat' + (c === state.msCat ? ' is-on' : '') + '" data-mscat="' + esc(c) + '" aria-pressed="' + (c === state.msCat ? 'true' : 'false') + '">' + esc(c) + ' ' + msCatCount(c) + '</button>';
    }).join('');
    if (womenN) {
      chips += '<button type="button" class="hcat ms-hcat' + (state.msWomen ? ' is-on' : '') + '" data-mswomen="1" aria-pressed="' + (state.msWomen ? 'true' : 'false') + '">우먼즈만 ' + womenN + '</button>';
    }
    var grid = list.map(function (it) { return showcaseHTML(it, false); }).join('');
    var empty = list.length ? '' : '<p class="empty">' + (state.mall && state.mall !== '무신사' ? '고른 제휴몰에는 무신사 상품이 없어요. 전체 몰로 돌아가 보세요.' : '조건에 맞는 무신사 상품이 없어요.') + '</p>';
    var allUrl = camp.allUrl || 'https://www.musinsa.com/campaign/mssp_26seasonoff/0';
    return '<section class="hall hall-ms" id="f-MS" data-floor="MS" aria-label="🖤 무신사관 — 무신사 큐레이터 추천샵">' +
      '<div class="hall-stage">' +
        '<div class="hall-head">' +
          '<span class="hall-no">MS</span>' +
          '<div class="hall-name"><h2>🖤 무신사관</h2>' +
            '<p>' + esc(camp.title || '무신사 큐레이터 추천샵') + (camp.period ? ' · ' + esc(camp.period) : '') + '</p></div>' +
          '<button type="button" class="hall-link" data-copylink="MS" aria-label="무신사관 링크 복사"><span aria-hidden="true">🔗</span><em>링크 복사</em></button>' +
          '<span class="hall-count" id="msCount">' + list.length + '개</span>' +
        '</div>' +
        '<div class="hall-led"></div>' +
        '<p class="hall-desc">' + esc(camp.title || '무신사 스탠다드 겨울 시즌오프') + (camp.headline ? ' — <b>' + esc(camp.headline) + '</b>' : '') + '. 아우터·슬랙스·니트 인기순으로 골랐어요.</p>' +
        '<div class="ms-cta-row"><a class="ms-cta" href="' + esc(allUrl) + '" target="_blank" rel="noopener sponsored nofollow">전체 시즌오프 보기 <i aria-hidden="true">↗</i></a></div>' +
        '<div class="hall-cats" role="group" aria-label="무신사 카테고리">' + chips + '</div>' +
        '<div class="hall-body">' +
          '<div class="grid" id="msGrid">' + grid + '</div>' + empty +
          '<div class="more-row"><a class="more light" href="../../musinsa/">무신사 추천샵 전체 페이지 →</a></div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function renderExtraHalls() {
    var box = $('extraHalls');
    if (!box) return;
    box.innerHTML = cpHallHTML() + msHallHTML();
  }
  function rerenderExtra(fid) {
    var y = window.pageYOffset;
    renderExtraHalls();
    window.scrollTo(0, y);
    setActive(fid);
  }
  function paintCpGrid() {
    var grid = $('cpGrid');
    if (!grid) return;
    var list = cpFiltered();
    var shown = Math.min(state.cpShown || CP_PAGE, list.length);
    grid.innerHTML = list.slice(0, shown).map(function (it) { return showcaseHTML(it, false); }).join('');
    var cnt = $('cpHallCount');
    if (cnt) cnt.textContent = list.length + '개';
    var more = $('cpMore');
    if (more) {
      if (list.length > shown) {
        more.hidden = false;
        more.textContent = '더 보기 +' + Math.min(CP_PAGE, list.length - shown) + ' (' + shown + '/' + list.length + ')';
      } else { more.hidden = true; }
    }
    var less = $('cpLess');
    if (less) less.hidden = shown <= CP_PAGE;
  }

  /* ── 🎪 이벤트홀 · 홍보 현수막 · 할인코드 ───────────── */
  function ddayLabel(until) {
    if (!until) return '<span class="ev-dday is-open">진행 중</span>';
    var p = String(until).split('-');
    if (p.length < 3) return '<span class="ev-dday is-open">진행 중</span>';
    var tEnd = Date.UTC(+p[0], +p[1] - 1, +p[2]);
    var n = new Date();
    var tNow = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
    var d = Math.round((tEnd - tNow) / 86400000);
    if (isNaN(d)) return '<span class="ev-dday is-open">진행 중</span>';
    if (d < 0) return '<span class="ev-dday">종료</span>';
    if (d <= 3) return '<span class="ev-dday is-soon">D-' + d + '</span>';
    return '<span class="ev-dday">D-' + d + '</span>';
  }

  function shortPeriod(ev) {
    var p = String(ev.period || '').trim();
    var m = p.match(/^(\d{4})\.(\d{1,2})\.(\d{1,2})\s*~\s*(\d{4})\.(\d{1,2})\.(\d{1,2})$/);
    if (m) {
      return (+m[2]) + '.' + (+m[3]) + ' ~ ' +
        (m[1] === m[4] ? '' : '’' + m[4].slice(2) + '.') + (+m[5]) + '.' + (+m[6]);
    }
    if (!p || p === '진행 중') return '';
    return p;
  }

  function renderEvents() {
    var track = $('evTrack');
    if (!track || !DATA.events) return;
    track.innerHTML = DATA.events.map(function (ev) {
      var st = MALL_STYLE[ev.mall] || { color: '#C9A66B', mark: (ev.mall || '?').charAt(0) };
      var chip = ev.badge || ev.kicker || '';
      var per = shortPeriod(ev);
      return '<a class="ev-card" href="' + esc(ev.url) + '" target="_blank" rel="noopener sponsored" style="--ec:' + st.color + '">' +
        '<span class="ev-top">' +
          '<span class="ev-logo">' + mallIconHTML(ev.mall, st.mark || (ev.mall || '?').charAt(0)) + '</span>' +
          '<span class="ev-mall">' + esc(ev.mall) + '</span>' +
          ddayLabel(ev.until) +
        '</span>' +
        '<span class="ev-title">' + esc(ev.title) + '</span>' +
        (ev.desc ? '<span class="ev-desc">' + esc(ev.desc) + '</span>' : '') +
        '<span class="ev-foot">' +
          (chip ? '<span class="ev-badge">' + esc(chip) + '</span>' : '') +
          (per ? '<span class="ev-period">' + esc(per) + '</span>' : '') +
          '<span class="ev-go">' + (/할인코드/.test((ev.title || '') + ' ' + (ev.badge || '')) ? '코드 확인' : '혜택 확인') + ' →</span>' +
        '</span>' +
      '</a>';
    }).join('');
    var c = $('evCount');
    if (c) c.textContent = DATA.events.length + '개';
    var pos = $('evPos'), prog = $('evProg');
    function paint() {
      var cards = track.querySelectorAll('.ev-card');
      if (!cards.length) return;
      var tr = track.getBoundingClientRect();
      var mid = tr.left + tr.width / 2, best = 0, dist = 1e9;
      for (var i = 0; i < cards.length; i++) {
        var r = cards[i].getBoundingClientRect();
        var dd = Math.abs((r.left + r.right) / 2 - mid);
        if (dd < dist) { dist = dd; best = i; }
      }
      if (pos) pos.textContent = (best + 1) + ' / ' + cards.length;
      if (prog) prog.style.width = Math.max(6, Math.round(((best + 1) / cards.length) * 100)) + '%';
    }
    track._paint = paint;
    if (!track._evBound) {
      track._evBound = true;
      track.addEventListener('scroll', function () {
        if (track._raf) cancelAnimationFrame(track._raf);
        track._raf = requestAnimationFrame(paint);
      }, { passive: true });
      window.addEventListener('resize', function () { paint(); });
    }
    requestAnimationFrame(paint);
  }

  function renderCoupons() {
    var box = $('cpList');
    if (!box || !DATA.coupons) return;
    var codeCnt = 0, codeList = [];
    box.innerHTML = DATA.coupons.map(function (c) {
      /* 할인코드 카드 1장 = 대표 코드 1개 — 복사하고 바로 이동 (카드는 기본 접힘 바 안에) */
      var code = (c.codes && c.codes[0]) || null;
      if (code) { codeCnt++; codeList.push(code[1]); }
      var codeHtml = code ? '<div class="cp-code">' +
          '<button type="button" class="cp-btn" data-copy="' + esc(code[1]) + '"><b>' + esc(code[1]) + '</b><i>복사</i></button>' +
          '<span class="cp-cond">' + esc(code[0]) + '</span>' +
        '</div>' : '';
      var cta = code
        ? '<a class="cp-cta" href="' + esc(c.url) + '" target="_blank" rel="noopener sponsored" data-copy-go="' + esc(code[1]) + '">' +
            '<span>코드 복사 후 이동</span><b aria-hidden="true">→</b></a>'
        : '<a class="cp-cta" href="' + esc(c.url) + '" target="_blank" rel="noopener sponsored">' +
            '<span>할인가 확인</span><b aria-hidden="true">→</b></a>';
      return '<div class="cp-card" data-code-id="' + esc(code ? code[1] : c.id) + '">' +
        '<a class="cp-head" href="' + esc(c.url) + '" target="_blank" rel="noopener sponsored">' +
          '<span class="cp-mall">' + esc(c.mall) + '</span>' +
          '<span class="cp-name">' + esc(c.title) + '</span>' +
          '<span class="cp-go" aria-hidden="true">›</span>' +
        '</a>' +
        codeHtml + cta +
        '<p class="cp-note">' + esc(c.period || '') + (c.note ? ' · ' + esc(c.note) : '') + '</p>' +
      '</div>';
    }).join('');
    var cnt = $('cpCount');
    if (cnt) cnt.textContent = codeCnt + '종';
    var bc = $('cpBarCodes');
    if (bc) bc.textContent = codeList.join(' · ');
    /* 2027-01-02: 끝난 할인코드를 내리면 0종일 때 빈 '할인코드' 바를 숨긴다 */
    if (!DATA.coupons.length) { var cw = $('cpWrap'); if (cw) cw.style.display = 'none'; }
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2400);
  }
  function fallbackCopy(code) {
    try {
      var ta = document.createElement('textarea');
      ta.value = code; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); document.body.removeChild(ta);
    } catch (e) {}
  }
  function copyRaw(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(function () { fallbackCopy(code); });
    } else { fallbackCopy(code); }
  }

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }

  /* 내 장바구니 친구한테 보내기 — 상품명·가격·링크를 깔끔하게 (2026-12-22) */
  function wishListText() {
    var all = searchPool().filter(function (it) { return WISH.has(itemId(it)); });
    if (!all.length) return null;
    var lines = ['[꾸리딜 백화점] 내 장바구니 ' + all.length + '개'];
    all.forEach(function (it, i) {
      lines.push((i + 1) + '. ' + it.name + (it.price ? ' — ' + money(it.price) + '원' : ''));
      lines.push('   ' + it.url);
    });
    return { count: all.length, text: lines.join('\n') };
  }
  function sendWishList() {
    var wl = wishListText();
    if (!wl) { toast('아직 장바구니가 비었어요 — 상품 카드의 ♡를 눌러 담아 보세요'); return; }
    function done() { toast('장바구니 ' + wl.count + '개를 복사했어요 — 카톡에 붙여넣어 친구한테 보내세요'); }
    track('share_wish', { count: wl.count, from: FROM || 'direct' });
    if (navigator.share) {
      navigator.share({ title: '꾸리딜 백화점 내 장바구니 ' + wl.count + '개', text: wl.text })
        .then(function () { toast('장바구니 ' + wl.count + '개를 공유했어요'); }, function (err) {
          if (err && err.name === 'AbortError') return;
          copyText(wl.text, done);
        });
    } else { copyText(wl.text, done); }
  }

  /* 간편 공유하기 — 모바일 navigator.share, 미지원 시 현재 층 링크 복사 (2026-12-22) */
  function shareNow() {
    var fid = (state.current && state.current !== 'lobby') ? state.current : '';
    var url = shareUrl(fid);
    var label = fid ? (LIFT_LABEL[fid] || fid) : '';
    var n = DATA ? DATA.items.length : 0;
    var title = fid ? ('꾸리딜 백화점 · ' + label + ' 오늘의 특가') : ('꾸리딜 백화점 — 층별 ' + n + '선 · 오늘의 특가');
    var text = fid ? (label + ' — 꾸리딜 백화점에서 오늘 골라 둔 특가를 보세요') : ('꾸리딜 백화점 — 층별 오늘특가 ' + n + '선을 구경해 보세요');
    track('share', { floor: fid || 'lobby', from: FROM || 'direct' });
    function copied() { toast('링크 복사됨!'); }
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url })
        .then(function () { toast('공유 창을 열었어요'); }, function (err) {
          if (err && err.name === 'AbortError') return;
          copyText(url, copied);
        });
    } else { copyText(url, copied); }
  }

  function copyCode(btn) {
    var code = btn.getAttribute('data-copy') || '';
    function done() {
      btn.classList.add('is-copied');
      var i = btn.querySelector('i');
      if (i) i.textContent = '복사됨';
      toast(code + ' 복사됨 — 결제창에 붙여넣으세요');
      setTimeout(function () {
        btn.classList.remove('is-copied');
        if (i) i.textContent = '복사';
      }, 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done, function () { fallbackCopy(code); done(); });
    } else { fallbackCopy(code); done(); }
  }

  function renderPromo() {
    var track = $('promoTrack');
    if (!track || !DATA.promos) return;
    track.innerHTML = DATA.promos.map(function (p) {
      return '<a class="promo-card promo--' + esc(p.theme || 'wine') + '" href="' + esc(p.url) + '" target="_blank" rel="noopener sponsored">' +
        '<span class="promo-kick">' + esc(p.kicker || '') + '</span>' +
        '<span class="promo-stamp" aria-hidden="true">SALE</span>' +
        '<span class="promo-title">' + esc(p.title) + '</span>' +
        '<span class="promo-sub">' + esc(p.sub || '') + '</span>' +
        '<span class="promo-foot"><span class="promo-badge">' + esc(p.badge || '') + '</span>' +
          '<span class="promo-cta">' + esc(p.cta || '보기') + ' ›</span></span>' +
        '<span class="promo-emoji" aria-hidden="true">' + (p.emoji || '🎪') + '</span>' +
      '</a>';
    }).join('');

    var dots = $('promoDots');
    var cards = track.querySelectorAll('.promo-card');
    if (!dots) return;
    dots.innerHTML = Array.prototype.map.call(cards, function (c, i) {
      return '<button type="button" class="promo-dot' + (i === 0 ? ' is-on' : '') + '" data-dot="' + i + '" aria-label="' + (i + 1) + '번째 행사 배너"></button>';
    }).join('');

    var idx = 0, timer = null;
    function setDot(i) {
      dots.querySelectorAll('.promo-dot').forEach(function (d, n) { d.classList.toggle('is-on', n === i); });
    }
    function go(i) {
      if (!cards.length) return;
      idx = (i + cards.length) % cards.length;
      var c = cards[idx];
      var left = c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
      track.scrollTo({ left: Math.max(0, left), behavior: reduceMotion ? 'auto' : 'smooth' });
      setDot(idx);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() { stop(); if (!reduceMotion) timer = setInterval(function () { if (!document.hidden) go(idx + 1); }, 4800); }

    dots.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dot]');
      if (!b) return;
      go(parseInt(b.getAttribute('data-dot'), 10));
      start();
    });
    track.addEventListener('pointerdown', stop, { passive: true });
    track.addEventListener('scroll', function () {
      if (!cards.length) return;
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, dist = 1e9;
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i], cc = c.offsetLeft + c.offsetWidth / 2;
        var dd = Math.abs(cc - mid);
        if (dd < dist) { dist = dd; best = i; }
      }
      if (best !== idx) { idx = best; setDot(best); }
    }, { passive: true });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    setTimeout(function () { go(0); start(); }, 1500);
  }

  /* ── 이벤트 ─────────────────────────────── */
  function bind() {
    document.addEventListener('click', function (e) {
      var wb = e.target.closest('.wish-btn');
      if (wb) { e.preventDefault(); toggleWish(wb.getAttribute('data-wish')); return; }
      /* 2026-12-19 통합 전용관: 카테고리 칩·더 보기·전용관 바로가기 */
      var cc = e.target.closest('[data-cpcat]');
      if (cc) { e.preventDefault(); state.cpCat = cc.getAttribute('data-cpcat'); state.cpShown = CP_PAGE; rerenderExtra('CP'); return; }
      var mc = e.target.closest('[data-mscat]');
      if (mc) { e.preventDefault(); state.msCat = mc.getAttribute('data-mscat'); rerenderExtra('MS'); return; }
      var mw = e.target.closest('[data-mswomen]');
      if (mw) { e.preventDefault(); state.msWomen = !state.msWomen; rerenderExtra('MS'); return; }
      var cpm = e.target.closest('#cpMore');
      if (cpm) { e.preventDefault(); state.cpShown = (state.cpShown || CP_PAGE) + CP_PAGE; paintCpGrid(); return; }
      var cpl = e.target.closest('#cpLess');
      if (cpl) { e.preventDefault(); state.cpShown = CP_PAGE; paintCpGrid(); return; }
      var jp = e.target.closest('[data-jump]');
      if (jp) {
        e.preventDefault();
        var jh = jp.getAttribute('data-jump');
        var jc = jp.getAttribute('data-jump-cpcat');
        if (state.mall && (jh === 'CP' || jh === 'MS')) { state.mall = ''; renderChips(); renderHalls(); }
        if (jc) { state.cpCat = jc; state.cpShown = CP_PAGE; renderExtraHalls(); }
        rideTo(jh);
        return;
      }
      var rmb = e.target.closest('#result-more');
      if (rmb) { e.preventDefault(); state.resultShown += RESULT_PAGE; renderSearch(false); return; }
      var cpBtn = e.target.closest('[data-copy]');
      if (cpBtn) { e.preventDefault(); copyCode(cpBtn); return; }
      var cpGo = e.target.closest('[data-copy-go]');
      if (cpGo) {
        /* 이동은 그대로 두고, 코드를 먼저 클립보드에 넣는다 */
        var gc = cpGo.getAttribute('data-copy-go') || '';
        if (gc) { copyRaw(gc); toast(gc + ' 복사됨 — 결제창에 붙여넣으세요'); }
        return;
      }
      var cl = e.target.closest('[data-copylink]');
      if (cl) {
        e.preventDefault();
        var cf = cl.getAttribute('data-copylink');
        var curl = shareUrl(cf);
        copyRaw(curl);
        track('copy_link', { floor: cf, from: FROM || 'direct' });
        cl.classList.add('is-copied');
        setTimeout(function () { cl.classList.remove('is-copied'); }, 1400);
        toast((LIFT_LABEL[cf] || cf) + ' 링크가 복사됐어요');
        return;
      }
      var st = e.target.closest('[data-staff]');
      if (st) { e.preventDefault(); openSheet(st.getAttribute('data-staff')); return; }
      var fl = e.target.closest('.lbtn, .lbtn-lobby, .cut-row');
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

    var evMore = $('evMore');
    var cpBar = $('cpBar');
    if (cpBar) cpBar.addEventListener('click', function () {
      var list = $('cpList');
      if (!list) return;
      var open = list.hidden;
      list.hidden = !open;
      cpBar.setAttribute('aria-expanded', open ? 'true' : 'false');
      cpBar.classList.toggle('is-open', open);
      var go = $('cpBarGo');
      if (go) go.textContent = open ? '접기 ▴' : '펼치기 ▾';
    });
    var wcp = $('wishCopy');
    if (wcp) wcp.addEventListener('click', function () { sendWishList(); });
    var shb = $('shareBtn');
    if (shb) shb.addEventListener('click', function () { shareNow(); });
    window.addEventListener('hashchange', function () {
      var hm = (location.hash || '').match(/^#f-([A-Za-z0-9]+)$/);
      if (hm && document.getElementById('f-' + hm[1])) rideTo(hm[1]);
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
      q.value = ''; clear.hidden = true; state.q = ''; state.mall = ''; state.sit = ''; state.qmode = '';
      renderSitRow();
      renderQRow();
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
        var y = window.pageYOffset + SCROLL_TOP + 12;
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

  /* v6 오버레이(data.v6.json) — build_data.py가 data.json을 다시 생성해도 정리를 유지한다 */
  function applyV6(d, p) {
    if (!d || !d.items) return d;
    if (p) {
      if (p.drop && p.drop.length) {
        var dropped = d.items.filter(function (it) {
          return p.drop.some(function (x) { return x.floor === it.floor && x.name === it.name; });
        });
        if (dropped.length) d.items = d.items.filter(function (it) { return dropped.indexOf(it) < 0; });
      }
      if (p.img) {
        d.items.forEach(function (it) {
          var v = p.img[it.name];
          if (v) it.img = v;
        });
      }
      if (p.benefit) {
        d.items.forEach(function (it) {
          var v = p.benefit[it.name];
          if (v && (it.price == null || it.price === 0)) it.benefit = v;
        });
      }
      if (p.floorPatch && d.floors) {
        d.floors.forEach(function (f) {
          var q = p.floorPatch[f.id];
          if (q) { if (q.sub) f.sub = q.sub; if (q.desc) f.desc = q.desc; }
        });
      }
      if (p.mallDesc && d.malls) {
        d.malls.forEach(function (m) { if (p.mallDesc[m.name]) m.desc = p.mallDesc[m.name]; });
      }
    }
    /* 안전망: 같은 상품 이름이 두 번 진열되면 B1F가 아닌 원 층만 남긴다 */
    var byName = {};
    d.items.forEach(function (it) { (byName[it.name] = byName[it.name] || []).push(it); });
    var dropIdx = {};
    Object.keys(byName).forEach(function (name) {
      var arr = byName[name];
      if (arr.length < 2) return;
      var keep = arr.filter(function (x) { return x.floor !== 'B1F'; })[0] || arr[0];
      arr.forEach(function (x) { if (x !== keep) dropIdx[d.items.indexOf(x)] = 1; });
    });
    d.items = d.items.filter(function (it, i) { return !dropIdx[i]; });
    return d;
  }

  fetch('data.json', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (d) {
      return fetch('data.v6.json', { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { return null; })
        .then(function (p) { return applyV6(d, p); });
    })
    .then(function (d) {
      DATA = d;
      applyDynamicCounts();
      document.title = '꾸리딜 백화점 — 층별 ' + d.items.length + '선 · 쿠팡 특가 ' + cpItems().length + '선 · 무신사 ' + msItems().length + '선';
      var lb = $('lbItems');
      if (lb) lb.textContent = d.items.length;
      var lf = $('lbFloors');
      if (lf) lf.textContent = d.floors.length;
      var lh = $('lbHalls');
      if (lh) lh.textContent = (cpItems().length ? 1 : 0) + (msItems().length ? 1 : 0);
      var lm = $('lbMalls');
      if (lm) lm.textContent = d.malls.length;
      renderCut();
      renderBoutiques();
      renderStamps();
      renderSitRow();
      renderQRow();
      renderChips();
      renderHalls();
      renderEvents();
      renderCoupons();
      renderPromo();
      renderSources();
      renderLobbyNote();
      renderLobbyMd3(d.items);
      setMode(false);
      setFloor('lobby');
      updateShaft();
      bind();
      setTimeout(updateShaft, 300);
      var hm = (location.hash || '').match(/^#f-([A-Za-z0-9]+)$/);
      if (hm && document.getElementById('f-' + hm[1])) setTimeout(function () { rideTo(hm[1]); }, 420);
    })
    .catch(function (e) {
      var f = $('floors');
      if (f) f.innerHTML = '<p class="empty">상품 목록을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.</p>';
      console.error(e);
    });
})();
