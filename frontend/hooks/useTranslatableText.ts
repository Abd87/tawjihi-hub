import { useEffect, useState, useRef } from 'react';

// Global dictionary & runtime translation caches (shared across all components)
let dictionaryCache: Record<string, string> | null = null;
let dictFetchPromise: Promise<Record<string, string>> | null = null;
const runtimeCache = new Map<string, string>();
const pendingRequests = new Map<string, Promise<string | null>>();

const LS_CACHE_KEY = 'tawjihi_trans_cache_v1';
let lsLoaded = false;

function loadLocalStorageCache() {
  if (lsLoaded || typeof window === 'undefined') return;
  lsLoaded = true;
  try {
    const raw = localStorage.getItem(LS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, string>;
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'string' && v) runtimeCache.set(k, v);
      }
    }
  } catch {
    // ignore storage errors
  }
}

function saveToLocalStorageCache(key: string, translation: string) {
  runtimeCache.set(key, translation);
  if (typeof window === 'undefined') return;
  try {
    const existingRaw = localStorage.getItem(LS_CACHE_KEY);
    const obj: Record<string, string> = existingRaw ? JSON.parse(existingRaw) : {};
    const keys = Object.keys(obj);
    if (keys.length > 500) {
      // Keep cache bounded
      for (let i = 0; i < 100; i++) delete obj[keys[i]];
    }
    obj[key] = translation;
    localStorage.setItem(LS_CACHE_KEY, JSON.stringify(obj));
  } catch {
    // ignore quota errors
  }
}

async function getDictionary(): Promise<Record<string, string>> {
  if (dictionaryCache) return dictionaryCache;
  if (dictFetchPromise) return dictFetchPromise;

  dictFetchPromise = fetch('/dictionary.json')
    .then((res) => (res.ok ? res.json() : {}))
    .then((data) => {
      dictionaryCache = data || {};
      return dictionaryCache!;
    })
    .catch(() => {
      dictionaryCache = {};
      return {};
    });

  return dictFetchPromise;
}

