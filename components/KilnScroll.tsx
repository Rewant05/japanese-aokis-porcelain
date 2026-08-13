"use client";

import { useEffect, useRef, useState } from "react";

export function KilnScroll() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const node = ref.current;
      if (!node) {
        return;
      }
      const rect = node.getBoundingClientRect();
      const travel = window.innerHeight + rect.height;
      const value = (window.innerHeight - rect.top) / travel;
      setProgress(Math.min(1, Math.max(0, value)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const temperature = Math.round(120 + progress * 1140);

  return (
    <section ref={ref} className="relative overflow-hidden bg-charcoal py-20 text-rice md:py-28">
      <div className="absolute inset-0 opacity-18 blueprint" />
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 transition-opacity duration-300"
        style={{
          opacity: 0.2 + progress * 0.55,
          background:
            "radial-gradient(circle at 50% 100%, rgba(213,72,47,.9), transparent 36%), radial-gradient(circle at 30% 92%, rgba(185,146,72,.8), transparent 24%)"
        }}
      />
      <div className="section-shell relative grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
        <div>
          <p className="eyebrow text-oldGold">窯をスクロール</p>
          <h2 className="display-title mt-4 text-5xl text-white md:text-6xl">
            熱が最後の表面を描く。
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-rice/72">
            セクションを進むにつれて焼成室が明るくなり、温かい粘土からガラス化した磁器へとゆっくり上昇していく様子を表現しています。
          </p>
          <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-oldGold via-cinnabar to-white transition-all duration-200"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
          <p className="mt-4 font-serif text-5xl text-white">{temperature} C</p>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-[430px]">
          <div className="absolute inset-x-10 top-0 h-full rounded-t-[999px] border border-white/16 bg-black/22" />
          <div className="absolute inset-x-16 bottom-16 h-[64%] rounded-t-[999px] bg-gradient-to-t from-cinnabar/70 via-oldGold/30 to-white/5" />
          <div
            className="kiln-flame absolute bottom-16 left-1/2 h-44 w-36 -translate-x-1/2 rounded-t-full bg-gradient-to-t from-oldGold via-cinnabar to-white"
            style={{ transform: `translateX(-50%) scale(${0.7 + progress * 0.9})` }}
          />
          <div
            className="porcelain-form pattern-kinrande absolute bottom-28 left-1/2 h-56 w-36 -translate-x-1/2 transition-transform duration-300"
            style={{ transform: `translateX(-50%) rotate(${progress * 7 - 3}deg)` }}
          />
        </div>
      </div>
    </section>
  );
}
