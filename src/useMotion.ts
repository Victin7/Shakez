import { useEffect } from 'react';

/**
 * Motor de animações ligadas à rolagem e ao mouse.
 * Lê os atributos data-fx / data-cover / data-story do DOM a cada frame,
 * primeiro mede tudo e depois escreve os estilos (evita "layout thrashing").
 */
export function useMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const cl = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    const qa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
      Array.from(root.querySelectorAll<T & HTMLElement>(sel));

    let raf = 0;
    const frame = () => {
      const vh = window.innerHeight;
      cur.x += (target.x - cur.x) * 0.07;
      cur.y += (target.y - cur.y) * 0.07;
      const nx = cur.x, ny = cur.y;

      // leituras
      const hero = document.getElementById('topo');
      const hr = hero?.getBoundingClientRect();
      const s = hr ? cl(-hr.top / (hr.height * 0.8)) : 0;
      const ups = qa('[data-fx="up"]').map((el) => [el, el.getBoundingClientRect()] as const);
      const covers = qa('[data-cover]').map((box) => [
        box.getBoundingClientRect(),
        qa('[data-card]', box).map((c) => [c, c.getBoundingClientRect()] as const),
      ] as const);
      const stories = qa('[data-story]').map((sec) => [sec, sec.getBoundingClientRect()] as const);

      // escritas
      qa('[data-fx="out"]').forEach((el) => {
        el.style.transform = `perspective(800px) translateY(${-100 * s}px) scale(${1 + 0.35 * s}) rotateY(${40 * s + nx * 20}deg) rotateX(${-ny * 10}deg)`;
        el.style.opacity = String(1 - s);
      });
      qa('[data-fx="word"]').forEach((el) => {
        el.style.letterSpacing = `${s * 40}px`;
        el.style.opacity = String(1 - s);
        el.style.transform = `translateX(${-nx * 24}px)`;
      });
      ups.forEach(([el, r]) => {
        const t = ease(cl((vh - r.top) / (vh * 0.25)));
        el.style.transform = `translateY(${(1 - t) * 50}px) scale(${0.96 + 0.04 * t})`;
        el.style.opacity = String(t);
      });
      covers.forEach(([br, cards]) => {
        const mid = br.left + br.width / 2;
        const half = Math.max(1, Math.min(br.width / 2, 600));
        cards.forEach(([c, r]) => {
          const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / half));
          c.style.transform = `perspective(800px) rotateY(${-d * 40}deg) scale(${1 - Math.abs(d) * 0.18})`;
          c.style.opacity = String(1 - Math.abs(d) * 0.4);
        });
      });
      stories.forEach(([sec, r]) => {
        if (r.bottom < -200 || r.top > vh + 200) return;
        const stage = Number(sec.dataset.stage || 620);
        const p = cl(-r.top / Math.max(1, r.height - stage));
        const f = p * 3.999;
        const i0 = Math.floor(f), fr = f - i0;
        const tf = cl((fr - 0.55) / 0.35);
        const act = tf > 0.5 ? Math.min(3, i0 + 1) : i0;
        qa('[data-frame]', sec).forEach((im) => {
          const j = Number(im.dataset.frame);
          im.style.opacity = j <= i0 ? '1' : j === i0 + 1 ? String(tf) : '0';
        });
        qa('[data-cap]', sec).forEach((el) => {
          const j = Number(el.dataset.cap), on = j === act;
          el.style.opacity = on ? '1' : '0';
          el.style.transform = `translateY(${on ? 0 : j < act ? -24 : 24}px)`;
        });
        qa('[data-sword]', sec).forEach((el) => {
          el.style.opacity = Number(el.dataset.sword) === act ? '0.3' : '0';
          el.style.transform = `translateX(${(0.5 - p) * 30}%)`;
        });
        qa('[data-dot]', sec).forEach((el) => {
          const j = Number(el.dataset.dot);
          el.style.width = j === act ? '28px' : '10px';
          el.style.background = j <= act ? '#FFC21A' : '#3A3A44';
        });
        const bump = tf > 0 && tf < 1 ? Math.sin(tf * Math.PI) : 0;
        qa('[data-story-fig]', sec).forEach((el) => {
          el.style.transform = `perspective(900px) rotateY(${nx * 10}deg) rotateX(${-ny * 6}deg) scale(${1 + bump * 0.04})`;
        });
      });

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);
}