async function resolveTranslation(word: string): Promise<string | null> {
  const key = word.toLowerCase().trim();
  if (!key) return null;

  loadLocalStorageCache();

  // 1. Instant runtime / localStorage cache hit
  const memHit = runtimeCache.get(key);
  if (memHit) return memHit;

  // 2. Instant static dictionary hit
  const dict = await getDictionary();
  const dictHit = dict[key];
  if (dictHit) {
    runtimeCache.set(key, dictHit);
    return dictHit;
  }

  // 3. Deduplicate concurrent requests for the same word/phrase
  if (pendingRequests.has(key)) {
    return pendingRequests.get(key)!;
  }

  const reqPromise = (async (): Promise<string | null> => {
    try {
      // Try DB cache with a short timeout so slow DB cold-starts never block the user
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1500);
      try {
        const res = await fetch(`/api/translate?word=${encodeURIComponent(word)}`, {
          signal: controller.signal,
        });
        clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          if (data?.translation) {
            saveToLocalStorageCache(key, data.translation);
            return data.translation;
          }
        }
      } catch {
        clearTimeout(timer);
      }

      // Fallback directly to Google Translate from client
      const gtUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=${encodeURIComponent(word)}`;
      const gtRes = await fetch(gtUrl);
      if (!gtRes.ok) return null;
      const gtData = await gtRes.json();

      if (gtData && Array.isArray(gtData[0])) {
        const translation = gtData[0].map((segment: any) => segment[0]).join('').trim();
        if (translation) {
          saveToLocalStorageCache(key, translation);
          // Persist to DB cache in background
          fetch('/api/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ word, translation }),
          }).catch(() => {});
          return translation;
        }
      }
      return null;
    } catch {
      return null;
    } finally {
      pendingRequests.delete(key);
    }
  })();

  pendingRequests.set(key, reqPromise);
  return reqPromise;
}

export function useTranslatableText(
  containerRef: React.RefObject<HTMLElement | null>,
  html: string,
  enabled: boolean = true
) {
  const [tooltip, setTooltip] = useState<{
    text: string;
    x: number;
    y: number;
    visible: boolean;
  }>({ text: '', x: 0, y: 0, visible: false });
  const hoveredElement = useRef<HTMLElement | null>(null);

  // Clear tooltip when HTML changes (like moving to the next question)
  useEffect(() => {
    setTooltip((prev) => (prev.visible ? { ...prev, visible: false } : prev));
    hoveredElement.current = null;
  }, [html]);

  useEffect(() => {
    if (!enabled) return;

    loadLocalStorageCache();
    getDictionary();

    const container = containerRef.current;
    if (!container) return;

    let hoverTimer: ReturnType<typeof setTimeout> | null = null;
    let domTimer: ReturnType<typeof setTimeout> | null = null;
    let isTouch = false;

    const showTooltipForElement = (spanTarget: HTMLElement, text: string) => {
      if (!text || hoveredElement.current !== spanTarget) return;
      const rect = spanTarget.getBoundingClientRect();
      setTooltip({
        text,
        x: rect.left + rect.width / 2,
        y: rect.top,
        visible: true,
      });
    };

    const fetchAndShowTranslation = async (spanTarget: HTMLElement) => {
      const word = spanTarget.getAttribute('data-word');
      if (!word) return;

      hoveredElement.current = spanTarget;

      // Fast synchronous check for already-cached words (0ms latency)
      const key = word.toLowerCase().trim();
      const instant = runtimeCache.get(key) || dictionaryCache?.[key];
      if (instant) {
        showTooltipForElement(spanTarget, instant);
        return;
      }

      const translation = await resolveTranslation(word);
      if (translation) {
        showTooltipForElement(spanTarget, translation);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      if (isTouch) return;
      const target = e.target as HTMLElement | null;
      const spanTarget = target?.closest('.translatable-word') as HTMLElement | null;
      if (!spanTarget) return;

      // Cancel any previous pending hover timer cleanly
      if (hoverTimer) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }

      hoveredElement.current = spanTarget;

      // If cached, show immediately; otherwise brief 60ms hover-intent delay
      const word = spanTarget.getAttribute('data-word');
      const key = word?.toLowerCase().trim() || '';
      const instant = key ? runtimeCache.get(key) || dictionaryCache?.[key] : null;
      if (instant) {
        showTooltipForElement(spanTarget, instant);
        return;
      }

      hoverTimer = setTimeout(() => {
        hoverTimer = null;
        if (hoveredElement.current === spanTarget) {
          fetchAndShowTranslation(spanTarget);
        }
      }, 60);
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (isTouch) return;
      const target = e.target as HTMLElement | null;
      const spanTarget = target?.closest('.translatable-word') as HTMLElement | null;
      if (!spanTarget) return;

      // Ignore mouseout if moving into a child inside the same spanTarget
      const related = e.relatedTarget as Node | null;
      if (related && spanTarget.contains(related)) return;

      if (hoverTimer) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }

      if (hoveredElement.current === spanTarget) {
        hoveredElement.current = null;
        setTooltip((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      }
    };

    const handleTouchOrClick = (e: Event) => {
      if (e.type === 'touchstart') {
        isTouch = true;
      }
      const target = e.target as HTMLElement | null;
      const spanTarget = target?.closest('.translatable-word') as HTMLElement | null;

      if (spanTarget) {
        fetchAndShowTranslation(spanTarget);
      } else {
        if (hoverTimer) {
          clearTimeout(hoverTimer);
          hoverTimer = null;
        }
        hoveredElement.current = null;
        setTooltip((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      }
    };

    // Always attach event listeners immediately (never gated behind data-translated!)
    container.addEventListener('mouseover', handleMouseOver);
    container.addEventListener('mouseout', handleMouseOut);
    document.addEventListener('click', handleTouchOrClick);
    document.addEventListener('touchstart', handleTouchOrClick, { passive: true });

    let isWrapping = false;

    const wrapTranslatableWords = () => {
      if (!container || isWrapping) return;
      isWrapping = true;
      try {
        const walkDOM = (node: Node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const el = node as HTMLElement;
            if (el.classList.contains('katex') || el.classList.contains('translatable-word')) return;

            const children = Array.from(el.childNodes);
            for (let i = 0; i < children.length; i++) {
              walkDOM(children[i]);
            }
          } else if (node.nodeType === Node.TEXT_NODE) {
            const text = node.nodeValue || '';
            if (!/[a-zA-Z]/.test(text)) return;

            const match = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
            if (!match) return;
            const [, leading, coreText, trailing] = match;

            if (!coreText || !/[a-zA-Z]/.test(coreText)) return;

            const fragment = document.createDocumentFragment();

            if (leading) {
              fragment.appendChild(document.createTextNode(leading));
            }

            const span = document.createElement('span');
            span.className =
              'translatable-word cursor-pointer hover:bg-amber-500/20 hover:text-amber-500 rounded px-0.5 transition-colors select-none';
            span.setAttribute('data-word', coreText);
            span.textContent = coreText;
            fragment.appendChild(span);

            if (trailing) {
              fragment.appendChild(document.createTextNode(trailing));
            }

            node.parentNode?.replaceChild(fragment, node);
          }
        };

        walkDOM(container);
        container.setAttribute('data-translated', 'true');
      } finally {
        isWrapping = false;
      }
    };

    // Run shortly after MathRenderer finishes KaTeX rendering
    domTimer = setTimeout(wrapTranslatableWords, 20);

    // Re-wrap automatically if React/KaTeX ever resets innerHTML
    const observer = new MutationObserver(() => {
      if (!isWrapping && container && !container.querySelector('.translatable-word')) {
        wrapTranslatableWords();
      }
    });
    observer.observe(container, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      if (hoverTimer) clearTimeout(hoverTimer);
      if (domTimer) clearTimeout(domTimer);
      container.removeEventListener('mouseover', handleMouseOver);
      container.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('click', handleTouchOrClick);
      document.removeEventListener('touchstart', handleTouchOrClick);
    };
  }, [containerRef, enabled, html]);

  return tooltip;
}
