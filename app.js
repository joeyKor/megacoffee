(function () {
  const { I18N, CATEGORIES, UPSELL_ITEMS, OPTION_PRESETS } = window.MegaData;
  const { createDrinkSVG } = window.MegaArt;

  const CATS_PER_PAGE = 10;
  const ITEMS_PER_PAGE = 10;
  const INITIAL_TIMER_SECONDS = 119;
  const INSTALLMENT_OPTIONS = ['일시불', '2개월', '3개월', '5개월', '6개월'];

  function loadNextOrderNo() {
    try {
      const saved = Number(localStorage.getItem('mega_kiosk_order_no'));
      return saved >= 100 ? saved : 247;
    } catch (_) {
      return 247;
    }
  }

  function saveNextOrderNo(no) {
    try {
      localStorage.setItem('mega_kiosk_order_no', String(no));
    } catch (_) {
      // ignore storage restrictions
    }
  }

  const state = {
    lang: 'ko',
    catPage: 0,
    activeMainId: 'recommend',
    currentPage: 0,
    cart: [], // { cartKey, id, name, nameEn, basePrice, unitPrice, options: [{id, name, nameEn, price}], qty }
    orderType: 'takeout', // 'takeout' | 'dinein'
    activeDiscount: null, // { id, amount, name }
    appliedCoupon: null, // { code, amount, name }
    zoomTargetItem: null,

    // 퍼스널 옵션 모달 상태
    optTargetItem: null,
    optGroups: [],
    optSelections: {}, // groupId -> choiceObject
    optQty: 1,

    // 결제/승인 상태
    installmentIdx: 0,
    isApproving: false,
    activeQrBrand: '카카오페이',
    couponMode: 'coupon', // 'coupon' | 'prepaid'
    couponDigits: '',
    stampPhoneDigits: '',
    stampTimer: null,
    stampSec: 15,
    completeTimer: null,
    completeSec: 10,
    lastPaymentInfo: null,
    nextOrderNo: loadNextOrderNo(),

    remainingSeconds: INITIAL_TIMER_SECONDS,
    timerInterval: null,
    toastTimer: null
  };

  const els = {
    mainCategoryBar: document.getElementById('mainCategoryBar'),
    btnCatMore: document.getElementById('btnCatMore'),
    menuGrid: document.getElementById('menuGrid'),
    pageDots: document.getElementById('pageDots'),
    btnPrevPage: document.getElementById('btnPrevPage'),
    btnNextPage: document.getElementById('btnNextPage'),
    cartList: document.getElementById('cartList'),
    timerNumber: document.getElementById('timerNumber'),
    totalCount: document.getElementById('totalCount'),
    totalPrice: document.getElementById('totalPrice'),
    btnClearAll: document.getElementById('btnClearAll'),
    btnPay: document.getElementById('btnPay'),
    btnHome: document.getElementById('btnHome'),
    btnLanguage: document.getElementById('btnLanguage'),
    langModal: document.getElementById('langModal'),
    btnCloseLang: document.getElementById('btnCloseLang'),
    kioskToast: document.getElementById('kioskToast'),

    // 퍼스널 옵션 모달
    optionModal: document.getElementById('optionModal'),
    btnCloseOption: document.getElementById('btnCloseOption'),
    optItemThumb: document.getElementById('optItemThumb'),
    optItemName: document.getElementById('optItemName'),
    optItemDesc: document.getElementById('optItemDesc'),
    btnOptQtyMinus: document.getElementById('btnOptQtyMinus'),
    btnOptQtyPlus: document.getElementById('btnOptQtyPlus'),
    optQtyNum: document.getElementById('optQtyNum'),
    optTotalPrice: document.getElementById('optTotalPrice'),
    optSelectedTags: document.getElementById('optSelectedTags'),
    optGroupsContainer: document.getElementById('optGroupsContainer'),
    btnOptCancel: document.getElementById('btnOptCancel'),
    btnOptConfirm: document.getElementById('btnOptConfirm'),

    // 돋보기 상세 모달
    zoomModal: document.getElementById('zoomModal'),
    btnCloseZoom: document.getElementById('btnCloseZoom'),
    btnZoomCancel: document.getElementById('btnZoomCancel'),
    btnZoomAdd: document.getElementById('btnZoomAdd'),
    zoomImgBox: document.getElementById('zoomImgBox'),
    zoomName: document.getElementById('zoomName'),
    zoomDesc: document.getElementById('zoomDesc'),
    zoomPrice: document.getElementById('zoomPrice'),

    // 주문 세부내역 확인 모달
    orderConfirmModal: document.getElementById('orderConfirmModal'),
    btnCloseOrderModal: document.getElementById('btnCloseOrderModal'),
    orderDetailList: document.getElementById('orderDetailList'),
    upsellTrack: document.getElementById('upsellTrack'),
    modalTotalQty: document.getElementById('modalTotalQty'),
    modalTotalAmount: document.getElementById('modalTotalAmount'),
    btnOrderBack: document.getElementById('btnOrderBack'),
    btnDineIn: document.getElementById('btnDineIn'),
    btnTakeout: document.getElementById('btnTakeout'),

    // 결제수단 선택 모달
    payMethodModal: document.getElementById('payMethodModal'),
    btnClosePayMethod: document.getElementById('btnClosePayMethod'),
    payHeaderAmount: document.getElementById('payHeaderAmount'),
    pmOrderAmt: document.getElementById('pmOrderAmt'),
    pmDiscountAmt: document.getElementById('pmDiscountAmt'),
    pmFinalAmt: document.getElementById('pmFinalAmt'),
    btnTriggerCardPay: document.getElementById('btnTriggerCardPay'),
    btnTriggerCoupon: document.getElementById('btnTriggerCoupon'),
    btnTriggerPrepaid: document.getElementById('btnTriggerPrepaid'),

    // 카드 결제 (간편 결제) 모달
    cardPayModal: document.getElementById('cardPayModal'),
    btnCloseCardPay: document.getElementById('btnCloseCardPay'),
    cardReaderGraphic: document.getElementById('cardReaderGraphic'),
    svgInsertedCard: document.getElementById('svgInsertedCard'),
    cardModalAmount: document.getElementById('cardModalAmount'),
    btnInstallment: document.getElementById('btnInstallment'),
    installmentText: document.getElementById('installmentText'),
    cardModalNumber: document.getElementById('cardModalNumber'),
    cardStatusMsg: document.getElementById('cardStatusMsg'),
    btnCardCancel: document.getElementById('btnCardCancel'),
    btnCardApprove: document.getElementById('btnCardApprove'),

    // QR/바코드 간편결제 모달
    qrPayModal: document.getElementById('qrPayModal'),
    qrPayTitle: document.getElementById('qrPayTitle'),
    btnCloseQrPay: document.getElementById('btnCloseQrPay'),
    qrBrandLabel: document.getElementById('qrBrandLabel'),
    qrScannerGraphic: document.getElementById('qrScannerGraphic'),
    qrMethodVal: document.getElementById('qrMethodVal'),
    qrModalAmount: document.getElementById('qrModalAmount'),
    qrBarcodeVal: document.getElementById('qrBarcodeVal'),
    qrStatusMsg: document.getElementById('qrStatusMsg'),
    btnQrCancel: document.getElementById('btnQrCancel'),
    btnQrApprove: document.getElementById('btnQrApprove'),

    // 쿠폰 / 선불페이 키패드 모달
    couponModal: document.getElementById('couponModal'),
    couponModalTitle: document.getElementById('couponModalTitle'),
    couponGuideText: document.getElementById('couponGuideText'),
    btnCloseCoupon: document.getElementById('btnCloseCoupon'),
    couponInputDisplay: document.getElementById('couponInputDisplay'),
    btnSampleBarcode: document.getElementById('btnSampleBarcode'),
    couponKeypad: document.getElementById('couponKeypad'),
    btnCouponCancel: document.getElementById('btnCouponCancel'),
    btnCouponApply: document.getElementById('btnCouponApply'),

    // 스탬프 적립 모달
    stampModal: document.getElementById('stampModal'),
    stampTimerSec: document.getElementById('stampTimerSec'),
    stampPhoneDisplay: document.getElementById('stampPhoneDisplay'),
    stampKeypad: document.getElementById('stampKeypad'),
    btnStampSkip: document.getElementById('btnStampSkip'),
    btnStampSave: document.getElementById('btnStampSave'),

    // 주문 완료 / 영수증 모달
    completeModal: document.getElementById('completeModal'),
    finalOrderNumber: document.getElementById('finalOrderNumber'),
    finalOrderTypeBadge: document.getElementById('finalOrderTypeBadge'),
    stampSavedNote: document.getElementById('stampSavedNote'),
    receiptPromptBox: document.getElementById('receiptPromptBox'),
    btnNoReceipt: document.getElementById('btnNoReceipt'),
    btnPrintReceipt: document.getElementById('btnPrintReceipt'),
    completeAutoSec: document.getElementById('completeAutoSec'),
    printedReceiptWrap: document.getElementById('printedReceiptWrap'),
    thermalReceiptContent: document.getElementById('thermalReceiptContent'),
    btnFinishOrder: document.getElementById('btnFinishOrder'),

    // 물리 하드웨어 포트
    hwCardSlotBtn: document.getElementById('hwCardSlotBtn'),
    hwBarcodeSlot: document.getElementById('hwBarcodeSlot')
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ko[key] || key;
  }

  function formatPrice(num) {
    return num.toLocaleString('ko-KR');
  }

  function formatWon(num) {
    return state.lang === 'en' ? `₩${formatPrice(num)}` : `${formatPrice(num)}원`;
  }

  function getActiveCategory() {
    return CATEGORIES.find((c) => c.id === state.activeMainId) || CATEGORIES[0];
  }

  function showToast(message) {
    els.kioskToast.textContent = message;
    els.kioskToast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      els.kioskToast.classList.remove('show');
    }, 2200);
  }

  function resetTimer() {
    state.remainingSeconds = INITIAL_TIMER_SECONDS;
    els.timerNumber.textContent = String(state.remainingSeconds);
  }

  function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      if (!els.completeModal.hidden || !els.stampModal.hidden || state.isApproving) {
        return;
      }
      state.remainingSeconds -= 1;
      if (state.remainingSeconds <= 0) {
        resetOrder(true);
        showToast(t('timeoutToast'));
        return;
      }
      els.timerNumber.textContent = String(state.remainingSeconds);
    }, 1000);
  }

  function applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      node.textContent = t(key);
    });
    document.querySelectorAll('.lang-option-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
  }

  function renderVisualThumb(item) {
    if (item.combo) {
      return `
        <div class="combo-thumb">
          <img class="combo-drink" src="${item.combo.drink}" alt="" loading="eager" />
          <img class="combo-dessert" src="${item.combo.dessert}" alt="" loading="eager" />
        </div>
      `;
    }
    if (item.img) {
      const extraStyle = item.imgStyle ? ` style="${item.imgStyle}"` : '';
      return `<img class="menu-photo" src="${item.img}" alt="" loading="eager"${extraStyle} />`;
    }
    return createDrinkSVG(item.art || {});
  }

  // ========== 카테고리 & 메뉴 그리드 ==========
  function renderMainCategories() {
    els.mainCategoryBar.innerHTML = '';
    const totalCatPages = Math.ceil(CATEGORIES.length / CATS_PER_PAGE);
    const start = state.catPage * CATS_PER_PAGE;
    const visibleCats = CATEGORIES.slice(start, start + CATS_PER_PAGE);

    visibleCats.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `main-cat-btn${cat.id === state.activeMainId ? ' active' : ''}`;
      btn.textContent = state.lang === 'en' ? cat.nameEn : cat.name;
      btn.addEventListener('click', () => {
        if (state.activeMainId === cat.id) return;
        state.activeMainId = cat.id;
        state.currentPage = 0;
        resetTimer();
        renderMainCategories();
        renderMenuGrid();
      });
      els.mainCategoryBar.appendChild(btn);
    });

    if (totalCatPages > 1) {
      els.btnCatMore.hidden = false;
      els.btnCatMore.textContent = state.catPage === 0 ? t('catNext') : t('catPrev');
    } else {
      els.btnCatMore.hidden = true;
    }
  }

  function renderMenuGrid() {
    const cat = getActiveCategory();
    const items = cat.items || [];
    const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));
    if (state.currentPage >= totalPages) {
      state.currentPage = totalPages - 1;
    }

    const startIdx = state.currentPage * ITEMS_PER_PAGE;
    const pageItems = items.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    els.menuGrid.innerHTML = '';

    for (let i = 0; i < ITEMS_PER_PAGE; i += 1) {
      const item = pageItems[i];
      if (!item) {
        const emptySlot = document.createElement('div');
        emptySlot.className = 'menu-card empty-slot';
        els.menuGrid.appendChild(emptySlot);
        continue;
      }

      const card = document.createElement('div');
      card.className = 'menu-card';
      card.setAttribute('role', 'button');
      card.tabIndex = 0;

      const badges = item.badges || {};
      const displayName = state.lang === 'en' ? item.nameEn : item.name;
      const priceText = formatWon(item.price);

      let badgeHtml = '';
      if (badges.ribbon === 'new') {
        badgeHtml += `<div class="corner-ribbon"><span>${t('badgeNew')}</span></div>`;
      } else if (badges.ribbon === 'rec') {
        badgeHtml += `<div class="corner-ribbon is-rec"><span>${t('badgeRec')}</span></div>`;
      } else if (badges.ribbon === 'best') {
        badgeHtml += `<div class="corner-ribbon is-best"><span>${t('badgeBest')}</span></div>`;
      }

      if (badges.zeroAlc) {
        badgeHtml += `
          <div class="badge-zero-alc" aria-label="0% 무알콜">
            <span class="zero-circle">0%</span>
            <span class="zero-label">${t('zeroAlc')}</span>
          </div>
        `;
      }

      card.innerHTML = `
        ${badgeHtml}
        <button type="button" class="card-zoom-btn" aria-label="상세보기">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
            <circle cx="10.5" cy="10.5" r="6.5"/>
            <line x1="15.5" y1="15.5" x2="20.5" y2="20.5" stroke-linecap="round"/>
          </svg>
        </button>
        <div class="menu-thumb">${renderVisualThumb(item)}</div>
        <div class="menu-info">
          <div class="menu-name">${displayName}</div>
          <div class="menu-price">${priceText}</div>
        </div>
      `;

      card.querySelector('.card-zoom-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openZoomModal(item);
      });

      card.addEventListener('click', () => {
        openOptionModal(item);
      });

      els.menuGrid.appendChild(card);
    }

    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    els.pageDots.innerHTML = '';
    for (let p = 0; p < totalPages; p += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `page-dot${p === state.currentPage ? ' active' : ''}`;
      dot.setAttribute('aria-label', `${p + 1} 페이지`);
      dot.addEventListener('click', () => {
        state.currentPage = p;
        resetTimer();
        renderMenuGrid();
      });
      els.pageDots.appendChild(dot);
    }

    els.btnPrevPage.classList.toggle('is-hidden', state.currentPage === 0);
    els.btnNextPage.classList.toggle('is-hidden', state.currentPage >= totalPages - 1);
  }

  // ========== 1. 퍼스널 옵션 선택 모달 ==========
  function detectOptionPreset(item) {
    const catId = state.activeMainId;
    const name = item.name || '';
    if (item.combo || catId === 'promo-set') return OPTION_PRESETS.setMenu;
    if (catId === 'goods' || (item.art && item.art.kind === 'goods')) return OPTION_PRESETS.goods;
    if (
      catId === 'dessert' ||
      /팬케이크|모찌|마카롱|감자빵|와앙슈|크로플|케이크/.test(name)
    ) {
      return OPTION_PRESETS.dessert;
    }
    if (catId === 'coffee-hot' || name.includes('(HOT)') || (item.art && item.art.kind === 'hot')) {
      return OPTION_PRESETS.hotCoffee;
    }
    if (
      catId === 'coffee-ice' ||
      catId === 'decaf' ||
      catId === 'coldbrew' ||
      catId === 'espresso' ||
      /아메리카노|메가리카노|할메가|카페라떼|바닐라라떼|큐브라떼|연유라떼|아샷추|콜드브루/.test(name)
    ) {
      return OPTION_PRESETS.icedCoffee;
    }
    return OPTION_PRESETS.sweetDrink;
  }

  function openOptionModal(item) {
    state.optTargetItem = item;
    state.optGroups = detectOptionPreset(item);
    state.optQty = 1;
    state.optSelections = {};

    state.optGroups.forEach((group) => {
      const def = group.choices.find((c) => c.isDefault) || group.choices[0];
      state.optSelections[group.id] = def;
    });

    const displayName = state.lang === 'en' ? item.nameEn : item.name;
    els.optItemThumb.innerHTML = renderVisualThumb(item);
    els.optItemName.textContent = displayName;
    els.optItemDesc.textContent = item.desc || displayName;

    renderOptionGroups();
    updateOptionSummaryUI();
    els.optionModal.hidden = false;
    resetTimer();
  }

  function closeOptionModal() {
    els.optionModal.hidden = true;
    state.optTargetItem = null;
  }

  function getSelectedCustomOptions() {
    const list = [];
    state.optGroups.forEach((g) => {
      const chosen = state.optSelections[g.id];
      if (chosen && !chosen.isDefault) {
        list.push(chosen);
      }
    });
    return list;
  }

  function getOptionExtraPrice() {
    return Object.values(state.optSelections).reduce((sum, c) => sum + (c ? c.price : 0), 0);
  }

  function updateOptionSummaryUI() {
    if (!state.optTargetItem) return;
    const unitPrice = Math.max(0, state.optTargetItem.price + getOptionExtraPrice());
    const total = unitPrice * state.optQty;
    els.optQtyNum.textContent = String(state.optQty);
    els.optTotalPrice.textContent = formatWon(total);

    const customOpts = getSelectedCustomOptions();
    if (customOpts.length === 0) {
      els.optSelectedTags.innerHTML = `<span>${t('noOptionSelected')}</span>`;
    } else {
      els.optSelectedTags.innerHTML = customOpts
        .map((c) => {
          const label = state.lang === 'en' ? c.nameEn : c.name;
          const pStr = c.price > 0 ? `(+${formatPrice(c.price)})` : c.price < 0 ? `(${formatPrice(c.price)})` : '';
          return `<span class="opt-chip">${label}${pStr}</span>`;
        })
        .join('');
    }
  }

  function renderOptionGroups() {
    els.optGroupsContainer.innerHTML = '';
    state.optGroups.forEach((group) => {
      const wrap = document.createElement('div');
      wrap.className = 'opt-group-block';

      const gTitle = state.lang === 'en' ? group.titleEn : group.title;
      const selectedChoice = state.optSelections[group.id];

      const titleEl = document.createElement('div');
      titleEl.className = 'opt-group-title';
      titleEl.textContent = gTitle;
      wrap.appendChild(titleEl);

      const grid = document.createElement('div');
      grid.className = 'opt-choices-grid';

      group.choices.forEach((choice) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = selectedChoice && selectedChoice.id === choice.id;
        btn.className = `opt-choice-btn${isActive ? ' active' : ''}`;

        const cName = state.lang === 'en' ? choice.nameEn : choice.name;
        let pText = '0원';
        if (state.lang === 'en') {
          pText = choice.price === 0 ? '₩0' : choice.price > 0 ? `+₩${formatPrice(choice.price)}` : `-₩${formatPrice(Math.abs(choice.price))}`;
        } else {
          pText = choice.price === 0 ? '0원' : choice.price > 0 ? `+${formatPrice(choice.price)}원` : `${formatPrice(choice.price)}원`;
        }

        btn.innerHTML = `
          <span class="opt-choice-name">${cName}</span>
          <span class="opt-choice-price">${pText}</span>
        `;

        btn.addEventListener('click', () => {
          state.optSelections[group.id] = choice;
          resetTimer();
          renderOptionGroups();
          updateOptionSummaryUI();
        });

        grid.appendChild(btn);
      });

      wrap.appendChild(grid);
      els.optGroupsContainer.appendChild(wrap);
    });
  }

  function confirmOptionAndAddToCart() {
    if (!state.optTargetItem) return;
    const customOpts = getSelectedCustomOptions();
    const unitPrice = Math.max(0, state.optTargetItem.price + getOptionExtraPrice());
    addToCartWithOptions(state.optTargetItem, customOpts, unitPrice, state.optQty);
    closeOptionModal();
  }

  // ========== 2. 돋보기 상세 모달 ==========
  function openZoomModal(item) {
    state.zoomTargetItem = item;
    const displayName = state.lang === 'en' ? item.nameEn : item.name;
    els.zoomImgBox.innerHTML = renderVisualThumb(item);
    els.zoomName.textContent = displayName;
    els.zoomDesc.textContent = item.desc || displayName;
    els.zoomPrice.textContent = formatWon(item.price);
    els.zoomModal.hidden = false;
    resetTimer();
  }

  function closeZoomModal() {
    els.zoomModal.hidden = true;
    state.zoomTargetItem = null;
  }

  // ========== 장바구니 관리 ==========
  function addToCartWithOptions(item, options = [], unitPrice = item.price, qty = 1) {
    const optSignature = options.map((o) => o.id).sort().join('|');
    const cartKey = `${item.id}__${optSignature}`;
    const existing = state.cart.find((c) => c.cartKey === cartKey);

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        cartKey,
        id: item.id,
        name: item.name,
        nameEn: item.nameEn,
        basePrice: item.price,
        unitPrice,
        options: options.map((o) => ({ ...o })),
        qty
      });
    }
    resetTimer();
    renderCart();
  }

  function updateCartQty(cartKey, delta) {
    const target = state.cart.find((c) => c.cartKey === cartKey);
    if (!target) return;
    target.qty += delta;
    if (target.qty <= 0) {
      state.cart = state.cart.filter((c) => c.cartKey !== cartKey);
    }
    resetTimer();
    renderCart();
  }

  function removeCartItem(cartKey) {
    state.cart = state.cart.filter((c) => c.cartKey !== cartKey);
    resetTimer();
    renderCart();
  }

  function formatOptionLine(options) {
    if (!options || options.length === 0) return '';
    return options
      .map((o) => {
        const nm = state.lang === 'en' ? o.nameEn : o.name;
        if (o.price > 0) return `${nm}(+${formatPrice(o.price)})`;
        if (o.price < 0) return `${nm}(${formatPrice(o.price)})`;
        return nm;
      })
      .join(', ');
  }

  function renderCart() {
    els.cartList.innerHTML = '';
    let totalCount = 0;
    let totalPrice = 0;

    state.cart.forEach((item) => {
      totalCount += item.qty;
      totalPrice += item.unitPrice * item.qty;

      const row = document.createElement('div');
      row.className = 'cart-item';

      const displayName = state.lang === 'en' ? item.nameEn : item.name;
      const optStr = formatOptionLine(item.options);
      const linePrice = formatWon(item.unitPrice * item.qty);

      row.innerHTML = `
        <button type="button" class="cart-remove-btn" aria-label="삭제">×</button>
        <div class="cart-item-main">
          <div class="cart-item-name" title="${displayName}">${displayName}</div>
          ${optStr ? `<div class="cart-item-opts" title="${optStr}">└ ${optStr}</div>` : ''}
        </div>
        <div class="cart-qty-ctrl">
          <button type="button" class="qty-btn qty-minus" aria-label="수량 감소">−</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn qty-plus" aria-label="수량 증가">+</button>
        </div>
        <div class="cart-item-price">${linePrice}</div>
      `;

      row.querySelector('.cart-remove-btn').addEventListener('click', () => removeCartItem(item.cartKey));
      row.querySelector('.qty-minus').addEventListener('click', () => updateCartQty(item.cartKey, -1));
      row.querySelector('.qty-plus').addEventListener('click', () => updateCartQty(item.cartKey, 1));

      els.cartList.appendChild(row);
    });

    els.totalCount.textContent = String(totalCount);
    els.totalPrice.textContent = formatPrice(totalPrice);
  }

  // ========== 3. 주문 세부내역 확인 모달 ==========
  function renderOrderConfirmModal() {
    els.orderDetailList.innerHTML = '';
    let totalCount = 0;
    let totalPrice = 0;

    state.cart.forEach((item, index) => {
      totalCount += item.qty;
      totalPrice += item.unitPrice * item.qty;

      const row = document.createElement('div');
      row.className = 'order-detail-row';

      const displayName = state.lang === 'en' ? item.nameEn : item.name;
      const optStr = formatOptionLine(item.options);
      const qtyText = state.lang === 'en' ? `${item.qty}ea` : `${item.qty}개`;
      const priceText = formatWon(item.unitPrice * item.qty);

      row.innerHTML = `
        <span class="order-detail-num">${index + 1}</span>
        <div class="order-detail-name-wrap">
          <span class="order-detail-name" title="${displayName}">${displayName}</span>
          ${optStr ? `<span class="order-detail-opts">└ ${optStr}</span>` : ''}
        </div>
        <span class="order-detail-qty">${qtyText}</span>
        <span class="order-detail-price">${priceText}</span>
      `;
      els.orderDetailList.appendChild(row);
    });

    els.modalTotalQty.textContent = String(totalCount);
    els.modalTotalAmount.textContent = formatPrice(totalPrice);
  }

  function renderUpsellItems() {
    els.upsellTrack.innerHTML = '';
    (UPSELL_ITEMS || []).forEach((item) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'upsell-card';

      const displayName = state.lang === 'en' ? item.nameEn : item.name;
      const priceText = formatWon(item.price);

      card.innerHTML = `
        <svg class="upsell-zoom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5"/>
          <line x1="16" y1="16" x2="21" y2="21" stroke-linecap="round"/>
        </svg>
        <div class="upsell-thumb">${renderVisualThumb(item)}</div>
        <div class="upsell-name" title="${displayName}">${displayName}</div>
        <div class="upsell-price">${priceText}</div>
      `;

      card.addEventListener('click', () => {
        addToCartWithOptions(item, [], item.price, 1);
        renderOrderConfirmModal();
        showToast(t('upsellAddedToast'));
      });

      els.upsellTrack.appendChild(card);
    });
  }

  function openOrderConfirmModal() {
    renderOrderConfirmModal();
    renderUpsellItems();
    els.orderConfirmModal.hidden = false;
    resetTimer();
  }

  function closeOrderConfirmModal() {
    closePayMethodModal();
    els.orderConfirmModal.hidden = true;
  }

  // ========== 4. 결제수단 선택 모달 ==========
  function getCartTotalPrice() {
    return state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  }

  function getTotalDiscountAmount() {
    const orderTotal = getCartTotalPrice();
    const membershipAmt = state.activeDiscount ? state.activeDiscount.amount : 0;
    const couponAmt = state.appliedCoupon ? state.appliedCoupon.amount : 0;
    return Math.min(orderTotal, membershipAmt + couponAmt);
  }

  function getFinalPayAmount() {
    return Math.max(0, getCartTotalPrice() - getTotalDiscountAmount());
  }

  function renderPayMethodAmounts() {
    const orderTotal = getCartTotalPrice();
    const discount = getTotalDiscountAmount();
    const finalTotal = getFinalPayAmount();

    els.payHeaderAmount.textContent = formatPrice(finalTotal);
    els.pmOrderAmt.textContent = formatPrice(orderTotal);
    els.pmDiscountAmt.textContent = formatPrice(discount);
    els.pmFinalAmt.textContent = formatPrice(finalTotal);

    document.querySelectorAll('.discount-btn').forEach((btn) => {
      const isSelected = Boolean(state.activeDiscount && state.activeDiscount.id === btn.dataset.discountId);
      btn.classList.toggle('active', isSelected);
    });
  }

  function openPayMethodModal(orderType) {
    state.orderType = orderType;
    state.activeDiscount = null;
    state.appliedCoupon = null;
    renderPayMethodAmounts();
    els.payMethodModal.hidden = false;
    resetTimer();
  }

  function closePayMethodModal() {
    els.payMethodModal.hidden = true;
  }

  // ========== 5. 카드 결제 (간편 결제) 모달 ==========
  function openCardPayModal() {
    const finalAmt = getFinalPayAmount();
    if (finalAmt === 0) {
      proceedToStampAfterPayment({ method: '할인/쿠폰 전액결제', cardNo: '-', approvalNo: '00000000' });
      return;
    }

    state.installmentIdx = 0;
    state.isApproving = false;

    // 실제 키오스크 사진처럼 뒤쪽에 메인 메뉴 화면이 딤드되어 보이도록 이전 모달 숨김
    els.payMethodModal.hidden = true;
    els.orderConfirmModal.hidden = true;

    els.cardModalAmount.textContent = formatPrice(finalAmt);
    els.installmentText.textContent = INSTALLMENT_OPTIONS[0];
    els.cardModalNumber.textContent = '';
    els.cardStatusMsg.hidden = true;
    els.svgInsertedCard.classList.remove('deep-inserted');
    els.btnCardApprove.disabled = false;
    els.btnCardCancel.disabled = false;

    els.hwCardSlotBtn.classList.add('ready-glow');
    els.cardPayModal.hidden = false;
    resetTimer();
  }

  function cancelCardPayBackToMethods() {
    if (state.isApproving) return;
    els.hwCardSlotBtn.classList.remove('ready-glow');
    els.cardPayModal.hidden = true;
    els.orderConfirmModal.hidden = false;
    els.payMethodModal.hidden = false;
    resetTimer();
  }

  function executeCardApproval() {
    if (state.isApproving || els.cardPayModal.hidden) return;
    state.isApproving = true;
    els.btnCardApprove.disabled = true;
    els.btnCardCancel.disabled = true;

    // 카드가 리더기로 쏙 들어가는 애니메이션 + 마스킹된 카드번호 표시
    els.svgInsertedCard.classList.add('deep-inserted');
    els.cardModalNumber.textContent = '5412-75**-****-7893';
    els.cardStatusMsg.textContent = 'IC카드 승인 요청 중입니다. 카드를 뽑지 마세요...';
    els.cardStatusMsg.hidden = false;

    setTimeout(() => {
      els.cardStatusMsg.textContent = '승인이 완료되었습니다! 카드를 제거해주세요.';
      setTimeout(() => {
        state.isApproving = false;
        els.hwCardSlotBtn.classList.remove('ready-glow');
        els.cardPayModal.hidden = true;
        const approvalNo = String(Math.floor(10000000 + Math.random() * 89999999));
        proceedToStampAfterPayment({
          method: `신용/체크카드 (${INSTALLMENT_OPTIONS[state.installmentIdx]})`,
          cardNo: '5412-75**-****-7893',
          approvalNo
        });
      }, 550);
    }, 1050);
  }

  // ========== 6. 간편결제 (바코드/QR 스캔) 모달 ==========
  function openQrPayModal(brandName) {
    const finalAmt = getFinalPayAmount();
    if (finalAmt === 0) {
      proceedToStampAfterPayment({ method: '할인/쿠폰 전액결제', cardNo: '-', approvalNo: '00000000' });
      return;
    }

    state.activeQrBrand = brandName;
    state.isApproving = false;

    els.payMethodModal.hidden = true;
    els.orderConfirmModal.hidden = true;

    els.qrPayTitle.textContent = `${brandName} 결제`;
    els.qrBrandLabel.textContent = brandName;
    els.qrMethodVal.textContent = brandName;
    els.qrModalAmount.textContent = formatPrice(finalAmt);
    els.qrBarcodeVal.textContent = '';
    els.qrStatusMsg.hidden = true;
    els.btnQrApprove.disabled = false;
    els.btnQrCancel.disabled = false;

    const glass = els.hwBarcodeSlot.querySelector('.hw-scanner-glass');
    if (glass) glass.classList.add('scanning');

    els.qrPayModal.hidden = false;
    resetTimer();
  }

  function cancelQrPayBackToMethods() {
    if (state.isApproving) return;
    const glass = els.hwBarcodeSlot.querySelector('.hw-scanner-glass');
    if (glass) glass.classList.remove('scanning');
    els.qrPayModal.hidden = true;
    els.orderConfirmModal.hidden = false;
    els.payMethodModal.hidden = false;
    resetTimer();
  }

  function executeQrApproval() {
    if (state.isApproving || els.qrPayModal.hidden) return;
    state.isApproving = true;
    els.btnQrApprove.disabled = true;
    els.btnQrCancel.disabled = true;

    els.qrBarcodeVal.textContent = '2810-4920-8831-04';
    els.qrStatusMsg.textContent = `${state.activeQrBrand} 바코드 승인 처리 중입니다...`;
    els.qrStatusMsg.hidden = false;

    setTimeout(() => {
      state.isApproving = false;
      const glass = els.hwBarcodeSlot.querySelector('.hw-scanner-glass');
      if (glass) glass.classList.remove('scanning');
      els.qrPayModal.hidden = true;

      const approvalNo = String(Math.floor(10000000 + Math.random() * 89999999));
      proceedToStampAfterPayment({
        method: state.activeQrBrand,
        cardNo: '2810-49**-****-3104',
        approvalNo
      });
    }, 950);
  }

  // ========== 7. 모바일 쿠폰 / 메가선불페이 키패드 모달 ==========
  function openCouponModal(mode) {
    state.couponMode = mode; // 'coupon' | 'prepaid'
    state.couponDigits = '';

    if (mode === 'prepaid') {
      els.couponModalTitle.textContent = '메가선불페이 결제';
      els.couponGuideText.textContent = '메가선불페이 바코드를 스캔하거나 카드번호(12자리)를 입력해주세요.';
    } else {
      els.couponModalTitle.textContent = '모바일 쿠폰 사용';
      els.couponGuideText.textContent = '모바일 교환권/금액권 바코드를 스캔하거나 번호(12자리)를 입력해주세요.';
    }

    renderCouponDigits();
    const glass = els.hwBarcodeSlot.querySelector('.hw-scanner-glass');
    if (glass) glass.classList.add('scanning');
    els.couponModal.hidden = false;
    resetTimer();
  }

  function closeCouponModal() {
    const glass = els.hwBarcodeSlot.querySelector('.hw-scanner-glass');
    if (glass) glass.classList.remove('scanning');
    els.couponModal.hidden = true;
  }

  function renderCouponDigits() {
    if (!state.couponDigits) {
      els.couponInputDisplay.textContent = '바코드 번호 12자리 입력';
      els.couponInputDisplay.classList.add('placeholder');
      return;
    }
    els.couponInputDisplay.classList.remove('placeholder');
    const chunks = state.couponDigits.match(/.{1,4}/g) || [];
    els.couponInputDisplay.textContent = chunks.join(' - ');
  }

  function applyCouponOrPrepaid() {
    if (state.couponDigits.length < 8) {
      showToast('바코드 번호를 입력하거나 [바코드 스캔]을 눌러주세요.');
      return;
    }

    const formattedCode = (state.couponDigits.match(/.{1,4}/g) || []).join('-');
    closeCouponModal();

    if (state.couponMode === 'prepaid') {
      els.payMethodModal.hidden = true;
      els.orderConfirmModal.hidden = true;
      const approvalNo = String(Math.floor(10000000 + Math.random() * 89999999));
      proceedToStampAfterPayment({
        method: '메가선불페이',
        cardNo: formattedCode,
        approvalNo
      });
      return;
    }

    // 모바일 쿠폰(2,000원 금액권) 적용
    state.appliedCoupon = {
      code: formattedCode,
      amount: 2000,
      name: '모바일 금액권(2,000원)'
    };
    renderPayMethodAmounts();
    showToast('모바일 쿠폰(2,000원)이 적용되었습니다.');

    if (getFinalPayAmount() === 0) {
      setTimeout(() => {
        els.payMethodModal.hidden = true;
        els.orderConfirmModal.hidden = true;
        proceedToStampAfterPayment({
          method: '모바일 쿠폰 전액결제',
          cardNo: formattedCode,
          approvalNo: String(Math.floor(10000000 + Math.random() * 89999999))
        });
      }, 500);
    }
  }

  // ========== 8. 메가커피 스탬프 적립 모달 ==========
  function proceedToStampAfterPayment(paymentInfo) {
    state.lastPaymentInfo = {
      ...paymentInfo,
      orderTotal: getCartTotalPrice(),
      discountTotal: getTotalDiscountAmount(),
      finalTotal: getFinalPayAmount()
    };
    state.stampPhoneDigits = '';
    renderStampPhone();

    state.stampSec = 15;
    els.stampTimerSec.textContent = String(state.stampSec);
    els.stampModal.hidden = false;

    clearInterval(state.stampTimer);
    state.stampTimer = setInterval(() => {
      state.stampSec -= 1;
      els.stampTimerSec.textContent = String(Math.max(0, state.stampSec));
      if (state.stampSec <= 0) {
        clearInterval(state.stampTimer);
        openCompleteModal(null);
      }
    }, 1000);
  }

  function renderStampPhone() {
    const d = state.stampPhoneDigits;
    if (d.length <= 4) {
      els.stampPhoneDisplay.textContent = `010 - ${d}`;
    } else {
      els.stampPhoneDisplay.textContent = `010 - ${d.slice(0, 4)} - ${d.slice(4, 8)}`;
    }
  }

  // ========== 9. 주문번호 발급 & 감열지 영수증 출력 모달 ==========
  function openCompleteModal(savedPhone) {
    clearInterval(state.stampTimer);
    els.stampModal.hidden = true;

    const assignedOrderNo = state.nextOrderNo;
    state.nextOrderNo += 1;
    saveNextOrderNo(state.nextOrderNo);
    state.lastPaymentInfo.orderNo = assignedOrderNo;
    state.lastPaymentInfo.savedPhone = savedPhone;

    els.finalOrderNumber.textContent = String(assignedOrderNo);
    els.finalOrderTypeBadge.textContent = state.orderType === 'dinein' ? '매장 (다회용컵)' : '포장 (일회용컵)';

    const totalCups = state.cart.reduce((s, item) => s + item.qty, 0);
    if (savedPhone) {
      els.stampSavedNote.textContent = `010-****-${savedPhone.slice(-4)} 번호로 스탬프 ${totalCups}개가 적립되었습니다!`;
      els.stampSavedNote.hidden = false;
    } else {
      els.stampSavedNote.hidden = true;
    }

    els.receiptPromptBox.hidden = false;
    els.printedReceiptWrap.hidden = true;

    state.completeSec = 10;
    els.completeAutoSec.textContent = String(state.completeSec);
    els.completeModal.hidden = false;

    clearInterval(state.completeTimer);
    state.completeTimer = setInterval(() => {
      state.completeSec -= 1;
      els.completeAutoSec.textContent = String(Math.max(0, state.completeSec));
      if (state.completeSec <= 0) {
        clearInterval(state.completeTimer);
        resetOrder(true);
      }
    }, 1000);
  }

  function printThermalReceipt() {
    clearInterval(state.completeTimer);
    const info = state.lastPaymentInfo;
    if (!info) return;

    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const dateStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const supplyAmt = Math.round(info.finalTotal / 1.1);
    const vatAmt = info.finalTotal - supplyAmt;
    const typeLabel = state.orderType === 'dinein' ? '[매장 / 다회용컵]' : '[포장 / 일회용컵]';

    const itemsHtml = state.cart
      .map((item) => {
        const optStr = formatOptionLine(item.options);
        return `
          <div class="rcp-row">
            <span>${item.name} x${item.qty}</span>
            <span>${formatPrice(item.unitPrice * item.qty)}</span>
          </div>
          ${optStr ? `<div class="rcp-sub">└ ${optStr}</div>` : ''}
        `;
      })
      .join('');

    els.thermalReceiptContent.innerHTML = `
      <div class="rcp-center">
        <div class="rcp-title">메가엠지씨커피 (MEGA COFFEE)</div>
        <div>사업자: 214-88-92145 / 대표: 홍길동</div>
        <div>TEL: 02-1588-8298</div>
        <hr class="rcp-hr"/>
        <div>${typeLabel}</div>
        <div class="rcp-order-no">주문번호 : ${info.orderNo}</div>
      </div>
      <hr class="rcp-hr"/>
      <div class="rcp-row"><span>거래일시</span><span>${dateStr}</span></div>
      <div class="rcp-row"><span>단말기</span><span>EASY-KIOSK EK-192</span></div>
      <hr class="rcp-hr"/>
      <div class="rcp-row bold"><span>품명 / 수량</span><span>금액</span></div>
      <hr class="rcp-hr"/>
      ${itemsHtml}
      <hr class="rcp-hr"/>
      <div class="rcp-row"><span>주문합계</span><span>${formatPrice(info.orderTotal)}원</span></div>
      ${info.discountTotal > 0 ? `<div class="rcp-row"><span>할인금액</span><span>-${formatPrice(info.discountTotal)}원</span></div>` : ''}
      <div class="rcp-row"><span>공급가액</span><span>${formatPrice(supplyAmt)}원</span></div>
      <div class="rcp-row"><span>부가세(VAT)</span><span>${formatPrice(vatAmt)}원</span></div>
      <div class="rcp-row bold"><span>총 결제금액</span><span>${formatPrice(info.finalTotal)}원</span></div>
      <hr class="rcp-hr"/>
      <div class="rcp-row"><span>결제수단</span><span>${info.method}</span></div>
      <div class="rcp-row"><span>카드/바코드</span><span>${info.cardNo}</span></div>
      <div class="rcp-row"><span>승인번호</span><span>${info.approvalNo}</span></div>
      ${info.savedPhone ? `<div class="rcp-row"><span>스탬프적립</span><span>010-****-${info.savedPhone.slice(-4)}</span></div>` : ''}
      <hr class="rcp-hr"/>
      <div class="rcp-center">이용해 주셔서 감사합니다.</div>
    `;

    els.receiptPromptBox.hidden = true;
    els.printedReceiptWrap.hidden = false;
  }

  function closeAllModals() {
    clearInterval(state.stampTimer);
    clearInterval(state.completeTimer);
    state.isApproving = false;
    els.hwCardSlotBtn.classList.remove('ready-glow');
    const glass = els.hwBarcodeSlot.querySelector('.hw-scanner-glass');
    if (glass) glass.classList.remove('scanning');

    els.optionModal.hidden = true;
    els.zoomModal.hidden = true;
    els.orderConfirmModal.hidden = true;
    els.payMethodModal.hidden = true;
    els.cardPayModal.hidden = true;
    els.qrPayModal.hidden = true;
    els.couponModal.hidden = true;
    els.stampModal.hidden = true;
    els.completeModal.hidden = true;
  }

  function resetOrder(silent = false) {
    closeAllModals();
    state.cart = [];
    state.activeDiscount = null;
    state.appliedCoupon = null;
    state.catPage = 0;
    state.activeMainId = 'recommend';
    state.currentPage = 0;
    resetTimer();
    renderMainCategories();
    renderMenuGrid();
    renderCart();
    if (!silent) {
      showToast(t('resetToast'));
    }
  }

  // ========== 이벤트 바인딩 ==========
  function bindEvents() {
    els.btnCatMore.addEventListener('click', () => {
      const totalCatPages = Math.ceil(CATEGORIES.length / CATS_PER_PAGE);
      state.catPage = (state.catPage + 1) % totalCatPages;
      const firstInPage = CATEGORIES[state.catPage * CATS_PER_PAGE];
      if (firstInPage) {
        state.activeMainId = firstInPage.id;
        state.currentPage = 0;
      }
      resetTimer();
      renderMainCategories();
      renderMenuGrid();
    });

    els.btnPrevPage.addEventListener('click', () => {
      if (state.currentPage > 0) {
        state.currentPage -= 1;
        resetTimer();
        renderMenuGrid();
      }
    });

    els.btnNextPage.addEventListener('click', () => {
      const cat = getActiveCategory();
      const totalPages = Math.max(1, Math.ceil((cat.items || []).length / ITEMS_PER_PAGE));
      if (state.currentPage < totalPages - 1) {
        state.currentPage += 1;
        resetTimer();
        renderMenuGrid();
      }
    });

    els.btnClearAll.addEventListener('click', () => {
      if (state.cart.length === 0) return;
      state.cart = [];
      resetTimer();
      renderCart();
    });

    els.btnHome.addEventListener('click', () => {
      if (state.isApproving) return;
      resetOrder(false);
    });

    els.btnPay.addEventListener('click', () => {
      if (state.cart.length === 0) {
        showToast(t('emptyCartToast'));
        return;
      }
      openOrderConfirmModal();
    });

    // 퍼스널 옵션 모달
    els.btnCloseOption.addEventListener('click', closeOptionModal);
    els.btnOptCancel.addEventListener('click', closeOptionModal);
    els.optionModal.addEventListener('click', (e) => {
      if (e.target === els.optionModal) closeOptionModal();
    });
    els.btnOptQtyMinus.addEventListener('click', () => {
      if (state.optQty > 1) {
        state.optQty -= 1;
        resetTimer();
        updateOptionSummaryUI();
      }
    });
    els.btnOptQtyPlus.addEventListener('click', () => {
      state.optQty += 1;
      resetTimer();
      updateOptionSummaryUI();
    });
    els.btnOptConfirm.addEventListener('click', confirmOptionAndAddToCart);

    // 돋보기 상세 모달 -> 옵션 선택 모달 연동
    els.btnCloseZoom.addEventListener('click', closeZoomModal);
    els.btnZoomCancel.addEventListener('click', closeZoomModal);
    els.zoomModal.addEventListener('click', (e) => {
      if (e.target === els.zoomModal) closeZoomModal();
    });
    els.btnZoomAdd.addEventListener('click', () => {
      const item = state.zoomTargetItem;
      closeZoomModal();
      if (item) openOptionModal(item);
    });

    // 주문 세부내역 확인 모달
    els.btnCloseOrderModal.addEventListener('click', () => {
      closeOrderConfirmModal();
      resetTimer();
    });
    els.btnOrderBack.addEventListener('click', () => {
      closeOrderConfirmModal();
      resetTimer();
    });
    els.orderConfirmModal.addEventListener('click', (e) => {
      if (e.target === els.orderConfirmModal) {
        closeOrderConfirmModal();
        resetTimer();
      }
    });
    els.btnDineIn.addEventListener('click', () => openPayMethodModal('dinein'));
    els.btnTakeout.addEventListener('click', () => openPayMethodModal('takeout'));

    // 결제수단 선택 모달
    els.btnClosePayMethod.addEventListener('click', () => {
      closePayMethodModal();
      resetTimer();
    });
    els.payMethodModal.addEventListener('click', (e) => {
      if (e.target === els.payMethodModal) {
        closePayMethodModal();
        resetTimer();
      }
    });

    document.querySelectorAll('.discount-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.discountId;
        const amount = Number(btn.dataset.discountAmount) || 0;
        const name = btn.dataset.methodName || id;
        if (state.activeDiscount && state.activeDiscount.id === id) {
          state.activeDiscount = null;
          showToast(`${name} ${t('discountRemoved')}`);
        } else {
          state.activeDiscount = { id, amount, name };
          showToast(`${name} (-${formatPrice(amount)}원) ${t('discountApplied')}`);
        }
        renderPayMethodAmounts();
        resetTimer();
      });
    });

    // 카드결제 모달 진입 및 승인
    els.btnTriggerCardPay.addEventListener('click', openCardPayModal);
    els.btnCloseCardPay.addEventListener('click', cancelCardPayBackToMethods);
    els.btnCardCancel.addEventListener('click', cancelCardPayBackToMethods);
    els.btnCardApprove.addEventListener('click', executeCardApproval);
    els.cardReaderGraphic.addEventListener('click', executeCardApproval);
    els.hwCardSlotBtn.addEventListener('click', () => {
      if (!els.cardPayModal.hidden) {
        executeCardApproval();
      } else if (state.cart.length > 0 && !els.payMethodModal.hidden) {
        openCardPayModal();
      }
    });

    els.btnInstallment.addEventListener('click', () => {
      if (getFinalPayAmount() < 50000) {
        showToast('50,000원 이상 결제 시 할부 개월 선택이 가능합니다.');
        return;
      }
      state.installmentIdx = (state.installmentIdx + 1) % INSTALLMENT_OPTIONS.length;
      els.installmentText.textContent = INSTALLMENT_OPTIONS[state.installmentIdx];
      resetTimer();
    });

    // 간편결제 QR/바코드 모달
    document.querySelectorAll('.qr-pay-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        openQrPayModal(btn.dataset.payBrand || '간편결제');
      });
    });
    els.btnCloseQrPay.addEventListener('click', cancelQrPayBackToMethods);
    els.btnQrCancel.addEventListener('click', cancelQrPayBackToMethods);
    els.btnQrApprove.addEventListener('click', executeQrApproval);
    els.qrScannerGraphic.addEventListener('click', executeQrApproval);

    // 쿠폰 / 메가선불페이 키패드 모달
    els.btnTriggerCoupon.addEventListener('click', () => openCouponModal('coupon'));
    els.btnTriggerPrepaid.addEventListener('click', () => openCouponModal('prepaid'));
    els.btnCloseCoupon.addEventListener('click', closeCouponModal);
    els.btnCouponCancel.addEventListener('click', closeCouponModal);
    els.btnSampleBarcode.addEventListener('click', () => {
      state.couponDigits = '924810548821';
      renderCouponDigits();
    });
    els.hwBarcodeSlot.addEventListener('click', () => {
      if (!els.qrPayModal.hidden) {
        executeQrApproval();
      } else if (!els.couponModal.hidden) {
        state.couponDigits = '924810548821';
        renderCouponDigits();
        applyCouponOrPrepaid();
      }
    });

    els.couponKeypad.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-key]');
      if (!btn) return;
      const key = btn.dataset.key;
      if (key === 'clear') {
        state.couponDigits = '';
      } else if (key === 'back') {
        state.couponDigits = state.couponDigits.slice(0, -1);
      } else if (state.couponDigits.length < 12) {
        state.couponDigits += key;
      }
      renderCouponDigits();
      resetTimer();
    });
    els.btnCouponApply.addEventListener('click', applyCouponOrPrepaid);

    // 스탬프 적립 키패드 모달
    els.stampKeypad.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-key]');
      if (!btn) return;
      const key = btn.dataset.key;
      if (key === '010') {
        state.stampPhoneDigits = '';
      } else if (key === 'back') {
        state.stampPhoneDigits = state.stampPhoneDigits.slice(0, -1);
      } else if (state.stampPhoneDigits.length < 8) {
        state.stampPhoneDigits += key;
      }
      renderStampPhone();
    });
    els.btnStampSkip.addEventListener('click', () => openCompleteModal(null));
    els.btnStampSave.addEventListener('click', () => {
      if (state.stampPhoneDigits.length < 7) {
        showToast('휴대폰 번호 8자리를 모두 입력해주세요.');
        return;
      }
      openCompleteModal(`010${state.stampPhoneDigits}`);
    });

    // 주문 완료 & 영수증 모달
    els.btnNoReceipt.addEventListener('click', () => resetOrder(true));
    els.btnPrintReceipt.addEventListener('click', printThermalReceipt);
    els.btnFinishOrder.addEventListener('click', () => resetOrder(true));

    // 언어 전환
    els.btnLanguage.addEventListener('click', () => {
      els.langModal.hidden = false;
      resetTimer();
    });
    els.btnCloseLang.addEventListener('click', () => {
      els.langModal.hidden = true;
    });
    els.langModal.addEventListener('click', (e) => {
      if (e.target === els.langModal) {
        els.langModal.hidden = true;
      }
    });
    document.querySelectorAll('.lang-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        els.langModal.hidden = true;
        applyStaticI18n();
        renderMainCategories();
        renderMenuGrid();
        renderCart();
        if (!els.orderConfirmModal.hidden) {
          renderOrderConfirmModal();
          renderUpsellItems();
        }
        resetTimer();
      });
    });
  }

  function init() {
    applyStaticI18n();
    renderMainCategories();
    renderMenuGrid();
    renderCart();
    bindEvents();
    startTimer();
  }

  init();
})();
