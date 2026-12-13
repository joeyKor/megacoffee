// 메가커피 시그니처 노란 코스터 + 음료/푸드/상품 SVG 일러스트 생성기
(function (global) {
  let uidCounter = 0;
  function uid(prefix) {
    uidCounter += 1;
    return `${prefix}_${uidCounter}`;
  }

  function renderCoaster(cy = 104, rx = 38, ry = 12.5) {
    return `
      <ellipse cx="60" cy="${cy + 3}" rx="${rx + 2}" ry="${ry + 1}" fill="rgba(0,0,0,0.09)"/>
      <ellipse cx="60" cy="${cy}" rx="${rx}" ry="${ry}" fill="#e5c518"/>
      <ellipse cx="60" cy="${cy - 1}" rx="${rx - 4}" ry="${ry - 2.2}" fill="#f1d32a"/>
    `;
  }

  function renderGarnish(garnish) {
    if (garnish === 'honey') {
      return `
        <g transform="translate(22, 92)">
          <ellipse cx="14" cy="11" rx="13" ry="7" fill="#d98719"/>
          <polygon points="7,6 13,3 19,6 19,12 13,15 7,12" fill="#f6b93b" stroke="#c97a10" stroke-width="1"/>
          <polygon points="15,8 21,5 26,8 26,14 21,17 15,14" fill="#f8c957" stroke="#c97a10" stroke-width="1"/>
          <circle cx="11" cy="9" r="1.4" fill="#fff2b2" opacity="0.8"/>
        </g>
      `;
    }
    if (garnish === 'vanilla') {
      return `
        <g transform="translate(20, 88)">
          <path d="M10 15 Q16 10 26 14" stroke="#533722" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <path d="M12 18 Q19 14 28 17" stroke="#3c2616" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <g transform="translate(15, 11)">
            <ellipse cx="0" cy="-7" rx="3.2" ry="6.5" fill="#fffef5" stroke="#d8cfa8" stroke-width="0.6"/>
            <ellipse cx="6.5" cy="-2" rx="6.5" ry="3.2" fill="#fffef5" stroke="#d8cfa8" stroke-width="0.6" transform="rotate(-15)"/>
            <ellipse cx="-6.5" cy="-2" rx="6.5" ry="3.2" fill="#fffef5" stroke="#d8cfa8" stroke-width="0.6" transform="rotate(15)"/>
            <ellipse cx="4.5" cy="5.5" rx="3.2" ry="6" fill="#fff8dc" stroke="#d8cfa8" stroke-width="0.6" transform="rotate(-35)"/>
            <ellipse cx="-4.5" cy="5.5" rx="3.2" ry="6" fill="#fff8dc" stroke="#d8cfa8" stroke-width="0.6" transform="rotate(35)"/>
            <circle cx="0" cy="0" r="2.6" fill="#f3c42b"/>
          </g>
        </g>
      `;
    }
    if (garnish === 'hazelnut') {
      return `
        <g transform="translate(22, 92)">
          <ellipse cx="9" cy="11" rx="6.5" ry="5.5" fill="#8b4e27"/>
          <path d="M3 10 Q9 5 15 10" fill="#cfa072"/>
          <ellipse cx="19" cy="12" rx="6" ry="5.2" fill="#733d1c"/>
          <path d="M13.5 11 Q19 6.5 24.5 11" fill="#c49363"/>
        </g>
      `;
    }
    if (garnish === 'lemon') {
      return `
        <g transform="translate(23, 91)">
          <circle cx="11" cy="10" r="9.5" fill="#f7d836" stroke="#e2ba16" stroke-width="1.2"/>
          <circle cx="11" cy="10" r="7.2" fill="#fff6a8"/>
          <line x1="11" y1="3" x2="11" y2="17" stroke="#f7d836" stroke-width="1"/>
          <line x1="4" y1="10" x2="18" y2="10" stroke="#f7d836" stroke-width="1"/>
        </g>
      `;
    }
    if (garnish === 'strawberry') {
      return `
        <g transform="translate(24, 92)">
          <path d="M10 3 C16 3 19 9 14 16 C12 18 8 18 6 16 C1 9 4 3 10 3Z" fill="#d9383a"/>
          <path d="M6 4 L10 1 L14 4 L11 5 L9 5 Z" fill="#4f8f3b"/>
          <circle cx="8" cy="9" r="0.8" fill="#ffd97d"/>
          <circle cx="12" cy="10" r="0.8" fill="#ffd97d"/>
          <circle cx="10" cy="13" r="0.8" fill="#ffd97d"/>
        </g>
      `;
    }
    return '';
  }

  function renderIcedCup(art) {
    const gradId = uid('iceGrad');
    const clipId = uid('iceClip');
    const isLarge = Boolean(art.large);
    const topL = isLarge ? 30 : 34;
    const topR = isLarge ? 90 : 86;
    const botL = isLarge ? 40 : 43;
    const botR = isLarge ? 80 : 77;
    const topY = isLarge ? 18 : 24;
    const botY = 104;
    const topColor = art.topColor || '#6e3d21';
    const midColor = art.midColor || '#4d2714';
    const botColor = art.botColor || '#26140c';
    const hasFoam = Boolean(art.whip);

    const cupPath = `M${topL} ${topY} L${topR} ${topY} L${botR} ${botY} Q60 ${botY + 6} ${botL} ${botY} Z`;

    return `
      <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${topColor}"/>
            <stop offset="48%" stop-color="${midColor}"/>
            <stop offset="100%" stop-color="${botColor}"/>
          </linearGradient>
          <clipPath id="${clipId}">
            <path d="${cupPath}"/>
          </clipPath>
        </defs>
        ${renderCoaster(105, isLarge ? 41 : 37, 12)}

        <!-- 컵 본체 -->
        <path d="${cupPath}" fill="url(#${gradId})" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>

        <!-- 내부 레이어 / 얼음 / 토핑 -->
        <g clip-path="url(#${clipId})">
          ${art.layerColor ? `<rect x="20" y="${topY + 42}" width="80" height="50" fill="${art.layerColor}" opacity="0.88"/>` : ''}
          ${art.syrupColor ? `<rect x="20" y="${botY - 16}" width="80" height="24" fill="${art.syrupColor}" opacity="0.9"/>` : ''}

          <!-- 얼음 큐브 -->
          <g fill="rgba(255,255,255,0.42)" stroke="rgba(255,255,255,0.65)" stroke-width="0.9">
            <rect x="${topL + 6}" y="${topY + 3}" width="13" height="11" rx="2.5" transform="rotate(-10 ${topL + 12} ${topY + 8})"/>
            <rect x="52" y="${topY + 2}" width="14" height="12" rx="2.5" transform="rotate(8 59 ${topY + 8})"/>
            <rect x="${topR - 20}" y="${topY + 4}" width="13" height="11" rx="2.5" transform="rotate(14 ${topR - 14} ${topY + 9})"/>
            <rect x="44" y="${topY + 13}" width="13" height="11" rx="2.5" transform="rotate(-6 50 ${topY + 18})"/>
            <rect x="61" y="${topY + 14}" width="12" height="10" rx="2.5" transform="rotate(11 67 ${topY + 19})"/>
          </g>

          ${art.pearls ? `
            <g fill="#2b1b14">
              <circle cx="46" cy="98" r="3.4"/><circle cx="54" cy="100" r="3.4"/><circle cx="62" cy="99" r="3.4"/>
              <circle cx="70" cy="98" r="3.4"/><circle cx="50" cy="93" r="3.2"/><circle cx="59" cy="93" r="3.2"/><circle cx="67" cy="94" r="3.2"/>
            </g>
          ` : ''}

          <!-- 메가커피 투명 M 로고 워터마크 -->
          <text x="60" y="75" text-anchor="middle" font-size="22" font-weight="900" fill="rgba(255,255,255,0.16)" font-family="Arial, sans-serif">M</text>

          <!-- 컵 광택 하이라이트 -->
          <path d="M${topL + 5} ${topY + 4} L${botL + 4} ${botY - 6} L${botL + 10} ${botY - 6} L${topL + 12} ${topY + 4} Z" fill="rgba(255,255,255,0.18)"/>
        </g>

        <!-- 상단 림 / 휘핑크림 -->
        ${hasFoam ? `
          <path d="M${topL + 3} ${topY + 1} C${topL + 6} ${topY - 14} ${topR - 6} ${topY - 14} ${topR - 3} ${topY + 1} Z" fill="${art.whipColor || '#fffdf7'}" stroke="#e9e2d2" stroke-width="1"/>
          <path d="M46 ${topY - 6} Q60 ${topY - 21} 74 ${topY - 6}" fill="${art.whipColor || '#fffdf7'}" stroke="#e9e2d2" stroke-width="0.8"/>
        ` : `
          <ellipse cx="60" cy="${topY}" rx="${(topR - topL) / 2}" ry="4.5" fill="rgba(255,255,255,0.48)" stroke="rgba(230,230,235,0.9)" stroke-width="1.2"/>
        `}

        ${renderGarnish(art.garnish)}
      </svg>
    `;
  }

  function renderHotCup(art) {
    const gradId = uid('hotGrad');
    const isEspresso = Boolean(art.espresso);
    const topY = isEspresso ? 46 : 26;
    const topL = isEspresso ? 39 : 36;
    const topR = isEspresso ? 81 : 84;
    const botL = isEspresso ? 45 : 43;
    const botR = isEspresso ? 75 : 77;
    const botY = 104;

    return `
      <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#e7e6e2"/>
            <stop offset="32%" stop-color="#ffffff"/>
            <stop offset="78%" stop-color="#f5f4f0"/>
            <stop offset="100%" stop-color="#dcdad4"/>
          </linearGradient>
        </defs>
        ${renderCoaster(105, 37, 12)}

        <!-- 화이트 메가 종이컵 -->
        <path d="M${topL} ${topY} L${topR} ${topY} L${botR} ${botY} Q60 ${botY + 6} ${botL} ${botY} Z" fill="url(#${gradId})" stroke="#d4d2cc" stroke-width="1"/>

        <!-- 커피 표면 -->
        <ellipse cx="60" cy="${topY}" rx="${(topR - topL) / 2}" ry="5" fill="#d9d7d1"/>
        <ellipse cx="60" cy="${topY + 0.5}" rx="${(topR - topL) / 2 - 2.8}" ry="3.5" fill="${art.surfaceColor || '#8c5a32'}"/>

        <!-- 메가커피 시그니처 노란 M 로고 -->
        <g transform="translate(60, ${isEspresso ? 76 : 67})">
          <rect x="-11" y="-11" width="22" height="22" rx="4" fill="#f7ca00"/>
          <text x="0" y="6" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff" font-family="Arial, sans-serif">M</text>
        </g>

        ${renderGarnish(art.garnish)}
      </svg>
    `;
  }

  function renderFood(art) {
    const type = art.foodType || 'cake';
    if (type === 'croffle') {
      return `
        <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${renderCoaster(102, 42, 12)}
          <rect x="28" y="48" width="64" height="46" rx="14" fill="#c98034" stroke="#9e5d1d" stroke-width="1.5"/>
          <g fill="#9e5d1d" opacity="0.55">
            <rect x="36" y="56" width="11" height="11" rx="2"/><rect x="54" y="56" width="11" height="11" rx="2"/><rect x="72" y="56" width="11" height="11" rx="2"/>
            <rect x="36" y="73" width="11" height="11" rx="2"/><rect x="54" y="73" width="11" height="11" rx="2"/><rect x="72" y="73" width="11" height="11" rx="2"/>
          </g>
          <path d="M44 50 Q60 32 76 50 Z" fill="#fffdf6" stroke="#e6dfd1" stroke-width="1"/>
        </svg>
      `;
    }
    if (type === 'macaron') {
      const noCoaster = Boolean(art.noCoaster);
      const topGradId = uid('macGrad');
      const isTwoTone = Boolean(art.shellColor2);
      return `
        <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${isTwoTone ? `
            <defs>
              <linearGradient id="${topGradId}" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stop-color="${art.shellColor || '#f26a8b'}"/>
                <stop offset="55%" stop-color="${art.shellColor || '#f26a8b'}"/>
                <stop offset="100%" stop-color="${art.shellColor2}"/>
              </linearGradient>
            </defs>
          ` : ''}
          ${noCoaster ? '<ellipse cx="60" cy="96" rx="33" ry="7" fill="rgba(0,0,0,0.08)"/>' : renderCoaster(102, 40, 12)}
          <ellipse cx="60" cy="83" rx="30" ry="11" fill="${art.bottomShellColor || art.shellColor || '#f29cb0'}"/>
          <rect x="31" y="70" width="58" height="13" rx="5" fill="${art.creamColor || '#fff6dd'}" stroke="rgba(0,0,0,0.06)" stroke-width="0.8"/>
          ${art.cookieBits ? `
            <g fill="#5b524a" opacity="0.55">
              <circle cx="42" cy="76" r="1.4"/><circle cx="51" cy="79" r="1.2"/><circle cx="62" cy="75" r="1.5"/>
              <circle cx="71" cy="78" r="1.3"/><circle cx="79" cy="75" r="1.2"/>
            </g>
          ` : ''}
          <ellipse cx="60" cy="67" rx="30" ry="12.5" fill="${isTwoTone ? `url(#${topGradId})` : (art.shellColor || '#f7b2c2')}"/>
          <ellipse cx="51" cy="62" rx="11" ry="3.5" fill="rgba(255,255,255,0.32)"/>
        </svg>
      `;
    }
    if (type === 'potato') {
      const noCoaster = Boolean(art.noCoaster);
      return `
        <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${noCoaster ? '<ellipse cx="60" cy="94" rx="36" ry="7" fill="rgba(0,0,0,0.08)"/>' : renderCoaster(102, 42, 12)}
          <!-- 왼쪽 반쪽 -->
          <path d="M24 72 C24 52 40 42 54 46 C62 49 62 66 56 80 C48 92 26 88 24 72Z" fill="#c98d3c" stroke="#9e6722" stroke-width="1.4"/>
          <path d="M36 55 C45 52 54 58 53 72 C52 80 43 84 36 78 C31 72 31 58 36 55Z" fill="#f3d67a"/>
          <!-- 오른쪽 반쪽 -->
          <path d="M58 56 C72 48 94 54 96 72 C97 86 80 92 66 86 C56 82 52 64 58 56Z" fill="#c48636" stroke="#96611e" stroke-width="1.4"/>
          <path d="M62 61 C72 57 85 63 86 73 C86 81 74 84 65 80 C59 76 58 65 62 61Z" fill="#f5dc86"/>
          <circle cx="44" cy="68" r="2" fill="#d4a644"/><circle cx="73" cy="70" r="2.2" fill="#d4a644"/><circle cx="67" cy="75" r="1.8" fill="#d4a644"/>
        </svg>
      `;
    }
    if (type === 'choux') {
      const noCoaster = Boolean(art.noCoaster);
      return `
        <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${noCoaster ? '<ellipse cx="60" cy="95" rx="38" ry="7" fill="rgba(0,0,0,0.08)"/>' : renderCoaster(102, 42, 12)}
          <!-- 뒤쪽 반쪽 슈 -->
          <path d="M18 64 C18 42 36 32 54 36 C68 39 74 52 70 66 C65 78 24 80 18 64Z" fill="#c88332" stroke="#965b18" stroke-width="1.4"/>
          <path d="M25 60 C27 45 43 40 56 44 C64 47 66 57 62 66 C56 73 28 73 25 60Z" fill="#f8f2d8"/>
          <!-- 앞쪽 반쪽 슈 -->
          <path d="M50 76 C50 56 68 48 86 52 C100 55 104 68 100 82 C94 94 56 94 50 76Z" fill="#c27d2d" stroke="#8f5516" stroke-width="1.4"/>
          <path d="M57 74 C59 60 75 56 88 60 C95 63 97 73 92 81 C86 88 60 87 57 74Z" fill="#faf5df"/>
        </svg>
      `;
    }
    if (type === 'bread') {
      return `
        <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${renderCoaster(102, 42, 12)}
          <path d="M24 84 C26 55 46 46 60 46 C74 46 94 55 96 84 C96 92 84 95 60 95 C36 95 24 92 24 84Z" fill="#d48c3b" stroke="#a6641f" stroke-width="1.4"/>
          <path d="M40 53 Q60 66 80 53" stroke="#9e5c1b" stroke-width="2" fill="none" opacity="0.65"/>
          <path d="M35 66 Q60 79 85 66" stroke="#9e5c1b" stroke-width="2" fill="none" opacity="0.55"/>
          <circle cx="52" cy="59" r="1.6" fill="#fff"/><circle cx="64" cy="56" r="1.6" fill="#fff"/><circle cx="60" cy="64" r="1.4" fill="#fff"/>
        </svg>
      `;
    }
    // 기본 조각 케이크
    return `
      <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${renderCoaster(102, 41, 12)}
        <polygon points="28,88 92,88 84,52 38,62" fill="${art.cakeColor || '#f7df9c'}" stroke="#d9b45b" stroke-width="1.2"/>
        <polygon points="38,62 84,52 60,40" fill="${art.topCakeColor || '#fff7dc'}" stroke="#e2cca0" stroke-width="1"/>
        <line x1="33" y1="75" x2="88" y2="71" stroke="#fff" stroke-width="4"/>
      </svg>
    `;
  }

  function renderGoods(art) {
    if (art.goodsType === 'beans') {
      return `
        <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${renderCoaster(104, 38, 11)}
          <rect x="35" y="28" width="50" height="72" rx="6" fill="#2b2420"/>
          <rect x="40" y="42" width="40" height="34" rx="3" fill="#f7ca00"/>
          <text x="60" y="64" text-anchor="middle" font-size="16" font-weight="900" fill="#2b2420" font-family="Arial, sans-serif">MEGA</text>
          <text x="60" y="90" text-anchor="middle" font-size="8" font-weight="700" fill="#f7ca00">BLEND</text>
        </svg>
      `;
    }
    // 텀블러
    return `
      <svg viewBox="0 0 120 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${renderCoaster(105, 36, 11)}
        <rect x="40" y="22" width="40" height="10" rx="3" fill="#2b2420"/>
        <path d="M41 32 L79 32 L74 102 L46 102 Z" fill="${art.bodyColor || '#f7ca00'}" stroke="rgba(0,0,0,0.12)" stroke-width="1"/>
        <text x="60" y="70" text-anchor="middle" font-size="18" font-weight="900" fill="#2b2420" font-family="Arial, sans-serif">M</text>
      </svg>
    `;
  }

  function createDrinkSVG(art = {}) {
    if (art.kind === 'hot') return renderHotCup(art);
    if (art.kind === 'food') return renderFood(art);
    if (art.kind === 'goods') return renderGoods(art);
    return renderIcedCup(art);
  }

  global.MegaArt = { createDrinkSVG };
})(window);

