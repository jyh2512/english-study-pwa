(function (global) {
  /**
   * 100% 브라우저 내부 Canvas로 사진을 귀여운 일러스트/만화 캐릭터로 변환 (외부 서버 전송 없음!)
   */
  const STYLES = [
    { id: 'pastel', label: '🎨 파스텔 캐릭터', levels: 6, sat: 1.28, bright: 12, edgeStrength: 0.55 },
    { id: 'comic', label: '✨ 팝아트 만화', levels: 4, sat: 1.45, bright: 6, edgeStrength: 0.78 },
    { id: 'watercolor', label: '🌸 수채화 동화', levels: 8, sat: 1.18, bright: 18, edgeStrength: 0.32 },
    { id: 'clean', label: '📷 깔끔 포토', levels: 0, sat: 1.12, bright: 8, edgeStrength: 0 }
  ];

  function clamp(v) {
    return v < 0 ? 0 : v > 255 ? 255 : v;
  }

  function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('이미지를 불러오지 못했어요.'));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error('파일을 읽지 못했어요.'));
      reader.readAsDataURL(file);
    });
  }

  function renderCartoonDataUrl(img, styleId = 'pastel', size = 220) {
    const cfg = STYLES.find((s) => s.id === styleId) || STYLES[0];
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // 정사각형 중앙 크롭
    const minSide = Math.min(img.width, img.height);
    const sx = (img.width - minSide) / 2;
    const sy = (img.height - minSide) / 2;
    ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

    const imgData = ctx.getImageData(0, 0, size, size);
    const src = imgData.data;

    // 1. 부드러운 노이즈 완화 (간단한 3x3 스무딩)
    const smooth = new Uint8ClampedArray(src.length);
    if (cfg.levels > 0) {
      for (let y = 1; y < size - 1; y++) {
        for (let x = 1; x < size - 1; x++) {
          let r = 0, g = 0, b = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const i = ((y + dy) * size + (x + dx)) * 4;
              r += src[i];
              g += src[i + 1];
              b += src[i + 2];
            }
          }
          const idx = (y * size + x) * 4;
          smooth[idx] = r / 9;
          smooth[idx + 1] = g / 9;
          smooth[idx + 2] = b / 9;
          smooth[idx + 3] = 255;
        }
      }
    } else {
      smooth.set(src);
    }

    // 2. 그레이스케일 버퍼로 Sobel 외곽선(만화 선) 검출
    const gray = new Float32Array(size * size);
    for (let i = 0; i < size * size; i++) {
      const p = i * 4;
      gray[i] = 0.299 * smooth[p] + 0.587 * smooth[p + 1] + 0.114 * smooth[p + 2];
    }

    const out = ctx.createImageData(size, size);
    const dst = out.data;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const p = (y * size + x) * 4;
        let r = smooth[p] || src[p];
        let g = smooth[p + 1] || src[p + 1];
        let b = smooth[p + 2] || src[p + 2];

        // 밝기 + 따뜻한 채도 업
        const avg = (r + g + b) / 3;
        r = clamp(avg + (r - avg) * cfg.sat + cfg.bright);
        g = clamp(avg + (g - avg) * cfg.sat + cfg.bright);
        b = clamp(avg + (b - avg) * cfg.sat + cfg.bright);

        // 일러스트 톤 양자화 (Posterize)
        if (cfg.levels > 0) {
          const step = 255 / cfg.levels;
          r = Math.round(r / step) * step;
          g = Math.round(g / step) * step;
          b = Math.round(b / step) * step;
        }

        // 외곽선(만화 잉크 라인) 합성
        if (cfg.edgeStrength > 0 && x > 0 && x < size - 1 && y > 0 && y < size - 1) {
          const tl = gray[(y - 1) * size + (x - 1)];
          const tc = gray[(y - 1) * size + x];
          const tr = gray[(y - 1) * size + (x + 1)];
          const ml = gray[y * size + (x - 1)];
          const mr = gray[y * size + (x + 1)];
          const bl = gray[(y + 1) * size + (x - 1)];
          const bc = gray[(y + 1) * size + x];
          const br = gray[(y + 1) * size + (x + 1)];

          const gx = -tl - 2 * ml - bl + tr + 2 * mr + br;
          const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
          const mag = Math.sqrt(gx * gx + gy * gy);

          if (mag > 68) {
            const ink = Math.min(1, ((mag - 68) / 140) * cfg.edgeStrength);
            // 따뜻한 짙은 브라운 잉크(#3B2D28)로 자연스럽게 윤곽선 표현
            r = r * (1 - ink) + 59 * ink;
            g = g * (1 - ink) + 45 * ink;
            b = b * (1 - ink) + 40 * ink;
          }
        }

        dst[p] = clamp(r);
        dst[p + 1] = clamp(g);
        dst[p + 2] = clamp(b);
        dst[p + 3] = 255;
      }
    }

    ctx.putImageData(out, 0, 0);

    // 따뜻한 하이라이트 링 살짝 추가
    const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.34, size * 0.5, size * 0.5, size * 0.52);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    grad.addColorStop(1, 'rgba(255, 236, 224, 0.28)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    return canvas.toDataURL('image/jpeg', 0.84);
  }

  global.AppPhotoCartoon = {
    STYLES,
    loadImageFromFile,
    renderCartoonDataUrl
  };
})(window);
