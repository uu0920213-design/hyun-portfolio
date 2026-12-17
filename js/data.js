/* =========================================================
   프로젝트 데이터
   - 순서 = 이 배열의 순서 (목록/상세 이전·다음 모두 이 순서를 따름)
   - 이미지 목록은 js/assets.js (자동 생성)에서 slug로 가져옵니다.
   - url : 웹 포트폴리오 "View Website" 링크. 나중에 GitHub Pages 주소를 넣으면 됩니다.
   ========================================================= */
window.CATEGORIES = [
  {
    key: 'web', num: '01', label: 'Web Portfolio', filter: 'Web Portfolio',
    tags: 'UIUX Design · Responsive · Web Branding'
  },
  {
    key: 'product', num: '02', label: 'Product detail page', filter: 'Product detail page',
    tags: 'Product Detail · Visual Storytelling · E-commerce Design'
  },
  {
    key: 'package', num: '03', label: 'Package Design', filter: 'Package design',
    tags: 'Package Design · Brand Identity · Visual Design'
  },
  {
    key: 'editorial', num: '04', label: 'Editorial Design', filter: 'Editorial design',
    tags: 'Editorial Design · Layout Design · Typography'
  }
];

window.PROJECTS = {
  web: [
    {
      slug: 'kkublack-chicken', title: '꾸블랙치킨', kicker: 'KKUBLACK CHICKEN', cardTitle: '꾸블랙치킨',
      sub: 'Web Publishing / Markup', brand: '#e60012',
      url: 'https://uu0920213-design.github.io/portfolio/kkublack/index-hero.html',
      summary: '기존 사이트의 레이아웃, 스타일을 HTML과 CSS를 이용해 웹 브라우저에 그대로 구현하는 실무 과정',
      desc: '기존에 운영 중인 웹사이트를 참고해 실제 화면 구조와 디자인을 HTML, CSS, JavaScript로 구현한 웹 퍼블리싱 프로젝트입니다. 기존 사이트의 브랜드 분위기와 콘텐츠 구성을 유지하면서 메인 비주얼과 메뉴, 정보 영역 등 주요 섹션을 웹 화면으로 재현하는 데 중점을 두었습니다. 디자인을 코드로 구현하는 과정을 통해 웹 레이아웃과 화면 구성, 인터랙션에 대한 이해를 높였습니다.'
    },
    {
      slug: 'teamloop', title: 'TEAM LOOP', kicker: 'TEAM LOOP', cardTitle: 'TEAMLOOP',
      sub: 'UI/UX Design', brand: '#e12da3',
      url: 'https://uu0920213-design.github.io/portfolio/loop/index.html',
      summary: '러너들이 겪는 정보 탐색 피로와 길 찾기·페이스 단절 문제를 해결하고, 체계적인 12주 훈련과 스페셜 프로그램을 직관적으로 경험하도록 설계한 마라톤 성장 플랫폼(TEAM LOOP) 랜딩페이지 프로젝트입니다.',
      desc: '인스타그램 등 여러 채널에 흩어져 있던 러닝 클래스 정보를 하나의 웹사이트로 연결하는 신규 브랜드 웹사이트 제작 프로젝트입니다. 러너들이 클래스를 선택할 때 필요한 훈련 정보와 실제 수강 후기, 코치 소개를 직관적으로 확인할 수 있도록 구성했습니다. 핑크와 퍼플 컬러를 활용해 달리는 순간의 에너지를 표현하고, 다양한 스페셜 프로그램과 러닝 경험을 브랜드만의 차별점으로 전달하고자 했습니다.'
    },
    {
      slug: 'gbitda', title: 'gbitda', kicker: 'GBITDA | 집이잇다', cardTitle: '집이잇다',
      sub: 'UI/UX Design', brand: '#f26522', light: true,
      url: 'https://uu0920213-design.github.io/portfolio/gbitda/index.html',
      summary: '정보가 흩어진 부동산 교육 환경과 복잡한 정보 탐색의 불편함을 개선하고, 실거래 데이터 기반 AI 상담과 맞춤형 교육 정보를 연결해 내 집 마련을 위한 합리적인 판단을 돕도록 설계한 부동산 교육 플랫폼(GBITDA) 리디자인 프로젝트입니다.',
      desc: '기존 부동산 교육 사이트의 복잡하고 흩어진 정보 구조를 개선하는 리디자인 프로젝트입니다. 교육 과정과 수강 후기, 부동산 소식을 목적에 따라 쉽게 탐색할 수 있도록 콘텐츠를 재구성했습니다. 또한 부동산 실거래 데이터를 활용한 AI 상담 챗봇을 기획하고, FastAPI와 MongoDB를 연결해 사용자 질문과 상담 데이터를 처리할 수 있도록 구현했습니다.'
    }
  ],

  /* 상세페이지 : desc는 비워두면 표시되지 않습니다. 나중에 설명을 넣어주세요. */
  product: [
    { slug: '01-cap-laundry-net',       title: '모자세탁망',        desc: '' },
    { slug: '02-sneaker-laundry-net',   title: '운동화세탁망',      desc: '' },
    { slug: '03-washable-dishcloth',    title: '빨아쓰는 행주',     desc: '' },
    { slug: '04-anti-dye-tissue',       title: '이염방지티슈',      desc: '' },
    { slug: '05-cotton-pillowcase',     title: '순면 베개커버',     desc: '' },
    { slug: '06-xl-laundry-net',        title: '특대형 무형광세탁망', desc: '' },
    { slug: '07-compression-pouch',     title: '압축파우치',        desc: '' },
    { slug: '08-lint-remover',          title: '보풀제거기',        desc: '' },
    { slug: '09-air-gun',               title: '에어건',            desc: '' },
    { slug: '10-compressed-towel',      title: '휴대용 압축타월',   desc: '' },
    { slug: '11-fleece-blanket',        title: '극세사 양털담요',   desc: '' },
    { slug: '12-hook-umbrella',         title: '고리우산',          desc: '' },
    { slug: '13-fur-slippers',          title: '따뜻한 털슬리퍼',   desc: '' },
    { slug: '14-square-laundry-net',    title: '사각세탁망',        desc: '' }
  ],

  package: [
    { slug: '01-anti-dye-tissue', title: '이염방지티슈',
      desc: '회색 박스였던 기존 패키지를 비닐 패키지로 바꾸는 리뉴얼 작업입니다. 이염을 깨끗하게 지워 준다는 느낌을 살리려고 청량한 하늘색을 메인 컬러로 정했습니다. 이염방지 효과 같은 핵심 장점은 앞면에 배치해서 소비자가 바로 알아볼 수 있게 했습니다.' },
    { slug: '02-compression-laundry-net', title: '압축세탁망',
      desc: '기존 세탁망 라인에 색을 더하고, 신제품답게 패키지에 변화를 주고 싶다는 요청을 반영했습니다. 기존 라인의 분위기는 유지하면서 하늘색 곡선을 넣어 물결치는 세탁의 느낌을 표현했습니다.' },
    { slug: '03-xl-laundry-net', title: '대형세탁망',
      desc: '세탁망은 시리즈로 출시되는 제품이라, 다른 제품과 디자인이 통일되도록 작업했습니다. 같은 시리즈라는 점이 한눈에 보이게 하는 데 중점을 두었습니다.' },
    { slug: '04-compressed-towel', title: '휴대용 압축타월',
      desc: '운동할 때마다 타월을 챙겨야 하는 번거로움을 줄여 주는 제품입니다. 스포티한 느낌을 주려고 테니스 코트에서 가져온 라인과 색상을 패키지에 사용했습니다. 안에 들어가는 개별 제품은 테니스공처럼 보이게 디자인해서 겉 패키지와 콘셉트를 맞췄습니다.' },
    { slug: '05-toilet-cleaner', title: '변기세정제',
      desc: "변기에 쓰는 제품이라는 점을 한눈에 알 수 있게 디자인했습니다. 대비가 강한 색을 사용해 제품군 이름인 '울트라캡숑'이 잘 보이도록 가독성을 높였습니다." },
    { slug: '06-air-gun', title: '에어건',
      desc: '회사 제품 중 프리미엄 라인입니다. 고급스러운 느낌을 주면서 기존 패키지와 통일성도 지키기 위해 연한 회색을 기본 색으로 잡았습니다. 에어건이라는 제품 특성에 맞춰 전체를 무채색으로 정리하고, 제품 모습은 라인 드로잉으로 표현했습니다. 강조할 부분에는 UV 후가공을 넣어 고급스러운 느낌을 더했습니다.' }
  ],

  editorial: [
    { slug: '01-gimyoung-shop', title: '기묭상점', sub: '캐릭터 · 카탈로그 디자인',
      desc: '보부상 콘셉트를 활용해 브랜드의 정체성을 담은 캐릭터와 카탈로그를 디자인했습니다. 집 안을 꾸미는 다양한 소품을 등에 지고 다니는 고양이 캐릭터를 제작해 친근하고 아기자기한 소품샵의 분위기를 표현했습니다. 동양적인 정서가 느껴지는 보부상 이미지를 바탕으로, 제주 등 다양한 지역과의 협업으로 확장할 수 있도록 캐릭터와 상품 소개의 활용 범위를 넓혔습니다.' },
    { slug: '02-cat-infographic', title: '고양이 인포그래픽', sub: 'Infographic',
      desc: '고양이를 입양하기 전 알아야 할 필수 준비물과 정보를 소개하는 인포그래픽입니다. 반려동물을 키우는 일이 단순한 관심을 넘어 충분한 준비와 책임이 필요한 일이라는 점을 전달하고자 했습니다. 다양한 준비물을 직관적인 일러스트와 정보 구성으로 표현해 누구나 쉽게 이해할 수 있도록 디자인했습니다.' },
    { slug: '03-vdl-catalog', title: 'VDL 카탈로그', sub: 'Catalog',
      desc: 'VDL의 화장품과 시즌 한정 컬래버레이션 제품을 소개하는 카탈로그를 기획하고 디자인했습니다. 팬톤 올해의 컬러를 활용한 연초 시즌 제품에 주목해 브랜드의 색채와 신제품을 효과적으로 전달하는 데 초점을 맞췄습니다. 제품의 특징이 돋보이도록 이미지와 정보를 구성해 브랜드의 감각적인 분위기를 표현했습니다.' },
    { slug: '04-alphonse-mucha', title: '알폰스 무하 전시', sub: '포스터 · 리플렛 · 티켓 디자인',
      desc: '아르누보 양식의 대표 작가 알폰스 무하의 작품 세계를 담은 전시 디자인 프로젝트입니다. 무하 특유의 장식적인 문양과 유려한 곡선, 풍부한 색감이 돋보이도록 포스터부터 리플렛, 티켓까지 일관된 디자인으로 제작했습니다. 원작의 아름다움을 최대한 살리기 위해 저채도 컬러를 활용하고, 섬세한 선과 장식 요소를 강조해 고전적이면서도 우아한 분위기를 표현했습니다.' },
    { slug: '05-mcdonalds-brochure', title: '맥도날드 브로슈어', sub: 'Brochure',
      desc: '맥도날드의 브랜드와 제품을 소개하는 브로슈어 디자인입니다. 기업 홍보물 특유의 딱딱한 느낌에서 벗어나 누구나 친근하게 접할 수 있는 디자인을 목표로 했습니다. 브랜드의 대표 컬러인 레드와 옐로를 중심으로 시각적 통일감을 주고, 제품 이미지를 크게 배치해 시원하고 경쾌한 인상을 전달했습니다.' },
    { slug: '06-shinhan-leaflet', title: '신한은행 고운맘카드', sub: '리플렛 디자인',
      desc: '여성을 주요 고객으로 하는 신한은행 고운맘카드의 리플렛 디자인입니다. 기존 금융 리플렛의 일반적인 카드 중심 구성에서 벗어나, 일러스트 요소를 적극적으로 활용해 차별화된 첫인상을 주고자 했습니다. 친근한 이미지와 직관적인 정보 배치를 통해 카드의 주요 혜택을 한눈에 파악할 수 있도록 디자인했습니다.' }
  ]
};
