"use client";

import { useState } from "react";

const steps = [
  {
    name: "土 (Clay)",
    temp: "寝かし (Rested)",
    copy: "陶石は水簸され、調合され、土が圧力と静寂を受け入れるまで菊練りされます。"
  },
  {
    name: "成形 (Form)",
    temp: "水挽き (Wet work)",
    copy: "轆轤が線を引き、削りの手作業が高台周りに集まる影の具合を決定します。"
  },
  {
    name: "素焼き (Bisque)",
    temp: "920 C",
    copy: "最初の焼成によって素地が固定され、コバルト、赤絵、白抜きなどを確信を持って描くことができます。"
  },
  {
    name: "施釉 (Glaze)",
    temp: "透明釉 (Clear coat)",
    copy: "透明釉薬に素早く浸すことで、ガラス層の下の筆致が鮮明に保たれます。"
  },
  {
    name: "本焼き (Fire)",
    temp: "1260 C",
    copy: "窯の温度はゆっくりと上昇し、澄んだ明るい音が響き渡るまで磁器をガラス化させます。"
  },
  {
    name: "金彩 (Gold)",
    temp: "最終工程 (Final pass)",
    copy: "金彩は最後に施され、低温で焼き付けられた後、手作業で磨き上げられて静かな輝きを放ちます。"
  }
];

export function CraftJourney() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section className="section-shell py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow">粘土から磁器へ</p>
          <h2 className="display-title mt-4 text-5xl text-indigoInk md:text-6xl">
            6つの決断、1つの輝く器。
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-sumi/74">
            それぞれの段階を通じて、素材、手作業、そして熱が、マットな粘土を響き渡る磁器へとどのように変えていくのかをご覧ください。
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {steps.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(index)}
                className={`rounded-[8px] border px-4 py-3 text-left transition ${
                  active === index
                    ? "border-indigoInk bg-indigoInk text-white"
                    : "border-indigoInk/12 bg-white/64 text-indigoInk hover:border-oldGold/50"
                }`}
              >
                <span className="block text-xs uppercase opacity-68">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block font-serif text-2xl">{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="porcelain-card rounded-[8px] p-6 md:p-8">
          <div className="relative mx-auto grid aspect-square max-w-[430px] place-items-center rounded-full border border-indigoInk/10 bg-white/54">
            <div
              className="absolute inset-8 rounded-full border border-oldGold/30 transition-transform duration-700"
              style={{ transform: `rotate(${active * 26}deg) scale(${0.95 + active * 0.018})` }}
            />
            <div
              className={`porcelain-form ${
                active < 2
                  ? "pattern-karakusa opacity-60 grayscale"
                  : active < 4
                    ? "pattern-seigaiha"
                    : active === 4
                      ? "pattern-botan"
                      : "pattern-kinrande"
              } h-64 w-40 transition-all duration-700`}
            />
          </div>
          <div className="mt-7 border-t border-indigoInk/10 pt-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-serif text-4xl text-indigoInk">{step.name}</h3>
              <p className="rounded-full border border-oldGold/35 px-4 py-2 text-sm font-semibold text-kilnRed">
                {step.temp}
              </p>
            </div>
            <p className="mt-4 text-base leading-8 text-sumi/74">{step.copy}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
