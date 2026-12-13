// 실제 메가엠지씨커피 Easy KIOSK 카테고리 및 AI 실사 메뉴 데이터
(function (global) {
  const I18N = {
    ko: {
      timeLeft: '남은시간',
      sec: '초',
      clearAllLine1: '전체',
      clearAllLine2: '삭제',
      selectedItems: '선택한 상품',
      unit: '개',
      won: '원',
      pay: '결제하기',
      catNext: '다음',
      catPrev: '이전',
      badgeNew: 'NEW',
      badgeRec: '추천',
      badgeBest: 'BEST',
      zeroAlc: '무알콜',
      close: '닫기',
      addCart: '장바구니 담기',
      emptyCartToast: '먼저 메뉴를 선택해 주세요.',
      resetToast: '주문이 초기화되었습니다.',
      timeoutToast: '시간이 만료되어 초기화면으로 돌아갑니다.',
      confirmOrderTitle: '주문 세부내역을 다시 한번 확인하여 주세요',
      cupNotice: '※ 매장 이용 시 일회용컵 사용 불가 ※',
      upsellBanner: '이런 메뉴는 어떠세요? ※ 라떼류는 20oz에 제공됩니다.',
      totalQty: '총 수량',
      totalPayAmount: '총 결제금액',
      goBack: '돌아가기',
      dineIn: '먹고가기',
      reusableCup: '(다회용컵)',
      takeout: '포장하기',
      disposableCup: '(일회용컵)',
      upsellAddedToast: '추천 메뉴가 추가되었습니다.',
      dineInToast: '먹고가기(다회용컵) 선택됨 — 다음은 결제 수단 선택 화면입니다.',
      takeoutToast: '포장하기(일회용컵) 선택됨 — 다음은 결제 수단 선택 화면입니다.',
      payMethodTitlePrefix: '결제수단 선택',
      step1Title: '제휴할인을 선택해주세요.',
      step2Title: '결제수단을 선택해주세요.',
      orderAmt: '주문금액',
      discountAmt: '할인금액',
      finalAmt: '결제금액',
      discountApplied: '제휴할인이 적용되었습니다.',
      discountRemoved: '제휴할인이 해제되었습니다.',
      paySelectedSuffix: '결제창으로 이동합니다.',
      selectOptionTitle: '옵션을 선택해 주세요',
      cancel: '취소',
      putInCart: '주문담기',
      menuDetail: '메뉴 상세정보',
      cardPayTitle: '카드 결제 (간편 결제)',
      cardGuide1: '다음 그림과 같이 신용/체크카드를 넣어주세요.',
      cardGuide2: '(삼성/LG페이는 핸드폰을 카드리더기에 터치해주세요.)',
      installment: '할부개월',
      cardNumber: '카드번호',
      requestApproval: '승인 요청',
      noOptionSelected: '선택된 추가 옵션 없음 (기본)'
    },
    en: {
      timeLeft: 'Time Left',
      sec: 's',
      clearAllLine1: 'Clear',
      clearAllLine2: 'All',
      selectedItems: 'Selected',
      unit: 'ea',
      won: '₩',
      pay: 'Checkout',
      catNext: 'Next',
      catPrev: 'Prev',
      badgeNew: 'NEW',
      badgeRec: 'PICK',
      badgeBest: 'BEST',
      zeroAlc: '0% ALC',
      close: 'Close',
      addCart: 'Select Options',
      emptyCartToast: 'Please select a menu item first.',
      resetToast: 'Order has been reset.',
      timeoutToast: 'Session timed out. Resetting order.',
      confirmOrderTitle: 'Please check your order details once more',
      cupNotice: '※ Disposable cups are not allowed for dine-in ※',
      upsellBanner: 'How about these desserts? ※ Lattes are served in 20oz.',
      totalQty: 'Total Qty',
      totalPayAmount: 'Total Amount',
      goBack: 'Back',
      dineIn: 'Dine-in',
      reusableCup: '(Mug/Glass)',
      takeout: 'Take-out',
      disposableCup: '(Disposable)',
      upsellAddedToast: 'Added to your order.',
      dineInToast: 'Dine-in selected.',
      takeoutToast: 'Take-out selected.',
      payMethodTitlePrefix: 'Select Payment',
      step1Title: 'STEP 1: Membership Discount',
      step2Title: 'STEP 2: Select Payment Method',
      orderAmt: 'Subtotal',
      discountAmt: 'Discount',
      finalAmt: 'Total',
      discountApplied: 'Membership discount applied.',
      discountRemoved: 'Membership discount removed.',
      paySelectedSuffix: 'proceeding to payment.',
      selectOptionTitle: 'Select Personal Options',
      cancel: 'Cancel',
      putInCart: 'Add to Order',
      menuDetail: 'Menu Details',
      cardPayTitle: 'Card Payment (Samsung/LG Pay)',
      cardGuide1: 'Please insert your credit/debit card as shown below.',
      cardGuide2: '(For Samsung/LG Pay, tap your phone on the card reader.)',
      installment: 'Installment',
      cardNumber: 'Card Number',
      requestApproval: 'Request Approval',
      noOptionSelected: 'Default recipe (No extra options)'
    }
  };

  // Easy KIOSK 2줄(10개 단위) 카테고리 구조
  const CATEGORIES = [
    // === 카테고리 1페이지 (사진과 동일한 10개 탭) ===
    {
      id: 'recommend',
      name: '추천메뉴',
      nameEn: 'Featured',
      items: [
        // 1페이지 (10개: 실제 키오스크 사진과 100% 동일 구성)
        {
          id: 'rc-1',
          name: '고흥 유자망고 스무디',
          nameEn: 'Goheung Yuja Mango Smoothie',
          price: 3900,
          desc: '향긋한 고흥 유자와 달콤한 망고가 어우러진 상큼 달콤 시즌 한정 스무디',
          img: 'images/yuja-mango-smoothie.jpg',
          badges: {}
        },
        {
          id: 'rc-2',
          name: '고흥 유자 하이볼에이드',
          nameEn: 'Goheung Yuja Highball Ade',
          price: 3800,
          desc: '청량한 하이볼 풍미와 상큼한 고흥 유자청이 층을 이룬 0% 무알콜 에이드',
          img: 'images/yuja-highball-ade.jpg',
          badges: { ribbon: 'new', zeroAlc: true }
        },
        {
          id: 'rc-3',
          name: '나주 플럼코트 스무디',
          nameEn: 'Naju Plumcot Smoothie',
          price: 3900,
          desc: '자두와 살구의 상큼달콤함을 가득 담은 나주 플럼코트 과일 스무디',
          img: 'images/plumcot-smoothie.jpg',
          badges: { ribbon: 'new' }
        },
        {
          id: 'rc-4',
          name: '고흥 유자 애플티',
          nameEn: 'Goheung Yuja Apple Tea',
          price: 3900,
          desc: '상큼한 고흥 유자와 은은한 사과 블렌딩 티가 조화로운 과일 아이스티',
          img: 'images/yuja-apple-tea.jpg',
          badges: { ribbon: 'new' }
        },
        {
          id: 'rc-5',
          name: '메이플 버터 팬케이크',
          nameEn: 'Maple Butter Pancake',
          price: 4400,
          desc: '폭신하게 구워낸 팬케이크 위에 달콤한 메이플 시럽과 버터를 얹은 디저트',
          img: 'images/maple-pancake.jpg',
          badges: { ribbon: 'new' }
        },
        {
          id: 'rc-6',
          name: '티라미수 팬케이크',
          nameEn: 'Tiramisu Pancake',
          price: 4400,
          desc: '부드러운 마스카포네 크림과 진한 코코아 파우더가 듬뿍 올라간 팬케이크',
          img: 'images/tiramisu-pancake.jpg',
          badges: { ribbon: 'new' }
        },
        {
          id: 'rc-7',
          name: '아이스와앙모찌 - 고흥 유자',
          nameEn: 'Ice Mochi - Goheung Yuja',
          price: 1600,
          desc: '쫄깃한 찹쌀 모찌 속에 부드러운 크림과 상큼한 고흥 유자청을 채운 아이스 디저트',
          img: 'images/mochi-yuja.jpg',
          badges: { ribbon: 'new' }
        },
        {
          id: 'rc-8',
          name: '아이스와앙모찌 - 팥빙수',
          nameEn: 'Ice Mochi - Red Bean',
          price: 1600,
          desc: '쫄깃한 찹쌀떡 안에 달콤 고소한 우유 팥빙수 크림이 가득 들어간 아이스 모찌',
          img: 'images/mochi-redbean.jpg',
          badges: { ribbon: 'new' }
        },
        {
          id: 'rc-9',
          name: '(행사)반할남도 고흥 유자 세트',
          nameEn: '(Promo) Goheung Yuja Set',
          price: 4900,
          desc: '고흥 유자 하이볼에이드 + 아이스와앙모찌(고흥 유자) 할인 세트 메뉴',
          combo: { drink: 'images/yuja-highball-ade.jpg', dessert: 'images/mochi-yuja.jpg' },
          badges: { ribbon: 'rec', zeroAlc: true }
        },
        {
          id: 'rc-10',
          name: '(행사)반할남도 나주 플럼코트 세트',
          nameEn: '(Promo) Naju Plumcot Set',
          price: 5000,
          desc: '나주 플럼코트 스무디 + 아이스와앙모찌(팥빙수) 할인 세트 메뉴',
          combo: { drink: 'images/plumcot-smoothie.jpg', dessert: 'images/mochi-redbean.jpg' },
          badges: { ribbon: 'rec' }
        },
        // 2페이지 (메가커피 스테디 베스트셀러 10종)
        {
          id: 'rc-11',
          name: '(ICE)아메리카노',
          nameEn: '(ICE) Americano',
          price: 2000,
          desc: '메가엠지씨커피만의 깊고 진한 원두 풍미를 시원하게 즐기는 대표 아메리카노',
          img: 'images/iced-americano.jpg',
          badges: { ribbon: 'best' }
        },
        {
          id: 'rc-12',
          name: '(ICE)메가리카노',
          nameEn: '(ICE) Megaricano (32oz)',
          price: 3000,
          desc: '1L 대용량으로 더욱 넉넉하고 시원하게 즐기는 아이스 아메리카노',
          img: 'images/iced-americano.jpg',
          imgStyle: 'transform: scale(1.08);',
          badges: { ribbon: 'best' }
        },
        {
          id: 'rc-13',
          name: '할메가커피',
          nameEn: 'Halmega Coffee',
          price: 1900,
          desc: '달달하고 고소한 다방커피 스타일의 메가커피 시그니처 아이스 커피',
          img: 'images/iced-latte.jpg',
          imgStyle: 'filter: sepia(0.18) saturate(1.15);',
          badges: { ribbon: 'best' }
        },
        {
          id: 'rc-14',
          name: '왕할메가커피',
          nameEn: 'King Halmega Coffee',
          price: 2900,
          desc: '인기 메뉴 할메가커피를 대용량으로 넉넉하게 즐기는 메뉴',
          img: 'images/iced-latte.jpg',
          imgStyle: 'transform: scale(1.08); filter: sepia(0.18) saturate(1.15);',
          badges: { ribbon: 'rec' }
        },
        {
          id: 'rc-15',
          name: '(ICE)카페라떼',
          nameEn: '(ICE) Cafe Latte',
          price: 2900,
          desc: '진한 에스프레소와 고소한 우유가 부드럽게 어우러진 아이스 라떼',
          img: 'images/iced-latte.jpg',
          badges: { ribbon: 'best' }
        },
        {
          id: 'rc-16',
          name: '(ICE)바닐라라떼',
          nameEn: '(ICE) Vanilla Latte',
          price: 3400,
          desc: '향긋하고 달콤한 바닐라 풍미가 더해진 부드러운 아이스 라떼',
          img: 'images/iced-latte.jpg',
          imgStyle: 'filter: brightness(1.03) sepia(0.08);',
          badges: { ribbon: 'best' }
        },
        {
          id: 'rc-17',
          name: '(ICE)복숭아 아이스티',
          nameEn: '(ICE) Peach Iced Tea',
          price: 3000,
          desc: '진한 홍차에 달콤한 복숭아 향을 가득 담은 시원한 아이스티',
          img: 'images/yuja-apple-tea.jpg',
          imgStyle: 'filter: hue-rotate(-14deg) saturate(1.2);',
          badges: { ribbon: 'best' }
        },
        {
          id: 'rc-18',
          name: '아이스허니와앙슈',
          nameEn: 'Ice Honey Choux',
          price: 2400,
          desc: '바삭한 슈 안에 달콤한 아카시아 꿀과 바닐라 크림을 가득 채운 디저트',
          img: 'images/honey-choux.jpg',
          badges: { ribbon: 'best' }
        },
        {
          id: 'rc-19',
          name: '감자빵',
          nameEn: 'Potato Bread',
          price: 3500,
          desc: '쫄깃한 빵 피 속에 포슬포슬하고 담백한 국내산 감자 앙금을 가득 담은 베이커리',
          img: 'images/potato-bread.jpg',
          badges: { ribbon: 'best' }
        },
        {
          id: 'rc-20',
          name: '유니콘프라페마카롱',
          nameEn: 'Unicorn Frappe Macaron',
          price: 2100,
          desc: '쫀득한 투톤 꼬끄 사이에 달콤 상큼한 크림이 두툼하게 샌드된 마카롱',
          img: 'images/unicorn-macaron.jpg',
          badges: { ribbon: 'rec' }
        },
        // 3페이지 (페이지 인디케이터 3칸 완성용 추가 추천 메뉴)
        {
          id: 'rc-21',
          name: '(HOT)아메리카노',
          nameEn: '(HOT) Americano',
          price: 1500,
          desc: '고소하고 깊은 크레마를 따뜻하게 즐기는 메가커피 대표 아메리카노',
          art: { kind: 'hot', surfaceColor: '#8d5b34' },
          badges: { ribbon: 'best' }
        },
        {
          id: 'rc-22',
          name: '쿠키프라페마카롱',
          nameEn: 'Cookie Frappe Macaron',
          price: 2100,
          desc: '달콤 바삭한 쿠키앤크림 필링을 가득 채운 쫀득한 마카롱',
          img: 'images/cookie-macaron.jpg',
          badges: {}
        }
      ]
    },
    {
      id: 'coffee-hot',
      name: '커피(HOT)',
      nameEn: 'Coffee(HOT)',
      items: [
        { id: 'ch-1', name: '(HOT)아메리카노', nameEn: '(HOT) Americano', price: 1500, art: { kind: 'hot', surfaceColor: '#8d5b34' }, badges: { ribbon: 'best' } },
        { id: 'ch-2', name: '(HOT)꿀아메리카노', nameEn: '(HOT) Honey Americano', price: 2700, art: { kind: 'hot', surfaceColor: '#996537', garnish: 'honey' }, badges: {} },
        { id: 'ch-3', name: '(HOT)바닐라아메리카노', nameEn: '(HOT) Vanilla Americano', price: 2700, art: { kind: 'hot', surfaceColor: '#936034', garnish: 'vanilla' }, badges: {} },
        { id: 'ch-4', name: '(HOT)헤이즐넛아메리카노', nameEn: '(HOT) Hazelnut Americano', price: 2700, art: { kind: 'hot', surfaceColor: '#8d5b32', garnish: 'hazelnut' }, badges: {} },
        { id: 'ch-5', name: '(HOT)카페라떼', nameEn: '(HOT) Cafe Latte', price: 2900, art: { kind: 'hot', surfaceColor: '#cfa982' }, badges: { ribbon: 'best' } },
        { id: 'ch-6', name: '(HOT)바닐라라떼', nameEn: '(HOT) Vanilla Latte', price: 3400, art: { kind: 'hot', surfaceColor: '#d8b792', garnish: 'vanilla' }, badges: { ribbon: 'best' } },
        { id: 'ch-7', name: '(HOT)연유라떼', nameEn: '(HOT) Condensed Milk Latte', price: 3900, art: { kind: 'hot', surfaceColor: '#e2c8a6' }, badges: {} },
        { id: 'ch-8', name: '(HOT)카라멜마끼아또', nameEn: '(HOT) Caramel Macchiato', price: 3700, art: { kind: 'hot', surfaceColor: '#c9853b' }, badges: {} },
        { id: 'ch-9', name: '(HOT)카페모카', nameEn: '(HOT) Cafe Mocha', price: 3900, art: { kind: 'hot', surfaceColor: '#693d24' }, badges: {} },
        { id: 'ch-10', name: '(HOT)카푸치노', nameEn: '(HOT) Cappuccino', price: 2900, art: { kind: 'hot', surfaceColor: '#e6d5c1' }, badges: {} }
      ]
    },
    {
      id: 'coffee-ice',
      name: '커피(ICE)',
      nameEn: 'Coffee(ICE)',
      items: [
        { id: 'ci-1', name: '(ICE)아메리카노', nameEn: '(ICE) Americano', price: 2000, img: 'images/iced-americano.jpg', badges: { ribbon: 'best' } },
        { id: 'ci-2', name: '(ICE)메가리카노', nameEn: '(ICE) Megaricano', price: 3000, img: 'images/iced-americano.jpg', imgStyle: 'transform: scale(1.08);', badges: { ribbon: 'best' } },
        { id: 'ci-3', name: '할메가커피', nameEn: 'Halmega Coffee', price: 1900, img: 'images/iced-latte.jpg', imgStyle: 'filter: sepia(0.2) saturate(1.15);', badges: { ribbon: 'best' } },
        { id: 'ci-4', name: '왕할메가커피', nameEn: 'King Halmega Coffee', price: 2900, img: 'images/iced-latte.jpg', imgStyle: 'transform: scale(1.08); filter: sepia(0.2) saturate(1.15);', badges: { ribbon: 'rec' } },
        { id: 'ci-5', name: '(ICE)꿀아메리카노', nameEn: '(ICE) Honey Americano', price: 2700, img: 'images/iced-americano.jpg', imgStyle: 'filter: brightness(1.06) saturate(1.15);', badges: {} },
        { id: 'ci-6', name: '(ICE)바닐라아메리카노', nameEn: '(ICE) Vanilla Americano', price: 2700, img: 'images/iced-americano.jpg', badges: {} },
        { id: 'ci-7', name: '(ICE)헤이즐넛아메리카노', nameEn: '(ICE) Hazelnut Americano', price: 2700, img: 'images/iced-americano.jpg', badges: {} },
        { id: 'ci-8', name: '(ICE)카페라떼', nameEn: '(ICE) Cafe Latte', price: 2900, img: 'images/iced-latte.jpg', badges: { ribbon: 'best' } },
        { id: 'ci-9', name: '(ICE)바닐라라떼', nameEn: '(ICE) Vanilla Latte', price: 3400, img: 'images/iced-latte.jpg', imgStyle: 'filter: brightness(1.04);', badges: { ribbon: 'best' } },
        { id: 'ci-10', name: '(ICE)큐브라떼', nameEn: '(ICE) Cube Latte', price: 4200, img: 'images/iced-latte.jpg', badges: { ribbon: 'rec' } },
        { id: 'ci-11', name: '(ICE)연유라떼', nameEn: '(ICE) Condensed Milk Latte', price: 3900, img: 'images/iced-latte.jpg', badges: {} },
        { id: 'ci-12', name: '(ICE)아샷추', nameEn: '(ICE) Iced Tea w/ Shot', price: 2500, img: 'images/yuja-apple-tea.jpg', imgStyle: 'filter: brightness(0.84) contrast(1.12);', badges: { ribbon: 'best' } }
      ]
    },
    {
      id: 'decaf',
      name: '디카페인',
      nameEn: 'Decaf',
      items: [
        { id: 'dc-1', name: '(ICE)디카페인 아메리카노', nameEn: '(ICE) Decaf Americano', price: 3000, img: 'images/iced-americano.jpg', badges: { ribbon: 'best' } },
        { id: 'dc-2', name: '(HOT)디카페인 아메리카노', nameEn: '(HOT) Decaf Americano', price: 2500, art: { kind: 'hot', surfaceColor: '#8d5b34' }, badges: {} },
        { id: 'dc-3', name: '(ICE)디카페인 메가리카노', nameEn: '(ICE) Decaf Megaricano', price: 4000, img: 'images/iced-americano.jpg', imgStyle: 'transform: scale(1.08);', badges: { ribbon: 'rec' } },
        { id: 'dc-4', name: '(ICE)디카페인 카페라떼', nameEn: '(ICE) Decaf Cafe Latte', price: 3900, img: 'images/iced-latte.jpg', badges: {} },
        { id: 'dc-5', name: '(ICE)디카페인 바닐라라떼', nameEn: '(ICE) Decaf Vanilla Latte', price: 4400, img: 'images/iced-latte.jpg', badges: { ribbon: 'best' } },
        { id: 'dc-6', name: '(ICE)디카페인 연유라떼', nameEn: '(ICE) Decaf Condensed Latte', price: 4900, img: 'images/iced-latte.jpg', badges: {} },
        { id: 'dc-7', name: '(ICE)디카페인 헤이즐넛라떼', nameEn: '(ICE) Decaf Hazelnut Latte', price: 4400, img: 'images/iced-latte.jpg', badges: {} }
      ]
    },
    {
      id: 'smoothie',
      name: '스무디&프라페',
      nameEn: 'Smoothie',
      items: [
        { id: 'sm-1', name: '고흥 유자망고 스무디', nameEn: 'Goheung Yuja Mango Smoothie', price: 3900, img: 'images/yuja-mango-smoothie.jpg', badges: { ribbon: 'new' } },
        { id: 'sm-2', name: '나주 플럼코트 스무디', nameEn: 'Naju Plumcot Smoothie', price: 3900, img: 'images/plumcot-smoothie.jpg', badges: { ribbon: 'new' } },
        { id: 'sm-3', name: '망고요거트스무디', nameEn: 'Mango Yogurt Smoothie', price: 3900, img: 'images/yuja-mango-smoothie.jpg', imgStyle: 'filter: brightness(1.05);', badges: { ribbon: 'best' } },
        { id: 'sm-4', name: '딸기요거트스무디', nameEn: 'Strawberry Yogurt Smoothie', price: 3900, img: 'images/plumcot-smoothie.jpg', imgStyle: 'filter: hue-rotate(-10deg) brightness(1.06);', badges: { ribbon: 'best' } },
        { id: 'sm-5', name: '블루베리요거트스무디', nameEn: 'Blueberry Yogurt Smoothie', price: 3900, img: 'images/plumcot-smoothie.jpg', imgStyle: 'filter: hue-rotate(255deg) saturate(0.85);', badges: {} },
        { id: 'sm-6', name: '플레인요거트스무디', nameEn: 'Plain Yogurt Smoothie', price: 3900, img: 'images/yuja-mango-smoothie.jpg', imgStyle: 'filter: saturate(0.12) brightness(1.22);', badges: {} }
      ]
    },
    {
      id: 'ade',
      name: '에이드&주스',
      nameEn: 'Ade & Juice',
      items: [
        { id: 'ad-1', name: '고흥 유자 하이볼에이드', nameEn: 'Goheung Yuja Highball Ade', price: 3800, img: 'images/yuja-highball-ade.jpg', badges: { ribbon: 'new', zeroAlc: true } },
        { id: 'ad-2', name: '블루레몬에이드', nameEn: 'Blue Lemon Ade', price: 3500, img: 'images/yuja-highball-ade.jpg', imgStyle: 'filter: hue-rotate(10deg);', badges: { ribbon: 'best' } },
        { id: 'ad-3', name: '메가에이드', nameEn: 'Mega Ade', price: 3900, img: 'images/yuja-apple-tea.jpg', imgStyle: 'filter: saturate(1.35) brightness(1.05);', badges: { ribbon: 'best' } },
        { id: 'ad-4', name: '자몽에이드', nameEn: 'Grapefruit Ade', price: 3500, img: 'images/plumcot-smoothie.jpg', imgStyle: 'filter: brightness(1.04);', badges: {} },
        { id: 'ad-5', name: '청포도에이드', nameEn: 'Green Grape Ade', price: 3500, img: 'images/yuja-highball-ade.jpg', imgStyle: 'filter: hue-rotate(-65deg) saturate(1.1);', badges: {} },
        { id: 'ad-6', name: '레몬에이드', nameEn: 'Lemon Ade', price: 3500, img: 'images/yuja-mango-smoothie.jpg', imgStyle: 'filter: brightness(1.1) saturate(0.85);', badges: {} }
      ]
    },
    {
      id: 'tea',
      name: '티(Tea)',
      nameEn: 'Tea',
      items: [
        { id: 'te-1', name: '고흥 유자 애플티', nameEn: 'Goheung Yuja Apple Tea', price: 3900, img: 'images/yuja-apple-tea.jpg', badges: { ribbon: 'new' } },
        { id: 'te-2', name: '(ICE)복숭아 아이스티', nameEn: '(ICE) Peach Iced Tea', price: 3000, img: 'images/yuja-apple-tea.jpg', imgStyle: 'filter: hue-rotate(-14deg) saturate(1.2);', badges: { ribbon: 'best' } },
        { id: 'te-3', name: '(ICE)허니자몽블랙티', nameEn: '(ICE) Honey Grapefruit Black Tea', price: 3700, img: 'images/yuja-apple-tea.jpg', imgStyle: 'filter: hue-rotate(-22deg) saturate(1.35);', badges: { ribbon: 'best' } },
        { id: 'te-4', name: '(ICE)사과유자차', nameEn: '(ICE) Apple Yuja Tea', price: 3500, img: 'images/yuja-apple-tea.jpg', badges: {} },
        { id: 'te-5', name: '(HOT)캐모마일', nameEn: '(HOT) Chamomile', price: 2500, art: { kind: 'hot', surfaceColor: '#d9b543' }, badges: {} },
        { id: 'te-6', name: '(HOT)페퍼민트', nameEn: '(HOT) Peppermint', price: 2500, art: { kind: 'hot', surfaceColor: '#8eb56c' }, badges: {} }
      ]
    },
    {
      id: 'espresso',
      name: '에스프레소',
      nameEn: 'Espresso',
      items: [
        { id: 'es-1', name: '(HOT)에스프레소', nameEn: '(HOT) Espresso', price: 1500, art: { kind: 'hot', espresso: true, surfaceColor: '#734222' }, badges: {} },
        { id: 'es-2', name: '(HOT)에스프레소 도피오', nameEn: '(HOT) Espresso Doppio', price: 2000, art: { kind: 'hot', espresso: true, surfaceColor: '#5c3218' }, badges: {} },
        { id: 'es-3', name: '(ICE)아메리카노', nameEn: '(ICE) Americano', price: 2000, img: 'images/iced-americano.jpg', badges: { ribbon: 'best' } },
        { id: 'es-4', name: '(HOT)아메리카노', nameEn: '(HOT) Americano', price: 1500, art: { kind: 'hot', surfaceColor: '#8d5b34' }, badges: { ribbon: 'best' } }
      ]
    },
    {
      id: 'beverage',
      name: '음료',
      nameEn: 'Beverage',
      items: [
        { id: 'bv-1', name: '(ICE)초코라떼', nameEn: '(ICE) Choco Latte', price: 3400, img: 'images/iced-latte.jpg', imgStyle: 'filter: brightness(0.85) contrast(1.15);', badges: { ribbon: 'best' } },
        { id: 'bv-2', name: '(ICE)녹차라떼', nameEn: '(ICE) Green Tea Latte', price: 3500, img: 'images/iced-latte.jpg', imgStyle: 'filter: hue-rotate(65deg) saturate(1.25);', badges: {} },
        { id: 'bv-3', name: '(ICE)로얄밀크티라떼', nameEn: '(ICE) Royal Milk Tea Latte', price: 3700, img: 'images/iced-latte.jpg', imgStyle: 'filter: sepia(0.22);', badges: { ribbon: 'rec' } },
        { id: 'bv-4', name: '(ICE)고구마라떼', nameEn: '(ICE) Sweet Potato Latte', price: 3500, img: 'images/yuja-mango-smoothie.jpg', imgStyle: 'filter: saturate(0.65) brightness(1.08);', badges: {} },
        { id: 'bv-5', name: '(ICE)곡물라떼', nameEn: '(ICE) Grain Latte', price: 3300, img: 'images/iced-latte.jpg', imgStyle: 'filter: sepia(0.3);', badges: {} }
      ]
    },
    {
      id: 'dessert',
      name: '디저트',
      nameEn: 'Dessert',
      items: [
        { id: 'ds-1', name: '티라미수 팬케이크', nameEn: 'Tiramisu Pancake', price: 4400, img: 'images/tiramisu-pancake.jpg', badges: { ribbon: 'new' } },
        { id: 'ds-2', name: '메이플 버터 팬케이크', nameEn: 'Maple Butter Pancake', price: 4400, img: 'images/maple-pancake.jpg', badges: { ribbon: 'new' } },
        { id: 'ds-3', name: '아이스와앙모찌 - 고흥 유자', nameEn: 'Ice Mochi - Goheung Yuja', price: 1600, img: 'images/mochi-yuja.jpg', badges: { ribbon: 'new' } },
        { id: 'ds-4', name: '아이스와앙모찌 - 팥빙수', nameEn: 'Ice Mochi - Red Bean', price: 1600, img: 'images/mochi-redbean.jpg', badges: { ribbon: 'new' } },
        { id: 'ds-5', name: '쿠키프라페마카롱', nameEn: 'Cookie Frappe Macaron', price: 2100, img: 'images/cookie-macaron.jpg', badges: { ribbon: 'best' } },
        { id: 'ds-6', name: '유니콘프라페마카롱', nameEn: 'Unicorn Frappe Macaron', price: 2100, img: 'images/unicorn-macaron.jpg', badges: { ribbon: 'best' } },
        { id: 'ds-7', name: '감자빵', nameEn: 'Potato Bread', price: 3500, img: 'images/potato-bread.jpg', badges: { ribbon: 'best' } },
        { id: 'ds-8', name: '아이스허니와앙슈', nameEn: 'Ice Honey Choux', price: 2400, img: 'images/honey-choux.jpg', badges: { ribbon: 'best' } }
      ]
    },

    // === 카테고리 2페이지 (우측 '다음' 버튼 클릭 시 표시) ===
    {
      id: 'coldbrew',
      name: '콜드브루',
      nameEn: 'Cold Brew',
      items: [
        { id: 'cb-1', name: '(ICE)콜드브루 오리지널', nameEn: '(ICE) Cold Brew Original', price: 3500, img: 'images/iced-americano.jpg', badges: { ribbon: 'best' } },
        { id: 'cb-2', name: '(ICE)콜드브루 라떼', nameEn: '(ICE) Cold Brew Latte', price: 4000, img: 'images/iced-latte.jpg', badges: {} },
        { id: 'cb-3', name: '(ICE)콜드브루 디카페인', nameEn: '(ICE) Decaf Cold Brew', price: 3800, img: 'images/iced-americano.jpg', badges: {} },
        { id: 'cb-4', name: '(ICE)콜드브루 디카페인라떼', nameEn: '(ICE) Decaf Cold Brew Latte', price: 4300, img: 'images/iced-latte.jpg', badges: {} }
      ]
    },
    {
      id: 'promo-set',
      name: '세트메뉴',
      nameEn: 'Set Menu',
      items: [
        { id: 'st-1', name: '(행사)반할남도 고흥 유자 세트', nameEn: '(Promo) Goheung Yuja Set', price: 4900, combo: { drink: 'images/yuja-highball-ade.jpg', dessert: 'images/mochi-yuja.jpg' }, badges: { ribbon: 'rec', zeroAlc: true } },
        { id: 'st-2', name: '(행사)반할남도 나주 플럼코트 세트', nameEn: '(Promo) Naju Plumcot Set', price: 5000, combo: { drink: 'images/plumcot-smoothie.jpg', dessert: 'images/mochi-redbean.jpg' }, badges: { ribbon: 'rec' } }
      ]
    },
    {
      id: 'goods',
      name: 'MD상품',
      nameEn: 'MD Goods',
      items: [
        { id: 'gd-1', name: '메가 시그니처 텀블러 (옐로우)', nameEn: 'Mega Signature Tumbler', price: 15000, art: { kind: 'goods', goodsType: 'tumbler', bodyColor: '#f7ca00' }, badges: { ribbon: 'best' } },
        { id: 'gd-2', name: '메가 블렌드 원두 200g', nameEn: 'Mega Blend Beans 200g', price: 9500, art: { kind: 'goods', goodsType: 'beans' }, badges: {} }
      ]
    }
  ];

  // 결제하기 모달 내 추천 디저트 (AI 실사 사진 적용)
  const UPSELL_ITEMS = [
    {
      id: 'up-1',
      name: '쿠키프라페마카롱',
      nameEn: 'Cookie Frappe Macaron',
      price: 2100,
      img: 'images/cookie-macaron.jpg'
    },
    {
      id: 'up-2',
      name: '유니콘프라페마카롱',
      nameEn: 'Unicorn Frappe Macaron',
      price: 2100,
      img: 'images/unicorn-macaron.jpg'
    },
    {
      id: 'up-3',
      name: '감자빵',
      nameEn: 'Potato Bread',
      price: 3500,
      img: 'images/potato-bread.jpg'
    },
    {
      id: 'up-4',
      name: '아이스허니와앙슈',
      nameEn: 'Ice Honey Choux',
      price: 2400,
      img: 'images/honey-choux.jpg'
    },
    {
      id: 'up-5',
      name: '티라미수 팬케이크',
      nameEn: 'Tiramisu Pancake',
      price: 4400,
      img: 'images/tiramisu-pancake.jpg'
    }
  ];

  // 실제 메가커피 퍼스널 옵션 프리셋
  const OPTION_PRESETS = {
    icedCoffee: [
      {
        id: 'shot',
        title: '농도 / 에스프레소 샷',
        titleEn: 'Espresso Shot',
        choices: [
          { id: 'shot-default', name: '기본 레시피', nameEn: 'Regular', price: 0, isDefault: true },
          { id: 'shot-light', name: '연하게', nameEn: 'Light', price: 0 },
          { id: 'shot-add1', name: '샷 추가', nameEn: '+1 Shot', price: 500 },
          { id: 'shot-add2', name: '2샷 추가', nameEn: '+2 Shots', price: 1000 },
          { id: 'shot-decaf', name: '디카페인 변경', nameEn: 'Decaf', price: 1000 }
        ]
      },
      {
        id: 'syrup',
        title: '당도 / 시럽 추가',
        titleEn: 'Syrup & Sweetness',
        choices: [
          { id: 'syr-none', name: '선택안함', nameEn: 'None', price: 0, isDefault: true },
          { id: 'syr-vanilla', name: '바닐라시럽 추가', nameEn: '+Vanilla Syrup', price: 500 },
          { id: 'syr-hazelnut', name: '헤이즐넛시럽 추가', nameEn: '+Hazelnut Syrup', price: 500 },
          { id: 'syr-stevia', name: '스테비아 추가', nameEn: '+Stevia', price: 600 },
          { id: 'syr-honey', name: '아카시아꿀 추가', nameEn: '+Honey', price: 700 }
        ]
      },
      {
        id: 'ice',
        title: '얼음량 선택',
        titleEn: 'Ice Level',
        choices: [
          { id: 'ice-reg', name: '얼음 기본', nameEn: 'Regular Ice', price: 0, isDefault: true },
          { id: 'ice-less', name: '얼음 적게', nameEn: 'Less Ice', price: 0 },
          { id: 'ice-more', name: '얼음 많이', nameEn: 'Extra Ice', price: 0 }
        ]
      },
      {
        id: 'tumbler',
        title: '개인컵 (텀블러 할인)',
        titleEn: 'Personal Cup',
        choices: [
          { id: 'cup-store', name: '매장/일회용컵', nameEn: 'Store Cup', price: 0, isDefault: true },
          { id: 'cup-tumbler', name: '개인컵(텀블러) 사용', nameEn: 'Personal Tumbler', price: -300 }
        ]
      }
    ],
    hotCoffee: [
      {
        id: 'shot',
        title: '농도 / 에스프레소 샷',
        titleEn: 'Espresso Shot',
        choices: [
          { id: 'shot-default', name: '기본 레시피', nameEn: 'Regular', price: 0, isDefault: true },
          { id: 'shot-light', name: '연하게', nameEn: 'Light', price: 0 },
          { id: 'shot-add1', name: '샷 추가', nameEn: '+1 Shot', price: 500 },
          { id: 'shot-add2', name: '2샷 추가', nameEn: '+2 Shots', price: 1000 }
        ]
      },
      {
        id: 'syrup',
        title: '당도 / 시럽 추가',
        titleEn: 'Syrup & Sweetness',
        choices: [
          { id: 'syr-none', name: '선택안함', nameEn: 'None', price: 0, isDefault: true },
          { id: 'syr-vanilla', name: '바닐라시럽 추가', nameEn: '+Vanilla Syrup', price: 500 },
          { id: 'syr-hazelnut', name: '헤이즐넛시럽 추가', nameEn: '+Hazelnut Syrup', price: 500 },
          { id: 'syr-stevia', name: '스테비아 추가', nameEn: '+Stevia', price: 600 }
        ]
      },
      {
        id: 'temp',
        title: '음료 온도',
        titleEn: 'Temperature',
        choices: [
          { id: 'tmp-reg', name: '기본 온도', nameEn: 'Regular Hot', price: 0, isDefault: true },
          { id: 'tmp-warm', name: '덜 뜨겁게', nameEn: 'Warm', price: 0 },
          { id: 'tmp-extra', name: '아주 뜨겁게', nameEn: 'Extra Hot', price: 0 }
        ]
      },
      {
        id: 'tumbler',
        title: '개인컵 (텀블러 할인)',
        titleEn: 'Personal Cup',
        choices: [
          { id: 'cup-store', name: '매장/일회용컵', nameEn: 'Store Cup', price: 0, isDefault: true },
          { id: 'cup-tumbler', name: '개인컵(텀블러) 사용', nameEn: 'Personal Tumbler', price: -300 }
        ]
      }
    ],
    sweetDrink: [
      {
        id: 'sweet',
        title: '당도 선택',
        titleEn: 'Sweetness',
        choices: [
          { id: 'sw-reg', name: '기본 당도', nameEn: 'Regular Sweet', price: 0, isDefault: true },
          { id: 'sw-less', name: '덜 달게', nameEn: 'Less Sweet', price: 0 },
          { id: 'sw-stevia', name: '스테비아 변경', nameEn: 'Stevia', price: 600 }
        ]
      },
      {
        id: 'topping',
        title: '토핑 추가',
        titleEn: 'Extra Toppings',
        choices: [
          { id: 'top-none', name: '선택안함', nameEn: 'None', price: 0, isDefault: true },
          { id: 'top-whip', name: '휘핑크림 추가', nameEn: '+Whipped Cream', price: 500 },
          { id: 'top-pearl', name: '타피오카 펄 추가', nameEn: '+Tapioca Pearl', price: 700 },
          { id: 'top-konjac', name: '화이트(곤약)펄 추가', nameEn: '+Konjac Pearl', price: 700 },
          { id: 'top-shot', name: '에스프레소 샷 추가', nameEn: '+Espresso Shot', price: 500 },
          { id: 'top-cheese', name: '치즈케이크 큐브', nameEn: '+Cheesecake Cube', price: 1000 }
        ]
      },
      {
        id: 'tumbler',
        title: '개인컵 (텀블러 할인)',
        titleEn: 'Personal Cup',
        choices: [
          { id: 'cup-store', name: '매장/일회용컵', nameEn: 'Store Cup', price: 0, isDefault: true },
          { id: 'cup-tumbler', name: '개인컵(텀블러) 사용', nameEn: 'Personal Tumbler', price: -300 }
        ]
      }
    ],
    dessert: [
      {
        id: 'cutlery',
        title: '식기 / 포장 옵션',
        titleEn: 'Cutlery Option',
        choices: [
          { id: 'cut-yes', name: '포크/나이프 제공', nameEn: 'Include Cutlery', price: 0, isDefault: true },
          { id: 'cut-no', name: '식기류 불필요', nameEn: 'No Cutlery', price: 0 }
        ]
      },
      {
        id: 'dtop',
        title: '디저트 토핑 추가',
        titleEn: 'Dessert Topping',
        choices: [
          { id: 'dt-none', name: '선택안함', nameEn: 'None', price: 0, isDefault: true },
          { id: 'dt-whip', name: '생크림 추가', nameEn: '+Whipped Cream', price: 500 },
          { id: 'dt-honey', name: '아카시아꿀 추가', nameEn: '+Honey Drizzle', price: 700 }
        ]
      }
    ],
    setMenu: [
      {
        id: 'sweet',
        title: '세트 음료 당도',
        titleEn: 'Drink Sweetness',
        choices: [
          { id: 'sw-reg', name: '기본 당도', nameEn: 'Regular', price: 0, isDefault: true },
          { id: 'sw-less', name: '덜 달게', nameEn: 'Less Sweet', price: 0 }
        ]
      },
      {
        id: 'cutlery',
        title: '디저트 식기',
        titleEn: 'Cutlery',
        choices: [
          { id: 'cut-yes', name: '포크/물티슈 제공', nameEn: 'Include Fork', price: 0, isDefault: true },
          { id: 'cut-no', name: '식기류 불필요', nameEn: 'No Cutlery', price: 0 }
        ]
      },
      {
        id: 'tumbler',
        title: '개인컵 (텀블러 할인)',
        titleEn: 'Personal Cup',
        choices: [
          { id: 'cup-store', name: '매장/일회용컵', nameEn: 'Store Cup', price: 0, isDefault: true },
          { id: 'cup-tumbler', name: '개인컵(텀블러) 사용', nameEn: 'Personal Tumbler', price: -300 }
        ]
      }
    ],
    goods: [
      {
        id: 'bag',
        title: '쇼핑백 선택',
        titleEn: 'Shopping Bag',
        choices: [
          { id: 'bag-no', name: '쇼핑백 불필요', nameEn: 'No Bag', price: 0, isDefault: true },
          { id: 'bag-paper', name: '종이 쇼핑백 추가', nameEn: '+Paper Bag', price: 100 }
        ]
      }
    ]
  };

  global.MegaData = { I18N, CATEGORIES, UPSELL_ITEMS, OPTION_PRESETS };
})(window);
