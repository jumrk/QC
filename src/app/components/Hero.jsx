"use client";
import React from "react";
import ScrollReveal from "./ScrollReveal";
import PrimaryButton from "./Button";

const BRAND = "#7b2c1f";

function Hero() {
  return (
    <section id="intro" className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-16 grid md:grid-cols-2 gap-10 items-center">
        {/* 左侧文案 */}
        <ScrollReveal className="space-y-6">
          {/* 小标签 */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#fef4f1] border border-[#f2d3c9] px-3 py-1">
            <span className="text-[11px] font-medium text-[#111]">
              海外贷款咨询
            </span>
            <span
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: BRAND }}
            />
            <span className="text-[11px] text-[#7b2c1f]">在线对接</span>
          </div>

          {/* 标题 */}
          <h1 className="text-3xl md:text-4xl font-semibold leading-[1.15] text-[#111] tracking-tight">
            为在海外学习和工作的您
            <br className="hidden md:block" />
            提供贷款咨询服务
          </h1>

          {/* 简短说明 */}
          <p className="text-sm md:text-base text-[#555] leading-relaxed max-w-xl">
            我们帮助您评估贷款资格，结合您所在的国家/地区，匹配更合适的方案，
            并协助与合作放贷方对接，全程线上完成初步咨询。
          </p>

          {/* 可信提示 */}
          <div className="flex flex-wrap gap-2">
            {["无前期费用", "信息保密", "三步流程"].map((item) => (
              <span
                key={item}
                className="text-xs inline-flex items-center gap-1 rounded-md bg-white border border-[#f2d3c9] text-[#7b2c1f] px-3 py-1"
              >
                • {item}
              </span>
            ))}
          </div>

          {/* 按钮 */}
          <PrimaryButton />
        </ScrollReveal>

        {/* 右侧卡片 */}
        <ScrollReveal delay={120} className="md:justify-self-end">
          <div className="rounded-2xl border border-[#f2d3c9] bg-[#fff6f3] p-6 md:p-7 shadow-[0_14px_38px_rgba(123,44,31,0.08)] max-w-md ml-auto">
            <h2 className="text-sm font-semibold text-[#7b2c1f] mb-4">
              填写信息后我们会这样做：
            </h2>
            <ol className="space-y-3 text-sm text-[#444]">
              <li className="flex gap-3">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white"
                  style={{ backgroundColor: BRAND }}
                >
                  1
                </span>
                <p>根据您的国家/居住地确认可支持的贷款渠道。</p>
              </li>
              <li className="flex gap-3">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white"
                  style={{ backgroundColor: BRAND }}
                >
                  2
                </span>
                <p>初步评估您的需求、额度和期限，选择合适的方案。</p>
              </li>
              <li className="flex gap-3">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white"
                  style={{ backgroundColor: BRAND }}
                >
                  3
                </span>
                <p>安排与合作放贷方对接，完成后续资料与放款流程。</p>
              </li>
            </ol>
            <p className="mt-4 text-[11px] text-[#7b2c1f]/80 leading-relaxed">
              * 您提交的资料仅用于贷款评估与对接，不会公开给无关方。
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default Hero;
