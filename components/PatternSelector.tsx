"use client";

import { useState } from "react";
import { patternOptions, type PatternKey } from "@/lib/products";

type PatternSelectorProps = {
  initialPattern: PatternKey;
};

const patternKeys = Object.keys(patternOptions) as PatternKey[];

export function PatternSelector({ initialPattern }: PatternSelectorProps) {
  const [pattern, setPattern] = useState<PatternKey>(initialPattern);
  const active = patternOptions[pattern];

  return (
    <div className="porcelain-card rounded-[8px] p-5 md:p-7">
      <div className="grid gap-8 md:grid-cols-[.9fr_1.1fr] md:items-center">
        <div className="grid place-items-center rounded-[8px] border border-indigoInk/10 bg-rice/70 p-8">
          <div
            className={`porcelain-form pattern-${pattern} h-72 w-44 transition-all duration-500 md:h-80 md:w-52`}
            aria-label={`${active.label} preview`}
          />
        </div>
        <div>
          <p className="eyebrow">模様の選択</p>
          <h2 className="display-title mt-4 text-4xl text-indigoInk">
            依頼前に装飾を変更する。
          </h2>
          <p className="mt-4 text-sm leading-7 text-sumi/72">{active.note}</p>
          <div className="mt-6 grid gap-3">
            {patternKeys.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setPattern(key)}
                className={`flex items-center justify-between rounded-[8px] border p-3 text-left transition ${
                  pattern === key
                    ? "border-indigoInk bg-white shadow-porcelain"
                    : "border-indigoInk/10 bg-white/45 hover:border-oldGold/50"
                }`}
              >
                <span>
                  <span className="block font-semibold text-indigoInk">
                    {patternOptions[key].label}
                  </span>
                  <span className="mt-1 block text-xs text-sumi/62">
                    {patternOptions[key].note}
                  </span>
                </span>
                <span className="flex shrink-0 gap-1">
                  {patternOptions[key].colors.map((color) => (
                    <span
                      key={color}
                      className="size-5 rounded-full border border-charcoal/10"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
