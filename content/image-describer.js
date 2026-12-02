// Nour Read — Smart Picture & Visual Chart Classifier + Full-Res AI Vision Describer
// 1) Completely ignores interactive map & canvas apps (Google Maps, Earth, Figma, Canva, Miro)
// 2) Accurately separates real Pictures vs. real Graphs/Charts vs. UI icons
// 3) Sends crisp full-resolution image bytes (or SVG/Canvas PNG) directly to Gemini Vision without activeTab failures

window.NourImageDescriber = (() => {
  const CHART_KEYWORD_RE =
    /\b(chart|graph|plot|diagram|histogram|bar[-_\s]?chart|pie[-_\s]?chart|line[-_\s]?chart|scatter|infographic|statistics|stats|highcharts|echarts|apexcharts|recharts|plotly|chartjs|canvasjs|d3|c3|ct-chart)\b/i;

  const MAP_OR_APP_RE =
    /\b(gm-style|mapbox|leaflet|ol-viewport|google-map|map-canvas|streetview|webgl|threejs|unity|phaser|monaco-editor)\b/i;

  function isInteractiveSpatialApp() {
    const url = window.location.href || '';
    const host = (window.location.hostname || '').toLowerCase();
    return (
      /google\.[^/]+\/maps/i.test(url) ||
      host.includes('maps.apple.com') ||
      host.includes('earth.google.com') ||
      host.includes('openstreetmap.org') ||
      host.includes('figma.com') ||
      host.includes('canva.com') ||
      host.includes('miro.com') ||
      host.includes('excalidraw.com')
    );
  }

  function cleanText(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }

  function getHintString(el) {
    const parent = el.parentElement;
    const grand = parent ? parent.parentElement : null;
    const fig = el.closest('figure');
    const figCap = fig ? cleanText(fig.querySelector('figcaption')?.innerText) : '';
    return [
      typeof el.className === 'string' ? el.className : el.getAttribute('class') || '',
      el.id || '',
      el.getAttribute('alt') || '',
      el.getAttribute('aria-label') || '',
      el.getAttribute('title') || '',
      el.getAttribute('data-chart') || '',
      parent ? (typeof parent.className === 'string' ? parent.className : parent.getAttribute('class') || '') : '',
      parent ? parent.id || '' : '',
      grand ? (typeof grand.className === 'string' ? grand.className : grand.getAttribute('class') || '') : '',
      figCap
    ].join(' ');
  }

  function isInsideMapOrInteractiveApp(el) {
    if (isInteractiveSpatialApp()) return true;
    if (el.closest('[role="application"], .gm-style, .leaflet-container, .mapboxgl-map, #map, #scene')) {
      return true;
    }
    return MAP_OR_APP_RE.test(getHintString(el));
  }

  // Returns 'chart' | 'image' | 'none'
  function classifyVisualElement(el) {
    if (!el || !(el instanceof Element)) return 'none';

    const tag = el.tagName.toLowerCase();
    // On map and design apps (Google Maps, Figma...), the drawing surfaces are never graphs,
    // but real photos (like a restaurant's pictures in the Maps side panel) still get described
    if (isInteractiveSpatialApp() && tag !== 'img') return 'none';
    if (tag !== 'img' && tag !== 'canvas' && tag !== 'svg') return 'none';

    const rect = el.getBoundingClientRect();
    const hints = getHintString(el);

    // 1. <canvas> — ONLY a graph if it has real chart markers and is NOT a map/game viewport
    if (tag === 'canvas') {
      if (isInsideMapOrInteractiveApp(el)) return 'none';
      if (rect.width < 160 || rect.height < 110) return 'none';
      const isFullscreenViewport = rect.width > window.innerWidth * 0.72 && rect.height > window.innerHeight * 0.65;
      if (isFullscreenViewport && !CHART_KEYWORD_RE.test(hints)) return 'none';
      if (CHART_KEYWORD_RE.test(hints) || el.getAttribute('role') === 'img') {
        return 'chart';
      }
      return 'none';
    }

    // 2. <svg> — ONLY a graph if it has chart markers OR numeric axes + data shapes
    if (tag === 'svg') {
      if (isInsideMapOrInteractiveApp(el)) return 'none';
      if (rect.width < 160 || rect.height < 110) return 'none';
      if (CHART_KEYWORD_RE.test(hints)) return 'chart';

      const textNodes = Array.from(el.querySelectorAll('text'))
        .map((t) => cleanText(t.textContent))
        .filter((t) => t.length > 0 && t.length < 60);
      const numericCount = textNodes.filter((t) => /^[-+]?[$€£¥]?\d[\d.,]*%?$/.test(t)).length;
      const shapeCount = el.querySelectorAll('rect, path, circle, line, polygon').length;
      if (numericCount >= 3 && shapeCount >= 4) {
        return 'chart';
      }
      return 'none';
    }

    // 3. <img> — real photos/illustrations or chart images (skip icons, avatars, map tiles)
    if (tag === 'img') {
      // Skip pictures that sit inside the map itself (map tiles, pins, street view)
      if (el.closest('[role="application"], .gm-style, .leaflet-container, .mapboxgl-map, #map, #scene')) return 'none';
      if (MAP_OR_APP_RE.test(getHintString(el))) return 'none';
      // Skip map tile images by their web address (Google, Mapbox, OpenStreetMap tile servers)
      const tileSrc = el.currentSrc || el.getAttribute('src') || '';
      if (/\/vt\/|\/kh\?|khms\d|maps\.googleapis|maps\.gstatic|tile\.openstreetmap|api\.mapbox|\/tiles?\//i.test(tileSrc)) return 'none';
      if (rect.width < 110 || rect.height < 90) return 'none';
      if (el.naturalWidth > 0 && (el.naturalWidth < 80 || el.naturalHeight < 60)) return 'none';
      if (el.getAttribute('role') === 'presentation' || el.getAttribute('aria-hidden') === 'true') return 'none';

      const src = el.currentSrc || el.getAttribute('src') || '';
      if (/\b(icon|logo|favicon|sprite|avatar|badge|emoji)\b/i.test(`${src} ${el.className || ''}`) && rect.width < 180) {
        return 'none';
      }

      if (CHART_KEYWORD_RE.test(`${hints} ${src}`)) {
        return 'chart';
      }
      return 'image';
    }

    return 'none';
  }

  function isLikelyChartOrGraph(el) {
    return classifyVisualElement(el) === 'chart';
  }

  function getSurroundingContext(el) {
    const pieces = [];
    const fig = el.closest('figure');
    if (fig) {
      const cap = fig.querySelector('figcaption');
      if (cap && cleanText(cap.innerText)) pieces.push(`Caption: ${cleanText(cap.innerText)}`);
    }
    const alt = cleanText(el.getAttribute('alt'));
    if (alt) pieces.push(`Alt text: ${alt}`);
    const title = cleanText(el.getAttribute('title'));
    if (title && title !== alt) pieces.push(`Title: ${title}`);
    const aria = cleanText(el.getAttribute('aria-label'));
    if (aria && aria !== alt) pieces.push(`Label: ${aria}`);

    const prev = (fig || el).previousElementSibling;
    if (prev && cleanText(prev.innerText)) {
      pieces.push(`Nearby text: ${cleanText(prev.innerText).slice(0, 220)}`);
    }
    return pieces.join('. ');
  }

  function buildLocalImageDescription(el, kind, note) {
    const tag = el.tagName.toLowerCase();
    if (tag === 'svg' && kind === 'chart') {
      return window.NourTableNarrator.describeSvgOrChart(el);
    }

    const alt = cleanText(el.getAttribute('alt'));
    const title = cleanText(el.getAttribute('title'));
    const aria = cleanText(el.getAttribute('aria-label'));
    const fig = el.closest('figure');
    const figcaption = fig ? cleanText(fig.querySelector('figcaption')?.innerText) : '';

    const parts = [];
    if (alt && alt.length > 2) {
      parts.push(`The webpage's alt-text says: ${alt.endsWith('.') ? alt : alt + '.'}`);
    }
    if (figcaption && figcaption !== alt) {
      parts.push(`The caption says: ${figcaption}.`);
    } else if (title && title !== alt) {
      parts.push(`Its title is: ${title}.`);
    } else if (aria && aria !== alt) {
      parts.push(`It is labeled: ${aria}.`);
    }

    if (parts.length === 0) {
      parts.push(
        kind === 'chart'
          ? 'This website did not include written statistics for this graph.'
          : 'This website did not include a written description for this picture.'
      );
    }

    if (note) {
      parts.push(note);
    } else {
      parts.push(
        'To let Nour Read actually look inside the picture and describe exact details like faces, colors, or graph numbers, paste your free Gemini API key in Nour Read Settings under AI Vision.'
      );
    }
    return parts.join(' ');
  }

  // Convert an <svg> chart directly into a crisp PNG data URL without needing captureVisibleTab
  function svgElementToPngBase64(svgEl) {
    return new Promise((resolve) => {
      try {
        const rect = svgEl.getBoundingClientRect();
        const w = Math.max(200, Math.min(1024, Math.round(rect.width)));
        const h = Math.max(150, Math.min(1024, Math.round(rect.height)));
        const clone = svgEl.cloneNode(true);
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clone.setAttribute('width', String(w));
        clone.setAttribute('height', String(h));
        const xml = new XMLSerializer().serializeToString(clone);
        const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          URL.revokeObjectURL(url);
          const out = canvas.toDataURL('image/png');
          resolve({ imageBase64: out.split(',')[1], mimeType: 'image/png' });
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          resolve(null);
        };
        img.src = url;
      } catch (e) {
        resolve(null);
      }
    });
  }

  // Extract visual payload for Gemini Vision:
  // - <img>: direct data: URL OR full-res https URL fetched cleanly by background service worker!
  // - <canvas>: direct toDataURL()
  // - <svg>: direct offscreen PNG rasterization
  async function extractVisualPayload(el) {
    const tag = el.tagName.toLowerCase();

    if (tag === 'img') {
      const src = el.currentSrc || el.getAttribute('src') || '';
      if (src.startsWith('data:image/')) {
        const match = src.match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
        if (match && match[1] !== 'image/svg+xml') {
          return { imageBase64: match[2], mimeType: match[1] };
        }
      }
      if (/^https?:\/\//i.test(src)) {
        return { imageUrl: src };
      }
    }

    if (tag === 'canvas') {
      try {
        const dataUrl = el.toDataURL('image/png');
        return { imageBase64: dataUrl.split(',')[1], mimeType: 'image/png' };
      } catch (e) {}
    }

    if (tag === 'svg') {
      const svgPng = await svgElementToPngBase64(el);
      if (svgPng) return svgPng;
    }

    return null;
  }

  async function describeElement(el) {
    const classified = classifyVisualElement(el);
    const kind = classified === 'chart' ? 'chart' : 'image';
    const contextText = getSurroundingContext(el);

    const { geminiApiKey } = await chrome.storage.local.get(['geminiApiKey']);
    if (geminiApiKey && geminiApiKey.trim()) {
      try {
        const payload = await extractVisualPayload(el);
        if (payload) {
          const aiRes = await chrome.runtime.sendMessage({
            type: 'AI_DESCRIBE_VISUAL',
            ...payload,
            contextText,
            kind
          });
          if (aiRes && aiRes.ok && aiRes.description) {
            return {
              source: 'ai-vision',
              kind,
              text: aiRes.description
            };
          }
          if (aiRes && aiRes.error) {
            return {
              source: 'local',
              kind,
              text: buildLocalImageDescription(el, kind, `AI Vision notice: ${aiRes.error}.`)
            };
          }
        }
      } catch (err) {
        // Fall through to local describer
      }
    }

    return {
      source: 'local',
      kind,
      text: buildLocalImageDescription(el, kind)
    };
  }

  return {
    isInteractiveSpatialApp,
    classifyVisualElement,
    describeElement,
    isLikelyChartOrGraph,
    buildLocalImageDescription
  };
})();
